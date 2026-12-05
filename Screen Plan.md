# Taste Passport — Screen Plan

Source: the "Taste Passport flow" whiteboard (https://claude.ai/artifact/BUrEsQfX6m2cK6FcVR46F6), read on 5 Dec 2026.
Visual style: the dark, premium Food Passport designs in this folder (`Main.dc.html`, `Consent.dc.html`, `Rewards.dc.html`, `Passport.dc.html`).

## The idea in one line

A diner scans the QR code on their restaurant table, answers 3 quick taste questions, gets 5 dish picks from today's menu in under a minute, orders, and — while the food cooks — is invited to link Swiggy, Zomato or Gmail for a richer passport.

- **Value before data:** the product must work with no order history at all. Linking accounts is a bonus, never a gate.
- **North star:** diners who come back and order a dish their passport picked.
- **Platform:** opens in the phone's browser. No app download.

## What the board decides (product calls)

1. **Value before data.** The 3-tap starter gives picks in under 30 seconds. Ask for account links only after that.
2. **Ask to link during the wait.** Food takes 15–25 minutes; that is when people are idle and happy to tap.
3. **Host mode.** One phone can build passports for the whole table; elders and kids won't scan.
4. **Show 5 picks, explain each.** A "because you…" line builds trust and cuts decision fatigue.
5. **Allergies are hard filters, taste is soft ranking.** The restaurant confirms ingredients before filters go live.
   **The allergy rule (applies everywhere):**
   - A dish that **lists** one of a diner's allergens is never shown as a pick, and can never be added to the cart or sent to the kitchen — whether or not the restaurant has confirmed its ingredients.
   - Until the restaurant confirms its ingredients, every screen with dishes also shows: "Ingredients not confirmed by the restaurant — dishes may contain allergens that aren't listed. Check with your server."
   - Confirmation only makes the app more confident. It never lets a listed allergen through.
6. **Restaurants pay, diners don't.** Sell table insights and fewer wrong orders; one passport works at every partner.

## Where taste data comes from (sets the build phases)

| Source | What you get | The catch | Call |
|---|---|---|---|
| Taste starter | Spice, diet, allergies | Thin: no history | **Launch with it** |
| This restaurant | What the diner orders here | Builds slowly | Always on |
| Gmail receipts | Swiggy and Zomato order emails | Restricted Google access: security review first | Phase 2 |
| Swiggy | Order history via builder program | Approval and data-use terms | Apply now, phase 2 |
| Zomato | Agent APIs for ordering | No clear history access | Partnership only |

So: **every account-linking screen is Phase 2.** Design them now, but ship them switched off.

---

## Screens

Phone-sized (390 × 844), dark style. **P1** = launch. **P2** = phase 2 (account linking).

### 1 · Scan and sign in

| # | Screen | What it does | Phase |
|---|---|---|---|
| 1.1 | **Table welcome** | Opens from the QR code. Shows the restaurant name and table number while the menu loads. One button: "Start my passport". Link to "I already have a passport". | P1 |
| 1.2 | **Welcome back** | For returning diners: their passport loads in one tap and goes straight to picks. | P1 |
| 1.3 | **Phone number** | Phone number entry. Can be skipped at first: the board says it can wait until the passport is saved. | P1 |
| 1.4 | **OTP code** | 6-digit code, resend timer, wrong-code state. | P1 |

### 2 · Build the passport, fast

| # | Screen | What it does | Phase |
|---|---|---|---|
| 2.1 | **Taste starter — spice** | Tap 1 of 3: spice level (mild → very spicy). | P1 |
| 2.2 | **Taste starter — diet** | Tap 2 of 3: veg, eggetarian, non-veg, vegan, Jain, etc. | P1 |
| 2.3 | **Taste starter — allergies** | Tap 3 of 3: common allergies, multi-select, "none". Allergies become hard filters. | P1 |
| 2.4 | **Link an account now?** | Optional offer to link Swiggy, Zomato or Gmail. "Later" is the easy, default choice. | P2 |
| 2.5 | **Consent and import** | Per-source consent, then a "reading your past orders" progress state. Reuse `Consent.dc.html`. | P2 |
| 2.6 | **Building your passport** | Short loading moment while taste tags are built: cuisines, spice, diet, budget, go-to dishes. | P1 |
| 2.7 | **Passport reveal** | The 5-second stamp animation — the big "passport moment". | P1 |
| 2.8 | **Edit passport** | Remove wrong tags, add allergies. Then on to picks. | P1 |

### 3 · Pick and order

| # | Screen | What it does | Phase |
|---|---|---|---|
| 3.1 | **Your 5 picks** | Top 5 dishes from today's menu, each with a "because you…" line. Buttons: add a pick, Tune, Browse full menu. | P1 |
| 3.2 | **Tune** (sheet) | Chips: mild, medium, very spicy, tangy, creamy, light, budget. Re-ranks the 5 picks. | P1 |
| 3.3 | **Full menu** | Whole menu with passport filters on; dishes that clash with an allergy or diet are flagged. | P1 |
| 3.4 | **Dish details / add** (sheet) | Dish info, ingredients, set spice for this dish, add to cart. | P1 |
| 3.5 | **Host mode** | One phone adds guests ("Mum", "Kid 1") and runs a quick starter for each; picks and cart cover the whole table. | P1 |
| 3.6 | **Table review** | Everyone's dishes, an allergy check, estimated wait time. Button: "Send to kitchen". | P1 |
| 3.7 | **Order sent** | Confirmation that the order reached the kitchen (POS / KOT). | P1 |

### 4 · Eat, link, pay, improve

| # | Screen | What it does | Phase |
|---|---|---|---|
| 4.1 | **Live tracker** | Each dish's ETA and what to eat first. | P1 |
| 4.2 | **Make your passport smarter** | Shown while food cooks: link Swiggy, Zomato or Gmail. Each app linked earns one scratch card (up to 3) — say so up front. Reuse `Consent.dc.html`. | P2 |
| 4.2b | **Scratch your cards** | One scratch card per app linked; scratching reveals an offer from a partner restaurant nearby, with a code. Saved to the passport. Reuse `Rewards.dc.html` (real scratch-off, "Reveal instantly" fallback). | P2 |
| 4.3 | **Pay** | Pay in the app or the usual way; optional bill split. | P1 |
| 4.4 | **Rate your dishes** | Two taps per dish. | P1 |
| 4.5 | **Passport updated** | New stamps, and "sharper picks next visit". Links to the taste graph. | P1 |
| 4.6 | **My passport (taste graph)** | The interactive graph from `Passport.dc.html`. | P1 |

### States every screen needs

- Loading, empty, and error (bad QR code, menu failed to load, wrong OTP, no network).
- **Allergy clash warning** — on the dish sheet, the full menu and table review.
- "Restaurant hasn't confirmed ingredients yet" — an extra warning on top of the allergy rule (under product call 5); it never relaxes it.

**Total: 26 screens and sheets** — 22 at launch, 4 in phase 2 (2.4, 2.5, 4.2, 4.2b).

---

## Signals to watch (from the board, for a 2–3 restaurant pilot)

| Stage | Signal | Healthy | If it misses |
|---|---|---|---|
| Scan | Tables where 1+ diner opens the QR page | 40%+ of tables | Waiter prompt, better table card |
| Passport | Starter finished, and time taken | 70%+, under 45 sec | Cut questions |
| Link | Diners who link an account | 15%+ | Starter alone is the product |
| Picks | Orders with a recommended dish | 35%+ | Fix ranking and "why" lines |
| Return | Passports reused within 60 days | 25%+ | Stamps, regulars' perks |
| Restaurant | Wrong orders; average bill | Fewer; bill up 5%+ | Rethink the B2B pitch |

Each screen should log an event so these can be measured (e.g. `qr_opened`, `starter_completed` with seconds taken, `account_linked`, `pick_ordered`).

---

## Decided

- **Scratch cards stay (5 Dec 2026).** They are the phase 2 reward for linking accounts while the food cooks: one card per app linked, up to 3 (screens 4.2 and 4.2b). They are no longer part of sign-up.

## Open questions (need a decision)

1. **Consent at sign-up vs. during the wait.** Our current designs ask for Swiggy/Zomato/Gmail at sign-up. The board says the opposite ("value before data"). The plan follows the board.
2. **Who funds the scratch-card offers?** This restaurant, other partner restaurants, or Food Passport — and what the offer values are.
3. **Payments.** Which payment provider, and is "pay the usual way" just a "pay at the counter" note?
4. **Diet options.** Final list for screen 2.2 (veg, eggetarian, non-veg, vegan, Jain…).
