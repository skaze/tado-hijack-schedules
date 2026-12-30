# Tado Hijack Schedules

Edit Tado heating schedules from Home Assistant, and keep them in step with the Tado app.

- **One schedule helper per room** (`schedule.heating_<room>`), seeded from the room's current Tado weekly plan. Each block carries its temperature; gaps are heating off.
- **Two-way sync.** Edit the helper (with the card, HA's helper dialog or an automation) and the change goes to Tado. Edit in the Tado app and the helper follows.
- **A dashboard card** showing every room across 24 hours, plus a per-room editor: drag block edges (15-minute snap), tap a block to set a temperature or turn it off, split and merge blocks, copy a day to other days and rooms, review the changes and then save.
- **Named schedules** for the house. **Normal** is the main one; add as many others as you like (Home all day, Warm, …) and switch between them without losing any. See [Named schedules](#named-schedules).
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

## Named schedules

![A named schedule](docs/schedules.png)

Each schedule is a tab in the card, with a dot on the one that is on. **Normal** starts as whatever each room runs today.

- **Make one** with **+ New**: copy any schedule, optionally warmer or cooler by up to 5° in the rooms you pick, or with each room's Saturday used every day (for holidays at home).
- **As Normal or own times.** In every schedule but Normal, a room either follows Normal, later edits included, or has its own times. Editing a room gives it its own times; **As Normal** puts it back. A thin strip under a bar shows Normal where the two differ.
- **Switch** with **Use …**: until you switch back, until the end of a day, or between two dates. Normal comes back by itself, or with one tap on **Back to Normal**. One room can be on a different schedule from the house; the next whole-house switch ends that.
- **Record.** Run the heating by hand for a day, then **Record** turns what the rooms were set to into the schedule you're viewing, for you to look over and save. It reads Home Assistant's history, so any of the last few days works, not only today. Time when everyone was out, and the rest of today, keep the schedule's own times, and a head start from Early Start isn't recorded.
- **Copy** in a room can copy a day or the week into another schedule.
- **Away** is its own tab, with each room's away temperature. Tado still turns it on by itself, over whichever schedule is on.

How it works: the schedule helpers, and so Tado, always hold the schedule that is on. An edit made anywhere, the Tado app included, therefore belongs to that schedule. Before a switch, the rooms that will change have their plans re-read from Tado (1–2 API calls each), so a recent edit in the app is filed under the old schedule rather than lost. If Tado refuses part of a switch, the room shows an error and nothing is copied back into your schedules; the missing part is sent again when the plan next changes in Hijack's cache, or with `sync_zone` and `direction: push`.

Don't also write whole schedules to Tado from your own scripts (`tado_hijack.set_schedule`): that counts as an edit to whichever schedule is on. Use the services below.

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
- `select.heating_schedule`: the schedule the house is on. Choosing an option switches until something else is chosen. Attributes: `until`, `exceptions` and `planned`. Use it as a trigger for anything that should follow the schedule, such as hot water.
- Service `tado_hijack_schedules.use_schedule` (`schedule` by name, optional `entity_id`, `start`, `until`).
- Service `tado_hijack_schedules.save_schedule` (`schedule`, `entity_id`, `plan`) sets one room's times in a schedule, creating it if needed. `plan` has the shape of the `plan` attribute on Hijack's `calendar.*_zone_plan`.
- Event `tado_hijack_schedules_event`, with `type` one of `created`, `pulled`, `pushed`, `conflict`, `error`, `linked` or `switched`, plus `climate`, `helper`, `zone`, `days` and `message`. `switched` has `schedule`, `previous`, `until` and `rooms` instead. Use it to send notifications your own way.
- Service `tado_hijack_schedules.sync_zone` (`entity_id`, `direction: reconcile | pull | push`). `pull` also recreates a deleted helper.
- Websocket commands used by the card: `tado_hijack_schedules/zones`, `/subscribe`, and `/save` (admin only). `/save` takes `climate` plus any of `week`, `layout` (`one_day`, `three_day` or `seven_day`) and `away_temperature` (°C, 0 is frost protection).
- `/save` also takes `early_start` (true/false), written through Hijack's `switch.<room>_early_start`. What's been learned about each room's warm-ups is stored with the sync state and logged when it changes.
- `/save` takes `schedule` (an id; the one the room is on if left out), and a `week` of null puts the room back to As Normal. `/schedule/create`, `/rename`, `/delete`, `/use` and `/cancel_plan` (admin only) manage the schedules.
- Layouts and named schedules are stored with the integration's sync state, so every device sees the same ones. The away temperature is written through Tado Hijack's `number.<room>_away_temperature`.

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
