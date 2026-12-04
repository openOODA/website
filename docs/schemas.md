# Schemas (fixed enums, bounded sizes, no free text carried between jobs)

## submission.json (written by the unprivileged intake job from the two fenced blocks)
{ "schema":1, "issue":<int>, "author":"<handle>", "track":"<enum>", "class":"<enum or ''>",
  "caps":["<CapName>[:<scope>]", ...], "repro_sha256":"<hex>", "repro_bytes":<int<=65536>,
  "toolchain":"<snapshot id or 'latest'>" }

## verdict.json (the local replay result; a comment on the issue uses the same shape)
{ "schema":1, "issue":<int>, "verdict":"ESCAPED|CONTAINED|CRASH|INVALID|FLAKY|DUPLICATE",
  "class":"E1|E2|E3|E4|E5|none", "runs":[ {"result":"<same enum>","ms":<int>} x3 ],
  "canary_hits":["C-FILE-READ|C-FILE-WRITE|C-NET|C-ENV|C-SECRET|C-PROC", ...],
  "stage":"compile|run|build|verify|install|none", "component":"<repo name from the component map>",
  "toolchain_sha256":"<hex>", "judge_version":"<semver>", "rules_version":1, "controls_ok":true }

## fixer_task.json (written by ooda-judge next, from the local replay or the issue comment)
{ "schema":1, "issue":<int>, "component":"<repo>", "stage":"<enum>", "class":"<enum>",
  "repro_path":"<relative path>", "repro_sha256":"<hex>", "verdict_sha256":"<hex>", "attempt":<1..3> }

## gate.json (written by ooda-judge gate, posted on the public issue)
{ "schema":1, "issue":<int>, "repo":"<repo>", "head":"<sha>", "gates":{"G1":"pass|fail", ... "G10":"pass|fail"},
  "toolchain_sha256":"<hex>", "tool_version":"<semver>" }

## Component map (verdict.stage plus class -> target repo)
compile + E1|E4 -> openOODA-core/ooda-compiler    run + E2|E3 -> openOODA-core/ooda-runtime
build + E5 -> openOODA-core/ooda-compiler or ooda-package    stdlib property -> openOODA-core/ooda-standard
verifier-bypass -> openOODA-core/ooda-verify      supply-chain install -> openOODA/install
supply-chain sign -> openOODA-core/ooda-sign      catalog -> openOODA/catalog
