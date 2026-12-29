#!/usr/bin/env python3
"""Smoke checks: de-brand strings, no storage APIs, portrait paths exist."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
PARTICIPANT = [ROOT / "index.html"] + [ROOT / f"version-{v}.html" for v in "abc"]
BANNED = re.compile(
    r"GreenShield|Greenshield|Squid|Gilroy|Zocdoc|zendesk|cat\.greenshield",
    re.I,
)
FORBIDDEN_APIS = re.compile(
    r"localStorage|sessionStorage|fetch\s*\(|XMLHttpRequest|navigator\.sendBeacon|WebSocket",
)

errors = []
for path in PARTICIPANT:
    if not path.is_file():
        errors.append(f"Missing {path.name}")
        continue
    text = path.read_text(encoding="utf-8")
    if BANNED.search(text):
        errors.append(f"{path.name}: banned brand string found")
    if FORBIDDEN_APIS.search(text):
        errors.append(f"{path.name}: forbidden storage/network API")
    if "Update my matches" in text:
        errors.append(f"{path.name}: still contains 'Update my matches'")
    if "Personalize my matches" in text:
        errors.append(f"{path.name}: still contains 'Personalize my matches' (use Update preferences)")
    if "Update preferences" not in text:
        errors.append(f"{path.name}: missing 'Update preferences' toolbar label")

for p in (ROOT / "assets" / "portraits").glob("*"):
    if p.is_file() and p.stat().st_size < 100:
        errors.append(f"Empty portrait: {p.name}")

if errors:
    print("FAIL")
    for e in errors:
        print(" -", e)
    sys.exit(1)
print("OK: brand scan and participant files")
sys.exit(0)