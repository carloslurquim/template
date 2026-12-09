# Scripts

All scripts accept `--help`. Paths may contain spaces. They do not install
packages or modify files outside the target repository.

## Maintenance

| Script | Usage | Effect |
| --- | --- | --- |
| `gga.sh` | `gga.sh [DIR] [--dry-run] [--yes]` | Builds a focused `.gitattributes` from tracked and non-ignored files. |
| `license-year.sh` | `license-year.sh [DIR] [--dry-run]` | Updates the copyright year in `LICENSE`. |
| `license-check.sh` | `license-check.sh [DIR]` | Checks MIT text, owner and year. |
| `workflow-check.sh` | `workflow-check.sh [DIR] [--strict]` | Validates workflow YAML and GitHub Actions syntax. |
| `repo-check.sh` | `repo-check.sh [DIR]` | Checks repository files, scripts, license and workflows. |

`gga.sh` replaces an existing `.gitattributes` only after confirmation, unless
`--yes` is supplied. `--dry-run` prints the generated content without writing.
When the selected directory is inside a Git worktree, `gga.sh` automatically
scans the worktree root. Its report includes file counts by detected type;
unknown types are listed without guessing whether they are text or binary.

`license-year.sh` preserves the first copyright year. If the existing year is
in the future, it is corrected to the current year instead of creating an
invalid range.

## Development

`tree.sh [DIR]` prints a compact directory tree. It skips common dependency,
cache and build-output directories by default. Use `--all` to include hidden
files and `--depth N` to change the maximum depth.

## Optional tools

- `actionlint`: GitHub Actions workflow validation.
- `yamllint`: YAML style and syntax checks.
- `zizmor`: optional offline workflow security audit, automatically run by
  `workflow-check.sh` when installed (`zizmor --offline`).
- `shellcheck`: shell static analysis.
- `shfmt`: shell formatting.

The scripts report missing optional tools. They never install them automatically.
