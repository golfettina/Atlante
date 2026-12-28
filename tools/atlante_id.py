#!/usr/bin/env python3
"""Stable independent Atlante numeric exercise IDs; never import external IDs."""
import argparse
import hashlib
import json
import re
from pathlib import Path

def exercise_id(identity: str) -> int:
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", identity):
        raise ValueError("Use a lowercase, hyphen-separated, independently defined movement identity")
    value = int.from_bytes(hashlib.sha256(("atlante.exercise.v1:" + identity).encode()).digest()[:4], "big") & 0x7fffffff
    if value < 1000:
        raise ValueError("Reserved ID; choose a permanently unique exercise variant identity")
    return value

def verify_catalog(catalog: dict) -> None:
    seen = set()
    for record in catalog["exercises"]:
        expected = exercise_id(record["slug"])
        if record["id"] != expected or expected in seen:
            raise ValueError(f"Invalid or duplicate ID for {record['slug']}: {record['id']}, expected {expected}")
        seen.add(expected)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("identity", nargs="?")
    parser.add_argument("--check", type=Path, help="Verify existing catalog without modifying it")
    args = parser.parse_args()
    if args.check:
        verify_catalog(json.loads(args.check.read_text()))
        print("All identities verified; deterministic, independent and collision-free")
    elif args.identity:
        print(exercise_id(args.identity))
    else:
        parser.error("Provide an independent exercise identity or --check")
