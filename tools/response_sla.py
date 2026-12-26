"""Check feedback first-response SLA breaches."""
from dataclasses import dataclass
from datetime import datetime, timedelta

DEFAULT_SLA_HOURS = {"critical": 4, "high": 8, "normal": 24, "low": 72}

@dataclass(frozen=True)
class FeedbackItem:
    item_id: str
    received_at: datetime
    priority: str = "normal"
    first_response_at: datetime = None

def sla_for(priority, sla_hours=None):
    table = sla_hours or DEFAULT_SLA_HOURS
    if priority not in table: raise ValueError(f"unknown priority: {priority}")
    return timedelta(hours=table[priority])

def deadline(item, sla_hours=None):
    return item.received_at + sla_for(item.priority, sla_hours)

def status(item, now, sla_hours=None):
    dl = deadline(item, sla_hours)
    if item.first_response_at is not None:
        return "met" if item.first_response_at <= dl else "breached"
    return "breached" if now > dl else "pending"

def response_hours(item):
    if item.first_response_at is None: return None
    return round((item.first_response_at - item.received_at).total_seconds() / 3600, 2)

def breach_report(items, now, sla_hours=None):
    rows = [{"item_id": i.item_id, "priority": i.priority, "status": status(i, now, sla_hours),
             "deadline": deadline(i, sla_hours).isoformat(), "response_hours": response_hours(i)} for i in items]
    return {"items": sorted(rows, key=lambda r: r["item_id"]),
            "breached": sorted(r["item_id"] for r in rows if r["status"] == "breached"),
            "met": sum(1 for r in rows if r["status"] == "met"),
            "pending": sum(1 for r in rows if r["status"] == "pending")}
