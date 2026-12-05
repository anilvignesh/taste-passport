# Prompt for Codex

Copy everything below the line into Codex. Run Codex from the `Food Passport` folder on the Desktop so it can read the plan and the design files.

---

Build a clickable, mobile-first web prototype of **Taste Passport**: a diner scans a QR code at a restaurant table, answers 3 taste questions, gets 5 dish picks from today's menu, orders, and later can link food apps for a richer profile. It opens in the phone browser — no app.

## Read these first (in this folder)

1. `Screen Plan.md` — the full list of screens (numbered 1.1 to 4.6), what each does, its phase (P1 = launch, P2 = phase 2), the product rules, and the states every screen needs. **Build every screen in that plan.**
2. The design references `Main.dc.html`, `Consent.dc.html`, `Rewards.dc.html`, `Passport.dc.html`. These use a custom template format (`{{ value }}` placeholders, `<sc-for>` loops, `<sc-if>` conditions, and logic in a `class Component` script). **Do not try to run them.** Read them for the visual style, layout, copy tone and interactions, and rebuild that look in React.

## Tech

- Vite + React + TypeScript, React Router. Plain CSS with CSS variables (one `tokens.css`) — no UI library.
- No backend. All data is mock data in `src/data/` (a restaurant, a table, today's menu of ~20 Indian dishes with ingredients, spice level, diet and price, and 2 returning-diner passports).
- Put the project in a new folder `app/` inside this folder. Don't modify or delete the existing files in this folder.

## Design system (match the reference files)

- Background `#08080A`; surfaces `#131316` and `#1B1B1F`; hairline borders `rgba(255,255,255,0.08)`.
- Text `#F4F1EA`; secondary text `#A09D96`; small labels `#8A8781`.
- One accent: gold `#E3C38B` (light gold `#F3DDB0`). Gold foil = a gradient from `#7A5A2E` through `#E9CF9D`, `#A57E45` and `#F3DDB0` to `#8C6A3A`.
- Taste categories: cuisine `#F2A07B`, dish `#E3C38B`, place `#9DB4FF`, habit `#7FE0B0`.
- Fonts (Google Fonts): **Instrument Serif** for headlines (with an italic gold word, e.g. "Your taste, *mapped.*"), **Inter Tight** for body, **JetBrains Mono** for small spaced-out uppercase labels and codes.
- Main button: off-white `#F4F1EA` pill, 60px tall, radius 18px, dark text, with a 44px dark square holding a gold arrow on the right.
- No emoji, no gradient backgrounds, no fake phone status bar. Touch targets at least 44px. Text contrast at least 4.5:1.
- Layout is designed at 390px wide; it must also work from 360px to 430px. On a desktop browser, centre the phone-width column.

## Must-have behaviour

- **Ranking:** write `rankDishes(passport, menu, tune)` in `src/lib/ranking.ts`. Allergies and diet are **hard filters** (a clashing dish never appears in picks). Taste is **soft ranking** (a spice/cuisine/budget score). Return the top 5, each with a short "because you…" reason built from the passport (e.g. "Because you like it very spicy"). Tune chips (mild, medium, very spicy, tangy, creamy, light, budget) re-rank the picks.
- **Allergy rule** (see "The allergy rule" in the plan): a dish that lists one of the diner's allergens is never a pick and can never be added or sent to the kitchen — whether or not the restaurant has confirmed its ingredients. Flag clashes on the full menu, dish sheet and table review. If the restaurant hasn't confirmed ingredients (a flag in the mock data), also show: "Ingredients not confirmed by the restaurant — dishes may contain allergens that aren't listed. Check with your server." Unconfirmed never relaxes the rule.
- **Host mode:** one phone can add guests and run the 3-tap starter for each; picks and the table review cover everyone.
- **Passport reveal (2.7):** a ~5-second stamp animation, like the stamps in `Consent.dc.html`.
- **Taste graph (4.6):** rebuild the interactive graph from `Passport.dc.html` — draggable nodes with a simple physics simulation that stops when it settles, tap a node to highlight its links and show details, category filter chips.
- **Phase 2 screens** (2.4, 2.5, 4.2, 4.2b) sit behind one switch, `ENABLE_ACCOUNT_LINKING` in `src/config.ts`, off by default. With it off, the flow skips them cleanly.
- **Scratch cards (4.2b, phase 2):** each app linked on 4.2 earns one scratch card, up to 3. Rebuild the real scratch-off from `Rewards.dc.html` with an HTML canvas: gold foil you scratch away with a finger or mouse, the offer revealed once about half is cleared, a "Reveal instantly" button for accessibility, and a Copy button for the code. Offers come from partner restaurants nearby (mock data). Revealed cards are saved to the passport.
- **Phone + OTP** can be skipped at first and asked for when saving the passport (any 6-digit code works in the prototype).
- **Analytics stub:** a `track(event, data)` function that logs to the console, called at the points in the plan's "Signals to watch" table (`qr_opened`, `starter_completed` with seconds taken, `account_linked`, `pick_ordered`, `passport_reused`, etc.).
- Loading, empty and error states for each screen (bad QR code, menu failed to load, wrong OTP, offline).

## Navigation

- `/t/:restaurantId/:tableId` starts the flow (screen 1.1). Use `/t/demo/12` as the demo link.
- Add a `/screens` page that lists every screen from the plan by number and name, each linking straight to that screen with mock data, so a reviewer can jump anywhere. Include the error and empty states there too.

## Accessibility

Real `<button>`, `<a>`, `<input>` and `<label>` elements; `aria-label` on icon-only buttons; visible focus styles; the full flow works with a keyboard; respect `prefers-reduced-motion` (shorter or no stamp and graph animations).

## Done means

1. `npm install` and `npm run dev` start it with no errors or console warnings.
2. Every screen in `Screen Plan.md` is reachable from `/screens`, and the full flow works end to end from `/t/demo/12`.
3. Unit tests (Vitest) for `rankDishes`: a dish containing an allergen never appears in picks; a dish that doesn't fit the diet never appears; changing the tune changes the order; every pick has a reason. `npm test` passes.
4. `npm run build` succeeds.
5. A short `app/README.md`: how to run it, the demo link, where mock data lives, and how to switch on phase 2.

Don't add features that aren't in the plan. If something in the plan is unclear or contradicts itself, pick the simplest reading, note it in the README under "Assumptions", and keep going.
