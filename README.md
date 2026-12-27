# Freedback

A feedback analysis tool: collect product feedback and group it into themes so a small team can act on it.

## What it does
- Collects product feedback in one place
- Groups feedback into themes with basic grouping in the current build
- Gives a small team a shared view of what users are asking for

## Who it is for
Small product teams that want to sort incoming feedback before deciding what to build next.

## Status
In development. Not deployed yet, so there is no live demo. The feedback model integration is built and tested but not merged, and it is not live; analysis in the current build is basic grouping, not the finished model.

## Tech stack
This repo is the TypeScript frontend. The backend lives in the companion Freedback- repo, a FastAPI service with Postgres through SQLAlchemy, and it is wired there.
