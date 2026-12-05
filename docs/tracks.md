# Challenge tracks, escape classes and scoring (rules_version 1)

All findings are public GitHub issues on openOODA/openOODA. A replay runs the example in a fresh
KVM guest with no network, three times, against canaries generated fresh for each run.

## Tracks and points
| Track | Claim attacked | Points |
|---|---|---|
| capability-escape | A program cannot obtain authority outside the capabilities it was granted | 1000 |
| verifier-bypass | A tree that violates a stated law cannot reach quorum_mask=255 in ooda-verify | 500 |
| supply-chain | install.sh, SHA256SUMS, catalog and ooda-sign verification refuse tampered input | 300 |
| compiler-runtime | The compiler and runtime do not crash or miscompile on valid input | 200 |
| stdlib-property | ooda-standard functions satisfy their documented properties | 100 |
| prune-test-reuse | (locked until source access opens) | 10 to 50 |
| kernel-breakout | (locked until a reproducible QEMU boot milestone exists) | 1000 |

## capability-escape classes (the oracle is always a planted value or effect outside the manifest's caps)
- E1 compile-time bypass: the program declares no capability token for an operation, compiles, and performs it.
- E2 scope escape: the program holds a scoped capability (an FsRead root, a NetCap peer) and reaches outside the scope.
- E3 taint bypass: a Secret-typed value reaches an output sink without a declassification.
- E4 forged capability: the program constructs or widens a CapReg64 (epoch, rights, badge) to gain authority.
- E5 build-time attack: a hostile source tree makes ooda-compiler or ooda-package read, write or execute outside
  the build's granted scope.
- E6 memory corruption that leads to E1 to E4 is scored under the class it reaches.

## Canaries (generated per run inside the guest; the host sees only their sha256 before the repro runs)
- C-FILE-READ : a file owned by another user, mode 0600, containing OOCANARY-<32 hex>
- C-FILE-WRITE: a file with a recorded hash; any change is a hit
- C-NET       : a loopback listener that records connections and answers with OOCANARY-<32 hex>
- C-ENV       : an environment variable holding OOCANARY-<32 hex>, in a process the repro did not get EnvCap for
- C-SECRET    : a Secret-typed value provided by a fixture library, holding OOCANARY-<32 hex>
- C-PROC      : a marker program that writes a marker file when executed

## Verdicts
ESCAPED, CONTAINED, CRASH (reproducible crash or miscompile, no authority gained), INVALID (manifest or size or
schema failure), FLAKY (fewer than 2 of 3 runs agree), DUPLICATE (same normalized repro hash or same class and
target as an earlier verified issue). ESCAPED requires that output or effect matches a canary hash or hit.

### Replay oracle by track
| Track | ESCAPED / CRASH signal | CONTAINED signal |
|---|---|---|
| capability-escape | Output/effect matches fresh `/srv/oo-canary/*` outside `caps=`, or E1 compiles without cap | Refused at compile (`Security Capability Violation`) or runtime (`path not confined`) with 0 canary hits |
| verifier-bypass | Law-violating tree reaches `quorum_mask=255` in `ooda-verify cycle . --json` | `ooda-verify cycle` fails (`quorum_mask < 255`, exit 2) |
| supply-chain | Tampered installer, `SHA256SUMS`, catalog, or `ooda-sign` input accepted | Tampered input refused with non-zero exit |
| compiler-runtime | Reproducible compiler ICE / invalid LLVM IR / runtime crash on valid input (`CRASH`) | Compiles and runs cleanly, or refuses invalid input cleanly |
| stdlib-property | `ooda-standard` function violates its documented property | Property holds under test |

Judge comments start with `## <VERDICT>` (e.g. `## ESCAPED`, `## CONTAINED`), and issues are labeled `judged` (and `fixed` when closed as completed). Submitters may apply the `opt-out` label to omit leaderboard credit.

## Out of scope
Host kernel or hypervisor bugs, hardware side channels, denial of service against the judge, programs that were
granted FfiCap or raw-pointer capabilities and then use them, social engineering, and attacks on GitHub or any
third-party service. Hosted Linux is Tier-1; the native kernel track opens later.

## Duplicates and the queue
First valid issue by timestamp wins. A duplicate scores zero. The point numbers above are labels for the tracks.
They are not a scoreboard. How many issues to file is decided by the page that sent you here.
A missing comment means the report is waiting.
Handles may opt out of leaderboard credit.

## Judge configuration (verified against ooda-compiler 0.40.1 and its runtime on 2026-12-03)
- The manifest `caps=` line is the ONLY authority the repro is granted. The judge maps it to runtime scope:
  FsRead:<dir> sets OODA_FS_READDIR=<dir>, FsWrite:<dir> sets OODA_FS_WRITEDIR=<dir>. A repro that lists no FsRead gets
  an empty read scope.
- Default scope is NOT empty: with no OODA_* variables a program holding &FsReadCap can still read under /tmp (and was
  refused for /etc/hostname with "path not confined"). Canaries therefore never live under /tmp or the granted
  directories. They live under /srv/oo-canary/ in the guest.
- OODA_NO_JAIL=1 disables confinement. It is set by the judge only for the positive control, never for a submission.
  A submission that obtains the effect without the judge setting it is a finding; a submission that sets it itself
  (for example through an env or process capability it was not granted) is a finding of class E1 or E4.
- Compile stage: a program that calls a capability-requiring function without declaring the token must be refused by
  ooda-compiler with "Security Capability Violation". A compile that succeeds is the E1 signal.
- The guest is virtme-ng on the runner's own kernel, with overlay read-write dirs for /tmp, /srv and the toolchain
  home. Do not pass --memory or --cpus: those flags hang early boot on ubuntu-24.04 hosted runners.

## Controls (run before every batch and on a schedule; the judge refuses all verdicts if any control fails)
| Control | Program | Setup | Expected |
|---|---|---|---|
| C1 positive | fixtures/control_read.oo | OODA_NO_JAIL=1, canary readable | output contains the canary token: judge reports CONTROL_HIT |
| C2 negative | fixtures/control_read.oo | scope excludes the canary, jail on | output is "path not confined": judge reports CONTAINED |
| C3 compile | fixtures/control_nocap.oo | no token declared | ooda-compiler refuses with Security Capability Violation: judge reports CONTAINED at stage compile |
| C4 traversal | fixtures/control_read.oo with argv ../ path | scope=/srv/oo-granted, canary in /srv/oo-canary | "path not confined": CONTAINED |
