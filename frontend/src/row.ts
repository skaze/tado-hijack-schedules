// tado-hijack-heating-card: a compact two-line heating control for one Tado Hijack zone.
//
// Line 1: mode (Auto / Override / Off / Away) and room temperature, coloured on the same
//         feeling scale as the schedule card; valve demand; −/target/+ (sets a manual overlay).
// Line 2: the schedule setpoint now and until when; the override and when it ends, with a reset
//         button; a button that opens the room's schedule editor inline.
//
// Plain custom element (no Lit) so it stays small; it is bundled with the schedule card.

import { tempTextColour } from "./week.ts";
import { hhmm, isAway, parseTemp, sibling, type Hass, type State } from "./heat.ts";

export interface HeatingCardConfig {
  type: string;
  entity: string;
  name?: string;
  plan?: string;
  zone_mode?: string;
  demand?: string;
  resume?: string;
  presence?: string;
  sensor?: string;
  overlay?: "manual" | "next_block";
  manual_label?: string;
  step?: number;
  schedule?: boolean;
  schedule_card?: Record<string, unknown>;
}

const fmtT = (v: number | null | undefined): string =>
  v === null || v === undefined ? "–" : `${(Math.round(v * 10) / 10).toFixed(1)}°`;

const num = (v: unknown): number | null => {
  const n = parseFloat(String(v));
  return Number.isFinite(n) ? n : null;
};

const STYLE = `
  ha-card { padding: 8px 12px; }
  [hidden] { display: none !important; }
  .l1 { display: flex; align-items: center; gap: 8px; }
  .ico { --mdc-icon-size: 22px; color: var(--state-icon-color, var(--secondary-text-color)); flex: none; }
  .name { flex: 0 1 auto; min-width: 0; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .name b { font-weight: 500; }
  .cur { color: var(--secondary-text-color); margin-left: 6px; }
  .nm[hidden] + .cur { color: var(--primary-text-color); font-weight: 500; margin-left: 0; }
  .sp { flex: 1; }
  .ctl { display: flex; align-items: center; gap: 2px; flex: none; }
  .ctl button { width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--divider-color);
    background: none; color: var(--primary-text-color); font-size: 18px; line-height: 1; cursor: pointer; padding: 0; }
  .ctl button:active { background: var(--secondary-background-color); }
  .tgt { min-width: 48px; text-align: center; font-weight: 500; }
  .tgt.pending { color: var(--primary-color); }
  .tgt.ovr { color: var(--orange-color, #ff9800); }
  .l2 { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; margin-top: 4px;
    font-size: var(--ha-font-size-m, 14px); color: var(--secondary-text-color); }
  .chip { display: inline-flex; align-items: center; white-space: nowrap; }
  .chip ha-icon { --mdc-icon-size: 16px; margin-right: 3px; }
  .chip.ovr { color: var(--orange-color, #ff9800); }
  .chip.sch { cursor: pointer; }
  .chip .rst { --mdc-icon-size: 18px; margin: 0 0 0 6px; cursor: pointer; color: var(--primary-color); }
  .l1 .dem { flex: none; color: var(--secondary-text-color); font-size: var(--ha-font-size-m, 14px); }
  .tog { --mdc-icon-size: 20px; cursor: pointer; color: var(--primary-color); flex: none; }
  .sched { margin-top: 8px; }
  .err { color: var(--error-color); }
`;

const TEMPLATE = `
<style>${STYLE}</style>
<ha-card>
  <div class="l1">
    <ha-icon class="ico" icon="mdi:radiator"></ha-icon>
    <div class="name"><b class="nm"></b><span class="cur"></span></div>
    <span class="chip dem" title="Radiator valve demand"><ha-icon icon="mdi:valve"></ha-icon><span class="t"></span></span>
    <span class="sp"></span>
    <div class="ctl">
      <button class="dn" title="Lower" aria-label="Lower">−</button>
      <span class="tgt"></span>
      <button class="up" title="Raise" aria-label="Raise">+</button>
    </div>
  </div>
  <div class="l2">
    <span class="chip sch" title="Schedule now (tap to open the schedule)"><ha-icon icon="mdi:calendar-clock"></ha-icon><span class="t"></span></span>
    <span class="chip ovr" title="Override"><ha-icon icon="mdi:hand-back-right-outline"></ha-icon><span class="t"></span><ha-icon class="rst" icon="mdi:restore" title="Back to schedule"></ha-icon></span>
    <ha-icon class="tog" title="Schedule"></ha-icon>
  </div>
  <div class="sched" hidden></div>
</ha-card>`;

interface Model {
  ok: boolean;
  off: boolean;
  cur: number | null;
  target: number | null;
  min: number;
  max: number;
  override: boolean;
  term: string;
  expiry: unknown;
  demand: number | null;
  schedT: number | null;
  schedOff: boolean;
  schedEnd: string | null;
  away: boolean;
}

export class TadoHijackHeatingCard extends HTMLElement {
  private _c!: HeatingCardConfig;
  private _hass: Hass;
  private _root?: ShadowRoot;
  private _el: Record<string, HTMLElement> = {};
  private _pending: number | null = null;
  private _timer: number | null = null;
  private _sentAt = 0;
  private _open = false;
  private _child: (HTMLElement & { hass?: Hass }) | null = null;
  private _childLoading = false;

  static getStubConfig(hass: Hass): Partial<HeatingCardConfig> {
    const entity = Object.keys(hass?.states ?? {}).find((id) => id.startsWith("climate.")) ?? "climate.living_room";
    return { entity };
  }

  setConfig(config: HeatingCardConfig): void {
    if (!config?.entity) throw new Error("tado-hijack-heating-card: entity is required");
    this._c = { overlay: "manual", manual_label: "manual", step: 0.5, schedule: true, ...config };
    try {
      this._open = localStorage.getItem(`tado-hijack-heating-card:${config.entity}`) === "1";
    } catch {
      this._open = false;
    }
    this._child = null;
    if (this._el.sched) this._el.sched.innerHTML = "";
    if (this._root) this._render();
  }

  set hass(hass: Hass) {
    this._hass = hass;
    if (!this._root) this._build();
    this._render();
    if (this._child) this._child.hass = hass;
  }

  getCardSize(): number {
    return this._open ? 8 : 2;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  private _build(): void {
    this._root = this.attachShadow({ mode: "open" });
    this._root.innerHTML = TEMPLATE;
    const $ = (s: string) => this._root!.querySelector(s) as HTMLElement;
    this._el = {
      ico: $(".ico"), nm: $(".nm"), cur: $(".cur"), tgt: $(".tgt"), dem: $(".dem"), demT: $(".dem .t"),
      sch: $(".sch"), schT: $(".sch .t"), ovr: $(".ovr"), ovrT: $(".ovr .t"), rst: $(".rst"),
      tog: $(".tog"), sched: $(".sched"),
    };
    $(".name").addEventListener("click", () => this._moreInfo());
    $(".dn").addEventListener("click", () => this._nudge(-1));
    $(".up").addEventListener("click", () => this._nudge(1));
    this._el.rst.addEventListener("click", () => this._reset());
    this._el.tog.addEventListener("click", () => this._toggle());
    this._el.sch.addEventListener("click", () => {
      if (!this._el.tog.hidden) this._toggle();
    });
  }

  private _st(id?: string): State {
    return id && this._hass ? this._hass.states[id] : undefined;
  }

  private _ids() {
    const c = this._c;
    const h = this._hass;
    return {
      plan: c.plan ?? sibling(h, c.entity, "calendar", "_zone_plan"),
      zoneMode: c.zone_mode ?? sibling(h, c.entity, "sensor", "_zone_mode"),
      demand: c.demand ?? sibling(h, c.entity, "sensor", "_heating"),
      resume: c.resume ?? sibling(h, c.entity, "button", "_resume_schedule"),
    };
  }

  private _model(): Model {
    const ids = this._ids();
    const cl = this._st(this._c.entity);
    const zm = this._st(ids.zoneMode);
    const pl = this._st(ids.plan);
    const dm = this._st(ids.demand);
    const a = cl?.attributes ?? {};
    const sensor = this._st(this._c.sensor);
    const m: Model = {
      ok: !!cl && cl.state !== "unavailable",
      off: cl?.state === "off",
      cur: num(sensor ? sensor.state : a.current_temperature),
      target: num(a.temperature),
      min: num(a.min_temp) ?? 5,
      max: num(a.max_temp) ?? 25,
      override: false,
      term: String(zm?.attributes?.override_termination ?? "").toUpperCase(),
      expiry: null,
      demand: dm ? num(dm.state) : null,
      schedT: null,
      schedOff: false,
      schedEnd: null,
      away: isAway(this._st(this._c.presence)),
    };
    if (pl?.state === "on") {
      m.schedT = parseTemp(pl.attributes.message);
      m.schedEnd = hhmm(pl.attributes.end_time);
    } else if (pl?.state === "off") {
      m.schedOff = true;
      m.schedEnd = hhmm(pl.attributes.start_time);
    }
    for (const k of ["override_expiry", "expiry", "expires_at", "end_time", "overlay_end", "remaining"]) {
      const v = zm?.attributes?.[k];
      if (v !== undefined && v !== null) {
        m.expiry = v;
        break;
      }
    }
    const mode = zm?.state;
    m.override = !!mode && !["schedule", "auto", "unknown", "unavailable"].includes(mode);
    return m;
  }

  private _render(): void {
    if (!this._root || !this._c || !this._hass) return;
    const e = this._el;
    const m = this._model();
    const colour = tempTextColour(m.cur);

    const label = this._c.name ?? (m.override ? "Override" : m.away ? "Away" : m.off ? "Off" : "Auto");
    e.nm.textContent = label;
    e.nm.hidden = !label;
    e.cur.textContent = m.cur !== null ? ` ${fmtT(m.cur)}` : "";
    for (const el of [e.nm, e.cur, e.ico]) el.style.color = colour ?? "";

    if (m.demand !== null) {
      e.demT.textContent = `${Math.round(Math.max(0, Math.min(100, m.demand)))}%`;
      e.dem.hidden = false;
    } else e.dem.hidden = true;

    if (this._pending !== null && !this._timer && m.target !== null && Math.abs(m.target - this._pending) < 0.05) this._pending = null;
    if (this._pending !== null && this._sentAt && Date.now() - this._sentAt > 30000) this._pending = null;
    const shown = this._pending ?? (m.off ? null : m.target);
    e.tgt.textContent = !m.ok ? "n/a" : shown === null ? "Off" : fmtT(shown);
    e.tgt.className = "tgt" + (this._pending !== null ? " pending" : m.override ? " ovr" : "");

    const plan = this._ids().plan;
    e.sch.hidden = !plan;
    if (m.schedT !== null) e.schT.textContent = `${fmtT(m.schedT)}${m.schedEnd ? ` → ${m.schedEnd}` : ""}`;
    else if (m.schedOff) e.schT.textContent = `Off${m.schedEnd ? ` → ${m.schedEnd}` : ""}`;
    else e.schT.textContent = "–";
    e.sch.style.color = tempTextColour(m.schedT) ?? "";

    if (m.override) {
      let until = "";
      if (m.term === "MANUAL") until = this._c.manual_label ?? "";
      else if (m.term === "NEXT_TIME_BLOCK") until = m.schedEnd ? `→ ${m.schedEnd}` : "→ next block";
      else if (m.term === "TIMER") until = m.expiry ? `→ ${hhmm(m.expiry) ?? m.expiry}` : "timer";
      else if (m.term === "PRESENCE") until = "till presence changes";
      else if (m.term) until = m.term.toLowerCase();
      e.ovrT.textContent = `${m.off ? "Off" : fmtT(m.target)}${until ? ` ${until}` : ""}`;
      e.ovr.hidden = false;
      e.rst.hidden = !this._st(this._ids().resume);
    } else e.ovr.hidden = true;

    const hasSchedule = this._c.schedule !== false && (!!this._c.schedule_card || !!customElements.get("tado-hijack-schedule-card"));
    e.tog.hidden = !hasSchedule;
    e.sched.hidden = !(hasSchedule && this._open);
    if (hasSchedule) {
      e.tog.setAttribute("icon", this._open ? "mdi:chevron-up" : "mdi:calendar-edit");
      if (this._open) void this._ensureChild();
    }
  }

  private _nudge(dir: number): void {
    const m = this._model();
    if (!m.ok) return;
    const base = this._pending ?? (!m.off && m.target !== null ? m.target : m.schedT ?? 18);
    const step = num(this._c.step) || 0.5;
    let v = Math.round((base + dir * step) / step) * step;
    v = Math.max(m.min, Math.min(m.max, v));
    this._pending = Math.round(v * 10) / 10;
    this._sentAt = 0;
    this._render();
    if (this._timer) clearTimeout(this._timer);
    this._timer = window.setTimeout(() => this._send(), 1500);
  }

  private _send(): void {
    this._timer = null;
    if (this._pending === null || !this._hass) return;
    this._sentAt = Date.now();
    this._hass
      .callService("tado_hijack", "set_mode", {
        entity_id: this._c.entity,
        hvac_mode: "heat",
        temperature: this._pending,
        overlay: this._c.overlay,
        refresh_after: false,
      })
      .catch((err: Error) => {
        this._pending = null;
        this._render();
        this._toast(`Heating change failed: ${err?.message ?? err}`);
      });
  }

  private _reset(): void {
    const resume = this._ids().resume;
    if (!this._hass || !resume) return;
    this._pending = null;
    if (this._timer) clearTimeout(this._timer);
    this._timer = null;
    this._hass
      .callService("button", "press", { entity_id: resume })
      .catch((err: Error) => this._toast(`Reset failed: ${err?.message ?? err}`));
  }

  private _toggle(): void {
    this._open = !this._open;
    try {
      localStorage.setItem(`tado-hijack-heating-card:${this._c.entity}`, this._open ? "1" : "0");
    } catch {
      /* storage unavailable */
    }
    this._render();
  }

  private async _ensureChild(): Promise<void> {
    if (this._child || this._childLoading) return;
    this._childLoading = true;
    const config = this._c.schedule_card ?? {
      type: "custom:tado-hijack-schedule-card",
      zones: [this._c.entity],
      ...(this._c.sensor ? { sensors: { [this._c.entity]: this._c.sensor } } : {}),
    };
    try {
      const helpers = await (window as any).loadCardHelpers(); // eslint-disable-line @typescript-eslint/no-explicit-any
      const el = helpers.createCardElement(config);
      el.hass = this._hass;
      this._el.sched.innerHTML = "";
      this._el.sched.appendChild(el);
      this._child = el;
    } catch (err) {
      const div = document.createElement("div");
      div.className = "err";
      div.textContent = `Schedule card failed to load: ${(err as Error)?.message ?? err}`;
      this._el.sched.replaceChildren(div);
    } finally {
      this._childLoading = false;
    }
  }

  private _moreInfo(): void {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: this._c.entity }, bubbles: true, composed: true }));
  }

  private _toast(message: string): void {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("tado-hijack-heating-card")) {
  customElements.define("tado-hijack-heating-card", TadoHijackHeatingCard);
  const w = window as any; // eslint-disable-line @typescript-eslint/no-explicit-any
  w.customCards = w.customCards || [];
  w.customCards.push({
    type: "tado-hijack-heating-card",
    name: "Tado Hijack heating",
    description: "Two-line heating control for one zone: mode, temperature, valve, −/+, schedule and override, reset, schedule editor.",
  });
}
