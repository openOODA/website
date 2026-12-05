#!/usr/bin/env bash
#
# test_findings.sh — offline unit tests for the findings.sh tracker logic.
#
# Extracts the embedded Python from findings.sh into a scratch module and runs
# a mocked-GH unittest suite (file-law forbids shipping .py in the tree).
#
# Usage: .github/scripts/test_findings.sh
#
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

sed -n "/^python3 - \"\$ROOT\" <<'PY'\$/,/^PY\$/p" "$HERE/findings.sh" \
  | sed '1d;$d' > "$TMP/findings.py"

grep -q 'def build_rows' "$TMP/findings.py" \
  || { echo "ERR: could not extract findings module"; exit 1; }

cat > "$TMP/test_findings.py" <<'EOF'
import sys
import unittest

sys.path.insert(0, __file__.rsplit("/", 1)[0])
import findings


def issue(n, body, login="alice", utype="User", state="closed",
          labels=("finding",), reason="completed"):
    return {
        "number": n, "title": f"[finding] case {n}", "body": body,
        "state": state, "state_reason": reason,
        "user": {"login": login, "type": utype},
        "labels": [{"name": l} for l in labels],
    }


def rows_of(issues):
    return findings.build_rows(issues, lambda n: "")


MANIFEST = (
    "```text\n"
    "track=compiler-runtime\nclass=valid-input-rejected\ncaps=\n"
    "toolchain=ooda-compiler 0.43.0\nagent=devin\nmodel=swe-2\n"
    "```\n```oo\nmain.oo here\n```"
)


class Attribution(unittest.TestCase):
    def test_manifest_fence(self):
        self.assertEqual(findings.attribution_of(MANIFEST), "devin / swe-2")

    def test_form_style_manifest(self):
        body = ("### Track\n\ncompiler-runtime\n\n### Manifest\n\n"
                "```text\ntrack=compiler-runtime\nagent=a\nmodel=m\n```\n")
        self.assertEqual(findings.attribution_of(body), "a / m")

    def test_manifest_only_heading(self):
        body = ("### Manifest\n\n```text\ntrack=stdlib-property\n"
                "agent=a\nmodel=m\n```\n")
        self.assertEqual(findings.attribution_of(body), "a / m")

    def test_fake_manifest_inside_oo_ignored(self):
        body = ("```oo\n// ### Manifest\n// agent=x\n// model=y\n"
                "track=compiler-runtime\n```\n")
        self.assertEqual(findings.attribution_of(body), "—")

    def test_unknown_track_is_not_manifest(self):
        body = "```text\ntrack=not-a-track\nagent=a\nmodel=m\n```"
        self.assertEqual(findings.attribution_of(body), "—")

    def test_no_attribution_in_oo_or_prose(self):
        body = ("reporter=mallory\nagent=spoof\nmodel=evil\n"
                "```oo\nagent=x\nmodel=y\n```")
        self.assertEqual(findings.attribution_of(body), "—")

    def test_manifest_not_at_body_start(self):
        body = ("some intro prose\n```text\ntrack=compiler-runtime\n"
                "agent=a\nmodel=m\n```\n")
        self.assertEqual(findings.attribution_of(body), "—")

    def test_duplicate_attribution_rejected(self):
        body = ("```text\ntrack=compiler-runtime\n"
                "agent=a\nagent=b\nmodel=m\n```")
        self.assertEqual(findings.attribution_of(body), "—")

    def test_agent_only(self):
        body = "```text\ntrack=compiler-runtime\nagent=solo\n```"
        self.assertEqual(findings.attribution_of(body), "solo")

    def test_legacy_track_still_parsed(self):
        self.assertEqual(findings.track_of("track: compiler-runtime\nprose"),
                         "compiler-runtime")
        self.assertEqual(findings.track_of("notes track=stdlib-property"),
                         "stdlib-property")


class Scoring(unittest.TestCase):
    def test_bot_author_not_scored(self):
        rows = rows_of([issue(1, MANIFEST, login="ooda-bot[bot]",
                              utype="Bot")])
        self.assertFalse(rows[0]["scored"])
        self.assertEqual(rows[0]["agent_model"], "devin / swe-2")

    def test_human_scored(self):
        self.assertTrue(rows_of([issue(1, MANIFEST)])[0]["scored"])

    def test_opted_out_label_not_scored(self):
        rows = rows_of([issue(1, MANIFEST, labels=("finding", "opt-out"))])
        self.assertFalse(rows[0]["scored"])

    def test_legacy_no_attribution(self):
        rows = rows_of([issue(1, "track=verifier-bypass\nold report")])
        self.assertEqual(rows[0]["agent_model"], "—")

    def test_spoofed_reporter_ignored(self):
        body = "reported-by: eve\n```text\ntrack=compiler-runtime\n```"
        rows = rows_of([issue(1, body)])
        self.assertEqual(rows[0]["agent_model"], "—")
        self.assertEqual(rows[0]["raw_author"], "alice")


class Tables(unittest.TestCase):
    def test_agent_model_column_and_escape(self):
        body = ("```text\ntrack=compiler-runtime\n"
                "agent=<script>\nmodel=m\n```")
        table = findings.findings_table(rows_of([issue(1, body)]))
        self.assertIn("AGENT / MODEL", table)
        self.assertIn("&lt;script&gt; / m", table)
        self.assertNotIn("<script>", table)

    def test_empty_table_colspan(self):
        self.assertIn('colspan="5"', findings.findings_table([]))

    def test_swap_literal_backslash(self):
        pat = findings.re.compile(r"<!-- X -->.*?<!-- /X -->", findings.re.S)
        out = findings.swap("a<!-- X -->old<!-- /X -->b", pat,
                            "back\\slash\\path", "x marker")
        self.assertEqual(out, "aback\\slash\\pathb")

    def test_leaderboard_excludes_bot(self):
        rows = rows_of([issue(1, MANIFEST, login="b[bot]", utype="Bot"),
                        issue(2, MANIFEST, login="alice")])
        lb = findings.leaderboard_table(rows)
        self.assertIn("alice", lb)
        self.assertNotIn("b[bot]", lb)


if __name__ == "__main__":
    unittest.main()
EOF

cd "$TMP" && python3 -m unittest -v test_findings
