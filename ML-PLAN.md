# ML-PLAN: `Freedback` *(Companion Hub: `FreedbackML`)*

**Updated:** `2027-01-01` | **Status:** `blocked_on_source_migration` | **`production_ready`: `false`**

## 1. Honest ML Task
Power feedback theme clustering, severity classification, and grounded summary drafting using our **owned from-scratch Freedback LLM** (own tokenizer, transformer, PyTorch trainer, LangChain wrapper around our model only, LangSmith tracing gated on runtime key).

## 2. Companion Repo Placement
- **Code home:** Separate brand-case companion repo **`FreedbackML`** (migrated from **Muse** — not currently present in `Freedback` or `Freedback-` on GitHub).
- **This repo holds:** Only the client integration and HTTP serving contract.

## 3. Data & Labeling
- Consented product feedback text + synthetic seed feedback (**synthetic data strictly labeled synthetic** everywhere it appears).
- Held-out eval set frozen before training; trainer never reads eval split.

## 4. Pre-Committed Eval Bar (Set Before Training)
| Metric | Threshold to Exit Shadow Mode |
|---|---|
| Schema-valid structured output rate | `>= 98%` |
| Theme classification macro-F1 (held-out) | `>= 0.80` |
| Severity recall on high/critical items | `>= 0.90` |
| Groundedness (zero fabricated quotes/metrics) | `>= 95%` (human scoring pass) |

## 5. Serving & Shadow-Mode Plan
- HTTP serving endpoint reports `production_ready: false` truthfully until held-out evals AND human review pass.
- Until cleared, runs in **shadow mode** only (real inputs logged, zero user-facing replacement).
- Zero third-party LLM APIs wired as product intelligence.

## 6. Cloud GPU Budget & Cost Tracking
- **Approved tier (`2027-01-01`):** **`$0` free tier only** — **Google Colab free GPU** (or Kaggle GPU / Lightning AI free tier).
- **Estimated cost (tranche 5):** `$0.00` (free-tier Colab T4/equivalent; device-agnostic PyTorch script must refuse to start GPU-less for real training, with AMP mixed precision + checkpoints + resume).
- **Actual cost:** `$0.00` (not yet run — blocked on migrating Freedback LLM source from **Muse**).
