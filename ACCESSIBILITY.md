# Accessibility Statement: VitalGrid

I'm a Disabled civic technologist, and I build VitalGrid with Disabled people as the primary user, not an afterthought. This page says what has been tested, what I know still needs work, and how to tell me about a barrier.

**Live site:** https://meyeringn.github.io/vitalgrid/

## Target

VitalGrid aims to meet the **Web Content Accessibility Guidelines (WCAG) 2.2, Level AA**.

## How it's tested

- **Automated, on every change:** before a change goes live, axe-core checks each page against WCAG 2.2 A and AA rules at phone (375px) and desktop (1280px) widths. Any failure is flagged on the pull request. [See the latest results](https://github.com/meyeringn/vitalgrid/actions/workflows/accessibility.yml).
- **On every push and pull request:** `scripts/check.py` opens the page at desktop and phone widths, in the powered and blackout states and in Spanish, and fails on console errors or basic accessibility problems. A second run tests the live-data path with the emPOWER service mocked. [See the check runs](https://github.com/meyeringn/vitalgrid/actions/workflows/check.yml).
- **Automated, every week:** the portfolio's weekly check scans this tool with axe-core against WCAG 2.1 A and AA rules. [See the latest results](https://github.com/meyeringn/meyeringn.github.io/actions/workflows/accessibility-check.yml).
- **By design:** the map is never the only way to reach information (every value is in the sortable table and the ZIP search), every text color pairing is checked against WCAG AA in both themes, nothing flashes, and the blackout clock does not auto-play when your device asks for reduced motion.
- **Manual review:** not yet completed. Planned: keyboard-only use, NVDA and VoiceOver screen readers, and 200% zoom on a phone-width screen.

Automated tools catch only some barriers. Until the manual review is done, please treat this tool as tested by machine, not yet by people.

## Known issues

| Issue | Who it affects | Workaround | Status |
| --- | --- | --- | --- |
| The ZIP map is hidden from screen readers. | Screen reader users | The table, the ZIP search and the detail panel give the same numbers. | By design |

## Report a barrier

If something doesn't work for you, I want to know.

- [Open an issue](https://github.com/meyeringn/vitalgrid/issues/new?title=Accessibility%20barrier) (requires a free GitHub account), or
- Email meyeringn@gmail.com with "Accessibility" in the subject line.

Please describe what you were trying to do, what happened, and what device, browser, or assistive technology you use. I aim to reply within 5 business days.

**Last updated:** December 2026
