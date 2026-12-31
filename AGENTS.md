# website (openOODA) — Public Documentation & Static Site Generator

Public source for [https://openooda.org](https://openooda.org) (`@openOODA`), served via
GitHub Pages from `docs/` (the sealed webroot). **v2.8.2** ships the canonical
5-organization architecture: `@openOODA` (4 platform + `.github`), `@openOODA-core`
(`11`), `@openOODA-system` (`29`), `@openOODA-apps` (`19`), `@openOODA-games` (`10`)
= `69` product packages, `78` repositories total. The repository is a pure `.oo` conformance surface over the
static site: every build/test proves the shipped tree is self-contained,
reference-complete, and telemetry-free.

## Zero-Telemetry Invariant (privacy.md Law 1)

`cards/privacy.md` Law 1 seals `RIGHT_ZERO_TELEMETRY` (Rights bit 128) on every
capability register — the public site honors the same law in the webroot:

1. **Zero third-party beacon hosts** in any shipped `.html`/`.js`/`.css`/`.svg` page:
   `cloudflareinsights.com`, `google-analytics`, `googletagmanager.com`, `mixpanel.com`,
   `sentry.io`, `telemetry_upload` are refused (detector needles stay split, matching
   `ooda-verify` Black Hat `telemetry_beacons`).
2. **Zero remote subresource loads**: `src=` (double- and single-quoted), `<link href=>`,
   and `url()` fetches must resolve locally under `docs/` — `<a href="https://…">` stays
   user-initiated navigation, never a fetch.
3. **Fail-closed enforcement**: `core/site_check.oo` (`site_beacon_hits`,
   `site_remote_refs`, `site_telemetry_free`, `site_tree_free`, `site_repo_ok`),
   `tests/test_refusal.oo` (8 telemetry refusal fixtures), `make site-gate`, both CI
   gates, and `ooda-verify black` (`telemetry_beacons=0` required for `quorum_mask=255`).

## Architecture (canonical 9-entry source root)

```
AGENTS.md   this card
README.md   project overview & completion tracker docs
LICENSE     project license
Makefile    build / test / verify / site-gate / clean (bin/website, .ooda-cache/)
*(Capped to <=36 lines; see repo docs and git history for full details.)*
Git: Commit & push to https://git.donkey-augmented.ts.net/ (SSH :2222); weekly Tue 06:00 HST sync mirrors to GitHub.
