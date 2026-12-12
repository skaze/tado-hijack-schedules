// DOM-free helpers for the heating card, kept apart so they can be unit tested in Node.

export type Hass = any; // eslint-disable-line @typescript-eslint/no-explicit-any
export type State = { entity_id: string; state: string; attributes: Record<string, any> } | undefined; // eslint-disable-line @typescript-eslint/no-explicit-any

/** The entity of `domain` on the same device as `entity` whose id ends with `suffix`. */
export function sibling(hass: Hass, entity: string, domain: string, suffix: string): string | undefined {
  const reg = hass?.entities as Record<string, { device_id?: string }> | undefined;
  const device = reg?.[entity]?.device_id;
  if (reg && device) {
    const hit = Object.keys(reg).find(
      (id) => id.startsWith(`${domain}.`) && id.endsWith(suffix) && reg[id]?.device_id === device,
    );
    if (hit) return hit;
  }
  const guess = `${domain}.${entity.split(".")[1]}${suffix}`;
  return hass?.states?.[guess] ? guess : undefined;
}

/** "17 °C" → 17. */
export function parseTemp(message: unknown): number | null {
  const n = parseFloat(String(message ?? "").replace(/[^\d.\-]/g, ""));
  return Number.isFinite(n) ? n : null;
}

/** "2026-12-12 16:00:00" → "16:00". */
export function hhmm(s: unknown): string | null {
  const m = String(s ?? "").match(/(\d{2}):(\d{2})/);
  return m ? `${m[1]}:${m[2]}` : null;
}

/** Whether a presence entity says the home is away (Tado mode AWAY, not_home, or a presence binary sensor off). */
export function isAway(st: State): boolean {
  if (!st) return false;
  const s = String(st.state).toUpperCase();
  if (s === "AWAY" || s === "NOT_HOME") return true;
  return st.entity_id.startsWith("binary_sensor.") && s === "OFF";
}
