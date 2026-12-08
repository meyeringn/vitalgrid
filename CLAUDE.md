# VitalGrid: notes for AI coding assistants

A Philadelphia ZIP-code map of Medicare beneficiaries who rely on electricity-dependent medical equipment, built on HHS emPOWER data, with a "Cut the power" blackout clock. City officials, utility staff and Disabled residents read it. Accuracy is the product.

## Hard constraints
- Everything lives in one `index.html`, with no build step and no libraries. GitHub Pages serves it from `main`.
- The Content-Security-Policy meta tag allows only Google Fonts and the emPOWER ArcGIS host (`services2.arcgis.com`). If the data host changes, update the CSP too.
- **Data honesty rules:**
  - Every number shown must come from a linked source or be computed from emPOWER data.
  - Never add modeled or synthetic scores attached to real place names.
  - Never add a statistic without a working source link.
  - Never add fake loading delays.
- emPOWER data loads live from `FS` (the ArcGIS FeatureServer, layer 1) with `FIPS_Code='42101'`. `SNAPSHOT` is the fallback. If you refresh it, update `SNAP_DATE` and the README.
- emPOWER masks counts from 1 to 10 as 11, and `show()` renders those as "1–11". Keep that behavior.
- Rates are shown only when Medicare beneficiaries number 200 or more. Below that, show "not enough data".
- The blackout clock is an illustration that spreads battery failure evenly between hour 3 and hour 8. Do not present it as a forecast.

## Language
- English and Spanish: every user-facing string goes in `T`, `ACTIONS`, `DEVICES` or `LIMITS`, in both languages.
- Use identity-first language: "Disabled people", "Disabled residents". Never "people with disabilities".
- Use plain words. Say what the data does not cover.

## Accessibility (WCAG 2.2 AA)
- The map is decorative to assistive technology. The table, the ZIP search and the detail panel must expose everything the map shows.
- Both themes (powered and `.blackout`) have computed legal color pairings, listed at the top of `<style>`. Check any new color in both themes.
- Never flash. Honor `prefers-reduced-motion`, so the clock does not auto-play. Esc restores power.

## Verify before you say "done"
Run the data and text tests first (no installs): `node --test tests/*.test.js`. Then:
```bash
python3 scripts/check.py index.html --steps scripts/steps.json --out shots --offline
```
- The check must pass with 0 problems.
- Open the screenshots in `shots/` and check them in both the powered and blackout states.
- To test the live-data path offline: `python3 scripts/check.py index.html --steps scripts/steps-live.json --out shots-live --mock "FeatureServer/1?f=json=scripts/fixtures/layer-meta.json" --mock "/query?=scripts/fixtures/query-squares.json"`. `steps-live.json` fails unless the page reports live data.
- GitHub Actions (`.github/workflows/check.yml`) runs both checks on every push and pull request.

## Workflow
- Work on a branch and open a PR. Pushing to `main` publishes the live site.
- Keep commits small, and update the README when data or behavior changes.
