# Repository Conventions

These defaults describe how Carlos Lurqui organizes personal software
repositories. A project may override them when its language or ecosystem has a
clear convention of its own.

## General

- Repository-facing text is written in English.
- Prefer descriptive names, small modules and explicit control flow.
- Avoid wrappers, abstractions and dependencies without a concrete benefit.
- Keep generated files out of source control unless they are release artifacts.
- Use LF line endings and UTF-8 by default.

## Source and tests

`src/` and `tests/` are common starting points, not mandatory layouts. Follow
the native structure of the chosen ecosystem (for example, Cargo for Rust or
`pyproject.toml` for Python).

Tests should verify behavior. Do not add empty test folders or placeholder tests
to imply coverage.

## Documentation

- `README.md` introduces the project and explains the shortest path to use it.
- `docs/` contains longer technical material only when needed.
- Keep contribution, support and security instructions accurate for each repo.
- Remove inherited sections that do not apply.

## Quality

Use the formatter and linter native to the language. Run checks locally before
pushing and keep CI aligned with those commands. Do not add a large multi-language
CI matrix to a project that only supports one environment.
