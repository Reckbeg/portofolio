# Design Direction

The source of truth for how rofiibnu.com looks and why. Read this before changing `index.html`.

## Identity

An HR practitioner's casebook, not a developer showcase. The page should read like a well-kept work record: calm, ruled, and specific. Proof (real screenshots of shipped work) carries the page; decoration does not.

Dial: ENERGY 1 / RHYTHM 2 / MOTION 2

- **ENERGY 1**: the audience is hiring managers and HR peers who scan for evidence. Loud visuals would compete with the screenshots.
- **RHYTHM 2**: sections share one grid but change composition (hero split, full-width case with facts and narrative, image-left proof, two-column profile, single record, dark contact block).
- **MOTION 2**: entrances and two purposeful animations tied to the content (see Motion). No parallax, pinning, typing effects, or looping motion.

## Palette

| Token | Value | Reason |
| --- | --- | --- |
| `--paper` | `#f4f6f2` | Warm off-white, like ledger paper; less clinical than pure white. |
| `--ink` | `#17211f` | Green-tinted near-black so text sits in the same family as the accent. |
| `--accent` | `#08796b` | Teal: one deliberate accent for primary actions, focus rings, and the active nav line. Reads as "operations" without the default SaaS blue. |
| `--contact` | `#064c44` | Deep teal used once, for the contact block, as the page's closing focal point. |

One accent only. Neutrals do not count toward the palette. The mint header (`#cdf7ee`) and amber weekend band (`#fdf0c4`) in the hero table belong to the PeopleSheet workbook being shown, not to the site palette; use them nowhere else. Every text pair meets WCAG AA (lowest is `--ink-muted` on `--surface-soft`, 4.51:1); re-check if any token changes.

## Typography

System sans stack (`ui-sans-serif`, `-apple-system`, `Segoe UI`, ...). Reason: zero font download keeps the hero fast, and the site's voice comes from weight and tight tracking on headings (800+, negative letter-spacing), not from a branded typeface. No uppercase-tracked labels.

## Identity motif

A 2px ink rule on top of every list-like block (case facts, principles, experience, other work), with 1px light rules between rows. It is the "work record" gesture; keep it on any new list.

## Layout and spacing

- Max width 1240px, fluid gutter `clamp(20px, 4vw, 56px)`.
- Section padding `clamp(70px, 8vw, 112px)`: whitespace separates sections, borders separate rows.
- Radius: 4px for controls, 8px for image frames. Nothing is pill-shaped.
- No cards, shadows, gradients, glass, or background patterns. Screenshots sit in a thin bordered frame.

## Imagery

Only real work. The hero is an HTML table copying the sample rows of the actual PeopleSheet Attendance Tracker (names, departments, and statuses as shipped in the template). HTML instead of a screenshot keeps it legible on phones and lets it animate. It shows dates 01 to 07 above 1080px, 01 to 05 down to 600px, and 01 to 04 on phones, so every status fits on one line. The full workbook screenshot stays in the PeopleSheet case. If the template's sample rows change, update the table. No illustrations, stock photos, avatars, or invented metrics.

## Motion

- **Entrance**: hero lines and each section rise 16px on entry (no fade), staggered 60ms in the hero. Purpose: a light cue that new content arrived on a long single page.
- **Ledger rule draws in**: the 2px ink rule (`.ruled`) scales from left to right over 480ms when its block is revealed. Purpose: it strengthens the identity motif instead of adding a new effect.
- **Workbook fills**: status cells in the hero table appear one date at a time, every employee per date, 40ms apart (about 1.9s total, once). Purpose: it shows how the template is used, daily attendance entry, without words.
- Everything is shown immediately under `prefers-reduced-motion: reduce`, without JavaScript or IntersectionObserver, after a `hashchange`, on End, or after 2.6s.
- Nothing animates layout: only `transform` and `opacity`, so there is no layout shift.
- Hover: buttons change border and background; nav links show the accent underline; text links thicken their underline. Never color alone.

## Content rules

- No statistics, testimonials, or client logos unless they are real and sourced.
- Template counts and topics must match peoplesheet.biz.id (currently nine: attendance, leave, PPh 21 tax, THR, BPJS, overtime, performance review, employee master data, turnover).
- No em dashes in page copy.
