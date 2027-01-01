#!/usr/bin/env bash
# Synchronize docs/js/software.js from the local public catalog only.
# Usage: .github/scripts/forgejo_metadata.sh [--check]
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
export ROOT
export CATALOG_ROOT="${CATALOG_ROOT:-$ROOT/../catalog}"
export MODE="${1:-}"

python3 - <<'PY'
import json
import os
import re
import sys
from pathlib import Path

root = Path(os.environ['ROOT'])
catalog = Path(os.environ['CATALOG_ROOT'])
mode = os.environ['MODE']
if mode not in {'', '--check'}:
    raise SystemExit('usage: forgejo_metadata.sh [--check]')
page = root / 'docs' / 'js' / 'software.js'
original = page.read_text(encoding='utf-8')
match = re.search(r'const PKGS = (\[.*?\]);\n  const HUB', original, re.S)
if not match:
    raise SystemExit('software.js PKGS array or HUB anchor not found')
packages = json.loads(match.group(1))
if not isinstance(packages, list):
    raise SystemExit('PKGS is not an array')

sums = {}
sums_path = catalog / 'SHA256SUMS'
previous = None
for line in sums_path.read_text(encoding='utf-8').splitlines():
    if not line:
        continue
    found = re.fullmatch(r'([0-9a-f]{64})  ([A-Za-z0-9][A-Za-z0-9._-]*)', line)
    if not found:
        raise SystemExit(f'malformed catalog SHA256SUMS row: {line!r}')
    digest, name = found.groups()
    if name in sums:
        raise SystemExit(f'duplicate catalog sums asset: {name}')
    if re.search(r'\.(?:sig|minisig|cosig)$', name):
        raise SystemExit(f'signature row is not allowed in catalog sums: {name}')
    if previous is not None and name < previous:
        raise SystemExit('catalog SHA256SUMS is not sorted')
    sums[name] = digest
    previous = name
if not sums:
    raise SystemExit('catalog SHA256SUMS is empty')

rows = {}
for line in (catalog / 'index').read_text(encoding='utf-8').splitlines():
    if not line:
        continue
    fields = line.split('|')
    if len(fields) not in {5, 6} or not fields[0]:
        raise SystemExit(f'malformed catalog index row: {line!r}')
    name, version, caps, deps, descriptor = fields[:5]
    if name in rows:
        raise SystemExit(f'duplicate catalog index package: {name}')
    if not re.fullmatch(r'(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)', version):
        raise SystemExit(f'invalid catalog version for {name}')
    if not re.fullmatch(r'[0-9a-f]{64}', descriptor):
        raise SystemExit(f'invalid descriptor digest for {name}')
    targets = fields[5].split(',') if len(fields) == 6 and fields[5] else []
    if any(target not in {'openooda', 'linux', 'windows'} for target in targets):
        raise SystemExit(f'invalid catalog targets for {name}')
    if len(targets) != len(set(targets)):
        raise SystemExit(f'duplicate catalog target for {name}')
    rows[name] = {
        'version': version,
        'caps': caps.split(',') if caps else [],
        'deps': deps.split(',') if deps else [],
        'targets': targets,
    }

names = [package.get('name') for package in packages]
if len(names) != len(set(names)) or any(not isinstance(name, str) or not name for name in names):
    raise SystemExit('website package names are missing or duplicated')
if set(names) != set(rows):
    raise SystemExit('website/public-catalog package bijection failed; refusing automatic additions or removals')


def asset(name, target):
    if target == 'openooda':
        return f'{name}-openooda-x86_64'
    if target == 'linux':
        return f'{name}-linux-x86_64'
    if target == 'windows':
        return f'{name}-windows-x86_64.exe'
    if target == 'windows_scr' and name == 'ooda-screensaver':
        return f'{name}-windows-x86_64.scr'
    raise SystemExit(f'unsupported public target {target} for {name}')


order = [
    'name', 'version', 'lane', 'tagline', 'intents', 'verbs', 'caps', 'deps',
    'targets', 'linux', 'win64', 'openooda', 'scr', 'tier', 'sha256',
]
updated = []
changed = []
for package in packages:
    before = json.dumps(package, sort_keys=True)
    name = package['name']
    row = rows[name]
    targets = row['targets']
    hashes = {}
    for target in targets:
        filename = asset(name, target)
        if filename not in sums:
            raise SystemExit(f'missing public sums row: {filename}')
        hashes[target] = sums[filename]
    if name == 'ooda-screensaver' and 'windows' in targets:
        filename = asset(name, 'windows_scr')
        if filename not in sums:
            raise SystemExit(f'missing public sums row: {filename}')
        hashes['windows_scr'] = sums[filename]
    package['version'] = row['version']
    package['caps'] = row['caps']
    package['deps'] = row['deps']
    package['targets'] = targets
    package['sha256'] = hashes
    if targets:
        package['linux'] = 'linux' in targets
        package['win64'] = 'windows' in targets
        package['openooda'] = 'openooda' in targets
        if name == 'ooda-screensaver':
            package['scr'] = 'windows' in targets
    ordered = {key: package[key] for key in order if key in package}
    for key, value in package.items():
        if key not in ordered:
            ordered[key] = value
    if before != json.dumps(ordered, sort_keys=True):
        changed.append(name)
    updated.append(ordered)

replacement = json.dumps(updated, ensure_ascii=True, separators=(',', ':'))
prospective = original[:match.start(1)] + replacement + original[match.end(1):]
forbidden = re.compile(
    r'openOODA-private|donkey-augmented|ringmaster|spotlight|zebes|blackbird|'
    r'starjammer|jukebox|studio2201|100\.[0-9]+\.[0-9]+\.[0-9]+|'
    r'FORGEJO_TOKEN|OO_MINISIGN_KEY|BEGIN [A-Z ]*PRIVATE KEY',
    re.I,
)
for path in (root / 'docs').rglob('*'):
    if not path.is_file() or path.suffix.lower() not in {'.html', '.js', '.css', '.svg', '.oot', '.md', '.oo', '.json'}:
        continue
    text = prospective if path == page else path.read_text(encoding='utf-8', errors='replace')
    found = forbidden.search(text)
    if found:
        raise SystemExit(f'private/credential marker refused in public payload: {path.relative_to(root)}')

if prospective == original:
    print(f'Public metadata already current: {len(updated)} packages')
    raise SystemExit(0)
if mode == '--check':
    print('Public metadata is stale: ' + ', '.join(changed), file=sys.stderr)
    raise SystemExit(1)
page.write_text(prospective, encoding='utf-8')
print(f'Updated public metadata for {len(updated)} packages; changed: {", ".join(changed)}')
PY
