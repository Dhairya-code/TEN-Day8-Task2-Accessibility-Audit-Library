# Design Notes — Athenaeum Web Accessibility (a11y)

- **Keyboard-Navigable Tabs**: Implements WAI-ARIA Tabs pattern (`ArrowLeft`, `ArrowRight`, `Home`, `End`) with roving `tabindex`.
- **Contrast & Focus**: High-contrast palette (`#0F172A` on `#FFFFFF`, `#14532D` with `#FFFFFF` >= 7:1) and `3px` `:focus-visible` outlines.
- **CI & Externalized Config**: `.github/workflows/ci.yml` runs `npm test` on every push; thresholds live in `config.json` and `.env.example`.
