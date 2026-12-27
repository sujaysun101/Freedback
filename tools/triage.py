"""Feedback triage scoring by impact words and frequency."""

KEYWORDS = {"crash": 5, "broken": 4, "slow": 2, "confusing": 2, "love": 1}


def score(text):
    t = (text or "").lower()
    return sum(w for k, w in KEYWORDS.items() if k in t)


def _safe_count(value):
    try:
        return max(int(value), 1)
    except (TypeError, ValueError):
        return 1


def rank(items):
    valid = [it for it in (items or []) if isinstance(it, dict)]
    return sorted(
        valid,
        key=lambda it: score(it.get("text")) * _safe_count(it.get("count", 1)),
        reverse=True,
    )


def top_issue(items):
    r = rank(items)
    return r[0] if r else None
