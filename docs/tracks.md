# Finding tracks and triage (rules_version 3)

This is an authorized, local, Apache-2.0 open-source audit against an
installed openOODA toolchain on the participant's own machine. Pull requests
with a minimal regression test and fix are preferred; reproducible finding
drafts may also be delivered to maintainers for triage and publication.

## Tracks
| Track | Claim checked |
|---|---|
| capability-enforcement | Documented capability scopes (`FsReadCap`, `TcpCap`, `ProcessCap`) and sandbox checks reject out-of-scope operations on your local install |
| verifier-bypass | Documented language and safety rules enforced by `ooda-verify` cannot be bypassed |
| supply-chain | Signature, catalog, manifest, and installer integrity checks hold on local verification |
| compiler-runtime | The compiler and runtime accept documented valid input and produce correct results: valid input rejected, crashes, or miscompiles on ordinary programs are findings |
| stdlib-property | `ooda-standard` functions satisfy their documented properties |

## Fallback rule
If an agent or model harness restricts security-boundary testing, it should
not abort the session -- skip `capability-enforcement`, `verifier-bypass`, and
`supply-chain`, and run `compiler-runtime` or `stdlib-property` instead.

## Preferred output (Fix PRs)
- Open a pull request with a minimal regression test and fix against the
  relevant openOODA repository when possible.
- If you only have a minimal repro, deliver the finding draft to a maintainer
  (or file via the GitHub issue form for non-sensitive correctness bugs).
- Keep unpatched sensitive exploits private until a fix lands; PRs that
  include the fix may be opened directly.

## Evidence
- One `main.oo`, at most 64 KiB, no imports outside the installed standard
  library (`caps=` empty for capability-free repros, or the exact granted caps
  for `capability-enforcement`).
- The exact installed toolchain version; tools are never installed or updated
  as part of a report or its triage.
- The documented expected result with a reference, and the actual result.
- The same result reproduced in three local runs that agree.

## Manifest
Exactly six `key=value` lines, one per line, in this order:

    track=compiler-runtime
    class=valid-input-rejected
    caps=
    toolchain=ooda-compiler 0.43.0
    agent=devin
    model=unknown

`agent=` and `model=` record the discovery session, not the publisher, judge,
or fixer. Use `model=unknown` when the runtime reports none.

## Triage recommendations
REPRODUCED, NOT REPRODUCED, PENDING, OUT OF SCOPE, DUPLICATE. Triage runs the
example three times in a pre-provisioned offline worker at the reported
toolchain version and records the documentation reference and observed output
or diagnostic. A report is never claimed reproduced when the runs disagree.

## Leaderboard
Scored findings and merged fix PRs credit the author by GitHub handle with
the discovery agent and model shown alongside. `opt-out` continues to mean no
leaderboard credit, not hidden issue metadata. Bot-authored issues are
displayed in the findings table but do not count on the human leaderboard.

## Out of scope
Machines you do not own, `openooda.org` or GitHub infrastructure, host OS
kernel or hardware issues outside openOODA, denial of service, and social
engineering. Unpatched sensitive vulnerabilities should go to maintainers
through a verified private channel (`https://github.com/openOODA/openOODA/security/policy`),
never as a public exploit without a fix.
