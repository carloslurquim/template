<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/isotype-dark.svg" width="112">
    <source media="(prefers-color-scheme: light)" srcset="assets/brand/isotype-light.svg" width="112">
    <img alt="Carlos Lurqui monogram" src="assets/brand/isotype-light.svg" width="112">
  </picture>
</p>

<h1 align="center">template</h1>
<p align="center">Carlos Lurqui's personal software repository standard.</p>

<p align="center">
  <a href="https://github.com/carloslurquim/template/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/carloslurquim/template/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-0074FF.svg"></a>
</p>

---

## Purpose

`template` is the personal starting point and maintenance toolkit used by **Carlos Lurqui** for new software repositories. It is not intended as a general-purpose starter kit for external users.

It provides a small set of repository conventions, reusable GitHub files, personal brand assets and local maintenance scripts. It does not prescribe a programming language, runtime, framework or build system.

## Included

| Path | Responsibility |
| --- | --- |
| `.github/` | GitHub Actions, issue forms and pull request template |
| `assets/brand/` | Personal logo, monogram and repository banner variants |
| `docs/` | The conventions and architecture of this template |
| `scripts/` | Local development and repository maintenance tools |
| `src/` | Source-code location for projects created from this template |
| `tests/` | Automated tests for the included scripts |
| Root files | Git configuration, license and repository metadata |

## Start a project

1. Create a repository from this template using GitHub's **Use this template** action.
2. Clone the new repository.
3. Replace the project-specific README and documentation.
4. Keep, adapt or remove `src/`, `tests/` and `assets/` according to the project.
5. Run the repository checks before the first push.

```bash
# Generate attributes from files present in this repository.
scripts/maintenance/gga.sh .

# Update the MIT copyright year.
scripts/maintenance/license-year.sh .

# Review the repository locally.
scripts/maintenance/repo-check.sh .
```

The scripts can also be copied into a project or run directly from a local checkout of `template` by passing the target directory as an argument.

## Local tooling

| Command | Purpose |
| --- | --- |
| `scripts/maintenance/gga.sh` | Generate a focused `.gitattributes` from files actually present |
| `scripts/maintenance/license-year.sh` | Update the copyright year without changing the license text |
| `scripts/maintenance/license-check.sh` | Check the MIT license and copyright owner |
| `scripts/maintenance/workflow-check.sh` | Validate local GitHub Actions workflows |
| `scripts/maintenance/repo-check.sh` | Run repository structure and hygiene checks |
| `scripts/development/tree.sh` | Print a compact project tree |
| `tests/run.sh` | Run the script test suite |

See [docs/scripts.md](docs/scripts.md) for options and dependencies.

## Personal conventions

- Public project documentation and repository-facing text are written in English.
- Keep code modular and readable without introducing unnecessary layers.
- Prefer standard tooling and a small dependency footprint.
- Use language-specific formatters and linters where they add real value.
- Keep documentation short, accurate and limited to what the project needs.
- Make repository checks reproducible locally and in CI.
- Use MIT by default, with **Carlos Lurqui** as copyright holder.

These are defaults, not a reason to force the same source layout or toolchain onto every language.

## Development

```bash
bash tests/run.sh
```

Optional quality tools:

```bash
find scripts tests -type f -name '*.sh' -print0 | xargs -0 shellcheck
shfmt -d -i 0 scripts tests
```

For GitHub Actions validation, install `actionlint` and `yamllint`, then run:

```bash
scripts/maintenance/workflow-check.sh --strict
scripts/maintenance/repo-check.sh
```

## License

[MIT](LICENSE), Carlos Lurqui.

## Author

[github.com/carloslurquim](https://github.com/carloslurquim)
