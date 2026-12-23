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
| [`themes/night-sky.yaml`](themes/night-sky.yaml) | Dark theme with a gold accent |
| [`themes/glass.yaml`](themes/glass.yaml) | Frosted-glass theme with light and dark modes |
| [`automations/`](automations) | Copies of the automations: thermostat sync, voice commands, morning music |
| [`scripts/spotify_find.yaml`](scripts/spotify_find.yaml) | Script that looks up an artist on Spotify by name |
| [`www/timelapse/index.html`](www/timelapse/index.html) | The balcony timelapse page shown on the dashboard |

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
│  light strip   │  lamp          │  light strip   │  thermostat       │
│  thermostat    │  thermostat    │  temperature   │                   │
│  TV            │                │                │                   │
├────────────────┴────────────────┼────────────────┴───────────────────┤
│  Weather                        │  Balcony                           │
│  now · 5-day forecast           │  ┌────────┐ ┌───────────┐          │
│                                 │  │  live  │ │ timelapse │          │
│                                 │  └────────┘ └───────────┘          │
│                                 │  temp · humidity · sunrise · sunset│
├─────────────────────────────────┼────────────────────────────────────┤
│  Vacuum                         │  Raspberry Pi                      │
│  controls · suction · battery   │  CPU temp · CPU · memory · disk    │
└─────────────────────────────────┴────────────────────────────────────┘
```

| Section | Contents |
|---|---|
| **Header** | Greeting, date, lights-on count, weather chip, and buttons for all lights on, all off and an evening scene |
| 🛋️ **Living room** | Light strip, thermostat, TV |
| 💻 **Office** | Lamp, thermostat |
| 🛏️ **Bedroom** | Light strip, temperature |
| 🚪 **Hall** | Thermostat |
| ⛅ **Weather** | Current conditions and a five-day forecast |
| 🌇 **Balcony** | Live camera, 6-hour timelapse, temperature, humidity, sunrise, sunset |
| 🤖 **Vacuum** | Robot vacuum controls, suction, battery, maintenance *(live dashboard only)* |
| 🍓 **Raspberry Pi** | CPU temperature, processor, memory and disk use |

📱 **Responsive:** on wide screens the Balcony section shows the live camera and the timelapse side by side, with the four tiles in one row below. On phones everything stacks: camera, timelapse, then the tiles two per row.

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
- [card-mod](https://github.com/thomasloven/lovelace-card-mod), used for the floating voice button on the live dashboard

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

A slideshow of the last 6 hours, one frame every 5 minutes, next to the live camera.

- The automation **Camera - balcony snapshot every 5 minutes** saves each still into a ring of 72 files, `frame_00.jpg` to `frame_71.jpg`, so a file is overwritten after 6 hours.
- The page [`www/timelapse/index.html`](www/timelapse/index.html) sits in the same folder under `/config/www` and is shown in a webpage card. It plays the frames oldest to newest, shows the time of each one, and skips frames that are missing or stale.
- Tap to pause or resume; drag the slider to scrub.

> [!NOTE]
> Files under `/config/www` are served without login. The live folder therefore has a random suffix in its name, which is not recorded in this repo.

### 📺 TV

*LG webOS integration.*

- The automation **TV - turn on (Wake-on-LAN)** lets Home Assistant switch the TV on. Without it the integration can only switch it off.
- The script **Spotify on TV** turns the TV on if needed and opens the Spotify app.
- The script **Spotify - play link on TV** does the same and starts a given playlist, album or artist.

### 🎵 Spotify

*Spotify integration, plus a search lookup.*

- The integration shows what is playing and gives play, pause, skip and volume controls. It cannot search by name.
- The script **Spotify - find** ([`scripts/spotify_find.yaml`](scripts/spotify_find.yaml)) fills that gap by asking Spotify's search API directly. It needs two `rest_command` entries in `configuration.yaml` and the Spotify app's client ID and secret in `secrets.yaml`; the script file shows the exact lines.
- Spotify's search almost always returns something, so a misheard name plays some other artist. The spoken reply says which one was picked.

### ☀️ Morning music

*Automation **Morning music on TV** ([`automations/morning_music_tv.yaml`](automations/morning_music_tv.yaml)). An experiment.*

- Fires on the first bedroom motion between 06:00 and 06:30 on working days. Weekends and Czech public holidays are skipped through the Workday integration.
- Runs at most once a day, and only if the TV is off.
- The TV starts muted, is set to volume 3, opens a morning playlist on Spotify with shuffle on, then unmutes.
- Nothing stops the music; someone has to turn the TV off.

### 🎙️ Voice

Two Assist pipelines: English with the built-in agent, and Czech with Google AI as the fallback. Aliases exist in both languages for the balcony, its temperature and humidity, the weather, the TV and the Spotify script. The Czech commands below come from automations in [`automations/`](automations).

| Say | Get |
|---|---|
| "What's the weather outside?" | Current conditions |
| "What is the temperature outside?" | The balcony thermometer reading |
| "Kolik je venku stupňů?" / "Je venku zima?" | The balcony reading in spoken Czech, for example "Venku je 0,9 stupně" |
| "Turn on the TV" / "Zapni televizi" | The TV wakes up |
| "Turn on Spotify on TV" | The TV opens Spotify |
| "Pusť Kabát na televizi" / "Play Queen on the TV" | The TV turns on and plays that artist from Spotify |
| "Spusť vysávání" / "Co dělá vysavač?" | Starts the robot vacuum, or reports what it is doing |

## 🍓 Hardware notes

Home Assistant OS runs on a **Raspberry Pi 5 with 4 GB of memory**, booting from an SD card. Memory use sits around 15 to 30 %.

It moved there on 2026-12-23 from a Raspberry Pi 3 Model B+ with 1 GB, which had run out of memory while the Spotify integration was being added. The move was a backup and restore: make a backup, install Home Assistant OS on the new Pi, restore during onboarding and move the Zigbee stick over.

Two things needed attention after the restore:

- Zigbee asked whether to restore the network settings from the backup. Restoring kept every device paired.
- The Bluetooth entry still pointed at the old Pi's adapter and had to be replaced with the new one.

---

<div align="center">
<sub>Built with Home Assistant, Mushroom and a Raspberry Pi that finally has room to breathe.</sub>
</div>
