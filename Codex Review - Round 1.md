# Codex review — round 1

Reviewed: `app/` as of 5 Dec 2026, 21:47 (last file Codex changed).
How: read every file, and ran the dish-ranking code on its own with the app's mock data. The app itself was **not** started — Codex hasn't installed its packages yet (no `node_modules`), so build, tests and the look on screen are unverified.

## What's good

- All 26 screens from the plan exist and are listed on `/screens`, including the error, empty, offline and "unconfirmed ingredients" previews.
- The colours, fonts and main button follow the design system; focus outlines, 44px touch targets and the reduced-motion setting are handled.
- Allergy and diet clashes block "Add" and "Send to kitchen" when ingredients are confirmed.
- Phase 2 screens and scratch cards sit behind `ENABLE_ACCOUNT_LINKING`, and the scratch card really scratches.
- Host mode, the OTP "save later" flow and the analytics events are in.

---

## Paste this into Codex

> Round 1 review of `app/`. Fix these in order. Keep everything else as it is.
>
> **Must fix — safety and trust**
>
> 1. **Allergen dishes appear in picks when ingredients are unconfirmed.** Proof: diner Mira (veg, mild, allergic to dairy and tree nut), restaurant ingredients unconfirmed, tuned "creamy" → 4 of her 5 picks contain her allergens (Palak paneer, Kaju masala, Paneer tikka, Veg biryani), each labelled "Because you chose creamy". She can also add them and send them to the kitchen.
>    New rule: a dish that **lists** one of the diner's allergens is never a pick and can never be added or sent — confirmed or not. "Unconfirmed" only adds a warning: "Ingredients not confirmed by the restaurant — dishes may contain allergens that aren't listed. Check with your server." Change the test "treats unconfirmed ingredients as advisory" to assert the opposite (listed allergens are always excluded), and add a test that "Add" is blocked for a listed allergen when unconfirmed.
> 2. **Real restaurant names.** The Bombay Canteen, Masala Library, The Table and O Pedro are real restaurants; using them implies partnerships we don't have. Replace them with clearly fictional names in `mock.ts`.
>
> **Product and flow**
>
> 3. **The passport ignores the diner's answers.** Every new passport starts with the tags "North Indian, Balanced spice, Everyday favourites", cuisine North Indian, budget ₹400 and diet "non-veg" pre-selected. Start with nothing selected, and build the tags shown on the reveal (2.7) and edit (2.8) screens from the three answers, e.g. "Mild spice", "Vegetarian", "No dairy".
> 4. **"Because you…" lines repeat.** Mira's picks say "Because you like it mild" three times in one list. No two picks in a list may share a reason. Combine two signals where possible: "Mild and vegetarian — a gentle South Indian classic".
> 5. **Tune lets you pick "mild" and "very spicy" together.** Make the three spice chips a single choice; the flavour chips (tangy, creamy, light, budget) stay multi-select.
> 6. **The taste graph (4.6) is far below the reference design `Passport.dc.html`.** Today it has 6 hard-coded nodes that are the same for every diner (vegetarian, mild Mira sees "Paneer tikka", "Mumbai" and "Spice lover"), all linked only to the centre, labels cut to their first word ("North", "Paneer"), nodes that spring back to fixed spots, and a generic detail line ("A dish connected to your taste passport"). Rebuild it to match the reference: build nodes from the diner's answers, ordered dishes and ratings; link dishes to their cuisine and habits (not everything to the centre); use real physics (push apart, pull along links, stop when settled); show full labels; tapping a node highlights its links and shows why it's there and which source it came from; category filter chips; the "re-arrange" button.
> 7. **Icons are text characters** (↗ ✳ ⌄ ⊕ × ✓ ←). "↗" means "opens somewhere else" but is used on every forward button. Use inline SVG icons like the reference files: a → arrow in the main button, a proper chevron, close, check and back icon, and the passport emblem from `Main.dc.html` instead of "✳".
> 8. **The copy is generic, and one heading is broken.** "A little more your taste." (3.1) isn't a sentence. Lines like "Good food starts here", "A little taste of what you love" and "Looking good." could belong to any app. Make each heading say what is happening on that screen, in the reference files' voice. Examples: 1.1 "Table 12 — let's find your dish."; 3.1 "Five picks for *you*, from tonight's menu."; 3.6 "Check the table before it goes to the kitchen."
> 9. **Budget is used in ranking but never asked.** Leave it out of ranking until we learn it from orders, so picks only reflect what the diner told us.
> 10. **Live tracker (4.1) is static.** Count the ETAs down, and sort dishes so "eat this first" is at the top.
> 11. **Tiny text.** The 9px label on the welcome passport art is too small; nothing under 11px.
>
> **Code health**
>
> 12. All screens live in one 83-line `main.tsx` with lines thousands of characters long, which can't be reviewed. Split into one file per screen under `src/screens/`, shared pieces under `src/components/`, and format everything with Prettier. No behaviour change in this step.
> 13. Use React Router's `useLocation` and one route per screen instead of reading the global `location.pathname`; make the back button go to the previous screen in the flow when there's no in-app history (today it can leave the app from a deep link).
> 14. Update `AGENTS.md`: it still says the folder has no build or tests.
>
> **Prove it**
>
> 15. Run `npm install`, `npm test`, `npm run build` and `npm run dev`, then click through `/t/demo/12` to the end with the Mira passport and with ingredients unconfirmed. Paste the terminal output of the tests and build, and list anything you couldn't check.

---

## Note on the plan

Point 1 traced back to a line in `Screen Plan.md` ("allergy filters shown as advisory only"), which was ambiguous. Codex read it as "allergens are allowed through". Fixed on 5 Dec 2026: the plan now has one "allergy rule" under product call 5 that matches point 1, and the ambiguous line is gone. `Codex Prompt.md` said the same thing even more plainly ("show allergies as advisory, not as filters") and is fixed too.
