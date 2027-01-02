#!/usr/bin/env bash
#
# assets.sh — stamps a content hash onto asset references in the HTML pages.
#
# GitHub Pages serves HTML and assets with different cache lifetimes. Stamping
# ?v=<hash> makes each reference change whenever the shared asset set changes,
# so a page never mixes a new stylesheet with an old script. The index,
# software, os, and why pages are all covered; --check is read-only and fail-closed.
#
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

MODE="${1:-}"
export MODE
export ROOT

python3 - <<'PYEOF'
import hashlib
import os
import re
import sys

ROOT = os.environ['ROOT']
MODE = os.environ.get('MODE', '')
if MODE not in {'', '--check'}:
    raise SystemExit('usage: assets.sh [--check]')
PAGES = [os.path.join(ROOT, 'docs', name) for name in ('index.html', 'software.html', 'os.html', 'why.html')]

assets = []
for sub in ('styles', 'js'):
    directory = os.path.join(ROOT, 'docs', sub)
    for name in sorted(os.listdir(directory)):
        if name.endswith('.css') or name.endswith('.js'):
            assets.append('/%s/%s' % (sub, name))

digest = hashlib.sha256()
for rel in assets:
    with open(os.path.join(ROOT, 'docs', rel.lstrip('/')), 'rb') as handle:
        digest.update(rel.encode())
        digest.update(handle.read())
stamp = digest.hexdigest()[:12]
expected = '?v=' + stamp
stale = []
changed = 0

for page in PAGES:
    with open(page, encoding='utf-8') as handle:
        original = handle.read()
    html = re.sub(r'((?:href|src)="/(?:styles|js)/[^"?]+)\?v=[0-9a-f]*"', r'\1"', original)
    html = re.sub(r'((?:href|src)="/(?:styles|js)/[^"?]+)"',
                  lambda match: match.group(1) + expected + '"', html)
    if html != original:
        changed += 1
        if MODE == '--check':
            stale.append(os.path.relpath(page, ROOT))
        else:
            with open(page, 'w', encoding='utf-8') as handle:
                handle.write(html)

if MODE == '--check':
    if stale:
        sys.stderr.write('assets: stale asset references:\n  ' + '\n  '.join(stale) +
                         '\nassets: run .github/scripts/assets.sh\n')
        raise SystemExit(1)
    print('assets: %d assets stamped with %s across %d pages' % (len(assets), expected, len(PAGES)))
else:
    print('assets: %d assets stamped with %s; updated %d pages' % (len(assets), expected, changed))
PYEOF
