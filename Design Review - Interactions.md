# Design review — interactions and motion

Reviewed: branch `fix/round-2-review` (PR #1), 5 Dec 2026, at 360 px.
Scope: how screens respond and move. Colours, fonts and brand stay as they are.
Motion vocabulary: taken from the reference files. Nothing new is invented.

| Reference motion | Where it is defined | Use |
|---|---|---|
| Press: `scale(0.98)`, `transform .15s ease` | `.fp-cta` in Main, Consent, Rewards | Every button |
| Rise: 8 px up and fade in, `.45s ease` | `.fp-rise` in Rewards | Things that appear |
| Stamp: scale 1.6 → 0.94 → 1 with a slight tilt, `.38s cubic-bezier(.2,.8,.2,1)` | `.fp-stamp` in Consent | Passport stamps |
| Pop: scale 0 → 1, `.5s cubic-bezier(.2,1.4,.4,1)`, staggered | `.fp-pop` in Passport | Graph nodes |
| Halo: ring grows and fades, `2.4s`, loops | `.fp-halo` in Passport | Graph centre |
| Flow: dashed line moves, `.6s`, loops | `.fp-flow` in Passport | Lit graph links |
| Live blink: `1.6s`, loops | `.fp-live` in Passport | "Cooking now" cues |
| Fade: `opacity .25s` / `.5s` | `.fp-node`, `.fp-cv` | Filters, scratch cover |
| Row select: `background, border-color .2s` | `.fp-row` in Consent | Option rows |

## Findings

🟡 friction · 🟢 polish. None block a diner.

| # | Finding | Severity | Where | Fix |
|---|---|---|---|---|
| 1 | **Sign-up and phone log-in are hard to find.** `/signup` only works on Vercel. In `npm run dev` it falls through to the app's "Page not found"; only `/signup/index.html` loads. It is not listed on `/screens`. "Log in" on `/signup` and "I already have a passport" on 1.1 both open 1.2, a demo-passport picker with no phone step. Phone (1.3) and code (1.4) are reachable only after the meal, from "Save my passport". | 🟡 | `public/signup/index.html`, `screens/TableWelcome.tsx`, `screens/WelcomeBack.tsx`, `screens/ScreenIndex.tsx` | List `/signup` on `/screens` and make `/signup` load in dev. Route "Log in" and "I already have a passport" through 1.3 → 1.4 → 1.2 (needs a product call, see Questions). |
| 2 | **The stamp reveal fires out of order.** Only stamps 2 and 3 have delays (1.8 s, 3.8 s). Stamp 1 and "EST. TODAY" land together at 0 s. The keyframe is a plain scale 2 → 1, not the reference stamp. | 🟡 | `style.css:400-413`, `screens/Reveal.tsx:29` | Stagger every stamp by its index so the last lands by 5 s. Use the reference stamp motion with a small per-stamp tilt. |
| 3 | **Starter taps jump before the choice shows.** Tapping a spice or diet navigates on the same tap, so the selected state never appears. | 🟡 | `screens/StarterSpice.tsx:23`, `screens/StarterDiet.tsx:23` | Show the selected row (gold border and check, `.2s`) for about 200 ms, then advance. |
| 4 | **Adding a dish gives no feedback.** "Add" jumps back to picks. The only change is "Review table · 1" at the bottom, off screen on a 360 px phone. | 🟡 | `App.tsx:150` | Flip the button to "Added" with a check for about 600 ms, then return. Rise the count on "Review table" when it changes. |
| 5 | **Focus is lost on every screen change.** The app scrolls to the top but leaves keyboard and screen-reader focus on a button that no longer exists. | 🟡 | `App.tsx:80` | Move focus to the screen's heading after each navigation. |
| 6 | **Tune and Dish details are full pages, not sheets.** The plan calls both sheets. After tuning, the diner never sees the picks reorder. | 🟡 | `screens/Tune.tsx`, `screens/DishDetails.tsx` | Open both as bottom sheets over picks. Animate the picks moving to their new order (`.3s`). Needs approval: a sheet is a new component. |
| 7 | **Removing a dish has no undo.** The row vanishes instantly. | 🟡 | `screens/TableReview.tsx:35` | Collapse the row and show "Removed Dal tadka · Undo" in its place for 5 s. Needs approval: inline undo is a new pattern. |
| 8 | **Buttons have no press feedback.** The reference presses to 98% in `.15s`. The app has no `:active` state on any control. | 🟢 | `style.css:207` `.primary`, `:251` `.option`, `:316` `.chip`, `:508` `.outline` | Add the reference press to all four. |
| 9 | **Screens swap with no entry motion.** | 🟢 | `App.tsx` (screen render) | Rise the heading and content on each screen change. Keep it short (`.3s`) so the 30-second starter does not feel slower. |
| 10 | **The scratch cover vanishes instead of fading.** At 48% scratched, or on "Reveal instantly", the cover is removed in one frame. | 🟢 | `components/Scratch.tsx:21`, `:72` | Fade the cover out (`.5s`) and rise the offer code, as in Rewards. |
| 11 | **The taste graph has none of the reference motion.** Nodes appear at full size. Filter changes are instant. No halo, no flowing links. | 🟢 | `components/TasteGraph.tsx:245` | Pop nodes in, staggered. Halo on the centre. Flow on the selected node's links. Fade filters (`.25s`). |
| 12 | **The live tracker has no "live" cue.** Timers tick, but nothing says the kitchen is cooking. When a dish is ready, nothing changes but the text. | 🟢 | `components/LiveTracker.tsx:22` | Add the reference live blink beside "Being prepared". Rise a dish to the top when it turns "Ready". |
| 13 | **"Building your passport" is a generic spinner.** | 🟢 | `screens/Building.tsx` | Show the diner's three answer tags rising one by one, then open the reveal. |
| 14 | **The code screen needs an extra tap.** | 🟢 | `screens/OtpCode.tsx` | Verify as soon as the sixth digit is entered. |

All motion stays off under "reduce motion". The app already has a global switch for this.

## What's working

- One global "reduce motion" switch covers every animation (`style.css:747`).
- The sign-up card tilt respects "reduce motion".
- The scratch card really scratches, and "Reveal instantly" is the fallback.
- The graph physics settles and stops, so it doesn't drain the battery.
- 44 px touch targets and a visible focus ring throughout.

## Questions for the product owner

1. **Phone log-in.** Should "I already have a passport" (1.1) and "Log in" (`/signup`) ask for the phone number and code first (1.3 → 1.4), then show the saved passport (1.2)? Today they skip straight to a demo picker.
2. **New pieces.** Fixes 6 and 7 need two things the designs don't have yet: a bottom sheet and an inline undo. Build them, or leave Tune and Dish details as pages and skip undo?
