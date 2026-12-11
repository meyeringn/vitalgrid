# VitalGrid

[![Tests](https://github.com/meyeringn/vitalgrid/actions/workflows/check.yml/badge.svg)](https://github.com/meyeringn/vitalgrid/actions/workflows/check.yml) [![Accessibility check](https://github.com/meyeringn/vitalgrid/actions/workflows/accessibility.yml/badge.svg)](https://github.com/meyeringn/vitalgrid/actions/workflows/accessibility.yml) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/meyeringn/vitalgrid/badge)](https://scorecard.dev/viewer/?uri=github.com/meyeringn/vitalgrid) [![License](https://img.shields.io/github/license/meyeringn/vitalgrid)](LICENSE) [![Latest release](https://img.shields.io/github/v/release/meyeringn/vitalgrid?label=release)](https://github.com/meyeringn/vitalgrid/releases/latest)

**When the grid fails, who loses life support?**

Thousands of Philadelphians rely on ventilators, oxygen concentrators, power wheelchairs, home dialysis and other equipment that runs on electricity. VitalGrid maps where they live, ZIP code by ZIP code, using federal Medicare data. Then it lets you cut the power and watch a clock run against the 3 to 8 hours that most home device batteries last.

**Live tool:** https://meyeringn.github.io/vitalgrid/

![VitalGrid with the power on](docs/screenshot-powered.png)
![VitalGrid in blackout mode](docs/screenshot-blackout.png)

## What it does

- **Real map, real data.** It shows every Philadelphia ZIP code, shaded by the number of Medicare beneficiaries who rely on electricity-dependent medical equipment, or by the rate per 1,000 Medicare beneficiaries. You can also view the subsets who use oxygen services, home health care or facility dialysis.
- **Cut the power.** A breaker switch dims the page and starts a blackout clock. As the hours pass, the page estimates how many people may have run out of battery, citywide and in your ZIP code.
- **Find your ZIP code** with search, the map, or a sortable table that holds the same data. Every ZIP code is in the table, so nothing depends on seeing the map.
- **What would help.** Five actions for agencies, utilities and Council, plus a testimony starter that fills in your ZIP code's numbers.
- **English and Spanish** throughout.
- **Download CSV** of the current data.

## Data

| What | Source |
|---|---|
| Electricity-dependent Medicare beneficiaries by ZIP code (plus the oxygen, home health and dialysis subsets), with ZIP code shapes | [HHS emPOWER REST Service](https://empowerprogram.hhs.gov/empower-rest.html), layer 1 (ZIP level), filtered to `FIPS_Code='42101'` |
| 3 to 8 hours of backup battery for most home devices | Asmussen & Dean, *The Conversation* (March 2026), [republished by JEMS](https://www.jems.com/ems-operations/power-outages-can-threaten-the-lives-of-medical-device-users-knowing-who-is-most-at-risk-will-help-cities-respond/) |
| More than half of U.S. counties had an outage longer than 8 hours, 2018–2021 | Dean & Asmussen, [Mississippi Free Press](https://www.mississippifreepress.org/opinion-power-outages-can-threaten-the-lives-of-medical-device-users/) |

The page fetches emPOWER data live from your browser each time it loads. If the federal service can't be reached, it falls back to a snapshot saved in `index.html` (retrieved November 28, 2026). In that case the counts and table still work, but the map shapes don't appear. A status label tells you which source you're seeing.

### Limits, stated plainly

- **Medicare only.** The counts cover people 65 and older, plus Disabled people under 65 who qualify for Medicare. They leave out children, people covered only by Medicaid or private insurance, and people with no coverage, so the real number is higher.
- **Small counts are masked.** emPOWER reports any count from 1 to 10 as 11. VitalGrid shows those as "1–11".
- **No outage-risk score.** No public ZIP-level data exists on how often Philadelphia's power goes out, so VitalGrid doesn't invent one.
- **The blackout clock is an illustration, not a forecast.** It assumes batteries run out evenly between hour 3 and hour 8.

### Change log on data honesty

An earlier version of VitalGrid did three things this version removes:

- It showed modeled "Power Vulnerability Scores" for 35 named neighborhoods.
- It cited several headline statistics that couldn't be verified, including a "4.2× death risk," a "72-hour median battery life" and "85 deaths prevented."
- It showed a simulated loading delay.

All three are gone. Every number on the page now comes from a linked source.

## Tech

- One `index.html` with no build step and no libraries. The map is drawn as SVG directly from emPOWER's ArcGIS geometry.
- Fonts: Archivo Black, Public Sans and IBM Plex Mono (Google Fonts), with system fallbacks.
- Accessibility:
  - The map has a text summary.
  - Every value is also in a sortable table.
  - The map is never the only way to reach information.
  - Controls are labeled and work by keyboard.
  - Esc restores power.
  - The clock does not auto-play when your system asks for reduced motion.
  - Every text color pairing is checked against WCAG AA in both modes.

## Checking changes

```bash
pip install playwright && playwright install chromium
python3 scripts/check.py index.html --steps scripts/steps.json --out shots
```

The script saves desktop and mobile screenshots of the powered, ZIP-selected, table, blackout and Spanish states. It fails on console errors and basic accessibility problems. Add `--offline` to test the snapshot fallback.

## Part of the Vibe Coding for Climate Justice portfolio

- [CanopyWatch](https://meyeringn.github.io/canopy-watch/index): urban tree canopy equity
- [FloodRisk Philly](https://meyeringn.github.io/floodrisk-philly/): plain-language flood risk lookup
- [Transit Carbon Calculator](https://meyeringn.github.io/transit-carbon-calculator/): carbon savings from your commute
- [SimPhilly 2000](https://meyeringn.github.io/sim-philly-2000/): a Philadelphia budget game

Built by Nico Meyering, Chairman of the Philadelphia Mayor's Commission on People with Disabilities. VitalGrid is not an emergency service. If someone's life-sustaining equipment has lost power, call 911.
