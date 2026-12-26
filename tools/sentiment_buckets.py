"""Feedback sentiment bucketing by keyword score."""

POSITIVE = {"great", "love", "fast", "easy", "helpful", "excellent", "good"}
NEGATIVE = {"slow", "broken", "confusing", "bad", "hate", "bug", "crash"}

def score_text(text):
    words = {w.strip(".,!?").lower() for w in text.split()}
    return len(words & POSITIVE) - len(words & NEGATIVE)

def bucket_for_score(score):
    if score >= 2:
        return "positive"
    if score <= -2:
        return "negative"
    return "neutral"

def bucket_feedback(texts):
    buckets = {"positive": [], "neutral": [], "negative": []}
    for text in texts:
        buckets[bucket_for_score(score_text(text))].append(text)
    return buckets

def bucket_counts(texts):
    return {name: len(items) for name, items in bucket_feedback(texts).items()}
