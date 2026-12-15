# `portfolio-tui-web` — Interactive Web Terminal (TUI) & CLI Portfolio

Browser-interactable version of the `dimitrije` Rust TUI & CLI portfolio binary.

## Run Locally

```bash
npm install
npm run dev
# Opens on http://127.0.0.1:4174/
```

## Modes

- **TUI Mode** (default): Interactive 6-tab terminal UI (`1–6`, `Tab`, `j/k`, `:` command bar, `c` copy email, `o` open link, `?` help, `q` exit to Shell).
- **Shell CLI**: Interactive shell running `dimitrije` commands (`whoami`, `impact`, `projects [slug]`, `career [--company]`, `checks`, `stack`, `contact --copy`, `open <target>`, `--json`, `tui`, `help`, `clear`) with `Tab` autocomplete and `↑`/`↓` history.
