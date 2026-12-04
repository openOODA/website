#!/usr/bin/env bash
#
# findings.sh — write the public issue record into the website.
#
# The challenge page and the home page carry a count strip and a table.
# Both are generated from the open issues on openOODA/openOODA so a hardcoded
# zero cannot outlive the first filed report.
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

root = Path(sys.argv[1])
repo = "openOODA/openOODA"

def gh_json(args):
    out = subprocess.check_output(["gh", *args], text=True)
    return json.loads(out)

issues = gh_json([
    "issue", "list", "--repo", repo, "--label", "finding",
    "--state", "all", "--limit", "50",
    "--json", "number,title,author,state,labels,body",
])
issues.sort(key=lambda i: i["number"])

def verdict_of(number):
    comments = gh_json(["api", "repos/%s/issues/%d/comments" % (repo, number)])
    for comment in comments:
        match = re.search(
            r"^## (ESCAPED|CRASH|CONTAINED|INVALID|FLAKY|DUPLICATE)\b",
            comment.get("body") or "",
            re.M,
        )
        if match:
            return match.group(1)
    return ""

def track_of(body):
    match = re.search(r"(?im)^track:\s*([a-z0-9-]+)", body or "")
    if match:
        return match.group(1)
    match = re.search(r"(?i)\btrack=([a-z0-9-]+)", body or "")
    return match.group(1) if match else ""

def title_of(title):
    text = re.sub(r"^\[finding\]\s*", "", title or "", flags=re.I).strip()
    return html.escape(text)

rows = []
for issue in issues:
    verdict = verdict_of(issue["number"])
    labels = [label["name"] for label in issue["labels"]]
    if issue["state"] != "OPEN":
        status = "FIXED"
    elif verdict:
        status = verdict
    elif "judged" in labels:
        status = "JUDGED"
    else:
        status = "OPEN"
    rows.append({
        "n": issue["number"],
        "title": title_of(issue["title"]),
        "track": html.escape(track_of(issue["body"]) or "—"),
        "author": html.escape(issue["author"]["login"]),
        "status": status,
        "open": issue["state"] == "OPEN",
        "judged": "judged" in labels or bool(verdict),
    })

filed = len(rows)
open_n = sum(1 for row in rows if row["open"])
closed = filed - open_n
judged = sum(1 for row in rows if row["judged"])

def stat(query, number, label):
    href = "https://github.com/%s/issues?q=%s" % (repo, query)
    return (
        '<div class="stat"><b><a href="%s">%d</a></b><span>%s</span></div>'
        % (href, number, label)
    )

strip = (
    "<!-- FINDINGS:STATS -->"
    '<div class="strip">'
    + stat("is%3Aissue+label%3Afinding", filed, "FINDINGS FILED")
    + stat("is%3Aissue+label%3Ajudged", judged, "JUDGED")
    + stat("is%3Aissue+is%3Aclosed+label%3Afinding", closed, "FIXED")
    + stat("is%3Aissue+is%3Aopen+label%3Afinding", open_n, "OPEN")
    + '<div class="stat"><b><a href="https://github.com/openOODA/challenge/actions/runs/47050780924">'
    + "4/4</a></b><span>JUDGE CONTROLS</span></div>"
    + "</div><!-- /FINDINGS:STATS -->"
)

def table():
    body = []
    for row in reversed(rows):
        href = "https://github.com/%s/issues/%d" % (repo, row["n"])
        body.append(
            "<tr><td><a href=\"%s\">#%d %s</a></td><td>%s</td><td>%s</td><td>%s</td></tr>"
            % (href, row["n"], row["title"], row["track"], row["author"], row["status"])
        )
    if not body:
        body.append(
            '<tr><td colspan="4">None filed. '
            '<a href="https://github.com/%s/issues/new?template=finding.yml">File a finding</a>.'
            "</td></tr>" % repo
        )
    return (
        "<!-- FINDINGS:TABLE -->"
        '<table class="t2" id="open-findings"><tr><th>FINDING</th><th>TRACK</th>'
        "<th>FOUND BY</th><th>STATUS</th></tr>"
        + "".join(body)
        + "</table><!-- /FINDINGS:TABLE -->"
    )

table_html = table()
stat_re = re.compile(r"<!-- FINDINGS:STATS -->.*?<!-- /FINDINGS:STATS -->", re.S)
bare_strip = re.compile(
    r'<div class="strip"><div class="stat"><b><a href="https://github.com/openOODA/openOODA/issues\?q=label%3Afinding">.*?<span>JUDGE CONTROLS</span></div></div>',
    re.S,
)
table_re = re.compile(r"<!-- FINDINGS:TABLE -->.*?<!-- /FINDINGS:TABLE -->", re.S)
bare_table = re.compile(
    r'<table class="t2"><tr><th>FINDING</th><th>TRACK</th><th>FOUND BY</th><th>STATUS</th></tr>.*?</table>',
    re.S,
)

def swap(text, pattern, replacement, label):
    new, n = pattern.subn(replacement, text, count=1)
    if n != 1:
        raise SystemExit("findings: expected one %s" % label)
    return new

index = root / "docs" / "index.html"
challenge = root / "docs" / "challenge.html"
security = root / "docs" / "security.html"

for path in (index, challenge):
    text = path.read_text()
    if stat_re.search(text):
        text = swap(text, stat_re, strip, "stats marker in " + path.name)
    else:
        text = swap(text, bare_strip, strip, "stat strip in " + path.name)
    path.write_text(text)

index_text = index.read_text()
index_text = index_text.replace(
    "<h2 class=\"sh\">Latest findings<small>fixed bugs found by the community</small></h2>",
    "<h2 class=\"sh\">Latest findings<small>the public issues</small></h2>",
)
if table_re.search(index_text):
    index_text = swap(index_text, table_re, table_html, "table marker on the home page")
else:
    index_text = swap(index_text, bare_table, table_html, "findings table on the home page")
index.write_text(index_text)

challenge_text = challenge.read_text()
if table_re.search(challenge_text):
    challenge_text = swap(challenge_text, table_re, table_html, "table marker on the challenge page")
else:
    needle = "<!-- /FINDINGS:STATS -->"
    insert = needle + '<h2 class="sh">Open reports<small>each row is the GitHub issue</small></h2>' + table_html
    if challenge_text.count(needle) != 1:
        raise SystemExit("findings: challenge page has no stats marker to hang the table on")
    challenge_text = challenge_text.replace(needle, insert, 1)
challenge_text = challenge_text.replace(
    "A filed issue does not get a verdict comment yet: verdicts arrive as labels "
    "(verified, not-reproduced, flaky, invalid, duplicate) in review batches, so no label yet means queued, not rejected.",
    'The judge comments on the issue. The open reports are <a href="#open-findings">listed below</a> and on '
    '<a href="https://github.com/openOODA/openOODA/issues?q=is%3Aissue+is%3Aopen+label%3Afinding">the issue tracker</a>.',
)
challenge.write_text(challenge_text)

security_text = security.read_text()
security_text = security_text.replace(
    '<a href="/#findings">The public list</a> is empty until an issue is filed.',
    '<a href="https://github.com/openOODA/openOODA/issues?q=is%3Aissue+is%3Aopen+label%3Afinding">The public list</a> is the open issues.',
)
security.write_text(security_text)

print(
    "findings: filed=%d judged=%d fixed=%d open=%d"
    % (filed, judged, closed, open_n)
)
PY
