# What CI runs (.github/workflows/validate.yml), in one command. hassfest and the HACS
# check run only in CI.
.PHONY: check
check:
	ruff check . && ruff format --check .
	pytest -q
	cd frontend && npm run typecheck && npm test && npm run build
	git diff --exit-code -- custom_components/tado_hijack_schedules/frontend/
