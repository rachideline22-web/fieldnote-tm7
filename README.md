# Fieldnote — 20-day TM7 kitchen journal

Fieldnote is a private, offline-first PWA for a 20-day, two-meals-a-day animal-food plan. Its phone interface is designed first: day switching, large cooking controls, a persistent bottom navigation, an ink-black / warm-white / orange visual system, illustrated meal and dessert cards, a thumb-friendly categorized market list, and visible Save. Journal information stays in the browser on each device unless you export a backup.

## What is in the plan

- Fieldnote includes **40 one-serving main-meal adaptations**: lunch and dinner for each of 20 days. Each meal has an animal-food dessert and a separate optional fruit alternative, clearly marked non-carnivore.
- Dairy appears in some listed mains and animal-food desserts; it is not required for every meal. Dairy tolerance and the definition of “carnivore” vary. Omit dairy if it does not suit you; edit recipes as needed.
- Built-in main recipes use animal foods and contain no plant ingredients. Fruit alternatives are separate and never counted as animal food. Sundays are labeled by actual calendar date as flexible days; this is not an instruction to binge.
- Salmon appears on program Days 3, 10 and 17.
- Shopping has **Entire 20 days**, **This week**, and **Tomorrow** views, categorized ingredients, estimated quantities, checkboxes, and completion progress. It includes built-in mains and animal-food desserts; fruit alternatives are added only when enabled.
- The journal includes meal and dessert check-offs, a water log, optional weight, notes, training/recovery notes, recipe edits, appearance and optional personal targets. Changes auto-save locally; the visible Save button confirms a manual save.

## TM7 and Cookidoo reference policy

Cookidoo links are **verified inspiration/reference pages**, not a claim that Fieldnote’s recipe title, ingredients, portion, nutrition, timing, or instructions are the official recipe. Fieldnote adaptations are original and are labeled TM7-adapted; they may use a pan or oven for texture or food-safety reasons, with the TM7 used for preparation steps where suitable. Confirm a reference page’s current model label and regional availability before relying on it. Cookidoo pages need internet; Fieldnote’s own plan is available offline.

The linked references were checked against official Cookidoo pages, including [Simple steamed salmon](https://cookidoo.co.uk/recipes/recipe/en-GB/r150503), [Mediterranean Turkey Roulades](https://cookidoo.co.uk/recipes/recipe/en-GB/r86017), [Lamb stew](https://cookidoo.co.uk/recipes/recipe/en-GB/r131534), [Egg Custard](https://cookidoo.co.uk/recipes/recipe/en-GB/r84752), and [Thermomix compatibility guidance](https://cookidoo.co.uk/foundation/en-GB/thermomix-compatibility). The official Egg Custard page includes milk, honey and cornflour; Fieldnote’s separate egg-and-cream custard is not that Cookidoo recipe.

## Open on Mac

1. Unzip the package and keep all files together.
2. Double-click `run_local.command`. It starts a local server and opens Fieldnote at a `localhost` address. Keep the Terminal window open while using the app.
3. If macOS blocks the script, Control-click it, choose **Open**, and confirm. The launcher needs Python 3. If it is unavailable, open Terminal in the app folder and run `python3 -m http.server 8765 --bind 127.0.0.1`.
4. Safari may offer **File → Add to Dock**; Chrome may offer an install option. Availability varies by browser and macOS version.
5. Open Fieldnote once while online so its service worker can cache the interface. Then test offline. The local server must stay running for localhost access.

## Install on iPhone

iPhone PWA installation requires a secure HTTPS address; a ZIP, `file://` preview, or the Mac’s localhost address cannot install directly to an iPhone.

1. Publish the static files together at an HTTPS address you control. Fieldnote has no server-side code or account service; hosting only delivers the app files.
2. Open the HTTPS address in Safari, tap **Share → Add to Home Screen → Add**.
3. Launch the Home Screen app once while online so it can cache, then test offline.

## Install on Samsung Galaxy

1. Publish the static files at HTTPS and open the address in Chrome.
2. Tap **Install app** if offered. Otherwise use **⋮ → Add to Home screen** and confirm. Menu wording varies by Android/Chrome version.
3. Launch it once while online so it can cache, then test offline.

## Reminders and notification limits

Fieldnote offers separately configurable lunch, dinner, hydration, shopping and optional weight reminders. They are checked while the page/app is open. A static offline PWA does **not** guarantee scheduled notifications while closed; iOS/Android browser permission, background execution and battery rules vary. A reminder may appear as a browser notification if the app is open and permission is granted, otherwise as an in-app message. The app does not claim dependable closed-app alerts. For reliable background reminders, use a platform calendar/reminder app or a properly hosted push-notification service.

## Saving, backup and privacy

- Changes auto-save locally, and the visible **Save** button confirms a manual save.
- Meal edits, completion, dessert logs, water, weight, notes, training/recovery notes, shopping checks, reminders and preferences are saved in that browser on that device.
- Data does not sync across devices. Use **Settings → Export JSON** and **Import JSON** to move a backup. Import replaces the destination device’s current Fieldnote data.
- Clearing browser site data may remove the journal. Export a backup regularly.
- Fieldnote has no sign-in, analytics, external images, or remote data service.

## Nutrition and safety

Nutrition numbers are approximate ingredient estimates, not targets or a complete daily-intake prescription. They vary by cut, brand, portion and preparation. Each main meal has both its main-meal macro estimate and separately listed dessert ingredients. Daily totals show only the two mains; they are not a complete daily intake prescription. Optional personal target fields remain blank unless entered. This app does not invent individualized calorie or macro needs, promise weight loss, or establish that a carnivore diet is safe or effective.

A strict carnivore pattern excludes plant foods and can be nutritionally restrictive; evidence for long-term safety and claimed benefits is limited. Dairy may not suit everyone. Discuss major dietary changes with a qualified clinician or registered dietitian, especially if you have a medical condition, take medication, are pregnant, or have a history that could make dietary restriction risky. Do not restrict fluids, force extra fat, or push through symptoms. Follow your clinician’s guidance. Handle raw meat and seafood safely; use a food thermometer and current local food-safety guidance.

## Files

- `index.html` — app shell, dialogs and navigation
- `app.css` — Fieldnote visual system, responsive layouts and accessible focus states
- `recipes.js` — meal plan, ingredient data, dessert alternatives and Cookidoo reference mapping
- `app.js` — views, edits, shopping aggregation, persistence, backup and reminders
- `service-worker.js` — offline cache (versioned for this release)
- `manifest.webmanifest` and icon assets — PWA metadata
- `run_local.command` — Mac localhost launcher
