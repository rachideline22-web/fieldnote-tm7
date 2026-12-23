# Fieldnote — 20-day TM7 meal journal

Fieldnote is a private, offline-first PWA that keeps the forest-green visual identity and adds two full recipes for each of 20 days, a date-driven calendar, a categorized shopping list and a local nutrition log.

## Recipe provenance and TM7 use

The 40 dishes in Fieldnote are **independent one-serving home adaptations**, with original instructions written for use alongside a Thermomix TM7. They are not Cookidoo Guided Cooking recipes and do not reproduce Cookidoo ingredient lists. Where an official Cookidoo page was found as an inspiration/reference, the card links to that page. The link is not a claim that the Fieldnote title, ingredients, portions, or steps are identical to Cookidoo’s. Cookidoo’s own ingredients and method may differ, and availability can vary by region or sign-in. Check the official page separately; for the pork-free Fieldnote plan, follow the ingredients shown in this app.

The app uses original, self-contained plate illustrations so the recipe cards still look complete offline. They are illustrations, not photographs. Official recipe photographs, when available, remain on their Cookidoo pages.

The built-in plan contains no pork, bacon, ham or pork-derived food. Salmon appears once in each seven-program-day block (Days 3, 10 and 17); smoked salmon is not used. There are exactly two recipes per program day—one lunch and one dinner. Every recipe serves one; use the editor to change amounts. Sunday is identified from the selected calendar date and gets a separate flexible-day treatment.

## Open on Mac

1. Unzip the package and keep all files together.
2. Double-click `run_local.command`. It starts a local server and opens Fieldnote at a `localhost` address. Leave the Terminal window open while using the app.
3. If macOS blocks the script, Control-click it, choose **Open**, and confirm. The launcher needs Python 3. If `python3` is unavailable, install Python 3 or run `python3 -m http.server 8765 --bind 127.0.0.1` from this folder in Terminal.
4. In Safari, use **File → Add to Dock** when available. In Chrome or another supported browser, use the browser’s install option if offered.
5. Open Fieldnote while online once so the service worker caches the app. Then test it offline.

## Install on iPhone

iPhone installation requires a secure **HTTPS** address. A ZIP, `file://` preview, or the Mac’s `localhost` address cannot install directly to iPhone.

1. Serve the extracted static files together at an HTTPS address you control. Fieldnote has no server-side code or remote data service; hosting is only for the files and initial app delivery.
2. Open the address in **Safari**, tap **Share → Add to Home Screen → Add**.
3. Launch the Home Screen app once while online so it caches, then test with Airplane Mode.

## Install on Samsung Galaxy

1. Serve the files from HTTPS and open the address in **Chrome**.
2. Tap **Install app** if Chrome offers it. Otherwise use **⋮ → Add to Home screen** and confirm.
3. Open the installed app once online to cache it; then test offline. Menu wording varies by Android/Chrome version.

## Offline use and saved data

- After the first successful load, a service worker caches the interface, recipe library, manifest and icons.
- Meal checks, water, weight, notes, training/recovery notes, recipe edits, shopping checks, settings and targets are stored locally in that browser on that device. There is no login, sync, analytics, API or external image dependency.
- The green **Save now** button writes and confirms the full local state. Changes also auto-save as you make them. A confirmation toast appears after manual saving.
- Mac, iPhone and Samsung have separate local copies. Use **Settings → Export JSON** on one device and **Import JSON** on another to move a backup. Import replaces the destination copy.
- Clearing browser site data can remove the local journal. Export a backup first.
- Cookidoo inspiration links open official pages, but the exact Fieldnote adaptations are not those Cookidoo recipes. Check the linked page’s current device-compatibility label and regional availability yourself. Fieldnote’s own manual instructions and meal data remain available offline.
- Reminder checks work only while the app is open. This bundle does not provide dependable background scheduling while closed.

## What the app includes

- 20 dates, 40 distinct one-serving recipes, exactly lunch and dinner per day, estimated cooking time, gram/ml/egg quantities, multi-step TM7-oriented methods, calories and macros.
- Beef, lamb, chicken, turkey, eggs, white fish, prawns and other seafood; dairy and vegetables/herbs; no pork. Salmon appears only once per seven program days.
- Calendar cells with both meal names. Tapping any date opens its complete recipes immediately. Today’s view also previews both recipes for tomorrow.
- Sunday treatment based on actual calendar dates, with a separate flexible-day visual and balanced suggestions. It is not framed as an invitation to binge.
- Recipe editing, editable ingredients and quantities, recipe restoration, completed-recipe checks, daily nutrition estimates and optional editable personal targets.
- A categorized shopping list with aggregated quantities, persistent large checkboxes and completion progress.
- Weight entries, daily notes and training/recovery context; review of meal completion and weight trends without treating weight as the only success measure.
- Light/dark modes, manual and automatic local saving, JSON import/export, responsive iPhone/Samsung/Mac layouts, install guidance, and an offline cache.

## Nutrition and safety

This is a short personal food experiment, not a medically validated treatment. The plan is animal-forward but includes produce, legumes and grains for variety; it is not a strict carnivore diet. Nutrition figures are rough estimates, not targets. Actual values vary by ingredient, brand, portion and preparation.

No calorie, protein or macro target is invented for you. Optional measurements and target fields are blank unless you enter them. Individual needs depend on personal context and health; ask a qualified clinician or registered dietitian to individualize them, especially before major dietary changes or if you have a medical condition or use medication. The app does not prescribe a calorie deficit or promise weight loss. Do not restrict fluids, force extra fat or push through symptoms; follow clinician advice.

Check food safety as you cook, particularly with poultry and seafood. Use a food thermometer and follow current local guidance for safe internal temperatures.

## Official Cookidoo references checked during preparation

- [Thermomix compatibility guidance](https://cookidoo.thermomix.com/foundation/en-US/thermomix-compatibility)
- [Simple steamed salmon](https://cookidoo.co.uk/recipes/recipe/en-GB/r150503) — page displays TM7 compatibility, 30 minutes and 6 portions.
- [Mediterranean Turkey Roulades](https://cookidoo.co.uk/recipes/recipe/en-GB/r86017) — page displays TM7 compatibility, 45 minutes and 4 portions.
- [Lamb stew](https://cookidoo.co.uk/recipes/recipe/en-GB/r131534) — page displays TM7 compatibility, 50 minutes and 6 portions.

Cookidoo-compatible labels can change and regional pages can differ; the app does not rely on those online pages for offline operation.

## Package files

- `index.html` — app shell and navigation
- `app.css` — original visual identity, larger text and responsive styles
- `recipes.js` — 40 recipes, nutritional reference values, categories and Cookidoo links
- `app.js` — views, editing, totals, storage and interactions
- `service-worker.js` — offline cache
- `manifest.webmanifest`, `icon.svg`, `icon-180.png`, `icon-192.png`, `icon-512.png` — PWA metadata and icons
- `run_local.command` — Mac localhost launcher
