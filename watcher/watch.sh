#!/bin/bash
# Watches Home Assistant on the Raspberry Pi 5 and sends a push message through
# ntfy when it stops answering and when it answers again. Run every minute by cron.
#
# Settings are in ~/ha-watch/config (NTFY_TOPIC=...). State is in ~/ha-watch/state.

DIR="${WATCH_DIR:-$HOME/ha-watch}"
STATE="${WATCH_STATE:-$DIR/state}"
. "$DIR/config"
HOST="${WATCH_HOST:-homeassistant.local}"
FAILS_NEEDED=3

mkdir -p "$STATE"
exec 9>"$STATE/lock"; flock -n 9 || exit 0

get() { cat "$STATE/$1" 2>/dev/null || echo "$2"; }
put() { echo "$2" > "$STATE/$1"; }
log() { echo "$(date '+%F %T') $*" >> "$STATE/log"; }

# Queue a message; queued messages are retried every run until ntfy accepts them.
queue() { printf '%s\t%s\t%s\t%s\n' "$1" "$2" "$3" "$4" >> "$STATE/pending"; }
flush() {
  [ -s "$STATE/pending" ] || return 0
  : > "$STATE/pending.new"
  while IFS=$'\t' read -r prio tags title body; do
    if curl -fsS -m 15 -o /dev/null -H "Title: $title" -H "Priority: $prio" -H "Tags: $tags" \
         -d "$body" "https://ntfy.sh/$NTFY_TOPIC" 2>/dev/null; then
      log "sent: $title"
    else
      printf '%s\t%s\t%s\t%s\n' "$prio" "$tags" "$title" "$body" >> "$STATE/pending.new"
    fi
  done < "$STATE/pending"
  mv "$STATE/pending.new" "$STATE/pending"
}

# Look the name up each time; fall back to the last address that worked.
ip=$(getent ahostsv4 "$HOST" 2>/dev/null | awk 'NR==1{print $1}')
[ -n "$ip" ] || ip=$(get last_ip "")

ok=1
if [ -n "$ip" ] && [ "$(curl -s -m 8 -o /dev/null -w '%{http_code}' "http://$ip/manifest.json")" = "200" ]; then
  ok=0; put last_ip "$ip"
fi

now=$(date +%s)
status=$(get status up)

if [ $ok -eq 0 ]; then
  if [ "$status" = "down" ]; then
    since=$(get down_since "$now"); mins=$(( (now - since + 30) / 60 ))
    queue default white_check_mark "Home Assistant is back" \
      "Down from $(date -d "@$since" '+%H:%M') to $(date '+%H:%M') (about $mins min)."
    log "up again after $mins min"
  fi
  put status up; put fails 0; rm -f "$STATE/first_fail"
else
  # If the router does not answer either, this Pi is offline: not the Pi 5's fault.
  gw=$(ip -4 route show default | awk 'NR==1{print $3}')
  if [ -z "$gw" ] || ! ping -c1 -W3 "$gw" >/dev/null 2>&1; then
    log "check failed but router unreachable too; ignoring"
  else
    fails=$(( $(get fails 0) + 1 )); put fails "$fails"
    [ -f "$STATE/first_fail" ] || put first_fail "$now"
    log "check failed ($fails) ip=${ip:-unresolved}"
    if [ "$fails" -ge $FAILS_NEEDED ] && [ "$status" != "down" ]; then
      since=$(get first_fail "$now")
      put status down; put down_since "$since"
      queue high rotating_light "Home Assistant is not responding" \
        "The Pi 5 has not answered since $(date -d "@$since" '+%H:%M')."
    fi
  fi
fi

flush
