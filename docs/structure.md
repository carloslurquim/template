# Project Structure

A generated repository should contain only directories that serve the project.
The following is a reference, not a mandatory layout:

```text
project/
├── .github/
│   └── workflows/
├── assets/           # Optional: images, fonts and other static assets
├── docs/             # Optional: technical documentation
├── scripts/          # Optional: project-specific automation
├── src/              # Source code, following ecosystem conventions
├── tests/            # Tests that exercise real behavior
├── .editorconfig
├── .gitattributes
├── .gitignore
├── LICENSE
└── README.md
```

A small CLI may need only `src/`, `tests/` and a README. A library may need
examples, API documentation and packaging metadata. A web application may need
separate application and public-asset directories. Do not create empty folders
just to match this diagram.
