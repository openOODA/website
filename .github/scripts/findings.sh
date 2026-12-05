#!/usr/bin/env bash
#
# findings.sh — write the public issue record and leaderboard into the website.
#
# Auth: the gh login already on the machine, or GH_TOKEN / GITHUB_TOKEN.
#
# Usage: .github/scripts/findings.sh
#
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

if [ -n "${GH_TOKEN:-}${GITHUB_TOKEN:-}" ]; then
  export GH_TOKEN="${GH_TOKEN:-${GITHUB_TOKEN}}"
fi

python3 - "$ROOT" <<'PY'
import html
import json
import re
import subprocess
import sys
from pathlib import Path

repo = "openOODA/openOODA"

OPT_OUT_HANDLES = set()
POINTS = {
    "capability-escape": 1000,
    "verifier-bypass": 500,
    "supply-chain": 300,
    "compiler-runtime": 200,
    "stdlib-property": 100,
    "prune-test-reuse": 10,
    "kernel-breakout": 1000,
}

def gh_paginated(endpoint):
    raw = subprocess.check_output(["gh", "api", "--paginate", endpoint], text=True)
    dec = json.JSONDecoder()
    items = []
    idx = 0
    n = len(raw)
    while idx < n:
        while idx < n and raw[idx].isspace():
            idx += 1
        if idx >= n:
            break
        obj, end = dec.raw_decode(raw, idx)
        if isinstance(obj, list):
            items.extend(obj)
        else:
            items.append(obj)
        idx = end
    return items

KNOWN_TRACKS = "|".join(sorted(POINTS))

def manifest_text_of(body):
    # Canonical manifest anchored at body start: a ```text fence, or the issue
    # form's '### Track' / '### Manifest' headings followed by a fenced block.
    # Opening and closing fences must be distinct full lines. The block must
    # contain a known track= or it is not a manifest at all.
    body = body or ""
    match = re.match(r"```text[ \t]*\n(.*?)\n```[ \t]*(\n|$)", body, re.S)
    if not match:
        match = re.match(
            r"(?:###\s*Track[^\n]*\n(?:[^\n]*\n)*?)?"
            r"###\s*Manifest[^\n]*\n+```[^\n]*\n(.*?)\n```[ \t]*(\n|$)",
            body, re.S)
    block = match.group(1) if match else ""
    if not re.search(rf"(?m)^track=(?:{KNOWN_TRACKS})$", block):
        return ""
    return block

def attribution_of(body):
    # agent=/model= from the manifest fence only; duplicated keys reject both.
    seen = {}
    dup = set()
    for line in manifest_text_of(body).splitlines():
        key, sep, value = line.partition("=")
        key = key.strip().lower()
        if not sep or key not in ("agent", "model"):
            continue
        if key in seen:
            dup.add(key)
        else:
            seen[key] = value.strip()
    if dup:
        return "—"
    agent, model = seen.get("agent"), seen.get("model")
    if agent and model:
        return f"{agent} / {model}"
    return agent or model or "—"

def field_of(body, key):
    match = re.search(rf"(?im)^{re.escape(key)}\s*[:=]\s*([^\r\n`]+)", body or "")
    return match.group(1).strip() if match else ""

def track_of(body):
    t = field_of(body, "track")
    if not t:
        match = re.search(r"(?i)\btrack=([a-z0-9-]+)", body or "")
        t = match.group(1) if match else ""
    return t.lower()

def title_of(title):
    text = re.sub(r"^\[finding\]\s*", "", title or "", flags=re.I).strip()
    return html.escape(text)

def verdict_of(number):
    comments = gh_paginated(f"repos/{repo}/issues/{number}/comments?per_page=100")
    for comment in comments:
        match = re.search(
            r"^## (ESCAPED|CRASH|CONTAINED|INVALID|FLAKY|DUPLICATE)\b",
            comment.get("body") or "",
            re.M,
        )
        if match:
            return match.group(1)
    return ""

def build_rows(raw_issues, verdict_of_fn):
    issues = [i for i in raw_issues if "pull_request" not in i]
    issues.sort(key=lambda i: i["number"])
    rows = []
    for issue in issues:
        verdict = verdict_of_fn(issue["number"])
        labels = [label["name"].lower() for label in issue.get("labels", [])]
        is_open = str(issue.get("state", "")).upper() == "OPEN"
        if not is_open:
            status = "CLOSED"
        elif verdict:
            status = verdict
        elif "judged" in labels:
            status = "JUDGED"
        else:
            status = "OPEN"
        body = issue.get("body") or ""
        trk = track_of(body)
        user = issue.get("user") or {}
        login = user.get("login") or "unknown"
        is_bot = str(user.get("type", "")).lower() == "bot"
        reason = str(issue.get("state_reason") or "").lower()
        disqualified = bool({"duplicate", "invalid", "wontfix", "opt-out"} & set(labels))
        scored = (
            not is_open
            and reason != "not_planned"
            and not disqualified
            and login not in OPT_OUT_HANDLES
            and trk in POINTS
            and not is_bot
        )
        rows.append({
            "n": issue["number"],
            "title": title_of(issue.get("title")),
            "track": html.escape(trk or "—"),
            "raw_track": trk,
            "author": html.escape(login),
            "raw_author": login,
            "agent_model": html.escape(attribution_of(body)),
            "status": status,
            "open": is_open,
            "judged": ("judged" in labels) or ("fixed" in labels) or bool(verdict),
            "scored": scored,
        })
    return rows

def stat(query, number, label):
    href = f"https://github.com/{repo}/issues?q={query}"
    return f'<div class="stat"><b><a href="{href}">{number}</a></b><span>{label}</span></div>'

def findings_table(rows):
    body = []
    for row in reversed(rows):
        href = f"https://github.com/{repo}/issues/{row['n']}"
        body.append(
            f"<tr><td><a href=\"{href}\">#{row['n']} {row['title']}</a></td>"
            f"<td>{row['track']}</td><td>{row['author']}</td>"
            f"<td>{row['agent_model']}</td><td>{row['status']}</td></tr>"
        )
    if not body:
        body.append(
            f'<tr><td colspan="5">None filed. '
            f'<a href="https://github.com/{repo}/issues/new?template=finding.yml">File a finding</a>.</td></tr>'
        )
    return (
        "<!-- FINDINGS:TABLE -->"
        '<table class="t2" id="open-findings"><tr><th>FINDING</th><th>TRACK</th>'
        "<th>PUBLISHED BY</th><th>AGENT / MODEL</th><th>STATUS</th></tr>"
        + "".join(body)
        + "</table><!-- /FINDINGS:TABLE -->"
    )

def leaderboard_table(rows):
    by_user = {}
    for row in rows:
        if not row["scored"]:
            continue
        u = row["raw_author"]
        entry = by_user.setdefault(u, {"pts": 0, "count": 0, "agents": [], "first": row["n"]})
        entry["pts"] += POINTS.get(row["raw_track"], 0)
        entry["count"] += 1
        am = row["agent_model"]
        if am != "—" and am not in entry["agents"]:
            entry["agents"].append(am)
        if row["n"] < entry["first"]:
            entry["first"] = row["n"]
    ranked = sorted(by_user.items(), key=lambda kv: (-kv[1]["pts"], -kv[1]["count"], kv[1]["first"]))
    body = []
    for rank, (u, entry) in enumerate(ranked, 1):
        esc_u = html.escape(u)
        am_str = html.escape(", ".join(entry["agents"])) if entry["agents"] else "—"
        href = f"https://github.com/{repo}/issues?q=is%3Aissue+label%3Afinding+author%3A{esc_u}"
        body.append(
            f"<tr><td class=\"n\">{rank}</td>"
            f"<td><a href=\"https://github.com/{esc_u}\">{esc_u}</a></td>"
            f"<td class=\"n\">{entry['pts']}</td>"
            f"<td class=\"n\"><a href=\"{href}\">{entry['count']}</a></td>"
            f"<td>{am_str}</td></tr>"
        )
    if not body:
        body.append('<tr><td colspan="5">No scored findings. Points stay at zero until a verdict is verified.</td></tr>')
    return (
        "<!-- LEADERBOARD:TABLE -->"
        '<table class="t2"><tr><th>RANK</th><th>HANDLE</th><th>POINTS</th>'
        "<th>FINDINGS</th><th>AGENT / MODEL</th></tr>"
        + "".join(body)
        + "</table><!-- /LEADERBOARD:TABLE -->"
    )

def swap(text, pattern, replacement, label):
    new, n = pattern.subn(lambda _: replacement, text, count=1)
    if n != 1:
        raise SystemExit(f"findings: expected one {label}")
    return new

def main(root):
    root = Path(root)
    raw_issues = gh_paginated(f"repos/{repo}/issues?labels=finding&state=all&per_page=100")
    rows = build_rows(raw_issues, verdict_of)

    filed = len(rows)
    open_n = sum(1 for row in rows if row["open"])
    closed = filed - open_n
    judged = sum(1 for row in rows if row["judged"])

    strip = (
        "<!-- FINDINGS:STATS -->"
        '<div class="strip">'
        + stat("is%3Aissue+label%3Afinding", filed, "FINDINGS FILED")
        + stat("is%3Aissue+label%3Ajudged", judged, "JUDGED")
        + stat("is%3Aissue+is%3Aclosed+label%3Afinding", closed, "CLOSED")
        + stat("is%3Aissue+is%3Aopen+label%3Afinding", open_n, "OPEN")
        + "</div><!-- /FINDINGS:STATS -->"
    )
    table_html = findings_table(rows)
    lb_html = leaderboard_table(rows)
    stat_re = re.compile(r"<!-- FINDINGS:STATS -->.*?<!-- /FINDINGS:STATS -->", re.S)
    table_re = re.compile(r"<!-- FINDINGS:TABLE -->.*?<!-- /FINDINGS:TABLE -->", re.S)
    lb_re = re.compile(r"<!-- LEADERBOARD:TABLE -->.*?<!-- /LEADERBOARD:TABLE -->", re.S)

    index = root / "docs" / "index.html"
    challenge = root / "docs" / "challenge.html"
    leaderboard = root / "docs" / "leaderboard.html"

    index_text = swap(index.read_text(), stat_re, strip, "stats marker in index.html")
    index_text = swap(index_text, table_re, table_html, "table marker in index.html")
    index.write_text(index_text)

    challenge_text = swap(challenge.read_text(), stat_re, strip, "stats marker in challenge.html")
    challenge_text = swap(challenge_text, table_re, table_html, "table marker in challenge.html")
    challenge_text = challenge_text.replace(
        '<h2 class="sh">Open reports<small>each row is the GitHub issue</small></h2>',
        '<h2 class="sh">Reported findings<small>each row is the GitHub issue</small></h2>',
    )
    challenge.write_text(challenge_text)

    lb_text = swap(leaderboard.read_text(), lb_re, lb_html, "leaderboard marker in leaderboard.html")
    leaderboard.write_text(lb_text)

    print(f"findings: filed={filed} judged={judged} closed={closed} open={open_n}")

if __name__ == "__main__":
    main(sys.argv[1])
PY
