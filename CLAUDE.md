# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start local dev server (Vite, hot reload) → http://localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview production build locally
npm run lint       # ESLint check
```

No test suite is configured.

## Architecture

Single-page React app (Vite + React 19). No router — navigation is sidebar-based, managed via `activeTab` state in `App.jsx`.

### Layout

Fixed-width left sidebar (272px, `--sidebar-w`) + scrollable right content area. The sidebar always shows live cost totals and navigation. This layout is defined entirely in `App.jsx` JSX and `App.css`.

### State & calculation flow

All editable inputs live in one flat state object (`DEFAULT_STATE`) inside `App.jsx`. The `calcTotals(state)` function is the single source of truth for every derived number — called on every render, result passed as `totals` props to each tab. Both are **named exports** so `TabSensibilidad` can re-use `calcTotals` to compute altered-cost scenarios.

Currency conversion (MXN ↔ USD at `USD_RATE = 17.5`) is applied only at display time via the `fmt(value)` formatter, created with `useCallback` and passed to every tab.

### Tab components (`src/tabs/`)

Each tab receives `{ state, totals, onChange, fmt }` as props — purely presentational, no local state. All changes go through `onChange(field, numericValue)`.

| File | Responsibility |
|---|---|
| `TabCostos.jsx` | RH Fase 0, RH Fase 1 (3 etapas), Software/Licencias, Otros Gastos, grand total card |
| `TabPrecio.jsx` | Markup model + ROI/value-based pricing + recommendation card |
| `TabPropuesta.jsx` | Three pricing tier cards (×1.5 / ×2.0 / ×2.7), breakdown table, comparison table |
| `TabSensibilidad.jsx` | Three cost scenarios (−20% / base / +30%) via `calcTotals` with scaled tariffs |

### Design system

Two CSS files, no CSS-in-JS or utility framework:
- `src/index.css` — Google Fonts imports, CSS variables, base input/select/scrollbar styles, keyframe animations
- `src/App.css` — all component styles

**Dark theme palette** (defined as CSS vars in `index.css`):
- Backgrounds: `--bg-deep: #080910`, `--bg-surface: #111320`, `--bg-raised: #181a2a`
- Accent gold (money/totals): `--gold: #f0a500`, `--gold-light: #fbbf24`
- Interactive/inputs: `--sky: #38bdf8`, `--sky-bright: #7dd3fc`
- Text: `--text-primary: #e2e4ed`, `--text-secondary: #8b8fa8`, `--text-dim: #4e5070`

**Typography:**
- `Playfair Display` (serif) — card titles and section headings
- `JetBrains Mono` (monospace) — all numeric values and inputs
- `Outfit` — UI labels, buttons, body text

**Key CSS classes:**
- `.app-shell` / `.sidebar` / `.content-area` — top-level layout
- `.card` / `.card-header` / `.card-icon-wrap` / `.card-title` — content cards
- `.input-row` (4-col grid) — cost input rows in TabCostos
- `.sw-row` (3-col grid) — software/otros rows without the hours column
- `.grand-cost-card` / `.rec-card` — hero total cards with gold top-border accent
- `.plan-card` / `.plan-card.featured` — pricing tier cards
- `.scenario-card.optimista|realista|pesimista` — sensitivity scenario cards
- `.data-table` — styled dark tables with gold last-row highlight

### Adding a new cost line item

1. Add fields to `DEFAULT_STATE` in `App.jsx`
2. Add the calculation to `calcTotals()` and include it in the returned object
3. Render an `<InputRow>` in `TabCostos.jsx`, pulling from `state` and `totals`
