# `@openOODA/website`

Static website source for **[openooda.org](https://openooda.org)** (**v2.8.0**), served via GitHub Pages from [`docs/`](docs) with zero telemetry and a generated completion tracker ([`docs/index.html`](docs/index.html), [`docs/challenge.html`](docs/challenge.html)).

```sh
make build && make test     # build bin/website + suites + site-gate
make verify                 # shape/link/zero-telemetry laws + version-check
make tracker-check          # verify live tracker alignment
```

- **Internals & Gates**: [`AGENTS.md`](AGENTS.md) · [`core/site_check.oo`](core/site_check.oo)
- **Ecosystem**: [github.com/openOODA](https://github.com/openOODA) · [`openOODA/openOODA`](https://github.com/openOODA/openOODA) · [`LICENSE`](LICENSE)
