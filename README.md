<div align="center">

# 🏠 Smart Home

**A calm, glanceable Home Assistant dashboard for a flat.**<br>
Lights, heating, a robot vacuum, the TV and a balcony weather corner, in English and Czech.

![Home Assistant 2026.11](https://img.shields.io/badge/Home%20Assistant-2026.11-18BCF2)
![Cards: Mushroom](https://img.shields.io/badge/cards-Mushroom-e8c15a)
![Languages: English | Czech](https://img.shields.io/badge/languages-English%20%7C%20Czech-3ddc84)
![Runs on a Raspberry Pi 3B+](https://img.shields.io/badge/runs%20on-Raspberry%20Pi%203B%2B-C51A4A)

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

> [!IMPORTANT]
> **The live dashboards are not loaded from this repo.** Home Assistant keeps dashboards in its own storage; the files here are a readable copy.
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
│  now · 5-day forecast           │  ┌──────────┐  temp   │ humidity   │
│                                 │  │  camera  │  sunrise │ sunset    │
│                                 │  └──────────┘                      │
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
| 🌇 **Balcony** | Camera picture, temperature, humidity, sunrise, sunset |
| 🤖 **Vacuum** | Robot vacuum controls, suction, battery, maintenance *(live dashboard only)* |
| 🍓 **Raspberry Pi** | CPU temperature, processor, memory and disk use |

📱 **Responsive:** on wide screens the Balcony camera takes half of its section with the four tiles two per row beside it. On phones the picture goes full width with the tiles underneath.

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

- The dashboard does **not** show the live camera. It shows `camera.balcony_camera`, a saved still.
- The automation **Camera - balcony snapshot every 5 minutes** saves a 640×360 still from the camera's low-resolution profile to `/media/balcony_camera.jpg`. A Local File camera exposes that file.
- Tapping the picture opens the live stream of the main profile.

> [!NOTE]
> This is deliberate. Fetching a picture straight from the camera makes Home Assistant decode video every time, which is too heavy for the Pi.

### 📺 TV

*LG webOS integration.*

- The automation **TV - turn on (Wake-on-LAN)** lets Home Assistant switch the TV on. Without it the integration can only switch it off.
- The script **Spotify on TV** turns the TV on if needed and opens the Spotify app.

### 🎙️ Voice

Two Assist pipelines: English with the built-in agent, and Czech with Google AI as the fallback. Aliases exist in both languages for the balcony, its temperature and humidity, the weather, the TV and the Spotify script.

| Say | Get |
|---|---|
| "What's the weather outside?" | Current conditions |
| "What is the temperature outside?" | The balcony thermometer reading |
| "Jaká je teplota venku?" | The same, in Czech |
| "Turn on the TV" / "Zapni televizi" | The TV wakes up |
| "Turn on Spotify on TV" | The TV opens Spotify |

## 🍓 Hardware notes

Home Assistant OS runs on a **Raspberry Pi 3 Model B+ with 1 GB of memory**, and that is tight.

> [!WARNING]
> On 2026-12-19 the Pi ran out of memory twice while the Spotify integration was being added, and needed a power-cycle each time. The Spotify integration is not installed for that reason.

- Make one change at a time.
- Avoid opening the dashboard on several devices during installs.
- Watch the Memory tile in the Raspberry Pi section.

**Next step:** a move to a machine with 4 GB or more. It is a backup and restore: make a full backup, install Home Assistant OS on the new machine, restore during onboarding and move the Zigbee stick over.

---

<div align="center">
<sub>Built with Home Assistant, Mushroom and a slightly overworked Raspberry Pi.</sub>
</div>
