import { LitElement, css, html, nothing, svg, type PropertyValues, type TemplateResult } from "lit";

import {
  DAYS,
  DAY_MINUTES,
  DAY_SHORT,
  LAYOUTS,
  LAYOUT_LABEL,
  bestLayout,
  changedDays,
  cloneWeek,
  daysEqual,
  estimateWarmUps,
  fmt,
  fmtDuration,
  heightFor,
  groupLabel,
  expandToGroups,
  groupOf,
  layoutFits,
  layoutGroups,
  mergeNext,
  moveBoundary,
  normaliseDay,
  setDays,
  setTemp,
  splitBlock,
  stepTemp,
  tempFromHeight,
  tempColour,
  tempInk,
  type Block,
  type DayName,
  type Layout,
  type WarmUp,
  type Week,
} from "./week.ts";
import {
  currentTempAttr,
  heatingSpans,
  lastDateFor,
  numberState,
  recordDay,
  scheduleMismatchMinutes,
  toPoints,
  toSetpoints,
  zonedMidnight,
  type HistoryRow,
  type Point,
  type YMD,
} from "./history.ts";

const DOMAIN = "tado_hijack_schedules";
const VERSION = "0.6.0";

interface Zone {
  climate: string;
  name: string;
  zone_id: string;
  helper: string;
  status: string;
  message: string | null;
  timetable: string | null;
  week: Week | null;
  tado_week: Week | null;
  min_temp: number;
  max_temp: number;
  step: number;
  layout: Layout;
  layout_saved: boolean;
  away_entity: string | null;
  away_temperature: number | null;
  early_start: EarlyStart | null;
  heating_power: string | null;
  // From an integration without named schedules, these are missing.
  schedule?: string; // the schedule the room is on
  schedules?: Record<string, Week | null>; // null: As Normal
  // Filled in for the schedule being viewed.
  live?: boolean; // the room is running what is shown
  asNormal?: boolean; // the room follows Normal here
}

/** A named house schedule. */
interface ScheduleName {
  id: string;
  name: string;
}
interface ScheduleUse {
  schedule: string;
  until: string | null;
}
interface House {
  list: ScheduleName[];
  active: string;
  until: string | null;
  exceptions: Record<string, ScheduleUse>;
  planned: (ScheduleUse & { start: string }) | null;
  switching: string | null;
}

const NORMAL = "normal";
/** The Away tab: Tado's away temperatures, beside the schedules. */
const AWAY = "away";
/** How far back a day can be recorded from; Home Assistant keeps 10 by default. */
const RECORD_DAYS = 9;

type HousePanel = "new" | "use" | "record" | "edit";
type UseWhen = "open" | "until" | "dates";

/** The open house panel's fields. */
interface Form {
  name: string;
  source: string;
  shift: number;
  rooms: string[];
  everyDay: boolean;
  scope: string; // "" is the whole house
  when: UseWhen;
  first: string;
  last: string;
  date: string;
  days: DayName[];
  sure: boolean; // delete pressed once
}

/** What happened in a room on one date, for the Actual overlay. */
interface Actual {
  key: string; // climate|date
  date: YMD;
  temps: Point[];
  spans: [number, number, number][]; // radiator calling: start, end, power %
  setpoints: [number, number | null][]; // what the thermostat was set to
  fetched: number; // ms
  error?: string;
}

const OVERLAY_KEY = "tado-hijack-schedule-card.actual";
const HOUSE_LAYOUT_KEY = "tado-hijack-schedule-card.overview-days";
const WEEK_VIEW_KEY = "tado-hijack-schedule-card.whole-week";
const ACTUAL_REFRESH_MS = 5 * 60_000;

interface EarlyStart {
  entity: string;
  on: boolean | null;
  rate: number; // learned heat-up rate, °C per hour
  samples: number;
  observed: { date: string; block: number; start: number; target: number }[];
}

/** A named temperature preset from the integration's options; null is off. */
interface Preset {
  name: string;
  temperature: number | null;
}

const DEFAULT_PRESETS: Preset[] = [
  { name: "Off", temperature: null },
  { name: "Setback", temperature: 13 },
  { name: "Eco", temperature: 16 },
  { name: "Comfort", temperature: 19 },
  { name: "Warm", temperature: 21 },
];

/** Unsaved edits for one room; a missing field is unchanged. */
interface Draft {
  week?: Week;
  layout?: Layout;
  away?: number; // 0 = frost protection
  early?: boolean;
  normal?: boolean; // true: put back to As Normal; false: own times
}

interface Changes {
  days: DayName[];
  layout: boolean;
  away: boolean;
  early: boolean;
  mode: "normal" | "own" | null;
}

/** Tado's lowest away temperature; below it the only option is frost protection (0). */
const AWAY_MIN = 5;
const AWAY_MAX = 25;

interface CardConfig {
  type: string;
  title?: string;
  zones?: string[];
  sensors?: Record<string, string>;
  min_temp?: number;
  max_temp?: number;
  quick_temps?: number[];
}

interface Hass {
  states: Record<string, { state: string; attributes: Record<string, unknown> }>;
  config: { time_zone: string };
  user?: { is_admin: boolean };
  connection: {
    subscribeMessage<T>(cb: (msg: T) => void, msg: Record<string, unknown>): Promise<() => void>;
  };
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
}

const STATUS_LABEL: Record<string, string> = {
  in_sync: "In sync with Tado",
  pending: "Waiting to send",
  pushing: "Sending to Tado",
  conflict: "Conflict",
  error: "Error",
  waiting_for_tado: "Waiting for Tado plan",
};

function nowIn(timeZone: string): { day: DayName; minute: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    day: get("weekday").toLowerCase() as DayName,
    minute: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

/** Pixels a duration label needs on the dimension line, arrowheads included. */
function durationWidth(minutes: number): number {
  return fmtDuration(minutes).length * 6 + 18;
}

class TadoHijackScheduleCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _zones: { state: true },
    _day: { state: true },
    _room: { state: true },
    _selected: { state: true },
    _draftsBy: { state: true },
    _house: { state: true },
    _view: { state: true },
    _panel: { state: true },
    _form: { state: true },
    _busy: { state: true },
    _notice: { state: true },
    _copyTo: { state: true },
    _copyOpen: { state: true },
    _copyDays: { state: true },
    _copyRooms: { state: true },
    _copyScope: { state: true },
    _saving: { state: true },
    _error: { state: true },
    _now: { state: true },
    _active: { state: true },
    _editorWidth: { state: true },
    _presets: { state: true },
    _layoutNow: { state: true },
    _overlay: { state: true },
    _houseLayout: { state: true },
    _weekView: { state: true },
    _weekOpen: { state: true },
    _actual: { state: true },
  };

  hass?: Hass;
  private _config!: CardConfig;
  private _zones: Zone[] = [];
  private _day: DayName = "monday";
  private _room: string | null = null;
  private _selected: number | null = null;
  /** Unsaved edits by schedule, then room. */
  private _draftsBy: Record<string, Record<string, Draft>> = {};
  /** Zones as sent; `_zones` is these seen through the schedule being viewed. */
  private _raw: Zone[] = [];
  private _house: House | null = null;
  private _presence: string | null = null;
  /** Schedule tab chosen here; null follows whatever is on. */
  private _view: string | null = null;
  private _panel: HousePanel | null = null;
  private _form!: Form;
  private _busy = false;
  private _notice: string | null = null;
  /** Schedule the Copy panel writes to; null is the one shown. */
  private _copyTo: string | null = null;
  private _copyOpen = false;
  private _copyDays: DayName[] = [];
  private _copyRooms: string[] = [];
  private _copyScope: "group" | "week" = "group";
  private _saving = false;
  private _error: string | null = null;
  private _now = 0;
  private _unsub?: Promise<() => void>;
  private _timer?: number;
  private _drag: { index: number; el: HTMLElement } | null = null;
  /** Block whose top edge is being dragged to change its temperature. */
  private _tempDrag: { index: number; el: HTMLElement } | null = null;
  private _presets: Preset[] = DEFAULT_PRESETS;
  /** Day groupings chosen here, shown at once while the server catches up. */
  private _layoutNow: Record<string, Layout> = {};
  /** Boundary being dragged or keyboard-focused: shows the live time readout. */
  private _active: number | null = null;
  private _editorWidth = 0;
  private _resize?: ResizeObserver;
  /** Actual overlay on/off, remembered per browser. */
  private _overlay = (() => {
    try {
      return localStorage.getItem(OVERLAY_KEY) === "1";
    } catch {
      return false;
    }
  })();
  private _actual: Actual | null = null;
  /** Whole-week overview: each room's own day groups as stacked lanes. */
  private _weekView = (() => {
    try {
      return localStorage.getItem(WEEK_VIEW_KEY) === "1";
    } catch {
      return false;
    }
  })();
  /** In the whole-week view, whether the selected day's editor is open. */
  private _weekOpen = true;
  /** Overview day grouping chosen in this browser; null follows the rooms. */
  private _houseLayout: Layout | null = (() => {
    try {
      const v = localStorage.getItem(HOUSE_LAYOUT_KEY);
      return LAYOUTS.includes(v as Layout) ? (v as Layout) : null;
    } catch {
      return null;
    }
  })();
  private _actualLoading: string | null = null;
  private _scrollToRoom = false;
  private _dayInit = false;

  static getStubConfig(): CardConfig {
    return { type: "custom:tado-hijack-schedule-card", title: "Heating schedule" };
  }

  setConfig(config: CardConfig): void {
    this._config = { min_temp: 12, max_temp: 22, quick_temps: [16, 18, 19, 20, 21], ...config };
  }

  getCardSize(): number {
    return 2 + Math.ceil(this._zones.length / 2);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._timer = window.setInterval(() => (this._now = Date.now()), 60_000);
    if (this.hass) this._subscribe();
  }

  private _toggleOverlay(): void {
    this._overlay = !this._overlay;
    try {
      localStorage.setItem(OVERLAY_KEY, this._overlay ? "1" : "0");
    } catch {
      /* private mode: just don't remember it */
    }
  }

  /** Which room and date the overlay should be showing now. */
  private _actualKey(zone: Zone): string {
    const d = lastDateFor(this._day, this.hass?.config.time_zone ?? "UTC");
    return `${zone.climate}|${d.y}-${d.m}-${d.d}`;
  }

  /** Fetch what happened on the most recent date for the selected day, if needed. */
  private async _loadActual(zone: Zone): Promise<void> {
    if (!this.hass) return;
    const tz = this.hass.config.time_zone;
    const date = lastDateFor(this._day, tz);
    const key = this._actualKey(zone);
    const today = nowIn(tz).day === this._day;
    const fresh =
      this._actual?.key === key && (!today || Date.now() - this._actual.fetched < ACTUAL_REFRESH_MS);
    if (fresh || this._actualLoading === key) return;
    this._actualLoading = key;
    const start = zonedMidnight(date, tz);
    const endMinute = today ? nowIn(tz).minute : DAY_MINUTES;
    const tempEntity = this._config.sensors?.[zone.climate] ?? zone.climate;
    const ids = [tempEntity, zone.climate, zone.heating_power].filter(
      (id, i, all): id is string => !!id && all.indexOf(id) === i,
    );
    try {
      const res = await this.hass.callWS<Record<string, HistoryRow[]>>({
        type: "history/history_during_period",
        start_time: new Date(start * 1000).toISOString(),
        end_time: new Date((start + endMinute * 60) * 1000).toISOString(),
        entity_ids: ids,
        minimal_response: false,
        no_attributes: false,
        significant_changes_only: false,
      });
      const temps = toPoints(
        res[tempEntity] ?? [],
        start,
        endMinute,
        tempEntity === zone.climate ? currentTempAttr : numberState,
      );
      // Radiator calling: the heating power sensor, else the climate's hvac_action.
      const power = zone.heating_power
        ? toPoints(res[zone.heating_power] ?? [], start, endMinute, numberState)
        : toPoints(res[zone.climate] ?? [], start, endMinute, (r) =>
            r.a?.hvac_action === undefined ? null : r.a.hvac_action === "heating" ? 100 : 0,
          );
      const setpoints = toSetpoints(res[zone.climate] ?? [], start, endMinute);
      this._actual = { key, date, temps, spans: heatingSpans(power), setpoints, fetched: Date.now() };
    } catch (err) {
      this._actual = {
        key, date, temps: [], spans: [], setpoints: [], fetched: Date.now(),
        error: `Couldn't load history: ${(err as { message?: string })?.message ?? err}`,
      };
    } finally {
      this._actualLoading = null;
    }
  }

  protected updated(): void {
    if (this._scrollToRoom) {
      this._scrollToRoom = false;
      this.renderRoot.querySelector(".inline")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    if (this._overlay && this._room) {
      const zone = this._zone(this._room);
      if (zone) void this._loadActual(zone);
    }
    const editor = this.renderRoot.querySelector(".editor");
    if (!editor) return;
    this._resize ??= new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      if (w && w !== this._editorWidth) this._editorWidth = w;
    });
    this._resize.observe(editor);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize?.disconnect();
    this._resize = undefined;
    window.clearInterval(this._timer);
    this._unsub?.then((u) => u()).catch(() => undefined);
    this._unsub = undefined;
  }

  protected willUpdate(changed: PropertyValues): void {
    const single = this._single;
    if (single && this._room !== single) this._room = single;
    if (changed.has("hass") && this.hass) {
      if (!this._dayInit) {
        this._day = nowIn(this.hass.config.time_zone).day;
        this._dayInit = true;
      }
      this._subscribe();
    }
  }

  private _subscribe(): void {
    if (!this.hass || this._unsub) return;
    this._unsub = this.hass.connection.subscribeMessage<{
      zones: Zone[]; presets?: Preset[]; schedules?: House | null; presence?: string | null;
    }>(
      (msg) => {
        this._raw = msg.zones;
        this._house = msg.schedules ?? null;
        this._presence = msg.presence ?? null;
        if (this._view && this._view !== AWAY && !this._house?.list.some((x) => x.id === this._view)) {
          this._view = null; // deleted elsewhere
          this._panel = null;
        }
        this._zones = this._zonesFor(this._viewId);
        if (msg.presets?.length) this._presets = msg.presets;
      },
      { type: `${DOMAIN}/subscribe` },
    );
    this._unsub.catch((err) => {
      this._error = `Can't load schedules: ${err?.message ?? err}`;
      this._unsub = undefined;
    });
  }

  // ----- schedules ------------------------------------------------------------

  /** The schedule tab being shown: the one chosen, else the one that is on. */
  private get _viewId(): string {
    if (this._view) return this._view;
    const room = this._single && this._raw.find((z) => z.climate === this._single);
    return (room && room.schedule) || this._house?.active || NORMAL;
  }

  private get _drafts(): Record<string, Draft> {
    return this._draftsBy[this._viewId] ?? {};
  }

  private set _drafts(drafts: Record<string, Draft>) {
    this._draftsBy = { ...this._draftsBy, [this._viewId]: drafts };
  }

  /** Every room as it is in one schedule. */
  private _zonesFor(view: string): Zone[] {
    return this._raw.map((z) => {
      if (!z.schedules || view === AWAY) return { ...z, live: true, asNormal: false };
      const live = z.schedule === view;
      const own = z.schedules[view] ?? null;
      const asNormal = view !== NORMAL && !own;
      if (live) return { ...z, live, asNormal };
      const week = own ?? z.schedules[NORMAL] ?? null;
      // The remembered day grouping, unless this week doesn't fit it.
      const layout = week && !layoutFits(week, z.layout) ? bestLayout(week) : z.layout;
      return { ...z, week, layout, live, asNormal, status: "in_sync", message: null };
    });
  }

  private _setView(id: string | null): void {
    this._view = id;
    this._zones = this._zonesFor(this._viewId);
    this._layoutNow = {};
    this._selected = null;
    this._active = null;
    this._panel = null;
    this._notice = null;
    this._closeCopy();
    if (id === AWAY && !this._single) this._room = null;
  }

  private _nameOf(id: string): string {
    return id === AWAY ? "Away" : (this._house?.list.find((x) => x.id === id)?.name ?? "Normal");
  }

  private _normalWeek(zone: Zone): Week | null {
    return zone.schedules?.[NORMAL] ?? null;
  }

  /** Saving this room's changes sends something to Tado. */
  private _sends(zone: Zone): boolean {
    const c = this._changes(zone);
    if (c.away || c.early || zone.live) return true;
    const follows = zone.schedule !== undefined && zone.schedules?.[zone.schedule] === null;
    return this._viewId === NORMAL && follows && c.days.length > 0;
  }

  /** Today's date in Home Assistant's time zone, `offset` days on (YYYY-MM-DD). */
  private _isoDay(offset = 0): string {
    const tz = this.hass?.config.time_zone ?? "UTC";
    const { y, m, d } = lastDateFor(nowIn(tz).day, tz);
    return new Date(Date.UTC(y, m - 1, d + offset)).toISOString().slice(0, 10);
  }

  private _dayText(date: Date, timeZone: string): string {
    return new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short", timeZone }).format(date);
  }

  /** The last full day before a schedule ends (`until` is the midnight after it). */
  private _lastDay(until: string): string {
    return this._dayText(new Date(Date.parse(until) - 1000), this.hass?.config.time_zone ?? "UTC");
  }

  private _openPanel(panel: HousePanel): void {
    if (this._panel === panel) {
      this._panel = null;
      return;
    }
    const all = this._visible.map((z) => z.climate);
    const { day } = nowIn(this.hass?.config.time_zone ?? "UTC");
    this._form = {
      name: panel === "edit" ? this._nameOf(this._viewId) : "",
      source: this._viewId === AWAY ? NORMAL : this._viewId,
      shift: 0,
      rooms: all,
      everyDay: false,
      scope: this._single ?? "",
      when: "open",
      first: this._isoDay(1),
      last: this._isoDay(panel === "use" ? 1 : 0),
      date: this._isoDay(),
      days: groupOf("three_day", day),
      sure: false,
    };
    this._notice = null;
    this._panel = panel;
  }

  private _set(patch: Partial<Form>): void {
    this._form = { ...this._form, ...patch };
  }

  /** Send a schedule command; errors show in the card. */
  private async _command<T>(command: string, msg: Record<string, unknown> = {}): Promise<T | null> {
    if (!this.hass) return null;
    this._busy = true;
    this._error = null;
    try {
      return await this.hass.callWS<T>({ type: `${DOMAIN}/schedule/${command}`, ...msg });
    } catch (err) {
      this._error = (err as { message?: string })?.message ?? String(err);
      return null;
    } finally {
      this._busy = false;
    }
  }

  private async _create(): Promise<void> {
    const f = this._form;
    const made = await this._command<{ id: string }>("create", {
      name: f.name,
      source: f.source,
      ...(f.shift ? { shift: f.shift, shift_rooms: f.rooms } : {}),
      ...(f.everyDay ? { every_day: "saturday" } : {}),
    });
    if (made) this._setView(made.id);
  }

  private async _use(schedule: string, climate?: string, form?: Form): Promise<void> {
    const planned = form?.when === "dates" && !climate;
    const done = await this._command("use", {
      schedule,
      ...(climate ? { climate } : {}),
      ...(form && form.when !== "open" ? { until: form.last } : {}),
      ...(planned ? { start: form.first } : {}),
    });
    if (!done) return;
    if (planned) this._panel = null;
    else if (climate && !this._single) this._panel = null;
    else this._setView(null); // follow what is on now
  }

  /** Rooms this schedule would change if it were turned on in `scope`. */
  private _wouldChange(id: string, scope: string): Zone[] {
    return this._raw.filter((z) => {
      if (scope && z.climate !== scope) return false;
      const next = z.schedules?.[id] ?? this._normalWeek(z);
      return !!next && !!z.week && changedDays(z.week, next).length > 0;
    });
  }

  /**
   * Read what the chosen rooms were set to on a day and put it in this schedule
   * as unsaved changes, to look over before saving.
   */
  private async _record(): Promise<void> {
    if (!this.hass) return;
    const f = this._form;
    const tz = this.hass.config.time_zone;
    const [y, m, d] = f.date.split("-").map(Number);
    const start = zonedMidnight({ y, m, d }, tz);
    const today = f.date === this._isoDay();
    const endMinute = today ? nowIn(tz).minute : DAY_MINUTES;
    const weekday = DAYS[(new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7];
    this._busy = true;
    this._error = null;
    this._notice = null;
    try {
      const res = await this.hass.callWS<Record<string, HistoryRow[]>>({
        type: "history/history_during_period",
        start_time: new Date(start * 1000).toISOString(),
        end_time: new Date((start + endMinute * 60) * 1000).toISOString(),
        entity_ids: [...f.rooms, ...(this._presence ? [this._presence] : [])],
        minimal_response: false,
        no_attributes: false,
        significant_changes_only: false,
      });
      const home = this._presence
        ? toPoints(res[this._presence] ?? [], start, endMinute, (r) => (r.s === "off" ? 0 : r.s === "on" ? 1 : null))
        : [];
      const changed: string[] = [];
      const missing: string[] = [];
      for (const climate of f.rooms) {
        const zone = this._zone(climate);
        const week = zone && this._week(zone);
        if (!zone || !week) continue;
        const setpoints = toSetpoints(res[climate] ?? [], start, endMinute);
        if (!setpoints.length) {
          missing.push(zone.name);
          continue;
        }
        const ran = this._raw.find((z) => z.climate === climate)?.week?.[weekday] ?? null;
        const day = recordDay(setpoints, endMinute, home, week[f.days[0]], ran, this._earlySaved(zone) ?? false);
        const next = setDays(week, f.days, day);
        if (!changedDays(week, next).length) continue;
        this._patch(climate, { week: next, normal: false });
        changed.push(zone.name);
      }
      const name = this._nameOf(this._viewId);
      this._notice = [
        changed.length
          ? `Recorded into ${name}: ${changed.join(", ")}. Look it over, then save.`
          : `Nothing that day differed from ${name}.`,
        missing.length ? `No history for ${missing.join(", ")}.` : "",
      ].join(" ").trim();
      if (changed.length) {
        this._day = f.days[0];
        this._panel = null;
      }
    } catch (err) {
      this._error = `Couldn't load history: ${(err as { message?: string })?.message ?? err}`;
    } finally {
      this._busy = false;
    }
  }

  // ----- data -----------------------------------------------------------------

  /** The one room this card is limited to, if `zones` names exactly one. */
  private get _single(): string | null {
    const only = this._config?.zones;
    return only?.length === 1 ? only[0] : null;
  }

  private get _visible(): Zone[] {
    const only = this._config.zones;
    return only ? this._zones.filter((z) => only.includes(z.climate)) : this._zones;
  }

  private _zone(climate: string): Zone | undefined {
    return this._zones.find((z) => z.climate === climate);
  }

  private _week(zone: Zone): Week | null {
    const draft = this._drafts[zone.climate];
    return draft?.normal ? this._normalWeek(zone) : (draft?.week ?? zone.week);
  }

  private _layout(zone: Zone): Layout {
    return (
      this._drafts[zone.climate]?.layout ?? this._layoutNow[zone.climate] ?? zone.layout ?? "seven_day"
    );
  }

  /**
   * Away temperature as Tado has it now, from the live Hijack entity. 0 means
   * not set, which Tado treats as frost protection. null means Tado hasn't
   * reported it (entity unavailable): shown as such and never overwritten.
   */
  private _awaySaved(zone: Zone): number | null {
    if (!zone.away_entity) return null;
    const st = this.hass?.states[zone.away_entity];
    if (!st) return zone.away_temperature;
    const v = Number(st.state);
    return st.state !== "" && Number.isFinite(v) ? v : null;
  }

  /** Tado's Early Start setting now (live switch first); null if not reported. */
  private _earlySaved(zone: Zone): boolean | null {
    const es = zone.early_start;
    if (!es) return null;
    const st = this.hass?.states[es.entity];
    if (st) return st.state === "on" ? true : st.state === "off" ? false : null;
    return es.on;
  }

  private _earlyOn(zone: Zone): boolean {
    return this._drafts[zone.climate]?.early ?? this._earlySaved(zone) ?? false;
  }

  /**
   * Warm-ups to draw for a day when Early Start is on: estimates from the
   * learned rate, replaced by what Tado was really seen doing on that weekday
   * in the last week when the block still matches.
   */
  private _warmUps(zone: Zone, dayName: DayName, day: Block[]): WarmUp[] {
    const es = zone.early_start;
    if (!es || !this._earlyOn(zone)) return [];
    const room = this._currentTemp(zone);
    const est = estimateWarmUps(day, es.rate, room ?? Math.max(...day.map((b) => b[2] ?? 0)) - 3);
    const weekday = (iso: string) => {
      const [y, m, d] = iso.split("-").map(Number);
      return DAYS[(new Date(y, m - 1, d).getDay() + 6) % 7];
    };
    const recent = [...es.observed].sort((a, b) => b.date.localeCompare(a.date));
    return est.map((w) => {
      const o = recent.find((x) => weekday(x.date) === dayName && x.block === w.block && x.target === w.target);
      return o ? { ...w, from: o.start, seen: true } : w;
    });
  }

  private _away(zone: Zone): number | null {
    return this._drafts[zone.climate]?.away ?? this._awaySaved(zone);
  }

  private _changes(zone: Zone): Changes {
    const d = this._drafts[zone.climate];
    return {
      days: d?.week && !d.normal ? changedDays(zone.week, d.week) : [],
      layout: d?.layout !== undefined && d.layout !== zone.layout,
      away: d?.away !== undefined && d.away !== this._awaySaved(zone),
      early: d?.early !== undefined && d.early !== this._earlySaved(zone),
      mode: d?.normal === undefined || d.normal === !!zone.asNormal ? null : d.normal ? "normal" : "own",
    };
  }

  private _dirty(zone: Zone): boolean {
    const c = this._changes(zone);
    return c.days.length > 0 || c.layout || c.away || c.early || (c.mode !== null && this._viewId !== NORMAL);
  }

  private _patch(climate: string, patch: Draft): void {
    this._drafts = { ...this._drafts, [climate]: { ...this._drafts[climate], ...patch } };
  }

  /** Days the room editor is editing: the selected day's group in the room's layout. */
  private _group(zone: Zone): DayName[] {
    return groupOf(this._layout(zone), this._day);
  }

  /** Room editor edit: the blocks go to every day of the selected group. */
  private _editGroup(zone: Zone, blocks: Block[]): void {
    const week = this._week(zone);
    if (!week) return;
    this._patch(zone.climate, { week: setDays(week, this._group(zone), blocks), normal: false });
  }

  /**
   * Switch the room's editing grouping. This never changes the schedule: if
   * the days in a group differ, the editor says so, and only an edit made
   * afterwards applies to the whole group.
   */
  private _setLayout(zone: Zone, layout: Layout): void {
    if (!this._week(zone)) return;
    // A viewing preference, not a heating change: it takes effect at once and
    // is remembered for the room straight away, with nothing to save.
    this._layoutNow = { ...this._layoutNow, [zone.climate]: layout };
    this._weekOpen = true;
    const draft = this._drafts[zone.climate];
    if (draft?.layout !== undefined) {
      const { layout: _old, ...rest } = draft;
      this._drafts = { ...this._drafts, [zone.climate]: rest };
    }
    this._selected = null;
    if (this._isAdmin && this.hass) {
      this.hass
        .callWS({ type: `${DOMAIN}/save`, climate: zone.climate, layout })
        .catch((err) => (this._error = `Couldn't remember the day grouping: ${(err as { message?: string })?.message ?? err}`));
    }
  }

  private _setAway(zone: Zone, value: number): void {
    this._patch(zone.climate, { away: Math.round(value * 10) / 10 });
  }

  private _currentTemp(zone: Zone): number | null {
    const sensor = this._config.sensors?.[zone.climate];
    const st = sensor ? this.hass?.states[sensor] : this.hass?.states[zone.climate];
    if (!st) return null;
    const v = sensor ? Number(st.state) : Number(st.attributes.current_temperature);
    return Number.isFinite(v) ? v : null;
  }

  private get _isAdmin(): boolean {
    return this.hass?.user?.is_admin ?? false;
  }

  // ----- actions --------------------------------------------------------------

  /** Save every room with unsaved changes, or just `only` when given. */
  private async _save(only?: Zone): Promise<void> {
    if (!this.hass) return;
    const view = this._viewId;
    const dirty = (only ? [only] : this._zones).filter((z) => this._dirty(z));
    this._saving = true;
    this._error = null;
    try {
      for (const zone of dirty) {
        const draft = this._drafts[zone.climate];
        const changes = this._changes(zone);
        const msg: Record<string, unknown> = { type: `${DOMAIN}/save`, climate: zone.climate };
        if (changes.layout) msg.layout = draft.layout;
        if (changes.away) msg.away_temperature = draft.away;
        if (changes.early) msg.early_start = draft.early;
        const week = this._week(zone);
        if (changes.mode === "normal") msg.week = null;
        else if (week && (changes.days.length || changes.mode)) {
          const clean = {} as Week;
          for (const d of DAYS) clean[d] = normaliseDay(week[d]);
          msg.week = clean;
        }
        if ("week" in msg && this._house) msg.schedule = view;
        await this.hass.callWS(msg);
        const { [zone.climate]: _done, ...rest } = this._draftsBy[view] ?? {};
        this._draftsBy = { ...this._draftsBy, [view]: rest };
      }
    } catch (err) {
      this._error = (err as { message?: string })?.message ?? String(err);
    } finally {
      this._saving = false;
    }
  }

  private _discard(): void {
    this._drafts = {};
    this._selected = null;
    this._closeCopy();
  }

  /** Throw away one room's unsaved changes, leaving the other rooms' alone. */
  private _discardRoom(zone: Zone): void {
    const { [zone.climate]: _gone, ...rest } = this._drafts;
    this._drafts = rest;
    this._selected = null;
    this._closeCopy();
  }

  private _closeCopy(): void {
    this._copyOpen = false;
    this._copyDays = [];
    this._copyRooms = [];
    this._copyScope = "group";
    this._copyTo = null;
  }

  /**
   * Copy the selected group (to other groups here and/or other rooms), or the
   * whole week and its layout to other rooms. A target room whose layout no
   * longer fits its new week switches to the simplest layout that does.
   */
  private _applyCopy(): void {
    const zone = this._room ? this._zone(this._room) : undefined;
    const src = zone && this._week(zone);
    if (!zone || !src) return;
    const layout = this._layout(zone);
    const blocks = src[this._day];
    const targetDays = expandToGroups(layout, this._copyDays);
    const days0 = [...new Set([...this._group(zone), ...targetDays])];
    const rooms = this._copyRooms;
    const whole = this._copyScope === "week";
    const to = this._copyTo;
    // Another schedule: go to its tab, where the copy waits to be saved.
    if (to) this._setView(to);
    if (whole) {
      for (const climate of rooms) {
        // The day grouping is the room's own, not the schedule's.
        this._patch(climate, { week: cloneWeek(src), normal: false, ...(to ? {} : { layout }) });
      }
      this._closeCopy();
      return;
    }
    if (targetDays.length && !to) this._patch(zone.climate, { week: setDays(src, targetDays, blocks), normal: false });
    for (const { climate, days } of this._copyPlan(rooms, days0)) {
      const target = this._zone(climate);
      const base = target && this._week(target);
      if (!target || !base) continue;
      const week = setDays(base, days, blocks);
      const patch: Draft = { week, normal: false };
      if (!to && !layoutFits(week, this._layout(target))) patch.layout = bestLayout(week);
      this._patch(climate, patch);
    }
    this._closeCopy();
  }

  /**
   * Which days of each selected room a group copy writes: the source group and
   * any "to" days, widened to whole sets of that room's own day grouping, so
   * copying Sat into a Mon–Sun room changes its whole Mon–Sun set.
   */
  private _copyPlan(rooms: string[], source: DayName[]): { climate: string; name: string; days: DayName[] }[] {
    return rooms.flatMap((climate) => {
      const target = this._zone(climate);
      if (!target || !this._week(target)) return [];
      return [{ climate, name: target.name, days: expandToGroups(this._layout(target), source) }];
    });
  }

  /** "Mon–Fri, Sat" for days of a room, naming whole sets of its grouping. */
  private _daysLabel(zone: Zone, days: DayName[]): string {
    return layoutGroups(this._layout(zone))
      .flatMap((g) => (g.every((d) => days.includes(d)) ? [groupLabel(g)] : g.filter((d) => days.includes(d)).map((d) => DAY_SHORT[d])))
      .join(", ");
  }

  // ----- drag -----------------------------------------------------------------

  private _startDrag(ev: PointerEvent, index: number): void {
    ev.preventDefault();
    ev.stopPropagation();
    const el = (ev.currentTarget as HTMLElement).closest(".editor") as HTMLElement;
    this._drag = { index, el };
    this._active = index;
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
  }

  /** The temperature scale of the room editor's bars. */
  private get _scale(): [number, number] {
    return [this._config.min_temp ?? 12, this._config.max_temp ?? 22];
  }

  private _startTempDrag(ev: PointerEvent, index: number): void {
    ev.preventDefault();
    ev.stopPropagation();
    const el = (ev.currentTarget as HTMLElement).closest(".editor") as HTMLElement;
    this._tempDrag = { index, el };
    this._closeCopy();
    this._selected = index;
    (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
  }

  private _onDrag(ev: PointerEvent): void {
    if (this._tempDrag && this._room) {
      const rect = this._tempDrag.el.getBoundingClientRect();
      const pct = ((rect.bottom - ev.clientY) / rect.height) * 100;
      const zone = this._zone(this._room);
      const week = zone && this._week(zone);
      if (!zone || !week) return;
      const [min, max] = this._scale;
      const day = week[this._day];
      const t = tempFromHeight(pct, min, max);
      if (day[this._tempDrag.index]?.[2] !== t) {
        this._editGroup(zone, setTemp(day, this._tempDrag.index, t));
      }
      return;
    }
    if (!this._drag || !this._room) return;
    const rect = this._drag.el.getBoundingClientRect();
    const minute = ((ev.clientX - rect.left) / rect.width) * DAY_MINUTES;
    const zone = this._zone(this._room);
    const week = zone && this._week(zone);
    if (!zone || !week) return;
    this._editGroup(zone, moveBoundary(week[this._day], this._drag.index, minute));
  }

  private _endDrag(): void {
    if (this._drag) this._active = null;
    this._drag = null;
    this._tempDrag = null;
  }

  /** Arrow keys move a focused boundary by one snap (15 min); Shift for an hour. */
  private _keyBoundary(ev: KeyboardEvent, zone: Zone, day: Block[], i: number): void {
    const dir = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[ev.key];
    if (!dir) return;
    ev.preventDefault();
    this._editGroup(zone, moveBoundary(day, i, day[i][1] + dir * (ev.shiftKey ? 60 : 15)));
  }

  /** The time pill that rides on the active boundary. */
  private _renderReadout(day: Block[]): TemplateResult | typeof nothing {
    const i = this._active;
    if (i === null || !day[i] || !day[i + 1]) return nothing;
    const at = day[i][1];
    const pct = (at / DAY_MINUTES) * 100;
    // Keep the pill inside the card near midnight at either end.
    const edge = pct < 14 ? "start" : pct > 86 ? "end" : "mid";
    return html`<div class="readout ${edge}" style="left:${pct}%" aria-hidden="true">
      <span class="readout-time">${fmt(at)}</span>
      <span class="readout-lens">
        <span><i style="background:${tempColour(day[i][2])}"></i>${fmtDuration(at - day[i][0])}</span>
        <span>${fmtDuration(day[i + 1][1] - at)}<i style="background:${tempColour(day[i + 1][2])}"></i></span>
      </span>
    </div>`;
  }

  /**
   * Dimension track under the bar: each boundary's time, and a dotted
   * double-headed line across each block with its length. Times that
   * would collide drop to a second (or third) lane. Times a live drag is
   * moving are lit.
   */
  private _renderDims(day: Block[], editable: boolean): TemplateResult {
    const width = this._editorWidth || 400;
    const LABEL = 36; // px a time label needs, with a little air
    const marks = [0, ...day.map((b) => b[1])];
    const lanes: number[] = []; // right edge (px) of the last label in each lane
    const placed = marks.map((m, k) => {
      const x = (m / DAY_MINUTES) * width;
      const left = k === 0 ? x : k === marks.length - 1 ? x - LABEL : x - LABEL / 2;
      let lane = lanes.findIndex((edge) => edge <= left);
      if (lane === -1) {
        lane = lanes.length;
        lanes.push(0);
      }
      lanes[lane] = left + LABEL;
      return { m, k, lane };
    });
    const a = this._active;
    const laneH = 14;
    const timesH = lanes.length * laneH;
    return html`<div class="dims" style="height:${timesH + 20}px" aria-hidden="true">
      ${day.map(([s, e, t], i) => {
        const w = ((e - s) / DAY_MINUTES) * width;
        return html`<div
          class="dim ${i === this._selected ? "sel" : ""} ${w < 14 ? "tiny" : ""}"
          style="left:${(s / DAY_MINUTES) * 100}%;width:${((e - s) / DAY_MINUTES) * 100}%;top:${timesH + 4}px"
          @click=${() => editable && (this._selected = i === this._selected ? null : i)}
        >
          <i class="ah l"></i><i class="ah r"></i>
          ${w >= durationWidth(e - s) ? html`<span>${fmtDuration(e - s)}</span>` : nothing}
        </div>`;
      })}
      ${placed.map(({ m, k, lane }) => {
        const lit = a !== null && k === a + 1;
        const edge = k === 0 ? "first" : k === marks.length - 1 ? "last" : "";
        return html`<span class="tick ${edge} ${lit ? "lit" : ""}"
          style="left:${(m / DAY_MINUTES) * 100}%;top:${lane * laneH}px;--drop:${timesH - lane * laneH + 4}px">
          ${fmt(m)}
        </span>`;
      })}
    </div>`;
  }

  // ----- render ---------------------------------------------------------------

  protected render(): TemplateResult {
    if (!this._config) return html``;
    const single = this._single;
    if (single) {
      // One room in `zones`: the card is that room's editor, always open.
      const zone = this._zone(single);
      return html`<ha-card>
        ${this._renderSchedules()}
        ${this._viewId === AWAY
          ? this._renderAwayTab()
          : zone
          ? this._renderRoom(zone)
          : html`<div class="head"><span class="title">${this._config.title ?? "Heating schedule"}</span></div>
              <div class="hint">${this._zones.length ? `${single} isn't a managed room.` : "Loading…"}</div>`}
        ${this._renderFooter()}
      </ha-card>`;
    }
    return html`
      <ha-card @click=${this._cardClick} @keydown=${this._cardKey}>
        ${this._renderHouse()}
        <div data-keep>${this._renderFooter()}</div>
      </ha-card>
    `;
  }

  /** Day tabs: one per day, or one per group of a room's layout. */
  private _renderDays(groups: DayName[][] = DAYS.map((d) => [d])): TemplateResult {
    const today = this.hass ? nowIn(this.hass.config.time_zone).day : null;
    return html`<div class="chips days-row" role="tablist" aria-label="Days">
      <span class="lbl">Days</span>
      ${groups.map((g) => {
        const on = g.includes(this._day);
        return html`<button
          role="tab"
          aria-selected=${on}
          class="chip ${on ? "on" : ""} ${today && g.includes(today) ? "today" : ""}"
          @click=${() => {
            if (!on) this._day = g[0];
            this._openTempForDay();
          }}
        >
          ${groupLabel(g)}
        </button>`;
      })}
    </div>`;
  }

  private _axis(): TemplateResult {
    return html`<div class="axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`;
  }

  private _nowLine(days: DayName[] = [this._day]): TemplateResult | typeof nothing {
    if (!this.hass) return nothing;
    void this._now;
    const now = nowIn(this.hass.config.time_zone);
    if (!days.includes(now.day)) return nothing;
    return html`<div class="now" style="left:${(now.minute / DAY_MINUTES) * 100}%"></div>`;
  }

  private _overall(): TemplateResult {
    const only = this._config.zones;
    const zones = this._raw.filter((z) => !only || only.includes(z.climate));
    const bad = zones.find((z) => z.status === "error" || z.status === "conflict");
    const busy = zones.find((z) => ["pending", "pushing", "waiting_for_tado"].includes(z.status));
    const z = bad ?? busy;
    const cls = bad ? "err" : busy ? "busy" : "ok";
    const label = z ? `${z.name}: ${STATUS_LABEL[z.status] ?? z.status}` : STATUS_LABEL.in_sync;
    return html`<span class="status ${cls}" title=${z?.message ?? ""}>${label}</span>`;
  }

  private _renderHouse(): TemplateResult {
    return html`
      <div class="head">
        <span class="title">${this._config.title ?? "Heating schedule"}</span>
        ${this._overall()}
      </div>
      <div data-keep>${this._renderSchedules()}</div>
      ${this._viewId === AWAY ? this._renderAwayTab() : this._renderRooms()}
    `;
  }

  private _renderRooms(): TemplateResult {
    return html`
      <div data-keep>
        ${this._renderHouseLayout(this._overviewLayout)}
        ${this._weekView ? nothing : this._renderDays(layoutGroups(this._overviewLayout))}
        ${this._weekView ? nothing : this._renderHouseMismatch()}
      </div>
      <div class="grid ${this._weekView ? "week" : ""}">
        <span></span>${this._axis()}<span></span>
        ${this._visible.map((zone) => {
          const week = this._week(zone);
          const temp = this._currentTemp(zone);
          const dirty = this._dirty(zone);
          const open = this._room === zone.climate;
          const alt = this._viewId !== NORMAL;
          const normal = this._normalWeek(zone);
          const differs = alt && !!week && !!normal && !daysEqual(week[this._day], normal[this._day]);
          const follows = alt && !!week && !!normal && changedDays(week, normal).length === 0;
          const other = this._house && zone.schedule !== undefined && this._house.exceptions[zone.climate];
          const tag = other ? `On ${this._nameOf(other.schedule)}` : follows ? "As Normal" : "";
          const row = html`
            <button class="name ${open ? "open" : ""}" aria-expanded=${open}
              @click=${(ev: Event) => this._openRoom(zone, ev)}>
              ${zone.name}${dirty ? html`<span class="dot" title="Unsaved"></span>` : nothing}
              ${tag ? html`<small class=${other ? "other" : ""}>${tag}</small>` : nothing}
            </button>
            ${this._weekView
              ? html`<div class="lanes">
                  ${layoutGroups(this._layout(zone)).map(
                    (g) => html`<div class="lane ${open && g.includes(this._day) ? "on" : ""}"
                      title="${zone.name}, ${groupLabel(g)}"
                      @click=${(ev: Event) => this._openRoomOn(zone, g, ev)}>
                      <span class="lane-day">${groupLabel(g)}</span>
                      <div class="bar mini">${this._barContents(zone, week, g)}</div>
                    </div>`,
                  )}
                </div>`
              : html`<div class=${follows ? "follows" : ""} @click=${(ev: Event) => this._openRoom(zone, ev)}>
                  <div class="bar">${this._barContents(zone, week, [this._day])}</div>
                  ${differs
                    ? html`<div class="was" title="Normal">${normal[this._day].map(
                        ([s, e, t]) => html`<i style="width:${((e - s) / DAY_MINUTES) * 100}%;background:${tempColour(t)}"></i>`,
                      )}</div>`
                    : nothing}
                </div>`}
            ${dirty && !open
              ? html`<button class="cur save-room" ?disabled=${this._saving}
                  title="Not saved: ${this._describe(zone, this._changes(zone))}"
                  @click=${(ev: Event) => { ev.stopPropagation(); void this._save(zone); }}>Save</button>`
              : html`<span class="cur ${zone.status === "in_sync" ? "" : "warn"}" title=${zone.message ?? ""}>
                  ${zone.status !== "in_sync" ? "!" : temp !== null ? `${temp.toFixed(1)}°` : ""}
                </span>`}
          `;
          // The open room's box takes in its own summary row as its first line.
          return open
            ? html`<div class="inline" data-keep role="region" aria-label="${zone.name} schedule">
                <div class="inline-row ${this._weekView ? "week" : ""}">${row}</div>
                ${this._renderRoom(zone)}
              </div>`
            : row;
        })}
      </div>
      <div class="legend">
        ${[null, 14, 15, 16, 17, 18, 19, 20, 21].map(
          (t) => html`<span><i style="background:${tempColour(t)}"></i>${t === null ? "Off" : t}</span>`,
        )}
      </div>
    `;
  }

  // ----- schedule tabs and panels -----------------------------------------------

  /** The schedule tabs, what is on, and the open panel. */
  private _renderSchedules(): TemplateResult | typeof nothing {
    const house = this._house;
    if (!house) return nothing;
    const view = this._viewId;
    const single = this._single && this._raw.find((z) => z.climate === this._single);
    const on = (single && single.schedule) || house.active;
    const tabs = [...house.list, { id: AWAY, name: "Away" }];
    return html`
      <div class="chips tabs" role="tablist" aria-label="Schedules">
        ${tabs.map(({ id, name }) => {
          const shown = id === view;
          const unsaved = !shown && Object.keys(this._draftsBy[id] ?? {}).length > 0;
          return html`<button role="tab" aria-selected=${shown} class="tab ${shown ? "on" : ""}" @click=${() => this._setView(id)}>
            ${id === on ? html`<i class="live" title="On now"></i>` : nothing}${name}${unsaved
              ? html`<span class="dot" title="Unsaved changes"></span>`
              : nothing}
          </button>`;
        })}
        ${this._isAdmin
          ? html`<button class="tab add ${this._panel === "new" ? "on" : ""}" @click=${() => this._openPanel("new")}>+ New</button>`
          : nothing}
      </div>
      ${this._renderHouseState(house, view, on)}
      ${this._panel ? this._renderHousePanel(house, view) : nothing}
      ${this._notice ? html`<div class="note" role="status">${this._notice}</div>` : nothing}
    `;
  }

  private _renderHouseState(house: House, view: string, on: string): TemplateResult {
    const admin = this._isAdmin;
    const lines: TemplateResult[] = [];
    const back = (label: string, act: () => void) =>
      admin
        ? html`<button class="btn small" ?disabled=${this._busy || !!house.switching} @click=${act}>${label}</button>`
        : nothing;
    if (house.switching) {
      lines.push(html`<div class="state"><span>Switching to ${house.switching}…</span></div>`);
    } else if (house.active !== NORMAL) {
      lines.push(html`<div class="state on">
        <span><b>${this._nameOf(house.active)}</b> is on ${house.until ? `until the end of ${this._lastDay(house.until)}` : "until you switch back"}.</span>
        ${back("Back to Normal", () => void this._use(NORMAL))}
      </div>`);
    }
    for (const [climate, use] of Object.entries(house.exceptions)) {
      const zone = this._raw.find((z) => z.climate === climate);
      if (!zone || (this._single && climate !== this._single)) continue;
      lines.push(html`<div class="state on">
        <span>${zone.name} is on <b>${this._nameOf(use.schedule)}</b>${use.until ? ` until the end of ${this._lastDay(use.until)}` : ""}.</span>
        ${back(`Back to ${this._nameOf(house.active)}`, () => void this._use(house.active, climate))}
      </div>`);
    }
    if (house.planned) {
      const p = house.planned;
      const tz = this.hass?.config.time_zone ?? "UTC";
      lines.push(html`<div class="state">
        <span><b>${this._nameOf(p.schedule)}</b> starts ${this._dayText(new Date(p.start), tz)}${p.until ? `, until the end of ${this._lastDay(p.until)}` : ""}.</span>
        ${back("Cancel", () => void this._command("cancel_plan"))}
      </div>`);
    }
    if (admin && view !== AWAY) {
      const pill = (panel: HousePanel, label: string, primary = false) =>
        html`<button class="btn small ${primary ? "primary" : ""} ${this._panel === panel ? "open" : ""}" aria-expanded=${this._panel === panel}
          ?disabled=${panel === "use" && !!house.switching} @click=${() => this._openPanel(panel)}>${label}</button>`;
      const off = view !== on;
      lines.push(html`<div class="state">
        <span class="quiet">${off ? "Not on. Edits here are kept for when it is." : ""}</span>
        <span class="acts">
          ${off || house.active === view ? (view === NORMAL && !off ? nothing : pill("use", off ? `Use ${this._nameOf(view)}` : "Change end", off)) : nothing}
          ${pill("record", "Record")}
          ${view === NORMAL ? nothing : pill("edit", "Rename or delete")}
        </span>
      </div>`);
    }
    return html`${lines}`;
  }

  private _renderHousePanel(house: House, view: string): TemplateResult {
    switch (this._panel) {
      case "new":
        return this._renderNew(house);
      case "use":
        return this._renderUse(view);
      case "record":
        return this._renderRecord(view);
      default:
        return this._renderEdit(view);
    }
  }

  private _roomChips(): TemplateResult {
    const rooms = this._visible;
    const f = this._form;
    const all = f.rooms.length === rooms.length;
    return html`<div class="chips">
      <span class="lbl">Rooms</span>
      ${rooms.map((z) => {
        const on = f.rooms.includes(z.climate);
        return html`<button class="chip ${on ? "on" : ""}" aria-pressed=${on}
          @click=${() => this._set({ rooms: on ? f.rooms.filter((c) => c !== z.climate) : [...f.rooms, z.climate] })}>${z.name}</button>`;
      })}
      ${rooms.length > 1
        ? html`<button class="chip" @click=${() => this._set({ rooms: all ? [] : rooms.map((z) => z.climate) })}>${all ? "None" : "All rooms"}</button>`
        : nothing}
    </div>`;
  }

  private _panelButtons(label: string, can: boolean, act: () => void): TemplateResult {
    return html`<div class="row">
      <button class="btn" @click=${() => (this._panel = null)}>Cancel</button>
      <button class="btn primary" ?disabled=${!can || this._busy} @click=${act}>${this._busy ? "Working…" : label}</button>
    </div>`;
  }

  private _renderNew(house: House): TemplateResult {
    const f = this._form;
    const shift = (dir: 1 | -1) => this._set({ shift: Math.max(-5, Math.min(5, f.shift + dir * 0.5)) });
    return html`<div class="panel form">
      <label class="field"><span>Name</span>
        <input type="text" maxlength="40" placeholder="Home all day" .value=${f.name}
          @input=${(ev: Event) => this._set({ name: (ev.target as HTMLInputElement).value })}></label>
      <label class="field"><span>Copy from</span>
        <select @change=${(ev: Event) => this._set({ source: (ev.target as HTMLSelectElement).value })}>
          ${house.list.map((x) => html`<option value=${x.id} ?selected=${x.id === f.source}>${x.name}</option>`)}
        </select></label>
      <div class="field"><span>Warmer or cooler by</span>
        <span class="stepper">
          <button aria-label="Cooler" ?disabled=${f.shift <= -5} @click=${() => shift(-1)}>−</button>
          <span class="setting-value">${f.shift > 0 ? "+" : ""}${f.shift}°</span>
          <button aria-label="Warmer" ?disabled=${f.shift >= 5} @click=${() => shift(1)}>+</button>
        </span></div>
      ${f.shift ? this._roomChips() : nothing}
      <label class="field check"><input type="checkbox" .checked=${f.everyDay}
          @change=${(ev: Event) => this._set({ everyDay: (ev.target as HTMLInputElement).checked })}>
        <span>Use each room's Saturday every day, for holidays at home</span></label>
      <div class="hint">Rooms that stay the same as Normal follow it, including later edits.</div>
      ${this._panelButtons("Create", !!f.name.trim(), () => void this._create())}
    </div>`;
  }

  private _renderUse(view: string): TemplateResult {
    const f = this._form;
    const rooms = this._single ? [] : this._visible;
    const whens: [UseWhen, string][] = [
      ["open", "Until I switch back"],
      ["until", "Until the end of"],
      ...(f.scope ? [] : [["dates", "Between dates"] as [UseWhen, string]]),
    ];
    const min = this._isoDay();
    const later = f.when === "dates" && f.first > min;
    const changes = this._wouldChange(view, f.scope);
    const valid = f.when === "open" || (!!f.last && f.last >= min && (f.when !== "dates" || (!!f.first && f.first <= f.last)));
    const date = (key: "first" | "last", label: string) => html`<label class="field"><span>${label}</span>
      <input type="date" min=${min} .value=${f[key]}
        @change=${(ev: Event) => this._set({ [key]: (ev.target as HTMLInputElement).value })}></label>`;
    return html`<div class="panel form">
      <label class="field"><span>Where</span>
        <select @change=${(ev: Event) => {
          const scope = (ev.target as HTMLSelectElement).value;
          this._set({ scope, when: scope && f.when === "dates" ? "open" : f.when });
        }}>
          <option value="" ?selected=${!f.scope}>Whole house</option>
          ${(rooms.length ? rooms : this._visible).map((z) => html`<option value=${z.climate} ?selected=${z.climate === f.scope}>${z.name} only</option>`)}
        </select></label>
      ${view === NORMAL
        ? nothing
        : html`<div class="chips" role="radiogroup" aria-label="How long">
            ${whens.map(([v, label]) => html`<button role="radio" aria-checked=${f.when === v} class="chip ${f.when === v ? "on" : ""}"
              @click=${() => this._set({ when: v })}>${label}</button>`)}
          </div>
          ${f.when === "dates" ? date("first", "First day") : nothing}
          ${f.when === "open" ? nothing : date("last", "Last day")}`}
      <div class="hint">
        ${later
          ? ""
          : changes.length
            ? `Changes ${changes.map((z) => z.name).join(", ")}.`
            : "No room's heating changes from what is on now."}
        ${f.when === "open" ? "" : "Normal comes back by itself."}
      </div>
      ${this._panelButtons(later ? "Plan it" : "Switch now", valid, () => void this._use(view, f.scope || undefined, view === NORMAL ? undefined : f))}
    </div>`;
  }

  private _renderRecord(view: string): TemplateResult {
    const f = this._form;
    const [y, m, d] = (f.date || this._isoDay()).split("-").map(Number);
    const weekday = DAYS[(new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7];
    const choices: DayName[][] = [...layoutGroups("three_day"), [...DAYS]];
    if (!["saturday", "sunday"].includes(weekday)) choices.unshift([weekday]);
    const same = (a: DayName[], b: DayName[]) => a.join() === b.join();
    return html`<div class="panel form">
      <div class="hint">Run the heating by hand for a day, then turn what you did into ${this._nameOf(view)}.
        Time when everyone was out, and the rest of today, stay as they are.</div>
      <label class="field"><span>What happened on</span>
        <input type="date" min=${this._isoDay(-RECORD_DAYS)} max=${this._isoDay()} .value=${f.date}
          @change=${(ev: Event) => {
            const date = (ev.target as HTMLInputElement).value;
            if (!date) return;
            const [yy, mm, dd] = date.split("-").map(Number);
            const wd = DAYS[(new Date(Date.UTC(yy, mm - 1, dd)).getUTCDay() + 6) % 7];
            this._set({ date, days: groupOf("three_day", wd) });
          }}></label>
      <div class="chips" role="radiogroup" aria-label="Use it for">
        <span class="lbl">Use it for</span>
        ${choices.map((g) => html`<button role="radio" aria-checked=${same(g, f.days)} class="chip ${same(g, f.days) ? "on" : ""}"
          @click=${() => this._set({ days: g })}>${groupLabel(g)}</button>`)}
      </div>
      ${this._single ? nothing : this._roomChips()}
      ${this._panelButtons("Show me", !!f.date && f.rooms.length > 0, () => void this._record())}
    </div>`;
  }

  private _renderEdit(view: string): TemplateResult {
    const f = this._form;
    const name = this._nameOf(view);
    const remove = async () => {
      if (!f.sure) {
        this._set({ sure: true });
        return;
      }
      if (await this._command("delete", { schedule: view })) {
        const { [view]: _gone, ...rest } = this._draftsBy;
        this._draftsBy = rest;
        this._setView(null);
      }
    };
    const rename = async () => {
      if (await this._command("rename", { schedule: view, name: f.name })) this._panel = null;
    };
    return html`<div class="panel form">
      <label class="field"><span>Name</span>
        <input type="text" maxlength="40" .value=${f.name}
          @input=${(ev: Event) => this._set({ name: (ev.target as HTMLInputElement).value })}></label>
      <div class="row">
        <button class="btn danger" ?disabled=${this._busy} @click=${remove}>${f.sure ? `Really delete ${name}?` : "Delete"}</button>
        <span class="gap"></span>
        <button class="btn" @click=${() => (this._panel = null)}>Cancel</button>
        <button class="btn primary" ?disabled=${this._busy || !f.name.trim() || f.name === name} @click=${rename}>Rename</button>
      </div>
    </div>`;
  }

  /** Tado's away temperatures, one per room. */
  private _renderAwayTab(): TemplateResult {
    const out = !!this._presence && this.hass?.states[this._presence]?.state === "off";
    return html`<div data-keep>
      <div class="hint">${out ? html`<b>Everyone is out, so Away is on now.</b> ` : nothing}Tado turns Away on by itself when
        everyone is out, whichever schedule is on, and goes back to that schedule when someone comes home.</div>
      <div class="settings away-tab">
        ${this._visible.map((zone) =>
          zone.away_entity
            ? this._renderAway(zone, zone.name)
            : html`<div class="setting"><span class="setting-name">${zone.name}</span><span class="setting-note">No away temperature</span></div>`,
        )}
      </div>
    </div>`;
  }

  /** As Normal or own times, for a room in an alternative schedule. */
  private _renderMode(zone: Zone): TemplateResult | typeof nothing {
    if (!this._house || this._viewId === NORMAL || !this._normalWeek(zone)) return nothing;
    const same = this._drafts[zone.climate]?.normal ?? !!zone.asNormal;
    const week = this._week(zone);
    return html`<div class="chips layout">
      <span class="lbl">Times</span>
      <span class="toggle" role="radiogroup" aria-label="Times">
        <button role="radio" aria-checked=${same} class=${same ? "on" : ""} ?disabled=${!this._isAdmin}
          title="Follows Normal, including later edits"
          @click=${() => { this._selected = null; this._patch(zone.climate, { normal: true }); }}>As Normal</button>
        <button role="radio" aria-checked=${!same} class=${same ? "" : "on"} ?disabled=${!this._isAdmin}
          title="Separate from Normal"
          @click=${() => same && week && this._patch(zone.climate, { normal: false, week: cloneWeek(week) })}>Own times</button>
      </span>
    </div>`;
  }

  /**
   * The overview's day grouping: the choice made here, else the finest layout
   * any visible room uses, so every room's own day groups are covered.
   */
  private get _overviewLayout(): Layout {
    if (this._houseLayout) return this._houseLayout;
    const used = this._visible.map((z) => LAYOUTS.indexOf(this._layout(z)));
    return LAYOUTS[used.length ? Math.max(...used) : LAYOUTS.length - 1];
  }

  private _setHouseLayout(layout: Layout): void {
    this._houseLayout = layout;
    try {
      localStorage.setItem(HOUSE_LAYOUT_KEY, layout);
    } catch {
      /* not remembered in private mode */
    }
  }

  private _renderHouseLayout(current: Layout): TemplateResult {
    const week = this._weekView;
    return html`<div class="chips layout" role="radiogroup" aria-label="Overview days">
      <span class="lbl">Select</span>
      ${LAYOUTS.map(
        (l) => html`<button role="radio" aria-checked=${!week && l === current} class="chip ${!week && l === current ? "on" : ""}"
          title=${l === "seven_day" ? "Show each day" : `Show ${LAYOUT_LABEL[l]} as groups`}
          @click=${() => { this._setWeekView(false); this._setHouseLayout(l); }}>${LAYOUT_LABEL[l]}</button>`,
      )}
      <button role="radio" aria-checked=${week} class="chip ${week ? "on" : ""}"
        title="Every room with each of its own day groups at once"
        @click=${() => this._setWeekView(!week)}>Week</button>
    </div>`;
  }

  private _setWeekView(on: boolean): void {
    this._weekView = on;
    try {
      localStorage.setItem(WEEK_VIEW_KEY, on ? "1" : "0");
    } catch {
      /* not remembered in private mode */
    }
  }

  /** Open a room's editor inline under its row; tapping the open row closes it. */
  /** One day's blocks, warm-ups and now line inside an overview bar. */
  private _barContents(zone: Zone, week: Week | null, days: DayName[], mini = this._weekView): TemplateResult {
    const day = days.includes(this._day) ? this._day : days[0];
    if (!week) return html`<div class="seg missing">${zone.message ?? "No schedule"}</div>`;
    return html`
      ${week[day].map(
        ([s, e, t]) => html`<div
          class="seg ${t === null ? "off" : ""}"
          style="left:${(s / DAY_MINUTES) * 100}%;width:${((e - s) / DAY_MINUTES) * 100}%;background:${tempColour(t)};color:${tempInk(t)}"
          title="${fmt(s)}–${fmt(e)} ${t === null ? "off" : `${t} °C`}"
        >
          ${!mini && e - s >= 150 ? (t === null ? "off" : t) : ""}
        </div>`,
      )}
      ${this._warmUps(zone, day, week[day]).map(
        (w) => html`<div class="warm ${w.seen ? "seen" : "est"}"
          style="left:${(w.from / DAY_MINUTES) * 100}%;width:${((w.block - w.from) / DAY_MINUTES) * 100}%;--warm:${tempColour(w.target)}"
          title="${w.seen ? "Heating came on" : "Heating expected from"} ${fmt(w.from)} for ${w.target}° at ${fmt(w.block)}"></div>`,
      )}
      ${this._nowLine(days)}
    `;
  }

  /** Whole-week lane tapped: open that room on that day (or switch day if it's open). */
  private _openRoomOn(zone: Zone, days: DayName[], ev: Event): void {
    ev.stopPropagation();
    const switchingDay = !days.includes(this._day);
    if (switchingDay) this._day = days[0];
    if (this._room === zone.climate && switchingDay) {
      this._selected = null;
      return;
    }
    this._openRoom(zone);
  }

  /**
   * When the overview's day group covers days that differ for some rooms,
   * say which rooms, and which day every row is actually showing.
   */
  private _renderHouseMismatch(): TemplateResult | typeof nothing {
    const group = groupOf(this._overviewLayout, this._day);
    if (group.length < 2) return nothing;
    const rooms = this._visible.filter((z) => {
      const week = this._week(z);
      return !!week && group.some((d) => !daysEqual(week[d], week[this._day]));
    });
    if (!rooms.length) return nothing;
    const names = rooms.map((z) => z.name);
    const list =
      names.length === 1
        ? names[0]
        : names.length <= 3
          ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
          : `${names.slice(0, 2).join(", ")} and ${names.length - 2} more rooms`;
    return html`<div class="note" title=${names.join(", ")}>
      ${groupLabel(group)} aren't all the same in ${list}. Showing ${DAY_SHORT[this._day]} for every room.
    </div>`;
  }

  private _openRoom(zone: Zone, ev?: Event): void {
    ev?.stopPropagation();
    if (this._room === zone.climate) {
      this._closeRoom();
      return;
    }
    this._room = zone.climate;
    this._selected = null;
    this._active = null;
    this._closeCopy();
    this._scrollToRoom = true;
  }

  private _closeRoom(): void {
    this._room = null;
    this._selected = null;
    this._active = null;
    this._closeCopy();
  }

  /** A click anywhere in the summary outside the editor, rows, day tabs or save bar collapses it. */
  private _cardClick(ev: MouseEvent): void {
    if (!this._room) return;
    const keep = ev
      .composedPath()
      .some((el) => el instanceof HTMLElement && el.dataset && "keep" in el.dataset);
    if (!keep) this._closeRoom();
  }

  private _cardKey(ev: KeyboardEvent): void {
    if (ev.key === "Escape" && this._room && !this._drag) {
      this._closeRoom();
    }
  }

  private _renderRoom(zone: Zone): TemplateResult {
    const week = this._week(zone);
    const temp = this._currentTemp(zone);
    const [min, max] = this._scale;
    const height = (t: number | null) => heightFor(t, min, max);
    const day = week?.[this._day] ?? [];
    const editable = this._isAdmin && !!week;
    const layout = this._layout(zone);
    const group = this._group(zone);
    const mixed = !!week && group.some((d) => !daysEqual(week[d], week[this._day]));
    // One day's editor: the bar, times, keys and the Temp/Copy panel.
    const detail = html`
      ${editable
        ? nothing
        : html`<div class="hint-row"><div class="hint">${this._isAdmin ? "No schedule yet." : "Read only: an admin can edit."}</div></div>`}
      <div class="editor" @pointermove=${this._onDrag} @pointerup=${this._endDrag} @pointercancel=${this._endDrag}>
        ${day.map(
          ([s, e, t], i) => html`<div
            class="blk ${i === this._selected ? "sel" : ""} ${t === null ? "off" : ""} ${this._tempDrag?.index === i ? "lifting" : ""}"
            style="left:${(s / DAY_MINUTES) * 100}%;width:${((e - s) / DAY_MINUTES) * 100}%;height:${height(t)}%;background:${tempColour(t)};color:${tempInk(t)}"
            @click=${() => {
              if (!editable) return;
              this._closeCopy();
              this._selected = i === this._selected ? null : i;
            }}
            title="${fmt(s)}–${fmt(e)}"
          >
            ${editable
              ? html`<div class="grab" title="Drag up or down to change the temperature"
                  @click=${(ev: Event) => ev.stopPropagation()}
                  @pointerdown=${(ev: PointerEvent) => this._startTempDrag(ev, i)}></div>`
              : nothing}
            <span>${e - s >= 60 ? (t === null ? "off" : `${t}°`) : ""}</span>
          </div>`,
        )}
        ${editable
          ? day.slice(0, -1).map(
              ([, e], i) => html`<div
                class="handle"
                style="left:${(e / DAY_MINUTES) * 100}%"
                role="slider"
                tabindex="0"
                title="Drag to move this time in 15-minute steps (or use the arrow keys)"
                aria-label="Change from ${day[i][2] === null ? "off" : `${day[i][2]}°`} to ${day[i + 1][2] === null ? "off" : `${day[i + 1][2]}°`}"
                aria-valuemin="0"
                aria-valuemax=${DAY_MINUTES}
                aria-valuenow=${e}
                aria-valuetext=${fmt(e)}
                @pointerdown=${(ev: PointerEvent) => this._startDrag(ev, i)}
                @focus=${() => (this._active = i)}
                @blur=${() => !this._drag && (this._active = null)}
                @keydown=${(ev: KeyboardEvent) => this._keyBoundary(ev, zone, day, i)}
              ></div>`,
            )
          : nothing}
        ${this._warmUps(zone, this._day, day).map(
          (w) => html`<div class="warm ${w.seen ? "seen" : "est"}"
            style="left:${(w.from / DAY_MINUTES) * 100}%;width:${((w.block - w.from) / DAY_MINUTES) * 100}%;height:${height(w.target)}%;--warm:${tempColour(w.target)}">
            <span class="warm-at">${w.seen ? "" : "~"}${fmt(w.from)}</span>
          </div>`,
        )}
        ${temp !== null && temp >= min && temp <= max
          ? html`<div class="curline" style="bottom:${height(temp)}%" title="Now ${temp}°"></div>`
          : nothing}
        ${this._overlay ? this._renderActual(zone, height) : nothing}
        ${this._nowLine(group)}
        ${editable ? this._renderReadout(day) : nothing}
      </div>
      ${day.length ? this._renderDims(day, editable) : this._axis()}
      <div class="keys">
        ${this._overlay ? this._renderActualKey(zone) : nothing}
        ${this._renderWarmKey(zone, day)}
      </div>
    `;
    // The Temp or Copy panel, in its own box under the schedule box.
    const panel =
      editable && this._copyOpen
        ? this._renderCopy(zone)
        : editable && this._selected !== null && day[this._selected]
          ? this._renderBlockPanel(zone, day, this._selected)
          : nothing;
    return html`
      <div class="panel schedule">
      <div class="inline-head">
        ${this._single ? html`<span class="title">${this._config.title ?? "Heating schedule"}</span>` : nothing}
        ${zone.status === "in_sync"
          ? html`<span class="status"></span>`
          : html`<span class="status ${zone.status === "error" || zone.status === "conflict" ? "err" : "busy"}"
              title=${zone.message ?? ""}>${STATUS_LABEL[zone.status] ?? zone.status}</span>`}
        <span class="head-actions">
          <button class="chip ${this._overlay ? "on" : ""}" aria-pressed=${this._overlay}
            title="Show the room temperature and when the radiator was calling"
            @click=${this._toggleOverlay}>Actual</button>
          ${editable ? this._renderPanelToggle(day) : nothing}
          ${this._dirty(zone)
            ? html`<span class="room-save">
                <button class="btn" @click=${(ev: Event) => { ev.stopPropagation(); this._discardRoom(zone); }}>Discard</button>
                <button class="btn primary" ?disabled=${this._saving} title="Save: ${this._describe(zone, this._changes(zone))}"
                  @click=${(ev: Event) => { ev.stopPropagation(); void this._save(zone); }}>
                  ${this._saving ? "Saving…" : "Save"}</button>
              </span>`
            : nothing}
          ${this._single
            ? nothing
            : html`<button class="btn show-all" @click=${(ev: Event) => { ev.stopPropagation(); this._closeRoom(); }}>Close</button>`}
        </span>
      </div>
      <div class="top">
        <div class="top-main">
          ${this._renderMode(zone)}
          ${this._renderLayout(zone, layout, editable)}
        </div>
        ${this._renderSettings(zone)}
      </div>
      ${mixed
        ? html`<div class="note">${groupLabel(group)} aren't all the same. Showing
            ${DAY_SHORT[this._day]}; an edit here applies to all of ${groupLabel(group)}.</div>`
        : nothing}
      ${zone.message && zone.status !== "in_sync"
        ? html`<div class="note ${zone.status === "error" ? "err" : ""}">${zone.message}</div>`
        : nothing}
      ${week ? this._renderPeriods(zone, week, detail) : detail}
      </div>
      ${panel}
    `;
  }

  private _renderLayout(zone: Zone, layout: Layout, editable: boolean): TemplateResult {
    return html`<div class="chips layout" role="radiogroup" aria-label="Day layout">
      <span class="lbl">Select</span>
      ${LAYOUTS.map(
        (l) => html`<button
          role="radio"
          aria-checked=${l === layout}
          class="chip ${l === layout ? "on" : ""}"
          ?disabled=${!editable}
          title=${l === "seven_day" ? "Edit each day separately" : `Edit ${LAYOUT_LABEL[l]} together`}
          @click=${() => l !== layout && this._setLayout(zone, l)}
        >
          ${LAYOUT_LABEL[l]}
        </button>`,
      )}
    </div>`;
  }

  /** Room temperature line and radiator-calling bars for the selected day's latest date. */
  private _renderActual(zone: Zone, height: (t: number | null) => number): TemplateResult | typeof nothing {
    const a = this._actual;
    if (!a || a.key !== this._actualKey(zone)) return nothing;
    const y = (t: number) => 100 - height(t);
    const line = a.temps.map(([m, t]) => `${m.toFixed(1)},${y(t).toFixed(2)}`).join(" ");
    return html`<svg class="actual" viewBox="0 0 ${DAY_MINUTES} 100" preserveAspectRatio="none" aria-hidden="true">
      ${a.spans.map(([s, e, p]) => {
        // Power on the whole height of the schedule area: 100% reaches the top.
        const h = Math.max(1.5, Math.min(100, Math.max(0, p)));
        return svg`<rect class="calling" x=${s} width=${Math.max(e - s, 2)} y=${100 - h} height=${h}></rect>`;
      })}
      ${a.temps.length
        ? svg`<polyline class="trace-halo" points=${line}></polyline><polyline class="trace" points=${line}></polyline>`
        : nothing}
    </svg>`;
  }

  private _renderActualKey(zone: Zone): TemplateResult {
    const a = this._actual;
    const mine = a && a.key === this._actualKey(zone);
    const when = mine
      ? new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })
          .format(new Date(Date.UTC(a.date.y, a.date.m - 1, a.date.d)))
      : "";
    const calling = mine ? a.spans.reduce((sum, [s, e]) => sum + (e - s), 0) : 0;
    // Did the room run to something other than the schedule shown (an older
    // schedule, an override, away or off)? More than half an hour counts.
    const week = this._week(zone);
    const off = mine && week ? scheduleMismatchMinutes(a.setpoints, week[this._day]) : 0;
    return html`<div class="actual-key">
      ${!mine
        ? html`<span>Loading history…</span>`
        : a.error
          ? html`<span class="err">${a.error}</span>`
          : html`<span class="key"><i class="k-line"></i>Room</span>
              <span class="key" title="Radiator calling; bar height = valve demand, 100% = full height"><i class="k-bar"></i>Calling${calling ? html` ${fmtDuration(Math.round(calling))}` : nothing}</span>
              ${off > 30
                ? html`<span class="stale" title="Tado's setpoint differed from this schedule for ${fmtDuration(Math.round(off))} that day">
                    Note: values reflect ${zone.live === false ? "a different" : "a previous"} schedule (${when})</span>`
                : html`<span class="when">${when}</span>`}`}
    </div>`;
  }

  /** Room settings: one compact line each for Early Start and the away temperature. */
  private _renderSettings(zone: Zone): TemplateResult | typeof nothing {
    const early = this._renderEarly(zone);
    const away = this._renderAway(zone);
    if (early === nothing && away === nothing) return nothing;
    return html`<div class="settings">${early}${away}</div>`;
  }

  private _renderEarly(zone: Zone): TemplateResult | typeof nothing {
    if (!zone.early_start) return nothing;
    const saved = this._earlySaved(zone);
    const on = this._earlyOn(zone);
    const set = (v: boolean) => this._patch(zone.climate, { early: v });
    return html`<div class="setting">
      <span class="setting-name" title="Tado starts heating early so the room is warm when a block begins">
        Early start${this._changes(zone).early ? html`<span class="dot" title="Unsaved"></span>` : nothing}
      </span>
      ${saved === null
        ? html`<span class="setting-note">Not reported by Tado yet</span>`
        : html`<span class="toggle" role="radiogroup" aria-label="Early start">
            <button role="radio" aria-checked=${!on} class=${!on ? "on" : ""} ?disabled=${!this._isAdmin} @click=${() => set(false)}>Off</button>
            <button role="radio" aria-checked=${on} class=${on ? "on" : ""} ?disabled=${!this._isAdmin} @click=${() => set(true)}>On</button>
          </span>`}
    </div>`;
  }

  private _renderAway(zone: Zone, label = "Away"): TemplateResult | typeof nothing {
    if (!zone.away_entity) return nothing;
    // Until Tado reports a value there is nothing to show or edit, so nothing
    // can be sent over what is configured in Tado.
    const known = this._awaySaved(zone) !== null;
    const v = this._away(zone);
    const up = () => this._setAway(zone, !v || v < AWAY_MIN ? AWAY_MIN : Math.min(AWAY_MAX, stepTemp(v, 1)));
    const down = () => this._setAway(zone, !v || stepTemp(v, -1) < AWAY_MIN ? 0 : stepTemp(v, -1));
    const value = v === 0 ? "Frost" : `${v} °C`;
    return html`<div class="setting">
      <span class="setting-name"
        title="What Tado heats to when everyone is out. Frost protection only heats to stop pipes freezing.">
        ${label}${this._changes(zone).away ? html`<span class="dot" title="Unsaved"></span>` : nothing}
      </span>
      ${!known || v === null
        ? html`<span class="setting-note">Not reported by Tado yet</span>`
        : !this._isAdmin
          ? html`<span class="setting-value">${value}</span>`
          : html`<span class="stepper">
              <button aria-label="Cooler away temperature" ?disabled=${v === 0} @click=${down}>−</button>
              <span class="setting-value" title=${v === 0 ? "Frost protection" : ""}>${value}</span>
              <button aria-label="Warmer away temperature" ?disabled=${v >= AWAY_MAX} @click=${up}>+</button>
            </span>`}
    </div>`;
  }

  /** Key for the Early Start wedges, shown under the bar on days that have any. */
  private _renderWarmKey(zone: Zone, day: Block[]): TemplateResult | typeof nothing {
    const warm = this._warmUps(zone, this._day, day);
    const es = zone.early_start;
    if (!warm.length || !es) return nothing;
    const rate = es.samples
      ? `${es.rate} °C/h, from ${es.samples} warm-up${es.samples === 1 ? "" : "s"}`
      : `${es.rate} °C/h until one is seen`;
    return html`<div class="actual-key">
      <span class="key" title="Early Start, estimated from the room's heat-up rate: ${rate}"><i class="sw est"></i>~ Est. start</span>
      ${warm.some((w) => w.seen) ? html`<span class="key" title="Early Start seen in the room's history"><i class="sw seen"></i>Seen start</span>` : nothing}
    </div>`;
  }

  private _renderBlockPanel(zone: Zone, day: Block[], i: number): TemplateResult {
    const [s, e, t] = day[i];
    // Equal neighbours stay separate while editing; saving normalises them.
    const set = (v: number | null) => this._editGroup(zone, setTemp(day, i, v));
    const base = t ?? 18;
    const lo = zone.min_temp;
    const hi = zone.max_temp;
    return html`<div class="panel">
      <div class="panel-head">${fmt(s)}–${fmt(e)} · ${t === null ? "off" : `${t} °C`}</div>
      <div class="presets" role="group" aria-label="Temperature">
        <span class="temp-entry">
          <button aria-label="Half a degree cooler" ?disabled=${t !== null && t <= lo}
            @click=${() => set(Math.max(lo, stepTemp(base, -1)))}>−</button>
          <span class="temp-value" aria-live="polite">${t === null ? "Off" : `${t} °C`}</span>
          <button aria-label="Half a degree warmer" ?disabled=${t !== null && t >= hi}
            @click=${() => set(Math.min(hi, stepTemp(base, 1)))}>+</button>
        </span>
        ${this._presets.map(
          (p) => html`<button class="preset ${t === p.temperature ? "on" : ""}" @click=${() => set(p.temperature)}
            style="--c:${tempColour(p.temperature)}" aria-pressed=${t === p.temperature}>
            <i></i><span class="preset-name">${p.name}</span>
            ${p.temperature !== null ? html`<span class="preset-temp">${p.temperature}°</span>` : nothing}
          </button>`,
        )}
      </div>
      <div class="chips">
        <button class="chip" ?disabled=${e - s < 30}
          @click=${() => this._editGroup(zone, splitBlock(day, i))}>Split</button>
        <button class="chip" ?disabled=${i >= day.length - 1}
          @click=${() => this._editGroup(zone, mergeNext(day, i))}>Merge with next</button>
      </div>
    </div>`;
  }

  /**
   * The room's periods for its grouping: one lane per group (Mon–Sun alone,
   * Mon–Fri / Sat / Sun, or each day). Tapping a lane opens that period's
   * editor under it; tapping it again folds it. A single period (Mon–Sun) is
   * shown straight away as its editor.
   */
  private _renderPeriods(zone: Zone, week: Week, detail: TemplateResult): TemplateResult {
    const groups = layoutGroups(this._layout(zone));
    if (groups.length === 1) {
      return html`<div class="period-single"><span class="lane-day on">${groupLabel(groups[0])}</span></div>${detail}`;
    }
    const today = this.hass ? nowIn(this.hass.config.time_zone).day : null;
    return html`<div class="room-week" role="group" aria-label="${zone.name} periods">
      ${groups.map((g) => {
        const open = this._weekOpen && g.includes(this._day);
        return html`<div class="lane ${open ? "open on" : ""}" title=${groupLabel(g)} aria-expanded=${open}
            @click=${() => {
              if (open) {
                this._weekOpen = false;
                this._selected = null;
              } else {
                this._day = today && g.includes(today) ? today : g[0];
                this._weekOpen = true;
                this._openTempForDay();
              }
            }}>
            <span class="lane-day">${groupLabel(g)}</span>
            <div class="bar mini">${this._barContents(zone, week, g, true)}</div>
          </div>
          ${open ? html`<div class="week-detail">${detail}</div>` : nothing}`;
      })}
    </div>`;
  }


  /**
   * The block the Temp panel starts on for the selected day: the one running
   * now when it's today, else the first block that heats, else the first.
   */
  private _defaultBlock(day: Block[]): number {
    const now = this.hass ? nowIn(this.hass.config.time_zone) : null;
    if (now && now.day === this._day) {
      const i = day.findIndex(([s, e]) => s <= now.minute && now.minute < e);
      if (i >= 0) return i;
    }
    return Math.max(0, day.findIndex(([, , t]) => t !== null));
  }

  /** After a day is picked in a room: open its Temp panel ready to edit. */
  private _openTempForDay(): void {
    const zone = this._room ? this._zone(this._room) : undefined;
    const day = zone && this._week(zone)?.[this._day];
    this._closeCopy();
    this._selected = zone && day && this._isAdmin ? this._defaultBlock(day) : null;
  }

  /** Temp | Copy: which panel shows under the bar; pressing the open one closes it. */
  private _renderPanelToggle(day: Block[]): TemplateResult {
    const temp = !this._copyOpen && this._selected !== null;
    const copy = this._copyOpen;
    const openTemp = () => {
      if (temp) {
        this._selected = null;
        return;
      }
      this._closeCopy();
      this._selected = this._defaultBlock(day);
    };
    const openCopy = () => {
      if (copy) {
        this._closeCopy();
        return;
      }
      this._selected = null;
      this._copyOpen = true;
    };
    return html`<span class="toggle panel-toggle" role="group" aria-label="Panel">
      <button class=${temp ? "on" : ""} aria-pressed=${temp} @click=${openTemp}>Temp</button>
      <button class=${copy ? "on" : ""} aria-pressed=${copy} @click=${openCopy}>Copy</button>
    </span>`;
  }

  private _renderCopy(zone: Zone): TemplateResult {
    const group = this._group(zone);
    if (!this._copyOpen) return html``;
    const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
    const week = this._copyScope === "week";
    const others = layoutGroups(this._layout(zone)).filter((g) => !g.includes(this._day));
    const rooms = this._zones.filter((z) => (this._copyTo || z.climate !== zone.climate) && z.week);
    const schedules = this._viewId === AWAY ? [] : (this._house?.list ?? []);
    const into = this._copyTo ?? this._viewId;
    const can = week || this._copyTo ? this._copyRooms.length > 0 : this._copyDays.length > 0 || this._copyRooms.length > 0;
    return html`<div class="panel">
      <div class="panel-top">
        <span class="panel-head">Copy from ${zone.name}${schedules.length > 1 ? ` in ${this._nameOf(this._viewId)}` : ""}</span>
        <span class="panel-actions">
          <button class="btn" @click=${this._closeCopy}>Cancel</button>
          <button class="btn primary" ?disabled=${!can} @click=${this._applyCopy}>Copy</button>
        </span>
      </div>
      <div class="chips copy-row">
        <span class="copy-scope" role="radiogroup" aria-label="What to copy">
          <button role="radio" aria-checked=${!week} class="chip ${!week ? "on" : ""}"
            @click=${() => (this._copyScope = "group")}>${groupLabel(group)}</button>
          <button role="radio" aria-checked=${week} class="chip ${week ? "on" : ""}"
            @click=${() => {
              this._copyScope = "week";
              this._copyDays = [];
            }}>Week</button>
        </span>
        ${!week && others.length
          ? html`<span class="lbl copy-to">to</span>
              ${others.map(
                (g) => html`<button class="chip ${this._copyDays.includes(g[0]) ? "on" : ""}"
                  @click=${() => (this._copyDays = toggle(this._copyDays, g[0]))}>${groupLabel(g)}</button>`,
              )}`
          : nothing}
      </div>
      ${schedules.length > 1
        ? html`<div class="chips copy-row" role="radiogroup" aria-label="Schedule to copy into">
            <span class="lbl">into</span>
            ${schedules.map((x) => html`<button role="radio" aria-checked=${x.id === into} class="chip ${x.id === into ? "on" : ""}"
              @click=${() => {
                this._copyTo = x.id === this._viewId ? null : x.id;
                // The same room is the usual target in another schedule.
                this._copyRooms = this._copyTo ? [zone.climate] : [];
              }}>${x.name}</button>`)}
          </div>`
        : nothing}
      <div class="chips copy-row" title=${week ? "Their whole week and day layout are replaced" : ""}>
        <span class="lbl">${this._copyTo ? "rooms" : week ? "to" : others.length ? "and also in" : "to"}</span>
        ${rooms.map(
          (z) => html`<button class="chip ${this._copyRooms.includes(z.climate) ? "on" : ""}"
            @click=${() => (this._copyRooms = toggle(this._copyRooms, z.climate))}>${z.name}</button>`,
        )}
        ${rooms.length > 1
          ? html`<button class="chip" @click=${() =>
              (this._copyRooms = this._copyRooms.length === rooms.length ? [] : rooms.map((z) => z.climate))}>
              ${this._copyRooms.length === rooms.length ? "None" : "All rooms"}</button>`
          : nothing}
      </div>
      ${this._copyTo
        ? html`<div class="hint copy-plan">Opens ${this._nameOf(this._copyTo)} with the copy ready to save.</div>`
        : !week && this._copyRooms.length
        ? html`<div class="hint copy-plan">
            Writes ${this._copyPlan(this._copyRooms, [...new Set([...group, ...expandToGroups(this._layout(zone), this._copyDays)])]).map((p) => `${p.name}: ${this._daysLabel(this._zone(p.climate)!, p.days)}`).join(" · ")}.
            Each room then needs saving.
          </div>`
        : nothing}
    </div>`;
  }

  private _describe(zone: Zone, c: Changes): string {
    const parts: string[] = [];
    if (c.layout) parts.push(`layout ${LAYOUT_LABEL[this._layout(zone)]}`);
    if (c.days.length) {
      // Name whole groups of the room's layout ("Mon–Fri") rather than each day.
      parts.push(`schedule ${this._daysLabel(zone, c.days)}`);
    }
    if (c.away) {
      const v = this._away(zone);
      parts.push(`away ${v === 0 ? "frost protection" : `${v} °C`}`);
    }
    if (c.mode === "normal") parts.push("as Normal");
    if (c.mode === "own" && !c.days.length) parts.push("own times");
    if (c.early) parts.push(`early start ${this._earlyOn(zone) ? "on" : "off"}`);
    return parts.join("; ");
  }

  private _renderFooter(): TemplateResult | typeof nothing {
    const dirty = this._zones
      .map((z) => ({ z, c: this._changes(z) }))
      .filter(({ z }) => this._dirty(z));
    if (!dirty.length && !this._error) return nothing;
    const sends = dirty.some(({ z }) => this._sends(z)) ? " to Tado" : "";
    const where = this._house && this._viewId !== AWAY ? ` in ${this._nameOf(this._viewId)}` : "";
    return html`
      ${dirty.length
        ? html`<div class="changes">
            <div class="panel-head">Unsaved changes${where}</div>
            ${dirty.map(({ z, c }) => html`<div class="change-row">
              <span>${z.name}: ${this._describe(z, c)}</span>
              ${dirty.length > 1
                ? // Per-room buttons only when several rooms are unsaved; with one,
                  // the Discard / Save to Tado row below does the same.
                  html`<span class="change-actions">
                    <button class="btn" @click=${() => this._discardRoom(z)}>Discard</button>
                    <button class="btn primary" ?disabled=${this._saving} @click=${() => this._save(z)}>Save</button>
                  </span>`
                : nothing}
            </div>`)}
          </div>`
        : nothing}
      ${this._error ? html`<div class="note err">${this._error}</div>` : nothing}
      ${dirty.length
        ? html`<div class="row">
            <button class="btn" @click=${this._discard}>${dirty.length > 1 ? "Discard all" : "Discard"}</button>
            <button class="btn primary" ?disabled=${this._saving} @click=${() => this._save()}>
              ${this._saving ? "Saving…" : `Save${dirty.length > 1 ? " all" : ""}${sends}`}
            </button>
          </div>`
        : nothing}
    `;
  }

  static styles = css`
    ha-card { padding: 12px 14px 14px; }
    button { font: inherit; color: inherit; }
    .head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .title { font-size: 16px; font-weight: 500; flex: 1; }
    .back { border: none; background: none; font-size: 22px; line-height: 1; padding: 0 4px; cursor: pointer; }
    .status { font-size: 12px; }
    .status.ok { color: var(--success-color, #43a047); }
    .status.busy { color: var(--warning-color, #ffa000); }
    .status.err { color: var(--error-color, #db4437); }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
    .chip {
      font-size: 12px; padding: 4px 10px; border-radius: 14px; cursor: pointer;
      border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: none;
      color: var(--secondary-text-color);
    }
    .chip.on { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
    .chip.today:not(.on) { border-color: var(--primary-color); }
    .chip:disabled { opacity: .4; cursor: default; }
    .grid { display: grid; grid-template-columns: minmax(64px, 26%) minmax(0, 1fr) 34px; gap: 5px 6px; align-items: center; margin-top: 6px; }
    .axis { display: flex; justify-content: space-between; font-size: 11px; color: var(--secondary-text-color); }
    .name { border: none; background: none; text-align: left; font-size: 13px; color: var(--secondary-text-color); padding: 0; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--warning-color, #ffa000); margin-left: 4px; vertical-align: middle; }
    .bar { position: relative; height: 22px; border-radius: 4px; overflow: hidden; background: var(--ths-off, rgba(127,127,127,.18)); cursor: pointer; }
    .seg { position: absolute; top: 0; bottom: 0; border-right: 1px solid var(--card-background-color, #fff); font-size: 11px; display: flex; align-items: center; justify-content: center; color: #222; overflow: hidden; }
    .seg.off, .blk.off { color: var(--secondary-text-color); }
    .seg.missing { position: static; color: var(--secondary-text-color); padding-left: 6px; justify-content: flex-start; }
    .now { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--error-color, #db4437); pointer-events: none; }
    .cur { font-size: 12px; color: var(--secondary-text-color); text-align: right; }
    .cur.warn { color: var(--warning-color, #ffa000); font-weight: 600; }
    button.cur.save-room { border: none; border-radius: 4px; padding: 2px 0; cursor: pointer; font-weight: 600; text-align: center;
      background: var(--warning-color, #ffa000); color: #fff; }
    button.cur.save-room:disabled { opacity: .5; cursor: default; }
    .change-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 3px 0; }
    .change-actions { display: flex; gap: 6px; flex: 0 0 auto; }
    .copy-plan { margin: 6px 0 0; }
    .legend { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; font-size: 11px; color: var(--secondary-text-color); }
    .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 4px; vertical-align: -1px; }
    .tabs { margin: 2px 0 8px; }
    .tab {
      display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 4px 12px; border-radius: 8px; cursor: pointer;
      font-size: 14px; border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: none; color: var(--primary-text-color);
    }
    .tab.on { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
    .tab.add { border-style: dashed; color: var(--secondary-text-color); }
    .tab.add.on { color: var(--text-primary-color, #fff); }
    .tab:focus-visible, .btn:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .live { width: 8px; height: 8px; border-radius: 50%; background: var(--success-color, #43a047); flex: none; }
    .tab.on .live { background: currentColor; }
    .state { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; font-size: 13px; margin: 6px 0; }
    .state.on { padding: 6px 8px; border-radius: 8px; background: color-mix(in srgb, var(--primary-color, #03a9f4) 11%, var(--card-background-color, #fff)); }
    .state .quiet { color: var(--secondary-text-color); font-size: 12px; }
    .acts { display: inline-flex; flex-wrap: wrap; gap: 6px; margin-left: auto; }
    .btn.small { padding: 5px 12px; }
    .state > .btn { margin-left: auto; }
    .btn.open { background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent); }
    .btn.danger { color: var(--error-color, #db4437); border-color: currentColor; }
    .form { display: grid; gap: 8px; margin: 6px 0 10px; }
    .form .hint, .form .chips, .form .row { margin: 0; }
    .form .chips { align-items: center; }
    .field { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 32px; }
    .field.check { justify-content: flex-start; }
    .field input[type="text"], .field input[type="date"], .field select {
      font: inherit; font-size: 14px; padding: 6px 8px; min-width: 0; width: 58%; box-sizing: border-box; border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: var(--card-background-color, #fff);
      color: var(--primary-text-color); color-scheme: light dark;
    }
    .gap { flex: 1; }
    .name small { display: block; font-size: 10.5px; line-height: 1.2; color: var(--secondary-text-color); }
    .name small.other { color: var(--primary-color); }
    .follows { opacity: .7; }
    .was { display: flex; height: 4px; margin-top: 2px; border-radius: 2px; overflow: hidden; opacity: .85; }
    .settings.away-tab { grid-template-columns: 1fr auto; max-width: 460px; }
    .hint { font-size: 12px; color: var(--secondary-text-color); margin: 4px 0 8px; }
    .editor { position: relative; height: 120px; touch-action: none; user-select: none; margin-bottom: 4px; }
    .blk { position: absolute; bottom: 0; border-radius: 4px 4px 0 0; border-right: 1px solid var(--card-background-color, #fff); display: flex; justify-content: center; font-size: 11px; color: #222; cursor: pointer; box-sizing: border-box; }
    .blk span { padding-top: 3px; }
    .blk.sel { outline: 2px solid var(--primary-color); outline-offset: 1px; z-index: 1; }
    .handle { position: absolute; top: 0; bottom: 0; width: 18px; margin-left: -9px; cursor: ew-resize; z-index: 2; }
    .handle::after { content: ""; position: absolute; left: 7px; top: 0; bottom: 0; width: 4px; border-radius: 2px; background: var(--primary-color); opacity: .55; }
    .handle:hover::after { opacity: 1; }
    .curline { position: absolute; left: 0; right: 0; border-top: 1px dashed var(--secondary-text-color); pointer-events: none; }
    .panel, .changes { border: 1px solid var(--divider-color, rgba(127,127,127,.4)); border-radius: 8px; padding: 8px 10px; margin-top: 10px; font-size: 13px; }
    .panel-head { font-size: 12px; color: var(--secondary-text-color); margin-bottom: 2px; }
    .note { font-size: 12px; padding: 6px 8px; border-radius: 6px; margin: 6px 0; background: rgba(255,160,0,.14); }
    .note.err { background: rgba(219,68,55,.14); color: var(--error-color, #db4437); }
    .row { display: flex; gap: 8px; justify-content: flex-end; margin-top: 10px; }
    .btn { padding: 6px 12px; border-radius: 6px; border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: none; cursor: pointer; font-size: 13px; }
    .btn.primary { border-color: var(--primary-color); color: var(--primary-color); }
    .btn:disabled { opacity: .5; cursor: default; }
    .handle:focus-visible { outline: none; }
    .handle:focus-visible::after { opacity: 1; box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color) 35%, transparent); }
    .readout {
      position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); z-index: 3;
      pointer-events: none; display: flex; flex-direction: column; align-items: center; gap: 3px;
      padding: 6px 10px 5px; border-radius: 10px; white-space: nowrap;
      background: var(--primary-text-color, #212121); color: var(--card-background-color, #fff);
      box-shadow: 0 6px 18px rgba(0,0,0,.22);
      animation: readout-in .12s ease-out;
    }
    .readout::after {
      content: ""; position: absolute; top: 100%; left: 50%; margin-left: -6px;
      border: 6px solid transparent; border-top-color: var(--primary-text-color, #212121);
    }
    .readout.start { transform: translateX(-14px); }
    .readout.start::after { left: 14px; }
    .readout.end { transform: translateX(calc(-100% + 14px)); }
    .readout.end::after { left: auto; right: 8px; }
    .readout-time { font-size: 22px; font-weight: 600; line-height: 1; letter-spacing: .5px; font-variant-numeric: tabular-nums; }
    .readout-lens { display: flex; gap: 12px; font-size: 11px; opacity: .8; font-variant-numeric: tabular-nums; }
    .readout-lens span { display: inline-flex; align-items: center; gap: 4px; }
    .readout-lens i, .swatch { flex: none; }
    .readout-lens i { width: 8px; height: 8px; border-radius: 2px; }
    @keyframes readout-in { from { opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .readout { animation: none; } .tick { transition: none; } }
    .dims { position: relative; margin: 2px 0 4px; font-size: 10.5px; font-variant-numeric: tabular-nums; color: var(--secondary-text-color); }
    .tick { position: absolute; transform: translateX(-50%); white-space: nowrap; line-height: 14px; transition: color .12s; }
    .tick.first { transform: none; }
    .tick.last { transform: translateX(-100%); }
    /* a dotted leader from each time down to its boundary on the dimension line */
    .tick::after {
      content: ""; position: absolute; left: 50%; top: 13px; height: calc(var(--drop) - 7px);
      border-left: 1px dotted currentColor; opacity: .5;
    }
    .tick.first::after { left: 0; }
    .tick.last::after { left: auto; right: 0; }
    .tick.lit { color: var(--primary-color); font-weight: 600; }
    .tick.lit::after { opacity: 1; border-left-style: solid; }
    .dim {
      position: absolute; height: 14px; display: flex; align-items: center; justify-content: center;
      box-sizing: border-box; padding: 0 3px; cursor: pointer;
    }
    .dim::before {
      /* dotted shaft between two arrowheads */
      content: ""; position: absolute; left: 4px; right: 4px; top: 50%;
      border-top: 1px dotted currentColor; opacity: .7;
    }
    .ah { position: absolute; top: 50%; width: 0; height: 0; margin-top: -3px; border: 3px solid transparent; opacity: .8; }
    .ah.l { left: 1px; border-left: 0; border-right: 4px solid currentColor; }
    .ah.r { right: 1px; border-right: 0; border-left: 4px solid currentColor; }
    .dim.tiny::before, .dim.tiny .ah { opacity: .35; }
    .dim span { position: relative; z-index: 1; padding: 0 4px; background: var(--card-background-color, #fff); color: var(--primary-text-color); font-size: 11px; }
    /* inside the tinted panel, label patches match the wash near the bottom */
    /* panels inside the tinted room box are solid card colour, so they read as layers */
    .inline .panel { background: var(--card-background-color, #fff); }
    .inline .dim span { background: var(--card-background-color, #fff); }
    .dim.sel { color: var(--primary-color); }
    .dim.sel span { color: var(--primary-color); font-weight: 600; }
    /* Early Start warm-up wedges: stripes in the coming block's colour */
    .warm {
      position: absolute; bottom: 0; z-index: 1; pointer-events: none; box-sizing: border-box;
      background: repeating-linear-gradient(135deg, var(--warm) 0 3px, transparent 3px 7px);
    }
    .bar .warm { top: 0; }
    .warm.est { opacity: .6; border-left: 1.5px dashed var(--warm); }
    .warm.seen { opacity: 1; border-left: 2px solid var(--primary-text-color); }
    .warm-at {
      position: absolute; bottom: 100%; left: 0; transform: translateX(-50%); margin-bottom: 2px;
      font-size: 10.5px; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--primary-text-color);
    }
    .warm.est .warm-at { font-style: italic; color: var(--secondary-text-color); }
    .warm.seen .warm-at { font-weight: 600; }
    .key { display: inline-flex; align-items: center; gap: 6px; margin: 4px 12px 0 0; }
    .sw { width: 18px; height: 10px; border-radius: 2px; --warm: #ef8a6a; background: repeating-linear-gradient(135deg, var(--warm) 0 3px, transparent 3px 7px); }
    .sw.est { opacity: .6; border-left: 1.5px dashed var(--warm); }
    .sw.seen { border-left: 2px solid var(--primary-text-color); }
    .inline {
      grid-column: 1 / -1; margin: -4px -10px 8px; padding: 4px 10px 10px; border-radius: 10px;
      /* a soft wash of the theme's accent, so the open room reads as part of its
         blue-outlined row; mixed from theme colours so it works light and dark */
      --wash: color-mix(in srgb, var(--primary-color, #03a9f4) 11%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--primary-color, #03a9f4) 32%, transparent);
      background: var(--wash);
      animation: inline-in .16s ease-out; min-width: 0;
    }
    /* the open room's summary row, inside its box, on the same columns as the rest */
    .inline-row {
      display: grid; grid-template-columns: minmax(64px, 26%) minmax(0, 1fr) 34px; gap: 5px 6px;
      align-items: center; margin-bottom: 6px;
    }
    .inline-row .name { color: var(--primary-text-color); font-weight: 500; }
    @keyframes inline-in { from { opacity: 0; transform: translateY(-4px); } }
    @media (prefers-reduced-motion: reduce) { .inline { animation: none; } }
    .panel.schedule { margin-top: 6px; padding: 6px 10px 8px; font-size: inherit; }
    .panel.schedule > .top .chips.layout { margin-top: 2px; }
    .panel.schedule > .inline-head { padding-bottom: 6px; margin-bottom: 4px; border-bottom: 1px solid var(--divider-color, rgba(127,127,127,.2)); }
    .inline-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
    .btn.show-all { padding: 4px 12px; }
    .grid.week .axis { padding-left: 52px; }
    .grid.week { row-gap: 9px; }
    .lanes { display: grid; gap: 2px; min-width: 0; border-radius: 5px; }
    .lanes.open { box-shadow: 0 0 0 2px var(--primary-color); }
    .lane { display: grid; grid-template-columns: 46px 1fr; align-items: center; gap: 6px; cursor: pointer; }
    .lane-day { font-size: 10.5px; color: var(--secondary-text-color); text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .lane.on .lane-day { color: var(--primary-color); font-weight: 600; }
    .bar.mini { height: 9px; border-radius: 3px; }
    .bar.mini .seg { border-right-width: 1px; }
    .lane:hover .bar.mini { filter: brightness(.96); }
    .name.open { color: var(--primary-text-color); font-weight: 500; }
    .bar.open { box-shadow: 0 0 0 2px var(--primary-color); }
    .hint-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 4px 0 8px; }
    .hint-row .hint { margin: 0; }
    .hint-row .chip { flex: none; margin: 0; }
    .actual { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; overflow: visible; }
    .calling { fill: var(--state-climate-heat-color, #ff8100); opacity: .55; }
    .trace, .trace-halo { fill: none; vector-effect: non-scaling-stroke; stroke-linejoin: round; stroke-linecap: round; }
    .trace { stroke: var(--primary-text-color, #212121); stroke-width: 1.4; opacity: .8; }
    .trace-halo { stroke: var(--card-background-color, #fff); stroke-width: 4; opacity: .85; }
    .keys { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 12px; margin: 2px 0 6px; }
    .keys:empty { display: none; }
    .actual-key { display: contents; font-size: 11px; color: var(--secondary-text-color); }
    .keys { font-size: 11px; color: var(--secondary-text-color); line-height: 1.4; }
    .actual-key .key { margin: 0; }
    .actual-key .when { margin-left: auto; order: 9; font-variant-numeric: tabular-nums; }
    .actual-key .err { color: var(--error-color, #db4437); }
    .k-line { width: 16px; height: 0; border-top: 2px solid var(--primary-text-color); }
    .actual-key .stale { color: var(--warning-color, #b26a00); }
    .k-bar { width: 6px; height: 11px; border-radius: 1px; background: var(--state-climate-heat-color, #ff8100); }
    .grab { position: absolute; left: 0; right: 0; top: -5px; height: 12px; cursor: ns-resize; z-index: 1; touch-action: none; }
    .grab::after {
      content: ""; position: absolute; left: 50%; top: 4px; width: 22px; margin-left: -11px; height: 3px; border-radius: 2px;
      background: var(--primary-text-color, #212121); opacity: 0; transition: opacity .12s;
    }
    .blk:hover .grab::after, .blk.sel .grab::after, .blk.lifting .grab::after { opacity: .45; }
    .blk.lifting { transition: none; outline: 2px solid var(--primary-color); outline-offset: 1px; z-index: 1; }
    .presets { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
    .preset {
      display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px 4px 6px; border-radius: 14px; cursor: pointer;
      font-size: 12px; border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .preset i { width: 14px; height: 14px; border-radius: 4px; background: var(--c); flex: none; box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
    .preset-temp { color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .preset.on { border-color: var(--primary-color); box-shadow: 0 0 0 1px var(--primary-color); }
    .preset.on .preset-name { font-weight: 600; }
    .preset:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    .temp-entry {
      display: inline-flex; align-items: center; border: 1px solid var(--divider-color, rgba(127,127,127,.4));
      border-radius: 14px; overflow: hidden; background: var(--card-background-color, #fff); height: 28px;
    }
    .temp-entry button { border: none; background: none; cursor: pointer; padding: 0 10px; height: 100%; font-size: 15px; color: var(--secondary-text-color); }
    .temp-entry button:disabled { opacity: .35; cursor: default; }
    .temp-value { min-width: 50px; text-align: center; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--primary-text-color); }
    .temp-entry button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .under > .panel-toggle { margin-left: auto; }
    .hint-buttons { display: inline-flex; gap: 6px; flex: none; }
    .head-actions { display: inline-flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 8px; margin-left: auto; }
    .room-save { display: inline-flex; align-items: center; gap: 6px; margin-left: 4px; }
    .room-save .btn { padding: 4px 12px; }
    .room-unsaved { font-size: 12px; color: var(--warning-color, #b26a00); cursor: help; }
    .inline-head .status { margin-right: auto; }
    .panel-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 2px; }
    .panel-actions { display: inline-flex; gap: 8px; }
    .copy-row { align-items: center; }
    .copy-row .lbl { min-width: 68px; }
    .copy-scope { display: inline-flex; gap: 6px; margin-right: 12px; }
    .copy-row .lbl.copy-to { min-width: 0; margin: 0 2px 0 4px; }
    .panel-actions .btn { padding: 4px 12px; }
    .room-week { display: grid; gap: 3px; margin: 6px 0 2px; }
    .room-week .lane { grid-template-columns: 56px 1fr; }
    .period-single { margin: 6px 0 2px; }
    .period-single .lane-day { text-align: left; }
    .room-week .lane.open .lane-day { color: var(--primary-color); font-weight: 600; }
    .room-week .lane.open .bar.mini { box-shadow: 0 0 0 2px var(--primary-color); }
    .week-detail { margin: 6px 0 10px 62px; min-width: 0; }
    .layout { align-items: center; }
    .lbl { font-size: 12px; color: var(--secondary-text-color); margin-right: 2px; }
    /* "Select" and "Days" share a width so their chips line up */
    .layout .lbl, .days-row .lbl { min-width: 40px; }
    .days-row { align-items: center; }
    .under { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .under > .actual-key { margin: 0; }
    .under > .row { margin: 0 0 0 auto; }
    /* side by side when there's room, stacked on a phone */
    /* Day controls on the left, room settings in the top right; wraps under on a phone */
    .top { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 4px 24px; }
    .top-main { flex: 1 1 300px; min-width: 0; }
    .settings { flex: 0 0 auto; display: grid; grid-template-columns: auto auto; align-items: center; gap: 6px 12px; margin: 6px 0; }
    .setting { display: contents; }
    .settings .toggle, .settings .stepper, .settings .setting-note, .settings .setting-value { justify-self: end; }
    @media (max-width: 520px) { .settings { flex-basis: 100%; grid-template-columns: 1fr auto; } }
    .setting-name { font-size: 14px; cursor: help; }
    .setting-note { font-size: 12px; color: var(--secondary-text-color); }
    .setting-value { min-width: 52px; text-align: center; font-size: 14px; font-variant-numeric: tabular-nums; }
    .toggle, .stepper { display: inline-flex; align-items: center; border: 1px solid var(--divider-color, rgba(127,127,127,.4)); border-radius: 16px; overflow: hidden; }
    .toggle button, .stepper button {
      border: none; background: none; cursor: pointer; font-size: 13px; padding: 4px 12px; color: var(--secondary-text-color);
    }
    .toggle button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .stepper button { font-size: 16px; line-height: 1; padding: 4px 11px; }
    .toggle button:disabled, .stepper button:disabled { opacity: .4; cursor: default; }
    .toggle button:focus-visible, .stepper button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
  `;
}

if (!customElements.get("tado-hijack-schedule-card")) {
  customElements.define("tado-hijack-schedule-card", TadoHijackScheduleCard);
  (window as unknown as { customCards: unknown[] }).customCards ??= [];
  (window as unknown as { customCards: unknown[] }).customCards.push({
    type: "tado-hijack-schedule-card",
    name: "Tado Hijack schedule",
    description: "View and edit Tado heating schedules for every room.",
    preview: false,
  });
  console.info(`%c tado-hijack-schedule-card ${VERSION} `, "background:#185FA5;color:#fff");
}
