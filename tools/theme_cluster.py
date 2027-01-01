"""Deterministic keyword-based feedback theme grouper & formula-safe CSV exporter for Freedback."""

from __future__ import annotations

import csv
import io
from collections import Counter

THEME_KEYWORDS: dict[str, tuple[str, ...]] = {
    "performance": ("slow", "lag", "freeze", "latency", "timeout", "crash"),
    "billing": ("price", "pricing", "invoice", "charge", "refund", "plan", "cost"),
    "ux": ("confusing", "button", "layout", "mobile", "dark mode", "navigation", "onboarding"),
    "security": ("auth", "login", "password", "sso", "permission", "role", "token"),
    "feature_request": ("add", "support", "export", "integration", "api", "webhook"),
}


def _csv_cell(value: object) -> str:
    text = str(value if value is not None else "")
    if text and text[0] in ("=", "+", "-", "@", "\t", "\r"):
        return "'" + text
    return text


def classify_theme(text: str) -> str:
    cleaned = (text or "").strip().lower()
    if not cleaned:
        raise ValueError("feedback text must be non-empty")
    for theme, words in THEME_KEYWORDS.items():
        if any(w in cleaned for w in words):
            return theme
    return "general"


def summarize_themes(items: list[str]) -> list[tuple[str, int]]:
    counts: Counter[str] = Counter()
    for item in items:
        counts[classify_theme(item)] += 1
    return sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))


def export_themes_csv(items: list[str]) -> str:
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["theme", "feedback"])
    for item in items:
        writer.writerow([classify_theme(item), _csv_cell(item.strip())])
    return buf.getvalue()
