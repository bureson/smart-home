<div align="center">

# 🏠 Smart Home

**A calm, glanceable Home Assistant dashboard for a flat.**<br>
Lights, heating, a robot vacuum, the TV, Spotify by voice and a balcony weather corner, in English and Czech.

![Home Assistant 2026.12](https://img.shields.io/badge/Home%20Assistant-2026.12-18BCF2)
![Cards: Mushroom](https://img.shields.io/badge/cards-Mushroom-e8c15a)
![Languages: English | Czech](https://img.shields.io/badge/languages-English%20%7C%20Czech-3ddc84)
![Runs on a Raspberry Pi 5](https://img.shields.io/badge/runs%20on-Raspberry%20Pi%205-C51A4A)

[What's inside](#-whats-inside) · [Layout](#-dashboard-layout) · [Themes](#-themes) · [Setup](#-setup) · [Behind the scenes](#-behind-the-scenes) · [Hardware](#-hardware-notes)

</div>

---

## 📦 What's inside

| File | What it is |
|---|---|
| [`dashboard-mushroom.yaml`](dashboard-mushroom.yaml) | The main dashboard, built with Mushroom cards in a sections layout |
| [`dashboard.yaml`](dashboard.yaml) | A minimal fallback that uses only built-in cards |
| [`dashboard/`](dashboard) | Source of the two live dashboards: one layout ([`master.yaml`](dashboard/master.yaml)) plus the texts for each language in [`i18n/`](dashboard/i18n). `node dashboard/build.mjs` writes the English and Czech versions into `build/` |
| [`themes/night-sky.yaml`](themes/night-sky.yaml) | Dark theme with a gold accent |
| [`themes/glass.yaml`](themes/glass.yaml) | Frosted-glass theme with light and dark modes |
| [`automations/`](automations) | Copies of the automations: thermostat sync, voice commands, morning music |
| [`scripts/spotify_find.yaml`](scripts/spotify_find.yaml) | Script that looks up a song, artist, album or playlist on Spotify by name |
| [`scripts/spotify_play_on_tv.yaml`](scripts/spotify_play_on_tv.yaml) | Script that finds music by name and plays it on the TV; also callable by the Czech voice agent |
| [`www/timelapse/index.html`](www/timelapse/index.html) | The balcony timelapse page, opened from the dashboard's Timelapse button |
| [`www/community/sun-progress-card/`](www/community/sun-progress-card/sun-progress-card.js) | The dashboard's own custom card: sunrise, sunset and a progress bar between them |
| [`scripts/pi_power.py`](scripts/pi_power.py) | Reads the Pi 5's supply voltage, power draw and firmware flags for Home Assistant |
| [`watcher/watch.sh`](watcher/watch.sh) | Runs on a second Pi and sends a push message when Home Assistant stops answering |

> [!IMPORTANT]
> **Nothing is loaded from this repo.** Home Assistant keeps dashboards, automations and scripts in its own storage; the files here are a readable copy.
>
> - Two live dashboards share one layout: **Home** (English) and **Domov** (Czech).
> - `dashboard-mushroom.yaml` has drifted from the live English one. The **Balcony** section and the **TV** card match what is live. The other sections still use placeholder entity names such as `light.living_room`, and the live **Vacuum** section and voice button are missing from the file.

## 🧭 Dashboard layout

```text
┌──────────────────────────────────────────────────────────────────────┐
│  Good evening · Saturday 19 December · 2 lights on                   │
│  ☁ 7 °C    [ All on ]  [ All off ]  [ Evening ]                      │
├────────────────┬────────────────┬────────────────┬───────────────────┤
│  Living room   │  Office        │  Bedroom       │  Hall             │
│  lights ▾      │  lamp          │  light strip   │  thermostat       │
│  thermostat    │  thermostat    │  temperature   │                   │
│  TV            │                │                │                   │
├────────────────┴────────────────┼────────────────┴───────────────────┤
│  Weather                        │  Balcony                           │
│  ┌────────┐  now                │  ┌────────┐  temp                  │
│  │  rain  │  today              │  │  live  │  humidity              │
│  │  radar │  next four days     │  │        │  sunrise ━━●── sunset  │
│  └────────┘                     │  └────────┘  [ Timelapse ]         │
├─────────────────────────────────┼────────────────────────────────────┤
│  Vacuum                         │  Raspberry Pi                      │
│  controls · suction · battery   │  temp · fan · CPU · memory · disk  │
│                                 │  voltage · uptime · last backup    │
└─────────────────────────────────┴────────────────────────────────────┘
```

| Section | Contents |
|---|---|
| **Header** | Greeting, date, lights-on count, weather chip, and buttons for all lights on, all off and an evening scene |
| 🛋️ **Living room** | Lights row that folds out into the light strip and the lamp, thermostat, TV |
| 💻 **Office** | Lamp, thermostat |
| 🛏️ **Bedroom** | Light strip, temperature |
| 🚪 **Hall** | Thermostat |
| ⛅ **Weather** | Rain radar map, current conditions and a five-day forecast |
| 🌇 **Balcony** | Live camera, temperature, humidity, a sun bar running from sunrise to sunset (and from sunset to sunrise at night), and a button that opens the 6-hour timelapse |
| 🤖 **Vacuum** | Robot vacuum controls, suction, battery, maintenance *(live dashboard only)* |
| 🍓 **Raspberry Pi** | CPU temperature, fan speed, processor, memory and disk use, supply voltage, uptime, and when the last backup succeeded |

📱 **Responsive:** on wide screens the Balcony section shows the live camera on the left, with the temperature and humidity tiles, the sun bar and the Timelapse button beside it. On phones everything stacks: camera, the two tiles side by side, the sun bar, then the button. The Weather section works the same way: the radar map on the left with the current conditions and forecast tiles beside it, and on phones the map, the current conditions, then the five days in one row.

## 🎨 Themes

### Night Sky

Deep navy with a warm gold accent, set in Space Grotesk and IBM Plex Mono.

![#080d18](https://img.shields.io/badge/-%23080d18-080d18?style=flat-square)
![#0b1426](https://img.shields.io/badge/-%230b1426-0b1426?style=flat-square)
![#0f1828](https://img.shields.io/badge/-%230f1828-0f1828?style=flat-square)
![#e8c15a](https://img.shields.io/badge/-%23e8c15a-e8c15a?style=flat-square)
![#ece5c3](https://img.shields.io/badge/-%23ece5c3-ece5c3?style=flat-square)

### Glass

Translucent cards with a 16 px blur over a soft gradient, in both light and dark modes.

![#121419](https://img.shields.io/badge/-%23121419-121419?style=flat-square)
![#252b3d](https://img.shields.io/badge/-%23252b3d-252b3d?style=flat-square)
![#1d2a33](https://img.shields.io/badge/-%231d2a33-1d2a33?style=flat-square)
![#f1f2f5](https://img.shields.io/badge/-%23f1f2f5-f1f2f5?style=flat-square)
![#e4e6f2](https://img.shields.io/badge/-%23e4e6f2-e4e6f2?style=flat-square)

## 🚀 Setup

<details>
<summary><b>1. Install the custom cards</b></summary>

<br>

Through HACS:

- [Mushroom](https://github.com/piitaya/lovelace-mushroom)
- [card-mod](https://github.com/thomasloven/lovelace-card-mod), used for the floating voice button and to size the timelapse page on the live dashboard
- [expander-card](https://github.com/MelleD/lovelace-expander-card), used for the fold-out Lights row in the Living room section

The live system has no HACS. The three cards were copied by hand into `/config/www/community/<card>/` and added as dashboard resources, so they do not update themselves. expander-card is at version 7.5.0.

One card is this repo's own, the [sun bar](#-sun-bar) in the Balcony section. Copy [`www/community/sun-progress-card/sun-progress-card.js`](www/community/sun-progress-card/sun-progress-card.js) to `/config/www/community/sun-progress-card/` and add `/local/community/sun-progress-card/sun-progress-card.js` as a dashboard resource of type JavaScript module. After changing the file, raise the `?v=` number on the resource so browsers load the new version.

</details>

<details>
<summary><b>2. Load the themes</b></summary>

<br>

Copy the `themes` folder into the Home Assistant config folder and make sure `configuration.yaml` contains:

```yaml
frontend:
  themes: !include_dir_merge_named themes
```

Restart, then pick the theme in your profile.

For **Night Sky**, also add this as a dashboard resource of type `css`:

```text
https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap
```

</details>

<details>
<summary><b>3. Add the dashboard</b></summary>

<br>

Open a dashboard, choose **Edit → Raw configuration editor**, paste in `dashboard-mushroom.yaml`, and replace the placeholder entity names with your own.

</details>

## ⚙️ Behind the scenes

These live in Home Assistant, not in this repo, and the dashboard relies on them.

### 📷 Balcony camera

*SONOFF CAM-S3W through the ONVIF integration.*

- The dashboard card shows the **live stream** of the camera's low-resolution profile (640×360). Home Assistant relays the video without re-encoding it.
- Tapping the picture opens the live stream of the main, full-resolution profile.
- Away from home the stream falls back to a slower method, so expect a delay of a few seconds.

### 🎞️ Balcony timelapse

A slideshow of the last 6 hours, one frame every minute. It has its own page, opened with the **Timelapse** button in the Balcony section; the back arrow returns to the dashboard.

- The automation **Camera - balcony snapshot every minute** saves each low-resolution still (about 26 KB) into a ring of 360 files, `frame_000.jpg` to `frame_359.jpg`, so a file is overwritten after 6 hours.
- The page [`www/timelapse/index.html`](www/timelapse/index.html) sits in the same folder under `/config/www` and is shown on that page in a centred 16:9 box, at most 1280 px wide. It plays the frames oldest to newest, shows the time of each one, and skips frames that are missing or stale.
- The whole frame is always shown; if the box ever has a different shape, black bars fill the gap.
- Tap to pause or resume; drag the slider to scrub.

> [!NOTE]
> Files under `/config/www` are served without login. The live folder therefore has a random suffix in its name, which is not recorded in this repo.

### 🌧️ Rain radar

The Weather section shows a rain radar map: on the left half on wide screens, full width on phones. You can drag it, zoom it and use Windy's own controls; scrolling with the pointer or a finger on the map moves the map, not the dashboard.

- The map is [Windy](https://www.windy.com)'s embeddable one, loaded by the browser straight from windy.com, so it needs internet access and nothing is installed in Home Assistant.
- It is centred by the `lat` and `lon` in the card's URL. They are rounded to one decimal, which is enough for a radar map and keeps the exact address out of the URL.

### 🌅 Sun bar

*A custom card, [`sun-progress-card`](www/community/sun-progress-card/sun-progress-card.js), fed by the built-in `sun.sun` entity.*

One card in the Balcony section shows a bar from the last sun event to the next one.

- **By day:** sunrise on the left, sunset on the right. The bar is amber with a sun marker and fills as the day goes by.
- **At night:** the ends swap, with the sunset that started the night on the left and the coming sunrise on the right. The bar is blue with a moon marker and keeps filling through midnight.
- Home Assistant only knows the *next* sunrise and sunset. The time on the left is the next one of its kind minus a day, so it can be a minute or two off.
- The labels and both colours are card options. The Czech dashboard uses the short labels **Východ** and **Západ**, because the full ones leave no room for the bar on a phone.
- Tapping the card opens the sun's details.

### 💡 Living room lights

*A Hue light strip under the TV and a lamp on a smart plug.*

- The lamp is plugged into a SONOFF S60ZBTPF Zigbee plug. The plug's switch is wrapped as a light (`light.living_room_lamp`, through **Change device type of a switch**), because room commands such as "Turn on living room lights" only reach lights. The lamp's own switch has to stay on.
- The light group `light.living_room_lights` holds the lamp and the strip. It is not exposed to voice; it exists for the dashboard.
- On the dashboard the **Lights** row toggles both and shows how many are on. The chevron on its right folds out the strip card, with brightness and colour, and a tile for the lamp. The fold-out is an [expander-card](https://github.com/MelleD/lovelace-expander-card) around Mushroom cards, and each device remembers on its own whether it is open.
- The lamp counts in the header's lights-on number and follows **All on** and **All off**. It is left out of **Evening**, because it cannot dim.
- Switched off right after being switched on, the strip follows about a second after the lamp. The Hue bridge spaces out quick commands to the same light; with a few seconds between taps both react together.

### 📶 Zigbee

*ZHA with a SONOFF ZBDongle-E on the Pi, channel 25.*

- The thermostat valves and the temperature sensors run on batteries and connect to the dongle directly.
- Two SONOFF S60ZBTPF plugs, **Bedroom plug** and **Living Room plug**, are mains powered and relay for other devices, whether their socket is on or off. Their network status lights are switched off.
- The outside thermometer hangs outside the north bathroom window, out of the sun, and connects through the Bedroom plug. It is still named **Balcony temperature sensor**, so the dashboard and the voice commands kept working when it moved from the balcony on 2026-12-30.
- A battery device keeps its parent until it loses it. To move one onto a plug, open pairing through that plug only (**Add devices via this device** on the plug's page) and press the device's pairing button at its final spot. It keeps its name and entities.
- The signal that Home Assistant shows for a relayed device is the plug's link to the dongle. The device's own link is in the plug's neighbour table, under **Settings → Devices & services → Zigbee Home Automation → Visualize**. For the thermometer that link reads about LQI 92, the same as its direct link to the dongle from that spot, so whether the relay helps is not settled yet.

### 📺 TV

*LG webOS integration.*

- The automation **TV - turn on (Wake-on-LAN)** lets Home Assistant switch the TV on. Without it the integration can only switch it off.
- The script **Spotify on TV** turns the TV on if needed and opens the Spotify app.
- The script **Spotify - play link on TV** does the same and starts a given playlist, album, artist or song.

### 🎵 Spotify

*Spotify integration, plus a search lookup.*

- The integration shows what is playing and gives play, pause, skip and volume controls. It cannot search by name.
- The script **Spotify - find** ([`scripts/spotify_find.yaml`](scripts/spotify_find.yaml)) fills that gap by asking Spotify's search API directly. It needs two `rest_command` entries in `configuration.yaml` and the Spotify app's client ID and secret in `secrets.yaml`; the script file shows the exact lines.
- Asked without a type, it picks between an artist and a song: "Queen" gives the band, "Feliz Navidad" the song.
- The script **Spotify - play on TV** ([`scripts/spotify_play_on_tv.yaml`](scripts/spotify_play_on_tv.yaml)) joins the two: it finds the name and starts it on the TV. It is exposed to Assist, so the Google AI agent can call it when a spoken request does not match the fixed sentences, for example when the verb was misheard.
- Spotify's search almost always returns something, so a misheard name plays something else. The spoken reply says what was picked.

### ☀️ Morning music

*Automation **Morning music on TV** ([`automations/morning_music_tv.yaml`](automations/morning_music_tv.yaml)). An experiment.*

- Fires on the first bedroom motion between 06:00 and 06:30 on working days. Weekends and Czech public holidays are skipped through the Workday integration.
- Runs at most once a day, and only if the TV is off.
- The TV starts muted, is set to volume 3, opens a morning playlist on Spotify with shuffle on, then unmutes.
- Half an hour later the TV turns off again, unless it has been switched to another app or input in the meantime.

### 📰 Briefing

*Automations **Morning news - prepare** and **Hlas - ranní přehled (CZ)**, both in [`automations/`](automations).*

- "Dobré ráno" answers with a greeting, the weekday and whether it is a working day, the balcony temperature, today's forecast and three news highlights.
- The news comes from the České noviny magazine RSS feed. Google AI picks three items and writes one short spoken sentence for each. This runs only when someone asks: the text is kept in `sensor.morning_news` and reused for 3 hours, so a day without the phrase uses no AI credits.
- It works from headlines and teasers only, not full articles.

### 🎙️ Voice

Two Assist pipelines: English with the built-in agent, and Czech with Google AI as the fallback. Aliases exist in both languages for the balcony, its temperature and humidity, the weather, the TV, the lights and the Spotify script. The Czech commands below come from automations in [`automations/`](automations).

Speech, per pipeline:

| Pipeline | Speech-to-text | Text-to-speech |
|---|---|---|
| English | Google AI | Google AI, voice `leda` |
| Česky | ElevenLabs, Scribe v2 Realtime | ElevenLabs, Flash v2.5, voice Jessica |

- The Czech pipeline uses the [ElevenLabs integration](https://www.home-assistant.io/integrations/elevenlabs/) because it streams: the reply starts playing after the first sentence is ready, where Google AI TTS generates the whole clip first (2 seconds or more of silence before a long briefing). Its speech-to-text also answers in about 0.4 s after the end of speech, against almost 2 s.
- The API key needs Text to Speech and Speech to Text access and read access to Voices and Models. The model and default voice are set in the integration's options, the pipeline's voice under **Settings → Voice assistants → Česky**.
- Flash v2.5 costs half a credit per character, so the full briefing is about 310 credits and a short reply 10 to 30. The Free plan has 10,000 credits a month and no overage: when they run out, Czech voice commands stop working until the reset, because both speech stages go through ElevenLabs. Typed commands still work.
- On the Free plan only the default voices work through the API. Voices added from the Voice Library are rejected with `paid_plan_required`.

| Say | Get |
|---|---|
| "What's the weather outside?" | Current conditions |
| "What is the temperature outside?" | The outside thermometer reading |
| "Kolik je venku stupňů?" / "Je venku zima?" | The outside reading in spoken Czech, for example "Venku je 0,9 stupně" |
| "Turn on living room lights" / "Rozsviť světla v obýváku" | The lamp and the light strip together; "turn off" / "zhasni" switches them off |
| "Turn on the lamp" / "Rozsviť lampičku" | Only the living room lamp. Plain "Rozsviť lampu" is the Iris lamp in the office |
| "Turn on the TV light" / "Rozsviť světlo pod televizí" | Only the living room light strip. "TV backlight", "light under the TV", "podsvícení televize" and "pásek v obýváku" work too |
| "Turn on the TV" / "Zapni televizi" | The TV wakes up |
| "Turn on Spotify on TV" | The TV opens Spotify |
| "Pusť Kabát na televizi" / "Play Queen on the TV" | The TV turns on and plays that artist from Spotify |
| "Pusť Feliz Navidad v televizi" / "Play Feliz Navidad in Spotify on the TV" | The TV plays that song; "písničku", "album" or "playlist" before the name says which kind is meant |
| "Dobré ráno" / "Jaké jsou dnešní zprávy?" | Spoken briefing: day, temperature, forecast and three news highlights |
| "Spusť vysávání" / "Co dělá vysavač?" | Starts the robot vacuum, or reports what it is doing |

### 🩺 Pi health

*System Monitor, plus three command-line sensors. Added after the Pi 5 switched itself off on its first day (see [Hardware notes](#-hardware-notes)).*

Everything below is recorded in history, so the minutes before a future stop can be read back.

| Sensor | What it shows |
|---|---|
| `sensor.system_monitor_processor_temperature` | CPU temperature. Settles around 50 °C at idle, where the case fan holds it |
| `sensor.system_monitor_pwmfan_fan_speed` | Fan speed in rpm. The Pi only runs the fan when warm, so 0 is normal below about 50 °C |
| `sensor.system_monitor_uptime` | When the Pi last booted. Disabled by default in System Monitor and enabled by hand |
| `sensor.pi_supply_voltage` | Voltage arriving at the USB-C input, normally about 5.1 V |
| `sensor.pi_power_draw` | Approximate power the board is using, in watts. USB devices and the fan are not included |
| `sensor.pi_throttle_flags` | Firmware warning flags. `0x0` is healthy; bit 16 (`0x10000`) means undervoltage has occurred since boot |

- The last three come from [`scripts/pi_power.py`](scripts/pi_power.py), which lives in the config folder as `/config/pi_power.py`. It asks the Pi's firmware the same questions as `vcgencmd pmic_read_adc` and `vcgencmd get_throttled`, and runs every 15 seconds from a `command_line:` block in `configuration.yaml`. The script's header shows the three readings it accepts.
- On the dashboard the fan card turns red when the fan is stopped while the CPU is above 55 °C, and the voltage card turns amber below 4.9 V and red below 4.75 V.
- The **Uptime** card shows the time since that boot, for example "7 d 3 h". A small number after an unplanned stop says when the Pi came back.
- A reading every 15 seconds will not catch a dip of a few milliseconds. The throttle flags and `binary_sensor.raspberry_pi_power_status` are the detectors for that.

### 🔔 Watcher

*A Raspberry Pi 3 Model B+ named `pi-watch`, running Raspberry Pi OS Lite on Wi-Fi.*

Nothing on the Pi 5 can report that the Pi 5 is down, so the old Pi watches it from outside.

- [`watcher/watch.sh`](watcher/watch.sh) runs every minute from the crontab of the user `pi-watcher` and requests `http://homeassistant.local/manifest.json`.
- After three failed checks in a row it sends **Home Assistant is not responding** through [ntfy](https://ntfy.sh), and **Home Assistant is back** with the length of the outage once it answers again.
- If the router does not answer either, the watcher treats itself as offline and stays quiet. Messages that cannot be sent are kept and retried every minute.
- It looks the name up on every check and falls back to the last address that worked, so no fixed IP address is needed.
- The ntfy topic is in `~/ha-watch/config` on the watcher as `NTFY_TOPIC=...`, and the phone subscribes to the same topic in the ntfy app. Anyone who knows the topic can read the alerts, so it is not recorded in this repo.
- A planned update or reboot of the Pi 5 that takes longer than three minutes alerts too. Nothing watches the watcher itself.

### 💾 Backups

*Home Assistant's built-in backups, with the Google Drive integration as the second location.*

- A full, encrypted backup is made every night at around 05:00: settings, history database and add-ons, about 46 MB. The start time moves around by up to an hour from night to night.
- Each one is stored on the Pi's SD card and in a **Home Assistant** folder in Google Drive. The last 7 are kept in both places; older ones are deleted automatically.
- The Drive sign-in goes through an OAuth client in the user's own Google Cloud project. Its consent screen must stay **In production**: in Testing mode Google expires the sign-in after 7 days and uploads stop.
- The encryption key is needed to restore onto a fresh install. It is in the emergency kit under **Settings → System → Backups** and must be kept somewhere other than the Pi.
- The **Last backup** card in the Raspberry Pi section shows when the last automatic backup succeeded, for example "Today 05:29". It is green while that is under 26 hours old, amber up to 50 hours (one night missed) and red after that. It also turns red and reads "Failed" when the latest attempt did not succeed.
- The card reads the Backup integration's own sensors (`sensor.backup_last_successful_automatic_backup` and `sensor.backup_last_attempted_automatic_backup`). Whether a backup that was made but failed to upload to Google Drive counts as failed there has not been checked.
- Nothing sends a push message when a backup or an upload fails; the card has to be looked at.

## 🍓 Hardware notes

Home Assistant OS runs on a **Raspberry Pi 5 with 4 GB of memory**, booting from an SD card. Memory use sits around 15 to 30 %.

It moved there on 2026-12-23 from a Raspberry Pi 3 Model B+ with 1 GB, which had run out of memory while the Spotify integration was being added. The move was a backup and restore: make a backup, install Home Assistant OS on the new Pi, restore during onboarding and move the Zigbee stick over.

Two things needed attention after the restore:

- Zigbee asked whether to restore the network settings from the backup. Restoring kept every device paired.
- The Bluetooth entry still pointed at the old Pi's adapter and had to be replaced with the new one.

The Pi 5 sits in the official Raspberry Pi case with its fan, on the official 27 W power supply. The status light on the case is also the power button.

**Unexplained power-off, 2026-12-23.** After about five hours of running, the Pi 5 switched itself off at 11:54 and stayed off with a red status light until it was unplugged and plugged back in. The logs show no shutdown, no undervoltage warning and no storage errors. The one clue is that the CPU temperature climbed from 52 °C to 60 °C over the last 14 minutes while the processor was idle. The cause was not found. The [Pi health](#-pi-health) sensors and the [watcher](#-watcher) were added so that a repeat can be narrowed down.

The old Pi 3 Model B+ now runs the watcher.

---

<div align="center">
<sub>Built with Home Assistant, Mushroom and a Raspberry Pi that finally has room to breathe.</sub>
</div>
