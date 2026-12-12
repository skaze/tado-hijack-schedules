# Tado Hijack Schedules

Edit Tado heating schedules from Home Assistant, and keep them in step with the Tado app.

- **One schedule helper per room** (`schedule.heating_<room>`), seeded from the room's current Tado weekly plan. Each block carries its temperature; gaps are heating off.
- **Two-way sync.** Edit the helper (with the card, HA's helper dialog or an automation) and the change goes to Tado. Edit in the Tado app and the helper follows.
- **A dashboard card** showing every room across 24 hours, plus a per-room editor: drag block edges (15-minute snap), tap a block to set a temperature or turn it off, split and merge blocks, copy a day to other days and rooms, review the changes and then save.
- **Day layouts.** Edit a room as **Mon–Sun** (one schedule), **Mon–Fri · Sat · Sun** (three periods) or **Each day** (seven), chosen with **Select** in the room. The room shows one lane per period; tap a lane to edit that period under it. Editing a period writes all its days, and Tado can stay on its seven-day timetable. Choosing a layout takes effect straight away and never changes the schedule; if the days in a period differ, the editor says so, and an edit you then make applies to the whole period.
- **Save or discard one room**: when an open room has unsaved changes, its own **Save** and **Discard** sit beside its status; the bar at the bottom still saves or discards every room.
- **Copy a whole schedule** from one room to others (week and layout), as well as a day or group of days. Copying into a day that belongs to a set (Mon–Fri, Mon–Sun) changes the whole set in that room's grouping; the panel shows what each room will get, and each target room is marked unsaved with its own Save until it is sent to Tado.
- **Temperatures three ways.** Tap a block (or press **Temp**, beside Actual) for its panel: −/+ in half degrees, or one of five named presets. Or grab the top edge of a block and drag it up or down; drag it right down to turn it off.
- **Presets** are set in the integration's options (Settings → Devices & services → Tado Hijack Schedules → Configure): five names and temperatures, 0 meaning off. They default to Off, Setback 13°, Eco 16°, Comfort 19° and Warm 21°, and each shows in its colour on the same scale as the blocks. They replace the card's `quick_temps`.
- **Exact times while you edit.** Each boundary's time sits under the bar, with a dotted line across each block showing its length. Dragging an edge shows the time live above it, in 15-minute steps (arrow keys work too).
- **Actual overlay** in the room editor: an **Actual** toggle (remembered per browser) traces the room temperature over the schedule and draws a bar wherever the radiator was calling for heat (taller for more heating power). It covers the most recent date for the selected day, today up to now, and the date is shown. It reads Home Assistant's history, using the room's sensor from the card's `sensors` option if set, else the climate entity, so the recorder must keep enough days.
- **Early Start** per room, switched in the room editor and saved with the rest. When it's on, striped wedges show when the heating should come on before each warmer block. A faint wedge with a `~` time is an estimate from the room's heat-up rate. A solid wedge with the time in bold is when Tado was actually seen starting (on that weekday in the last week). Tado never says when it will start, so the integration watches the room's heating power: heating that starts at least 15 minutes before a warmer block, and that the current block doesn't explain, counts as Tado's early start. Each one it sees nudges that room's heat-up rate (which starts at 1.5 °C an hour) part of the way, so one odd morning can't swing it.
- **Away temperature** per room: what Tado heats to when everyone is out. It is read live from Tado (through Hijack) and is only written when you change it and save. A room with none set shows **Frost protection**, as Tado treats it. If Tado hasn't reported a value, the card says so and offers no controls, so nothing can overwrite what's configured in Tado.

It sits on top of [Tado Hijack](https://github.com/banter240/tado_hijack), which does the Tado API work (`tado_hijack.set_schedule` and the `calendar.*_zone_plan` cache). This integration makes no Tado API calls of its own.

| House view | Room editor |
| --- | --- |
| ![House view](docs/house.png) | ![Room editor](docs/room.png) |

## Requirements

- Home Assistant 2026.8 or later
- Tado Hijack, set up, with weekly plans cached. Press *Fetch All Weekly Plans* once, or let your own refresh automation do it.

## Install

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/skaze/tado-hijack-schedules` as an **Integration**.
2. Download **Tado Hijack Schedules** and restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration → Tado Hijack Schedules**, then pick the rooms to manage. Start with one.
4. Add the card to a dashboard. It loads automatically, with no resource to add:

```yaml
type: custom:tado-hijack-schedule-card
title: Heating schedule          # optional
zones:                           # optional, defaults to every managed room
  - climate.winnies_room
sensors:                         # optional, room sensor used for the "now" reading
  climate.living_room: sensor.living_room_temperature
quick_temps: [16, 18, 19, 20, 21]  # optional, superseded by the integration's presets
```

With exactly one room in `zones`, the card is that room's editor, always open (no summary rows), which suits a per-room dashboard section:

```yaml
type: custom:tado-hijack-schedule-card
zones: [climate.winnies_room]
sensors:
  climate.winnies_room: sensor.winnies_room_temperature_sensor_temperature
min_temp: 12                     # optional, bar-height scale in the room editor
max_temp: 22
```

Only admins can edit; everyone else gets a read-only view.

### Heating card

A compact two-line control for one room, loaded with the schedule card (no resource to add):

- **Line 1:** the mode (Auto, Override, Off or Away) and the room temperature, the valve demand (%), and −/target/+ to set an override.
- **Line 2:** what the schedule asks for now and until when, the override and when it ends with a button back to the schedule, and a button that opens the room's schedule editor inline (tapping the schedule text does the same; remembered per browser).
- The mode word, the radiator icon and the temperature are coloured on the same feeling scale as the schedule blocks (cold, chilly, cool, fresh, comfortable, comfortably warm, warm, very warm, hot, excessive from 24 °C).

```yaml
type: custom:tado-hijack-heating-card
entity: climate.living_room
sensor: sensor.living_room_temperature        # optional, room sensor for the temperature and the editor
presence: sensor.tado_home_hub_tado_mode      # optional, shows "Away" when this says AWAY / not_home / off
overlay: manual                               # optional, manual (default) or next_block for −/+ overrides
manual_label: "→ 00:00"                       # optional, text for a manual override's end (default "manual")
step: 0.5                                     # optional
name: Heating                                 # optional, fixed label instead of the mode
schedule: true                                # optional, false hides the schedule button
```

The zone's plan calendar, zone mode, heating power and resume button are found from the climate entity's device; set `plan`, `zone_mode`, `demand` or `resume` to override them. −/+ waits 1.5 s after the last tap, then calls `tado_hijack.set_mode`. The schedule editor works for rooms this integration manages; for other rooms set `schedule: false`.

## How the sync decides

For each room the integration remembers the week that both sides last agreed on (`last_synced`, which survives restarts). When either side changes:

| Helper | Tado | Result |
| --- | --- | --- |
| changed | unchanged | Pushed to Tado, after a short debounce (default 5 s) |
| unchanged | changed | Pulled into the helper |
| changed | changed | **Conflict**: HA wins and is pushed; a notification says which days |

- **Pushes write only what changed.** With the default *Per weekday* timetable, only changed days are written, and days with identical blocks share one call. If the room is still on Tado's one-day or Mon–Fri/Sat/Sun timetable, the first push writes the whole week, then activates seven-day. *Simplest that fits* (in options) picks one-day or Mon–Fri/Sat/Sun when the week allows it.
- **A push is confirmed** only when Hijack's cached plan equals what was sent. If that doesn't happen within the timeout (default 90 s), the room's plan is fetched once (1–2 API calls); if it still doesn't match, the room goes to `error`.
- **Pulls only happen when Hijack's cache changes.** Tado-app edits arrive as fast as you refresh plans, so an hourly *Fetch All Weekly Plans* automation means within the hour.
- **No echo loops.** A pull records the new week before writing the helper, so the helper change it causes is ignored. A push only completes once Tado matches.
- **First link to an existing helper:** if it differs from Tado, Tado wins (the heating doesn't change) and you're told.
- **A helper block with no `temperature`** (for example, one added outside the card) puts the room in `error`, and nothing is sent.

## Entities, events, service

- `sensor.<room>_schedule_sync`, attached to the Tado room device: `in_sync`, `pending`, `pushing`, `waiting_for_tado`, `conflict` or `error`. Attributes give the linked helper, the last push and pull, and the last message.
- Event `tado_hijack_schedules_event`, with `type` one of `created`, `pulled`, `pushed`, `conflict`, `error` or `linked`, plus `climate`, `helper`, `zone`, `days` and `message`. Use it to send notifications your own way.
- Service `tado_hijack_schedules.sync_zone` (`entity_id`, `direction: reconcile | pull | push`). `pull` also recreates a deleted helper.
- Websocket commands used by the card: `tado_hijack_schedules/zones`, `/subscribe`, and `/save` (admin only). `/save` takes `climate` plus any of `week`, `layout` (`one_day`, `three_day` or `seven_day`) and `away_temperature` (°C, 0 is frost protection).
- `/save` also takes `early_start` (true/false), written through Hijack's `switch.<room>_early_start`. What's been learned about each room's warm-ups is stored with the sync state and logged when it changes.
- Layouts are stored with the integration's sync state, so every device sees the same one. The away temperature is written through Tado Hijack's `number.<room>_away_temperature`.

## Notes and limits

- Hot water isn't managed.
- Home Assistant has no service for writing schedule helpers. The integration uses the same storage collection that HA's helper dialog writes through, which it finds behind the `schedule/update` websocket command, so validation and storage are HA's own. That lookup depends on a core internal. It's isolated in `helper_store.py` and tested against real HA; if a future HA release changes it, setup fails with a clear error and Tado is left untouched.
- Times are whole minutes and the card snaps to 15. Temperatures follow the room's step (0.5 °C on Tado).

## Development

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements_test.txt
pytest -q && ruff check .

cd frontend && npm ci
npm test && npm run typecheck && npm run build   # writes the bundled card into custom_components/
```

The built card (`custom_components/tado_hijack_schedules/frontend/heating-schedule-card.js`) is committed so that HACS installs need no build step; CI fails if it is stale. To release, bump `version` in `manifest.json` and `VERSION` in `frontend/src/card.ts`, rebuild, then tag `vX.Y.Z`.

MIT licence.

## Secrets

None live in this repo. If a Tado token is ever needed, it goes in
`~/.config/tado-hijack-schedules/.env`, loaded by direnv.
