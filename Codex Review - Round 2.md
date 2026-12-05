# Codex review — round 2

Reviewed: `main` at `4a74e66` (5 Dec 2026, 22:12).
How: installed packages, ran `npm test` (6 of 6 pass) and `npm run build` (clean), ran the ranking code with the mock diners, and walked the flow in a 360 px browser.

## Round 1: what landed

| # | Fix | Status |
|---|---|---|
| 1 | Listed allergens never picked or added, confirmed or not | Done. Tests cover it. |
| 2 | Fictional restaurant names | Done |
| 3 | Tags built from the three answers | Done |
| 4 | No repeated "because you…" lines | **Not done.** See 3 below. |
| 5 | Spice chips single-choice in Tune | Done |
| 6 | Taste graph like `Passport.dc.html` | Partly. Nodes come from answers, physics, filters and re-arrange are in. Most nodes still link only to the centre. |
| 7 | SVG icons | Done |
| 8 | Specific copy | Partly. Headings on 1.1, 3.1, 3.6 fixed. Several subtitles repeat their heading. |
| 9 | Budget out of ranking | Done |
| 10 | Live tracker counts down | Partly. See 6 below. |
| 11 | Nothing under 11 px | Done in `app/`. The new `/signup` page has 10 px text. |
| 12 | Split `main.tsx` | **Not done** |

---

## Paste this into Codex

> Round 2 review of `app/` and `app/public/signup/`. Fix these in order. Keep everything else as it is.
>
> **Must fix — safety and trust**
>
> 1. **Old orders come back and can be sent twice.** The cart and passport live in `localStorage` and are never cleared. Proof: added Dal tadka, pressed "Send to kitchen", then opened `/t/demo/12` again and pressed "Start my passport". The spice answer was still selected, and Table review still showed Dal tadka with "Send to kitchen" enabled. On a shared phone, the next diner also inherits the last diner's allergies.
>    Fix: after "Send to kitchen", move the cart into a sent order (the tracker reads that) and empty the cart. A new QR scan starts a new table session. "Start my passport" starts with nothing selected. "I already have a passport" is the only way to bring old answers back.
> 2. **Jain dish with a root vegetable.** "Jain vegetable pulao" lists carrots. Jain diners avoid root vegetables, onion and garlic. Remove carrots, and add a test: no dish tagged `jain` lists onion, garlic, potato, carrot, beetroot, radish or ginger.
> 3. **"Because you…" lines still repeat.** Round 1 item 4 is not fixed. The test passes only because each reason now ends with the dish name. Mira's five picks say "Because you like it mild" four times. A new medium-spice diner sees "Because you like it medium" on all five. The tail (" · Dal tadka, mild North Indian") also repeats what the card already shows.
>    Fix: drop the tail. No two picks in one list share a reason. Combine signals: "Mild and vegetarian — a gentle South Indian classic". Change the test to compare the reason text only.
> 4. **`/signup` breaks the product rules.** It promises "3 scratch cards" for joining. The 5 Dec decision says cards are only earned by linking apps while the food cooks. It asks for a phone number before any value, then throws the number away. "Terms" and "Privacy Policy" link to `#`. The brand says "Food Passport"; the app says "Taste Passport". Text is 10 px.
>    Fix: remove the scratch-card promise. Lead with "Scan your table QR to start" and make the phone number optional, as in screen 1.3. Use one brand name. Hide the legal links until real pages exist. Nothing under 11 px.
>
> **Product and flow**
>
> 5. **Scan counts are inflated.** `qr_opened` fires whenever the screen id falls back to `1.1`. That includes `/screens`, `/screen/1.1` and any unknown URL. Fire it only on `/t/:restaurantId/:tableId` with a valid table, once per session.
> 6. **Live tracker.** Every dish has the same 18-minute ETA, so all timers match. "Eat this first" goes to the first "light" dish, not the one ready first. `orderedAt` survives in storage, so the next visit shows 0:00. Give dishes different ETAs, sort by time left, and read the start time from the sent order (fix 1).
> 7. **Removing a tag looks like removing a rule.** On 2.8, removing "Vegetarian" or "No dairy" hides the tag, but the diet and allergy still filter dishes. Make diet and allergy tags fixed on this screen ("Change in allergies below"), and let only taste tags be removed.
> 8. **"Unconfirmed ingredients" is lost on some routes.** It lives in the URL. The brand link, the back button and `/screens` links drop it, and the warning disappears. Keep it in app state, set from `restaurant.ingredientsConfirmed`, with the preview link on `/screens` setting it.
> 9. **Copy.** Subtitles repeat headings on 3.1 ("Five picks for you" twice), 3.7 and 4.5. 2.7's heading repeats its eyebrow. "We're preparing your experience" (loading) and "A little room to begin" (empty) are generic. When fewer than 5 dishes match (a Jain diner gets 2), the 3.1 heading must not say "Five picks".
> 10. **Taste graph links.** Link each dish to its cuisine and spice node, not only to the centre. Use the same label case in the graph and the chips below it ("Mild spice" in both).
>
> **Code health**
>
> 11. **Split `main.tsx`.** Round 1 item 12. It is still one 85-line file with lines up to 870 characters (1,636 lines once formatted), and one `App` holding about 15 `useState` calls. One file per screen under `src/screens/`, shared state in one hook, Prettier on everything. No behaviour change in this step.
> 12. **Known vulnerabilities.** `npm audit` reports a high-severity open redirect in `react-router`, which ships to users. Dev tools report critical and high issues in `vitest` and `vite`. Upgrade `react-router-dom`, `vite` and `vitest` to patched versions, then rerun tests and build.
> 13. **Tests.** Add tests for fixes 1, 2, 3 and 5. Add one that "Send to kitchen" stays disabled when any guest's dish lists their allergen.

## Questions for the product owner (not for Codex)

1. **Allergy list.** The starter offers 7 allergies. Sesame, soy and mustard are missing, and there is no "Other". Add them?
2. **Host mode.** A dish added for one guest is checked only against that guest. Shared plates reach the whole table. Should "Send to kitchen" also check shared dishes against everyone?
