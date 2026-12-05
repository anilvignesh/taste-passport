# Taste Passport prototype

Run `npm install`, then `npm run dev` and open the URL Vite prints with `/t/demo/12`. Visit `/screens` to inspect every screen and the state previews. Run `npm test` for ranking tests and `npm run build` for a production build.

Mock restaurant, table, dishes, returning passports and nearby offers live in `src/data/mock.ts`. Change `ENABLE_ACCOUNT_LINKING` in `src/config.ts` to `true` to show the optional account-linking and scratch-card flow while the meal is prepared. All accounts, orders, codes and payments are simulated; data is kept in this browser's local storage.

## Assumptions

- The default launch flow asks about account linking only while food cooks, after recommendations and ordering. Screens 2.4 and 2.5 remain accessible from the screen index for phase-two review.
- Ingredient confirmation is a restaurant-wide mock flag. Use `/t/demo/12?ingredients=unconfirmed` to follow the flow with unconfirmed ingredients. Listed allergens are always blocked; the warning covers allergens the menu may omit.
- The chosen diet options are veg, eggetarian, non-veg, vegan and Jain. Nearby partner restaurants fund the example offers. Paying in the prototype records a simulated payment; paying the usual way means paying the restaurant directly.
- Each guest gets individual recommendations and cart items. A table review checks each item against its assigned guest's passport. A dish's selected spice is a requested preparation, not a change to its ingredients.
- Saving uses a mock 10-digit Indian number and any six-digit OTP; no messages are sent. Saved data is local to this browser.
- Loading, empty, error and offline examples in `/screens` are shared previews; the underlying screens also show contextual empty and validation states where applicable.
