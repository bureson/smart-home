// Sun progress card: a bar from the last sun event to the next one, styled to sit next to
// Mushroom cards.
//
//   By day:   sunrise on the left, sunset on the right, the bar fills as the day goes by.
//   At night: the ends swap - sunset on the left, sunrise on the right - and the bar fills
//             through the night in the night colour, with a moon as the marker.
//
//   type: custom:sun-progress-card
//   entity: sun.sun            (optional)
//   sunrise_label: Sunrise     (optional)
//   sunset_label: Sunset       (optional)
//   color: amber               (optional: a Home Assistant colour name or any CSS colour)
//   night_color: blue          (optional, same format)
//
// sun.sun only knows the *next* sunrise and sunset. The event the bar starts from (today's
// sunrise by day, the last sunset at night) is taken as the next one minus a day, which is
// a minute or two off at most.
const DAY = 86400000;
const css = (c) => (/^[a-z-]+$/.test(c) ? `var(--${c}-color, ${c})` : c);

class SunProgressCard extends HTMLElement {
  setConfig(config) {
    this._config = { entity: "sun.sun", sunrise_label: "Sunrise", sunset_label: "Sunset", color: "amber", night_color: "blue", ...config };
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; height: 100%; }
        ha-card {
          --sun-color: ${css(this._config.color)};
          height: 100%; box-sizing: border-box; padding: 0 12px; min-height: 56px;
          display: flex; align-items: center; gap: 12px; cursor: pointer;
        }
        ha-card.night { --sun-color: ${css(this._config.night_color)}; }
        .end { display: flex; align-items: center; gap: 12px; min-width: 0; flex: none; max-width: 40%; }
        .end.right { flex-direction: row-reverse; text-align: right; }
        .shape {
          width: 36px; height: 36px; border-radius: 50%; flex: none;
          display: flex; align-items: center; justify-content: center;
          background: color-mix(in srgb, var(--sun-color) 20%, transparent);
          color: var(--sun-color); --mdc-icon-size: 20px;
          transition: background-color 0.3s, color 0.3s;
        }
        .text { min-width: 0; }
        .primary, .secondary { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .primary { font-size: 14px; font-weight: 500; line-height: 20px; letter-spacing: 0.1px; color: var(--primary-text-color); }
        .secondary { font-size: 12px; font-weight: 400; line-height: 16px; letter-spacing: 0.4px; color: var(--secondary-text-color); }
        .bar {
          flex: 1; min-width: 24px; height: 6px; border-radius: 3px; position: relative; margin: 0 6px;
          background: color-mix(in srgb, var(--sun-color) 20%, transparent);
        }
        .fill { position: absolute; inset: 0 auto 0 0; width: 0; border-radius: 3px; background: var(--sun-color); transition: width 0.5s; }
        .marker {
          position: absolute; top: 50%; left: 0; width: 20px; height: 20px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: var(--sun-color); color: rgba(0, 0, 0, 0.75); --mdc-icon-size: 14px;
          transform: translate(-50%, -50%); transition: left 0.5s;
          box-shadow: 0 0 6px color-mix(in srgb, var(--sun-color) 70%, transparent);
        }
        .marker ha-icon { display: flex; }
      </style>
      <ha-card>
        <div class="end">
          <div class="shape"><ha-icon id="left-icon"></ha-icon></div>
          <div class="text"><div class="primary" id="left-label"></div><div class="secondary" id="left-time"></div></div>
        </div>
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100">
          <div class="fill"></div>
          <div class="marker"><ha-icon id="marker-icon"></ha-icon></div>
        </div>
        <div class="end right">
          <div class="shape"><ha-icon id="right-icon"></ha-icon></div>
          <div class="text"><div class="primary" id="right-label"></div><div class="secondary" id="right-time"></div></div>
        </div>
      </ha-card>`;
    this.shadowRoot.querySelector("ha-card").addEventListener("click", () =>
      this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: this._config.entity }, bubbles: true, composed: true }))
    );
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  connectedCallback() {
    this._timer = setInterval(() => this._update(), 30000);
    this._update();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
  }

  _time(date) {
    if (isNaN(date)) return "–";
    const opts = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
    const tz = this._hass.config && this._hass.config.time_zone;
    try {
      return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: tz }).format(date);
    } catch (e) {
      return new Intl.DateTimeFormat("en-GB", opts).format(date);
    }
  }

  _update() {
    if (!this._hass || !this._config || !this.shadowRoot) return;
    const sun = this._hass.states[this._config.entity];
    const root = this.shadowRoot;
    const rising = new Date(sun ? sun.attributes.next_rising : NaN);
    const setting = new Date(sun ? sun.attributes.next_setting : NaN);
    const night = !!sun && sun.state === "below_horizon";

    const sunrise = { label: this._config.sunrise_label, icon: "mdi:weather-sunset-up" };
    const sunset = { label: this._config.sunset_label, icon: "mdi:weather-sunset-down" };
    // The bar runs from the last event (the next one of that kind minus a day) to the next one.
    const left = night ? { ...sunset, at: new Date(setting.getTime() - DAY) } : { ...sunrise, at: new Date(rising.getTime() - DAY) };
    const right = night ? { ...sunrise, at: rising } : { ...sunset, at: setting };

    for (const [side, end] of [["left", left], ["right", right]]) {
      root.getElementById(side + "-label").textContent = end.label;
      root.getElementById(side + "-time").textContent = this._time(end.at);
      root.getElementById(side + "-icon").setAttribute("icon", end.icon);
    }
    root.getElementById("marker-icon").setAttribute("icon", night ? "mdi:weather-night" : "mdi:white-balance-sunny");
    root.querySelector("ha-card").classList.toggle("night", night);

    let pct = ((Date.now() - left.at.getTime()) / (right.at.getTime() - left.at.getTime())) * 100;
    pct = isFinite(pct) ? Math.min(100, Math.max(0, pct)) : 0;
    root.querySelector(".bar").setAttribute("aria-valuenow", Math.round(pct));
    root.querySelector(".fill").style.width = pct + "%";
    root.querySelector(".marker").style.left = pct + "%";
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: 12, rows: 1, min_columns: 6 };
  }

  static getStubConfig() {
    return { entity: "sun.sun" };
  }
}

customElements.define("sun-progress-card", SunProgressCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "sun-progress-card",
  name: "Sun progress",
  description: "A bar from the last sunrise or sunset to the next one.",
});
