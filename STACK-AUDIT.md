# STACK-AUDIT: `Freedback`

**Audited:** `2027-01-01` | **Default Branch:** `main`

## Nine Workstream Audit

| Workstream | Current State (Verified from Repo) | Gaps / Action |
|---|---|---|
| **Frontend** | Next.js / React app under `Freedback/freedback-app/frontend/` + static `SujaySunWebsite/` | Consolidate legacy `SujaySunWebsite/` reference cleanly |
| **Backend / API** | Python utilities under `tools/` (theme classifier & formula-safe CSV exporter) | No live owned-model HTTP endpoint wired on `main` yet |
| **Database** | Schema definitions in companion `Freedback-` repo | Wire standalone PostgreSQL (Aiven free tier `free-1-1gb`) |
| **Auth** | Auth modal & `/login`, `/register` UI under `freedback-app/frontend/` | Verify fail-closed server sessions & RBAC end-to-end |
| **Cloud / Hosting** | Starter `infra/`, `monitoring/prometheus.yml`, `loadtest/k6_smoke.js` | Deploy live backend/frontend endpoints and Prometheus targets |
| **AI / ML** | **Blocker:** From-scratch Freedback LLM trainer/tokenizer/transformer code is **not** in this repo (lives in **Muse**, pending migration to `FreedbackML`). | Migrate Freedback LLM tranche into companion `FreedbackML` repo |
| **Hardware / Firmware** | Not applicable | Software-only product |
| **CI / CD & Tests** | `tests/` (Python unittest, **14/14 OK** on `2027-01-01`) + `.github/workflows/ci.yml` | Add ML eval-gate CI job once `FreedbackML` is migrated |
| **Repo Hygiene** | `.gitignore` present, `__pycache__/` cleaned (`6323203`), zero tracked `.env*` | Keep companion ML training artifacts out of product repo |

## Baseline Status (`2027-01-01`)
- Python tools & tests: **14/14 OK** (`tools/theme_cluster.py`).
- Core owned-model inference flow: **blocked** pending migration of the Freedback LLM source from **Muse** into `FreedbackML`.
