# Working in this repo

A Home Assistant integration and card, installed through HACS. The README says what it does and how it is built.

## Hard rules

- The integration makes no Tado API calls of its own. Everything goes through Tado Hijack.
- A change to what is written to Tado, or when (`sync.py`, `switcher.py`, `helper_store.py`), is tried on a real Home Assistant before release, and the owner sees the result first.
- No secrets, tokens, home names or addresses in the repo. It is public.

## How a change lands

- `make check` runs what CI runs: lint, tests, the card's type check, tests and build. It must pass before a merge.
- Code goes on a short-lived branch. Merge it yourself once `make check` passes, and tell the owner in one line what changed.
- Open a pull request and leave it for the owner only when the change alters what is written to Tado, or what the integration may reach.
- The built card is committed. Rebuild it when `frontend/src/` changes; CI fails if it is stale.
- A version is given only on release: bump `manifest.json` and `VERSION` in `frontend/src/card.ts`, rebuild, tag `vX.Y.Z`. Not on every change.
- Git is the changelog. Release notes are generated from it.
