# Architecture

`template` is a collection of repository files and independent shell utilities.
It is not a build system and does not own the toolchain of projects created from
it.

## Boundaries

- `.github/` contains GitHub-hosted automation and contribution forms.
- `assets/brand/` contains the author's reusable identity assets.
- `docs/` records only conventions that apply across repositories.
- `scripts/lib/` contains shared shell helpers.
- `scripts/development/` contains read-only developer utilities.
- `scripts/maintenance/` contains repository-changing or validation tools.
- `tests/` tests the scripts in isolated temporary directories.
- `src/` is an empty source-code starting point for generated repositories.

Scripts are standalone entry points. Shared helpers are deliberately small and
must not perform work when sourced.

## Design rules

1. Prefer Bash and system utilities for simple repository tasks.
2. Detect optional tools and explain when they are unavailable; do not install
   packages automatically.
3. Make file-writing operations previewable or explicitly confirm overwrites.
4. Keep generated output deterministic and scoped to the requested repository.
5. Do not make project-specific assumptions about language, compiler or runtime.
