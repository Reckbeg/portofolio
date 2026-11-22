# Design Direction

The source of truth for how rofiibnu.com looks and why. Read this before changing `index.html`.

## Identity

An HR practitioner's casebook, not a developer showcase. The page should read like a well-kept work record: calm, ruled, and specific. Proof (real screenshots of shipped work) carries the page; decoration does not.

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1

- **ENERGY 1**: the audience is hiring managers and HR peers who scan for evidence. Loud visuals would compete with the screenshots.
- **RHYTHM 2**: sections share one grid but change composition (hero split, full-width case with facts and narrative, image-left proof, two-column profile, single record, dark contact block).
- **MOTION 1**: hover and press states, plus one small entrance (see Motion).

## Palette

| Token | Value | Reason |
| --- | --- | --- |
| `--paper` | `#f4f6f2` | Warm off-white, like ledger paper; less clinical than pure white. |
| `--ink` | `#17211f` | Green-tinted near-black so text sits in the same family as the accent. |
| `--accent` | `#08796b` | Teal: one deliberate accent for primary actions, focus rings, and the active nav line. Reads as "operations" without the default SaaS blue. |
| `--contact` | `#064c44` | Deep teal used once, for the contact block, as the page's closing focal point. |

One accent only. Neutrals do not count toward the palette. Every text pair meets WCAG AA (lowest is `--ink-muted` on `--surface-soft`, 4.51:1); re-check if any token changes.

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

Only real screenshots of shipped work. The hero shows a crop of the actual PeopleSheet Attendance Tracker workbook because it is the most concrete proof and stays legible at hero size; the same workbook appears in full, horizontally scrollable, in the PeopleSheet case. No illustrations, stock photos, avatars, or invented metrics.

## Motion

- Hero lines and each section rise 16px on entry (no fade), staggered 60ms in the hero. Purpose: a light cue that new content arrived while scrolling a long single page.
- Everything is shown immediately under `prefers-reduced-motion: reduce`, without IntersectionObserver, after a `hashchange`, on End, or after 2.6s.
- Hover: buttons change border and background; nav links show the accent underline; text links thicken their underline. Never color alone.

## Content rules

- No statistics, testimonials, or client logos unless they are real and sourced.
- Template counts and topics must match peoplesheet.biz.id (currently nine: attendance, leave, PPh 21 tax, THR, BPJS, overtime, performance review, employee master data, turnover).
- No em dashes in page copy.
