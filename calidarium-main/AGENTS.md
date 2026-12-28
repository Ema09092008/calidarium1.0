## Project architecture
- Keep the restaurant menu in `src/lib/menu-data.json` as the single editable source for all menu views; this prevents divergent prices and ingredients.
- Use TanStack file routes for the Italian content pages and shared chrome in the root layout so every page is independently accessible and indexable.
- Compute opening status with `Europe/Rome` explicitly to avoid visitors' device time zones changing business hours.
