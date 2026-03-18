# Title
feat: add WCAG-focused screen reader accessibility across frontend

## Summary
This PR improves screen reader and keyboard accessibility across the frontend without changing visual design or product behavior.

Implemented updates include:
- App shell and navigation landmarks, skip link, and better focus states
- Applications Kanban keyboard support, live announcements, and accessible modal dialog behavior
- Interviews tabs with proper tablist/tabpanel semantics and keyboard arrow navigation
- Text alternatives for chart-heavy screens (Insights and Interview Performance)
- Better form labeling and button semantics in Settings and Jobs views

## Why
The fork objective is to bake accessibility into the product so it is inclusive for both visual users and screen-reader users, while preserving existing UI and workflows.

## Scope
Frontend only.
No backend API changes.
No intentional visual redesign.

## Risk and Compatibility
- Low to medium risk
- Changes are additive (ARIA, semantics, keyboard handlers, live regions)
- Existing feature flows were preserved

## Validation
- Editor diagnostics check: no TypeScript/TSX errors in modified files
- Attempted package type check via pnpm, but pnpm is not available in this environment

## Commits
- feat: improve shared app landmarks and navigation accessibility
- feat: add keyboard and dialog accessibility to applications flow
- feat: make interview tabs and charts screen-reader friendly
- feat: add accessible text alternatives for insights visualizations
- fix: improve form labeling and button semantics in jobs and settings
