# Contributing

Changes should be focused, reproducible and consistent with the project's
existing conventions.

## Before opening a pull request

1. Check existing issues and pull requests.
2. Keep the change limited to one concern.
3. Add or update tests when behavior changes.
4. Update documentation when setup or behavior changes.
5. Run the relevant formatter, linter and test commands.
6. Check the final diff for generated files, secrets and unrelated changes.

## Local checks

For this repository:

```bash
bash tests/run.sh
scripts/maintenance/repo-check.sh
```

Use the language-specific commands documented by the project for other
repositories. Do not add a dependency solely to satisfy this template.
