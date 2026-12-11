# `website` · [CLI] [WebUI]

Static website generator, wasm32 UI bundle, and zero-telemetry site gate for openooda.org.

## Scope & Boundary
- **OWNS**: Static `docs/` site assets, `wasm32` UI module, completion tracker, and `website check` telemetry gate.
- **DELEGATES**: `ooda-standard` (static site verification, file I/O, and CLI feedback).
- **BOUNDARY**: `standalone-binary` (CLI verifier and generator for the `docs/` GitHub Pages payload).

## Quickstart
```sh
make build
./bin/website check
./bin/website about
./bin/website --help
```

## Verify, Targets & Security
```sh
make verify && make build && make test
```
- **Targets**: `linux,wasm32` (`linux` static `0 NEEDED`/`0 INTERP`; `wasm32` shared UI bundle)
- **Capabilities (`CapReg64`)**: `FsRead,FsWrite` · **Purity**: `pure .oo` (`x86_64-openooda`, `wasm32-unknown-unknown`)
- **Docs**: [`AGENTS.md`](AGENTS.md)
- **Links**: [openooda.org](https://openooda.org) · [Issues](https://github.com/openOODA/openOODA/issues) · [LICENSE](LICENSE)
