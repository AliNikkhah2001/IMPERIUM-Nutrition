# Open-source AI food logging and camera scanning — research for Imperium

Checked on Friday, Dec 25, 2026. Every repository below was looked up through the live GitHub API that day: URL, star count, license, language, and last push. Feature claims come from each project's own README, license file, or docs, read the same day. Star counts move, so treat them as a snapshot.

Target: Imperium, a React/Vite PWA plus iOS. Permissive license (MIT or Apache-2.0) preferred for code reuse, otherwise self-hosted Docker.

## Key findings

1. **The closest match to openNutrition that is permissively licensed is [LowCarbCheck/openplate](https://github.com/LowCarbCheck/openplate).** It is MIT, a React Router + Vite PWA, local-first in IndexedDB, self-hosted with one Docker container, and does BYOK AI plate photos (OpenRouter, Mistral, Anthropic, or any OpenAI-compatible endpoint, plus an optional self-hosted inference container). Its README does not mention barcode scanning or label OCR, so those would still need to be added.
2. **[DuarteSantos8/openNutrition](https://github.com/DuarteSantos8/openNutrition) is the best ready-made self-hosted app, but it is AGPL-3.0.** Its photo pipeline is the right design: the vision model returns foods, search terms, rough grams and confidence, and is **rejected if it returns calories**. Nutrients then come from the local catalogue, and the user confirms matches and grams. Default local model is `gemma3:4b`.
3. **[CodeWithCJ/SparkyFitness](https://github.com/CodeWithCJ/SparkyFitness) is popular (7,589 stars) but not open source.** Its README says "source-available, not open source", and the LICENSE limits use to non-commercial purposes. It does support photo meal logging and Ollama / OpenAI-compatible providers. Fine to run personally, not a code source for a permissively licensed Imperium.
4. **Several repos that look open source are not, or have no license.** Bissbilanz is PolyForm Noncommercial. Acara Plate is the O'Saasy source-available license. FoodShot is BUSL-1.1. `junaidjamel/cal_scanner` (a "Cal AI" Flutter app) and `ignoxx/caloriemate` have **no license file**, so they are not reusable.
5. **Portion size, not food recognition, is the accuracy bottleneck.** A single photo does not contain reliable volume. The practical order is: packaged barcode, then nutrition-label OCR, then a vision model that proposes items and grams which the user corrects, and only last a pure single-photo volume estimate.
6. **Safari on iOS does not support the `BarcodeDetector` API** (Can I use: not supported through Safari 27). A PWA on iPhone needs a JavaScript/WASM decoder such as `zxing-wasm` or `html5-qrcode`.

## 1. Full apps and starters

License column: **permissive** means MIT or Apache-2.0. Copyleft and non-open licenses are flagged.

| Repo | Stars | License | Stack / platform | Camera and AI | Fit for Imperium |
|---|---:|---|---|---|---|
| [DuarteSantos8/openNutrition](https://github.com/DuarteSantos8/openNutrition) | 360 | AGPL-3.0 | Next.js + PostgreSQL 17; on-phone mode uses PGlite; PWA; Android APK; iPhone TestFlight (server-connected) | Barcode (local catalogue, then Open Food Facts); label scanner via server AI; optional meal photo via Ollama or OpenAI-compatible; text/voice "describe your meal" with no AI needed | Best self-host benchmark and pairs with openGym. Do not copy code into a permissive repo. |
| [LowCarbCheck/openplate](https://github.com/LowCarbCheck/openplate) | 78 | **MIT** | React Router, Vite, React, TinyBase, IndexedDB; PWA; Docker | Plate photo via BYOK AI; optional self-hosted open-weight inference | **Best permissive starter.** Same frontend family as Imperium. Barcode and label OCR not described in README. |
| [apoorvdarshan/fud-ai](https://github.com/apoorvdarshan/fud-ai) | 617 | **MIT** | Native SwiftUI + Kotlin/Compose; iOS and Android | Photo (up to 10 images), barcode via Open Food Facts, voice, text; BYOK across many providers; on-device Apple Intelligence / Gemma options | Good UX reference for native iOS. Not a web codebase. |
| [AkiyamaKunka/Chopstats](https://github.com/AkiyamaKunka/Chopstats) | 7 | **MIT** | Native iPhone (iOS 15+); Android APK on releases | Photo via chosen AI (Gemini default, plus OpenAI, Anthropic, Qwen, and others); shows assumed grams; text description; "my usual foods"; label/receipt reading via the AI | Small, but useful iOS photo-review UX. |
| [brandonp2412/FitBook](https://github.com/brandonp2412/FitBook) | 188 | **MIT** | Flutter; offline-first | Barcode and food search via Open Food Facts. No AI photo logging described. | Permissive barcode/diary reference, not an AI scanner. |
| [KoaPeat/qingheng-mobile](https://github.com/KoaPeat/qingheng-mobile) | 35 | **MIT** | Local-first web app for phone browsers | Optional BYOK AI; no native app | Small permissive local-first reference. |
| [simonoppowa/OpenNutriTracker](https://github.com/simonoppowa/OpenNutriTracker) | 3,299 | GPL-3.0 | Flutter; Android and iOS | Barcode, search across Open Food Facts, USDA, German BLS. No AI photo feature described in the README sections reviewed. | Strong privacy tracker, copyleft, mobile-native. |
| [davidhealey/waistline](https://github.com/davidhealey/waistline) | 764 | GPL-3.0 (stated in README) | Cordova; Android | Barcode and online search via Open Food Facts and USDA | Android calorie counter, not AI photo. |
| [TraceApps/nutritrace](https://github.com/TraceApps/nutritrace) | 453 | AGPL-3.0 | Single Docker container, SQLite; PWA; Android. README says no iPhone app yet. | Label OCR ("Scan Label AI OCR"); Trace AI can propose a food from a photo for confirmation; OFF + USDA | Solid self-host, copyleft, weak iPhone story. |
| [wger-project/wger](https://github.com/wger-project/wger) | 7,459 | AGPL-3.0 | Django; self-hosted | Workout, nutrition and weight tracker. Not an AI camera app. | Already known from the gym research. Not a scanner. |
| [maksimowiczm/FoodYou](https://github.com/maksimowiczm/FoodYou) | 644 | GPL-3.0 | Kotlin; local device storage | Open Food Facts, USDA and other databases. No AI photo described. | Diary only. |
| [Blueturboguy07/nut-ai](https://github.com/Blueturboguy07/nut-ai) | 59 | AGPL-3.0 (LICENSE file) | Expo / React Native; iPhone and Android; alpha | Photo, barcode, nutrition label, describe-a-meal; BYO Anthropic/OpenAI/Google key; bundled USDA search offline; grams from a reconciliation ladder (label, count, personal prior, reference object, standard portion, model last) | Best written accuracy design, but AGPL and alpha. Borrow the idea, not the code. |
| [antomanc/kateki](https://github.com/antomanc/kateki) | 6 | GPL-3.0 | Kotlin; Android; optional MCP server | Photo, text, voice. Two-call pipeline: model reads items and grams, local SQLite FTS5 / OFF lookup, model picks the match, app computes totals and checks Atwater. Publishes its own eval numbers. | Excellent pipeline reference. Copyleft, Android only. |
| [andreadelorenzis/libremeal](https://github.com/andreadelorenzis/libremeal) | 2 | AGPL-3.0 | One Docker container, SQLite | Text, voice or photo; 3.16M foods from OFF + USDA; local Ollama / LM Studio or Gemini | Small self-host with good fast-logging text flow. |
| [pkirilin/food-diary](https://github.com/pkirilin/food-diary) | 31 | AGPL-3.0 | Docker; PWA | AI nutrition from a photo; README says no barcode scanning | Limited. |
| [schaurian/schautrack](https://github.com/schaurian/schautrack) | 53 | AGPL-3.0 | Go; self-hostable | Calories, macros, weight. AI scanning not confirmed from the metadata. | Tracker, not verified as a scanner. |
| [CodeWithCJ/SparkyFitness](https://github.com/CodeWithCJ/SparkyFitness) | 7,589 | **Non-commercial source-available** | Docker; web; native iOS and Android | Chat logging and food-image upload; Ollama, OpenAI-compatible, and many cloud providers; OFF, USDA, CIQUAL | Run it personally if wanted. Do not treat as open-source code to reuse. |
| [OrellBuehler/bissbilanz](https://github.com/OrellBuehler/bissbilanz) | 4 | **PolyForm Noncommercial** | SvelteKit + Vite; PWA; native iOS and Android | Barcode (`@zxing/browser`); on-device label OCR; Swiss FCD + OFF; assistant chat | Interesting stack, not open source. |
| [acara-app/plate](https://github.com/acara-app/plate) | 42 | **O'Saasy (source-available)** | Laravel + Inertia/React; PWA | "Snap to Track" photo analysis with BYO key | Not open source. |
| [fitguyfitguy/Chompass](https://github.com/fitguyfitguy/Chompass) | 20 | GPL-3.0 (LICENSE; mirror) | Android + PWA | Photo, voice, barcode, text; optional on-device Gemma 4 on Android | Copyleft. |
| [tahaygun/ai-calorie-tracker](https://github.com/tahaygun/ai-calorie-tracker) | 24 | GPL-3.0 or commercial (LICENSE) | Next.js PWA | OpenAI text and image analysis; local storage | Copyleft for non-commercial use. |
| [junaidjamel/cal_scanner](https://github.com/junaidjamel/cal_scanner) | 176 | **No license** | Flutter; Android and iOS | Photo via Grok AI | Not reusable. |
| [ignoxx/caloriemate](https://github.com/ignoxx/caloriemate) | 44 | **No license** | Go backend, Docker Compose | Photo via OpenRouter (default `google/gemini-2.5-flash`) or Ollama (default `qwen3-vl:8b`); CLIP similarity to past meals | Interesting, but no license. |
| [soroqn1/FoodShot](https://github.com/soroqn1/FoodShot) | 13 | **BUSL-1.1** | Python; Telegram bot; Docker | Photo → GPT-4o vision → USDA macros | Not open source. |
| [naborajs/FudCast](https://github.com/naborajs/FudCast) | 0 | MIT | Android fork of Fud AI | Photo, label, barcode, voice | Too new / zero stars. |

"Cal AI clone" searches mostly returned unrelated "call" projects or unlicensed repos (`siyabendoezdemir/appmafia-calai-clone`, 93 stars, no license detected). None of those is a safe code source.

## 2. Vision pipelines and portion estimation

### What the better apps actually do

openNutrition's own AI doc (`docs/ai-ollama.md`) describes a two-stage flow:

1. The browser shrinks the photo. The server strips metadata, resizes to 1280 px, and re-encodes JPEG.
2. The vision model is asked for foods, search terms, a rough gram estimate, confidence, and things it could not see. Ollama gets a JSON schema.
3. The answer is validated strictly. **If the model adds calories, the answer fails** and is not repaired.
4. Each suggestion is matched to the local catalogue. The user picks matches, corrects grams, and saves. Nutrients come from the catalogue. Entries are flagged as estimated.
5. Photos are deleted right after analysis unless the user chooses to keep them.

Kateki documents the same idea with an extra match step: words, voice or photo → model reads items, grams and USDA queries → local SQLite FTS5 / saved labels / Open Food Facts → model picks a candidate → the app computes totals, applies yield conversion and an Atwater check → user reviews portions.

Nut AI describes a gram ladder: packaged label, discrete count, personal prior, reference-object geometry, standard portion, and only last the model's own estimate. It is AGPL, so use the design, not the code.

Models named by openNutrition for Ollama: `gemma3:4b` (default, CPU, about 1 to 3 minutes per photo on 4 cores), `qwen2.5vl:7b` (GPU, about 6 GB VRAM), `gemma3:12b`, `llama3.2-vision:11b`. CalorieMate defaults to `qwen3-vl:8b` on Ollama. Any OpenAI-compatible `/chat/completions` endpoint that accepts images also works.

### Research repos and datasets

| Repo | Stars | License | What it is | Use |
|---|---:|---|---|---|
| [jamesjg/FoodSAM](https://github.com/jamesjg/FoodSAM) | 184 | Apache-2.0 | SAM-based food semantic, instance and panoptic segmentation | Research segmentation. Last push Jan 2024. Not needed for a first Imperium version. |
| [LARC-CMU-SMU/FoodSeg103-Benchmark-v1](https://github.com/LARC-CMU-SMU/FoodSeg103-Benchmark-v1) | 127 | Apache-2.0 | FoodSeg103 benchmark (MM'21) | Dataset/benchmark, not an app. |
| [google-research-datasets/Nutrition5k](https://github.com/google-research-datasets/Nutrition5k) | 424 | No license file; README says the data is Creative Commons V4.0 | ~5,006 cafeteria plates with RGB, depth, ingredients and nutrition. Archived. README notes it does not cover all cuisines. | Evaluation data, not a product. Check the exact CC variant before redistributing. |
| [DepthAnything/Depth-Anything-V2](https://github.com/DepthAnything/Depth-Anything-V2) | 9,413 | Repo Apache-2.0, **but** README: Small is Apache-2.0; Base/Large/Giant are CC-BY-NC-4.0 | Monocular depth | Only the Small model is safe for permissive reuse. |
| [T0MYYY/calbro](https://github.com/T0MYYY/calbro) | 3 | MIT | iOS research prototype: Depth Anything V2 → DPF-Nutrition Core ML, overhead capture | Its own README says it is not calibrated and the nutrition numbers have no reference value. |
| [IS2AI/Multitask-Food-Portion-Estimation](https://github.com/IS2AI/Multitask-Food-Portion-Estimation) | 10 | AGPL-3.0 | YOLOv12 with a weight-regression head; Food Portion Benchmark | Research, copyleft. |
| [AlexGraikos/food_volume_estimation](https://github.com/AlexGraikos/food_volume_estimation) | 90 | MIT | Deep-learning food volume from one image | Research notebook, last push 2023. |
| [foodvision-bench/foodvision-bench](https://github.com/foodvision-bench/foodvision-bench) | 10 | MIT | Benchmark on 231 USDA-weighed meals | Useful as an evaluation harness. See caveat below. |
| [Ali-Pourgheisari/Iranian-nutrition-fact-scanner-and-analyzer](https://github.com/Ali-Pourgheisari/Iranian-nutrition-fact-scanner-and-analyzer) | 5 | Apache-2.0 | YOLOv8 label detection + CRAFT + OCR for product labels; models and an Iranian label dataset on Kaggle | Relevant to Persian packaging labels. Small project, last push Jul 2025. |
| [amirparsadd/figfit-food-db](https://github.com/amirparsadd/figfit-food-db) | 0 | ODbL-1.0 | Persian food nutrition JSON, 18,129 foods, per 100 g, serving units, barcodes. README says it was consolidated from Karafs, Zireh and Mankan. | Candidate Persian lookup table. ODbL is share-alike for the database, and the upstream sources should be checked before bundling. |

Foodvision Bench's December 2026 snapshot reports replicated calorie MAPE of 10.4% for PlateLens photo mode, 14.7% for Bitesnap, 14.9% for Calorie Mama and 15.9% for Foodvisor, on 231 USDA-weighed meals. It also says Middle Eastern was the hardest bucket for PlateLens, at 13.6%. This is a small third-party benchmark, not an independent standard, so treat the ranking as indicative only.

### Accuracy reality check

Most reliable to least, for everyday logging:

1. **Packaged barcode** → Open Food Facts or a branded database. The product identity is exact; the remaining error is the serving size the user enters.
2. **Nutrition-label photo** → OCR or a vision model transcribes the printed panel. Good when the print is clear. The user still confirms serving size.
3. **Vision model proposes foods and grams, user corrects grams, app looks up macros.** This is what openNutrition and Kateki do. It avoids letting the model invent calorie numbers.
4. **Single-photo volume or depth estimation.** Weakest as a standalone method. A June 2025 commentary from the Dietary Assessment Initiative argues portion estimation, not classification, is the main error source, and says 20–40% mass errors on individual items are routine in the validation literature. That is a commentary, not a new measurement from this research.

Why the vision-model route still helps for homemade and regional food: it can name dishes that a barcode database does not contain, including Persian dishes such as ghormeh sabzi, tahdig or kebab, and then the app can match those names to a local or Persian table and let the user fix grams. USDA and Open Food Facts are weaker on those dishes. The Persian dataset above is one candidate table, with the license caveat noted.

## 3. Fast-logging UX

| Need | Verified option | License | Notes |
|---|---|---|---|
| Browser barcode scanning | [mebjas/html5-qrcode](https://github.com/mebjas/html5-qrcode) | Apache-2.0 | 6,263 stars. Scans QR and linear barcodes including EAN-13 and UPC. README says **maintenance mode** and it is looking for maintainers. |
| Browser barcode scanning | [zxing-js/browser](https://github.com/zxing-js/browser) | MIT | 322 stars. Used by Bissbilanz. Last push Jul 2026. |
| Browser barcode scanning | [Sec-ant/zxing-wasm](https://github.com/Sec-ant/zxing-wasm) | MIT | 315 stars. ZXing-C++ as WebAssembly. Active (pushed Dec 25, 2026). |
| BarcodeDetector fallback | [Sec-ant/barcode-detector](https://github.com/Sec-ant/barcode-detector) | MIT | 252 stars. Ponyfill for the Barcode Detection API using zxing-wasm. Needed on iPhone Safari, where BarcodeDetector is not supported. |
| Product lookup | [openfoodfacts/openfoodfacts-js](https://github.com/openfoodfacts/openfoodfacts-js) | Apache-2.0 | Official JS client. Database is ODbL; contents DbCL; product images CC BY-SA. Attribute Open Food Facts. |
| Generic food lookup | USDA FoodData Central API | API needs a data.gov key; default limit 1,000 requests/hour/IP | OpenNutriTracker describes USDA FoodData Central as CC0. Prefer a local subset for offline search so the key is not shipped in the PWA. |
| Label OCR | [naptha/tesseract.js](https://github.com/naptha/tesseract.js) | Apache-2.0 | In-browser OCR. Fine for clean Latin labels; weaker on stylized or Persian print. |
| Label OCR | [PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) | Apache-2.0 | Server-side OCR toolkit, 100+ languages. |
| Label OCR | Vision model JSON extraction | Same provider as meal photos | Chopstats and nut-ai both use the AI to read labels. Confirm the transcribed numbers before saving. |
| Natural-language entry | Pattern used by openNutrition | AGPL app | "Describe your meal": type or say "2 eggs, a banana and 200 g skyr", check matches, log. README says no AI is needed for this path. |
| Natural-language entry | Pattern used by Kateki | GPL app | A weight plus one food, e.g. "125 g tofu", resolves on device with no model call. Free-form text goes through the two-stage pipeline. |
| Local search | [lucaong/minisearch](https://github.com/lucaong/minisearch) | MIT | 6,248 stars. In-browser full-text search. |
| Local database | [electric-sql/pglite](https://github.com/electric-sql/pglite) | Apache-2.0 | 16,486 stars. Postgres in WASM; openNutrition uses it for on-phone mode. |
| Local database | [rhashimoto/wa-sqlite](https://github.com/rhashimoto/wa-sqlite) | MIT | SQLite WASM with browser storage. |

Fast-logging patterns that showed up repeatedly in the READMEs:

- **Repeat / usuals.** openNutrition has "Eat again" for the usual portion. Chopstats has "My usual foods" for meals logged on at least 2 of the last 90 days. LibreMeal has one-tap saved meals.
- **Review before save.** openNutrition, Fud AI, Kateki, LibreMeal and Chopstats all show the estimate and let the user edit grams before it counts.
- **Tap budgets.** openNutrition says an end-to-end test keeps search-and-log at 6 taps or fewer, scan at 4, quick entry at 4, and repeat at 2.
- **Offline.** Barcode hits against a bundled database, local food search, and gram edits can work without a model. Photo and label AI need a provider unless a local model is running.

## 4. Recommended paths for Imperium

### Path A — permissive stack for the React/Vite PWA and iOS

Build this inside Imperium. Do not copy AGPL, GPL, or non-commercial app code.

| Piece | Choice | Why |
|---|---|---|
| Starter UI / diary | Study [LowCarbCheck/openplate](https://github.com/LowCarbCheck/openplate) (MIT, React Router + Vite, IndexedDB) | Closest permissive web app. Reuse ideas and, if useful, MIT code with its notice. |
| Native iOS UX reference | [apoorvdarshan/fud-ai](https://github.com/apoorvdarshan/fud-ai) (MIT) | Photo, voice, barcode, review-before-save. Native, so reference only unless Imperium grows a native shell. |
| Local store | IndexedDB, or PGlite (Apache-2.0) if SQL is wanted | Matches a local-first PWA. |
| Local food search | MiniSearch (MIT) over a bundled subset | Works offline. |
| Food data | USDA FoodData Central subset for generic foods; Open Food Facts for barcodes | Attribute OFF (ODbL). Keep any USDA API key on a server, not in the client. |
| Persian dishes | Evaluate [amirparsadd/figfit-food-db](https://github.com/amirparsadd/figfit-food-db) before bundling | ODbL share-alike, and upstream provenance needs a check. |
| Barcode camera | `zxing-wasm` or the `barcode-detector` ponyfill, with `html5-qrcode` as a fallback | iOS Safari has no BarcodeDetector. |
| Meal photo | Two-stage: VLM returns items, search terms, grams, confidence, and must not be trusted for calories → match local foods → user edits grams → app computes kcal and macros | Same design as openNutrition's documented pipeline. |
| Model | BYOK OpenAI-compatible endpoint, or a small server running Ollama (`gemma3:4b` on CPU, `qwen2.5vl:7b` on GPU) | Keeps keys and photos off a third party if self-hosted. |
| Label | Prefer the same VLM with a strict JSON schema; Tesseract.js as an offline fallback | User confirms the printed values. |
| Fast text | Parse "number + unit + food" locally; send free-form sentences to the model only when needed, then match the database | Kateki's zero-token path, reimplemented. |
| Quick repeat | "Eat again" / usual foods / saved meals | Lowest-friction daily logging. |

Suggested first slice: barcode + local search + repeat logging, then text describe, then photo with gram confirmation. Photo is the impressive feature, but barcode and repeat are the accurate daily path.

### Path B — self-host a ready app now

| App | License | Why pick it | Watch out |
|---|---|---|---|
| [openNutrition](https://github.com/DuarteSantos8/openNutrition) | AGPL-3.0 | Docker Compose, PostgreSQL 17, barcode, label scanner, optional Ollama meal photos, text describe, pairs with openGym | AGPL if modified and offered to others over a network. iPhone TestFlight currently expects the self-hosted server. |
| [openplate](https://github.com/LowCarbCheck/openplate) | MIT | One container, local-first PWA, BYOK plate photos, optional local inference | README does not describe barcode or label OCR. Carb-focused goals. |
| [nutritrace](https://github.com/TraceApps/nutritrace) | AGPL-3.0 | Single Docker container, PWA, label OCR, photo proposal | No iPhone app yet, per its README. |
| [libremeal](https://github.com/andreadelorenzis/libremeal) | AGPL-3.0 | Text, voice and photo; large local OFF+USDA catalogue; one container | Only 2 stars. |
| [SparkyFitness](https://github.com/CodeWithCJ/SparkyFitness) | Non-commercial | Mature self-hosted tracker with photo upload and local LLMs | Not open source. Personal non-commercial use only. |

Recommendation: if the goal is to **use** something this week next to openGym, run **openNutrition**. If the goal is to **put code into Imperium**, start from **openplate** and add barcode, label confirmation, and the two-stage photo pipeline above.

## Not verified

- I did not run any of these apps or measure their calorie accuracy myself.
- I did not confirm barcode or label support inside openplate beyond its README, which does not mention them.
- Nutrition5k's README says "Creative Commons V4.0" without naming BY, BY-SA, or CC0 in the excerpt I read.
- The Persian food JSON's upstream rights were not independently checked beyond the repository's ODbL license and its own source note.
