# tado-hijack-schedules

Heating and hot-water schedules for the house's Tado zones, kept as code.
Home Assistant talks to Tado through the **Tado Hijack** integration ("Tado Bridge" entities).

## Layout

| Path | What |
|---|---|
| `zones.yaml` | Every Tado zone, keyed by its HA `climate.*` entity_id |
| `schedules/` | One file per zone (`<entity_id>.yaml`): the intended weekly schedule |

## Status

Initial setup only. No schedules captured yet. Next steps:

1. Export each zone's current Tado schedule into `schedules/`.
2. Decide on the apply path (Tado Hijack service calls from HA, or a script).

## Secrets

None live in this repo. If a Tado token is ever needed, it goes in
`~/.config/tado-hijack-schedules/.env`, loaded by direnv.
