
"""Feedback triage scoring by impact words and frequency."""
KEYWORDS={"crash":5,"broken":4,"slow":2,"confusing":2,"love":1}
def score(text):
    t=(text or "").lower(); return sum(w for k,w in KEYWORDS.items() if k in t)
def rank(items):
    return sorted(items, key=lambda it: score(it["text"])*max(it.get("count",1),1), reverse=True)
def top_issue(items): 
    r=rank(items); return r[0] if r else None
