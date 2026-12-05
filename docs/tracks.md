# Finding tracks and triage (rules_version 2)

The approved publisher creates public GitHub issues on openOODA/openOODA
after maintainer review. The GitHub issue form is a manual fallback for
maintainers. Reports cover ordinary correctness behavior only. Findings filed
under earlier rules remain public and unchanged.

## Tracks
| Track | Claim checked |
|---|---|
| compiler-runtime | The compiler and runtime accept documented valid input and produce correct results: valid input rejected, crashes, or miscompiles on ordinary programs are findings |
| stdlib-property | ooda-standard functions satisfy their documented properties |

Ordinary compiler behavior explicitly includes documented valid input being
rejected: a program the documentation says should compile and run, refused by
`ooda-compiler check` or `build`, is a compiler-runtime finding.

## Evidence
- One `main.oo`, at most 64 KiB, no imports outside the installed standard
  library, `caps=` empty (capability-free examples only).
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
or fixer. Use `model=unknown` when the runtime reports none. `track` is
`compiler-runtime` or `stdlib-property`, `class` is a descriptive word for the
failure mode, `caps` is always empty.

## Publication queue
The participant delivers the draft (title, manifest, repro, expected, actual,
steps) to a maintainer through a verified channel. The maintainer reviews the
exact text, attests it is shareable under Apache-2.0, and queues it through
the `publish-finding` workflow, which validates the payload in a no-write job
and creates one `finding`-labeled issue from the approved payload under a bot
identity. A deterministic fingerprint of the track and normalized repro
prevents duplicate issues. Sensitive reproductions are not queued.

## Triage recommendations
REPRODUCED, NOT REPRODUCED, PENDING, OUT OF SCOPE, DUPLICATE. Triage runs the
example three times in a pre-provisioned offline worker at the reported
toolchain version and records the documentation reference and observed output
or diagnostic. A report is never claimed reproduced when the runs disagree.
Triage hands a recommendation to the maintainer; it does not post verdicts,
close issues, or ship fixes.

## Leaderboard
Scored findings credit the issue author by GitHub handle with the discovery
agent and model shown alongside. `opt-out` continues to mean no leaderboard
credit, not hidden issue metadata. Bot-authored issues are displayed in the
findings table but do not count on the human leaderboard.

## Out of scope
Security-boundary testing of any kind, programs granted capabilities, host
kernel or hardware issues, denial of service, social engineering, and attacks
on GitHub or third-party services. Anything that may be a vulnerability goes
to maintainers through a verified private channel, never a public draft.
