/* Verified Imperium nutrition and AI food-scanning research data.
   Facts, URLs, licenses, star counts, and notes come only from RESEARCH.md (GitHub API snapshot 2026-12-25). */
window.IMPERIUM_DATA = {
  meta: {
    title: "Imperium Nutrition",
    verifiedOn: "December 25, 2026",
    pagesUrl: "https://alinikkhah2001.github.io/IMPERIUM-Nutrition/",
    repoUrl: "https://github.com/AliNikkhah2001/IMPERIUM-Nutrition",
    sisterUrl: "https://github.com/AliNikkhah2001/IMPERIUM-Gym",
    sisterPages: "https://alinikkhah2001.github.io/IMPERIUM-Gym/",
    stats: [
      { value: "23+", label: "Apps audited" },
      { value: "MIT", label: "Permissive starters" },
      { value: "10", label: "Vision & portion repos" },
      { value: "14", label: "Fast-logging options" },
      { value: "iOS", label: "Safari barcode gap" }
    ]
  },

  findings: [
    {
      id: "openplate",
      severity: "ok",
      title: "openplate is the closest MIT starter",
      body: "LowCarbCheck/openplate is MIT, a React Router + Vite PWA, local-first in IndexedDB, self-hosted with one Docker container, and does BYOK AI plate photos (OpenRouter, Mistral, Anthropic, or any OpenAI-compatible endpoint, plus an optional self-hosted inference container). Its README does not mention barcode scanning or label OCR, so those would still need to be added.",
      href: "https://github.com/LowCarbCheck/openplate",
      linkLabel: "LowCarbCheck/openplate"
    },
    {
      id: "opennutrition-pipeline",
      severity: "ok",
      title: "openNutrition's two-stage pipeline rejects model calories",
      body: "DuarteSantos8/openNutrition is the best ready-made self-hosted app, but it is AGPL-3.0. Its photo pipeline is the right design: the vision model returns foods, search terms, rough grams and confidence, and is rejected if it returns calories. Nutrients then come from the local catalogue, and the user confirms matches and grams. Default local model is gemma3:4b.",
      href: "https://github.com/DuarteSantos8/openNutrition",
      linkLabel: "DuarteSantos8/openNutrition"
    },
    {
      id: "sparky",
      severity: "alert",
      title: "SparkyFitness is popular and not open source",
      body: "CodeWithCJ/SparkyFitness is popular (7,589 stars) but not open source. Its README says \"source-available, not open source\", and the LICENSE limits use to non-commercial purposes. It does support photo meal logging and Ollama / OpenAI-compatible providers. Fine to run personally, not a code source for a permissively licensed Imperium.",
      href: "https://github.com/CodeWithCJ/SparkyFitness",
      linkLabel: "CodeWithCJ/SparkyFitness"
    },
    {
      id: "non-osi",
      severity: "alert",
      title: "Several look-open repos are not reusable",
      body: "Bissbilanz is PolyForm Noncommercial. Acara Plate is the O'Saasy source-available license. FoodShot is BUSL-1.1. junaidjamel/cal_scanner (a \"Cal AI\" Flutter app) and ignoxx/caloriemate have no license file, so they are not reusable.",
      href: "https://github.com/OrellBuehler/bissbilanz",
      linkLabel: "License traps to avoid"
    },
    {
      id: "portion",
      severity: "warn",
      title: "Portion size is the accuracy bottleneck",
      body: "Portion size, not food recognition, is the accuracy bottleneck. A single photo does not contain reliable volume. The practical order is: packaged barcode, then nutrition-label OCR, then a vision model that proposes items and grams which the user corrects, and only last a pure single-photo volume estimate.",
      href: "https://github.com/foodvision-bench/foodvision-bench",
      linkLabel: "foodvision-bench evaluation harness"
    },
    {
      id: "safari-barcode",
      severity: "warn",
      title: "iOS Safari has no BarcodeDetector",
      body: "Safari on iOS does not support the BarcodeDetector API (Can I use: not supported through Safari 27). A PWA on iPhone needs a JavaScript/WASM decoder such as zxing-wasm or html5-qrcode.",
      href: "https://github.com/Sec-ant/zxing-wasm",
      linkLabel: "Sec-ant/zxing-wasm"
    }
  ],

  pipeline: {
    steps: [
      { n: "1", title: "Resize to 1280 px", body: "The browser shrinks the photo. The server strips metadata, resizes to 1280 px, and re-encodes JPEG." },
      { n: "2", title: "VLM returns items, not calories", body: "The vision model is asked for foods, search terms, a rough gram estimate, confidence, and things it could not see. Ollama gets a JSON schema." },
      { n: "3", title: "Reject calorie invention", body: "The answer is validated strictly. If the model adds calories, the answer fails and is not repaired." },
      { n: "4", title: "Local DB lookup + Atwater check", body: "Each suggestion is matched to the local catalogue. Kateki adds a model match step, then the app computes totals, applies yield conversion and an Atwater check." },
      { n: "5", title: "User confirms grams", body: "The user picks matches, corrects grams, and saves. Nutrients come from the catalogue. Entries are flagged as estimated. Photos are deleted right after analysis unless the user chooses to keep them." }
    ],
    models: [
      { name: "gemma3:4b", source: "openNutrition default", notes: "CPU, about 1 to 3 minutes per photo on 4 cores" },
      { name: "qwen2.5vl:7b", source: "openNutrition", notes: "GPU, about 6 GB VRAM" },
      { name: "gemma3:12b", source: "openNutrition", notes: "Named Ollama option" },
      { name: "llama3.2-vision:11b", source: "openNutrition", notes: "Named Ollama option" },
      { name: "qwen3-vl:8b", source: "CalorieMate default", notes: "Ollama default in an unlicensed repo — design note only" }
    ],
    persian: "A vision model can name dishes that a barcode database does not contain, including Persian dishes such as ghormeh sabzi, tahdig or kebab, then the app can match those names to a local or Persian table and let the user fix grams. USDA and Open Food Facts are weaker on those dishes. Ali-Pourgheisari/Iranian-nutrition-fact-scanner-and-analyzer (Apache-2.0) covers YOLOv8 label detection + CRAFT + OCR for product labels. amirparsadd/figfit-food-db is a candidate Persian lookup table (ODbL-1.0, 18,129 foods); upstream provenance still needs a check before bundling.",
    accuracy: [
      "Packaged barcode → Open Food Facts or a branded database. The product identity is exact; the remaining error is the serving size the user enters.",
      "Nutrition-label photo → OCR or a vision model transcribes the printed panel. Good when the print is clear. The user still confirms serving size.",
      "Vision model proposes foods and grams, user corrects grams, app looks up macros. This is what openNutrition and Kateki do. It avoids letting the model invent calorie numbers.",
      "Single-photo volume or depth estimation. Weakest as a standalone method. A June 2025 commentary from the Dietary Assessment Initiative argues portion estimation, not classification, is the main error source, and says 20–40% mass errors on individual items are routine in the validation literature. That is a commentary, not a new measurement from this research."
    ],
    bench: "Foodvision Bench's December 2026 snapshot reports replicated calorie MAPE of 10.4% for PlateLens photo mode, 14.7% for Bitesnap, 14.9% for Calorie Mama and 15.9% for Foodvisor, on 231 USDA-weighed meals. It also says Middle Eastern was the hardest bucket for PlateLens, at 13.6%. This is a small third-party benchmark, not an independent standard, so treat the ranking as indicative only."
  },

  packs: [
    {
      id: "path-a",
      kicker: "Path A",
      title: "Permissive MIT/Apache-2.0 Imperium PWA + iOS stack",
      badge: "Build inside Imperium",
      summary: "Build this inside Imperium. Do not copy AGPL, GPL, or non-commercial app code.",
      points: [
        "Starter UI / diary: study LowCarbCheck/openplate (MIT, React Router + Vite, IndexedDB). Closest permissive web app. Reuse ideas and, if useful, MIT code with its notice.",
        "Native iOS UX reference: apoorvdarshan/fud-ai (MIT). Photo, voice, barcode, review-before-save. Native, so reference only unless Imperium grows a native shell.",
        "Local store: IndexedDB, or PGlite (Apache-2.0) if SQL is wanted. Local food search: MiniSearch (MIT) over a bundled subset.",
        "Food data: USDA FoodData Central subset for generic foods; Open Food Facts for barcodes. Attribute OFF (ODbL). Keep any USDA API key on a server, not in the client.",
        "Persian dishes: evaluate amirparsadd/figfit-food-db before bundling. ODbL share-alike, and upstream provenance needs a check.",
        "Barcode camera: zxing-wasm or the barcode-detector ponyfill, with html5-qrcode as a fallback. iOS Safari has no BarcodeDetector.",
        "Meal photo: two-stage VLM returns items, search terms, grams, confidence, and must not be trusted for calories → match local foods → user edits grams → app computes kcal and macros.",
        "Model: BYOK OpenAI-compatible endpoint, or a small server running Ollama (gemma3:4b on CPU, qwen2.5vl:7b on GPU).",
        "Label: prefer the same VLM with a strict JSON schema; Tesseract.js as an offline fallback. User confirms the printed values.",
        "Fast text: parse \"number + unit + food\" locally; send free-form sentences to the model only when needed, then match the database.",
        "Quick repeat: Eat again / usual foods / saved meals. Suggested first slice: barcode + local search + repeat logging, then text describe, then photo with gram confirmation."
      ],
      links: [
        { label: "openplate", href: "https://github.com/LowCarbCheck/openplate" },
        { label: "fud-ai", href: "https://github.com/apoorvdarshan/fud-ai" },
        { label: "zxing-wasm", href: "https://github.com/Sec-ant/zxing-wasm" },
        { label: "MiniSearch", href: "https://github.com/lucaong/minisearch" },
        { label: "PGlite", href: "https://github.com/electric-sql/pglite" }
      ]
    },
    {
      id: "path-b",
      kicker: "Path B",
      title: "Self-host today with openNutrition / openplate",
      badge: "Ready-made apps",
      summary: "If the goal is to use something this week next to openGym, run openNutrition. If the goal is to put code into Imperium, start from openplate.",
      points: [
        "openNutrition (AGPL-3.0): Docker Compose, PostgreSQL 17, barcode, label scanner, optional Ollama meal photos, text describe, pairs with openGym. AGPL if modified and offered to others over a network. iPhone TestFlight currently expects the self-hosted server.",
        "openplate (MIT): One container, local-first PWA, BYOK plate photos, optional local inference. README does not describe barcode or label OCR. Carb-focused goals.",
        "nutritrace (AGPL-3.0): Single Docker container, PWA, label OCR, photo proposal. No iPhone app yet, per its README.",
        "libremeal (AGPL-3.0): Text, voice and photo; large local OFF+USDA catalogue; one container. Only 2 stars.",
        "SparkyFitness (Non-commercial): Mature self-hosted tracker with photo upload and local LLMs. Not open source. Personal non-commercial use only."
      ],
      links: [
        { label: "openNutrition", href: "https://github.com/DuarteSantos8/openNutrition" },
        { label: "openplate", href: "https://github.com/LowCarbCheck/openplate" },
        { label: "nutritrace", href: "https://github.com/TraceApps/nutritrace" },
        { label: "libremeal", href: "https://github.com/andreadelorenzis/libremeal" }
      ]
    }
  ],

  filters: [
    { id: "permissive", label: "MIT / Permissive" },
    { id: "ai-photo", label: "AI Photo Scan" },
    { id: "barcode", label: "Barcode" },
    { id: "self-host", label: "Self-Host" },
    { id: "avoid", label: "Avoid / Non-OSI" }
  ],

  categories: [
    {
      id: "apps",
      title: "Full apps and starters",
      columns: [
        { key: "name", label: "Repo" },
        { key: "stars", label: "Stars" },
        { key: "license", label: "License" },
        { key: "stack", label: "Stack / platform" },
        { key: "camera", label: "Camera and AI" },
        { key: "fit", label: "Fit for Imperium" }
      ],
      rows: [
        { name: "DuarteSantos8/openNutrition", href: "https://github.com/DuarteSantos8/openNutrition", stars: "360", license: "AGPL-3.0", stack: "Next.js + PostgreSQL 17; on-phone mode uses PGlite; PWA; Android APK; iPhone TestFlight (server-connected)", camera: "Barcode (local catalogue, then Open Food Facts); label scanner via server AI; optional meal photo via Ollama or OpenAI-compatible; text/voice \"describe your meal\" with no AI needed", fit: "Best self-host benchmark and pairs with openGym. Do not copy code into a permissive repo.", tags: ["ai-photo", "barcode", "self-host"], search: "openNutrition AGPL barcode label Ollama PGlite" },
        { name: "LowCarbCheck/openplate", href: "https://github.com/LowCarbCheck/openplate", stars: "78", license: "MIT", stack: "React Router, Vite, React, TinyBase, IndexedDB; PWA; Docker", camera: "Plate photo via BYOK AI; optional self-hosted open-weight inference", fit: "Best permissive starter. Same frontend family as Imperium. Barcode and label OCR not described in README.", tags: ["permissive", "ai-photo", "self-host"], search: "openplate MIT React Vite IndexedDB Docker BYOK" },
        { name: "apoorvdarshan/fud-ai", href: "https://github.com/apoorvdarshan/fud-ai", stars: "617", license: "MIT", stack: "Native SwiftUI + Kotlin/Compose; iOS and Android", camera: "Photo (up to 10 images), barcode via Open Food Facts, voice, text; BYOK across many providers; on-device Apple Intelligence / Gemma options", fit: "Good UX reference for native iOS. Not a web codebase.", tags: ["permissive", "ai-photo", "barcode"], search: "fud-ai MIT SwiftUI Compose barcode voice" },
        { name: "AkiyamaKunka/Chopstats", href: "https://github.com/AkiyamaKunka/Chopstats", stars: "7", license: "MIT", stack: "Native iPhone (iOS 15+); Android APK on releases", camera: "Photo via chosen AI (Gemini default, plus OpenAI, Anthropic, Qwen, and others); shows assumed grams; text description; \"my usual foods\"; label/receipt reading via the AI", fit: "Small, but useful iOS photo-review UX.", tags: ["permissive", "ai-photo"], search: "Chopstats MIT iPhone grams label receipt" },
        { name: "brandonp2412/FitBook", href: "https://github.com/brandonp2412/FitBook", stars: "188", license: "MIT", stack: "Flutter; offline-first", camera: "Barcode and food search via Open Food Facts. No AI photo logging described.", fit: "Permissive barcode/diary reference, not an AI scanner.", tags: ["permissive", "barcode"], search: "FitBook MIT Flutter barcode Open Food Facts" },
        { name: "KoaPeat/qingheng-mobile", href: "https://github.com/KoaPeat/qingheng-mobile", stars: "35", license: "MIT", stack: "Local-first web app for phone browsers", camera: "Optional BYOK AI; no native app", fit: "Small permissive local-first reference.", tags: ["permissive"], search: "qingheng-mobile MIT local-first web BYOK" },
        { name: "simonoppowa/OpenNutriTracker", href: "https://github.com/simonoppowa/OpenNutriTracker", stars: "3,299", license: "GPL-3.0", stack: "Flutter; Android and iOS", camera: "Barcode, search across Open Food Facts, USDA, German BLS. No AI photo feature described in the README sections reviewed.", fit: "Strong privacy tracker, copyleft, mobile-native.", tags: ["barcode"], search: "OpenNutriTracker GPL Flutter barcode USDA BLS" },
        { name: "davidhealey/waistline", href: "https://github.com/davidhealey/waistline", stars: "764", license: "GPL-3.0 (stated in README)", stack: "Cordova; Android", camera: "Barcode and online search via Open Food Facts and USDA", fit: "Android calorie counter, not AI photo.", tags: ["barcode"], search: "waistline GPL Cordova Android barcode" },
        { name: "TraceApps/nutritrace", href: "https://github.com/TraceApps/nutritrace", stars: "453", license: "AGPL-3.0", stack: "Single Docker container, SQLite; PWA; Android. README says no iPhone app yet.", camera: "Label OCR (\"Scan Label AI OCR\"); Trace AI can propose a food from a photo for confirmation; OFF + USDA", fit: "Solid self-host, copyleft, weak iPhone story.", tags: ["ai-photo", "self-host"], search: "nutritrace AGPL Docker label OCR photo" },
        { name: "wger-project/wger", href: "https://github.com/wger-project/wger", stars: "7,459", license: "AGPL-3.0", stack: "Django; self-hosted", camera: "Workout, nutrition and weight tracker. Not an AI camera app.", fit: "Already known from the gym research. Not a scanner.", tags: ["self-host"], search: "wger AGPL Django nutrition workout" },
        { name: "maksimowiczm/FoodYou", href: "https://github.com/maksimowiczm/FoodYou", stars: "644", license: "GPL-3.0", stack: "Kotlin; local device storage", camera: "Open Food Facts, USDA and other databases. No AI photo described.", fit: "Diary only.", tags: [], search: "FoodYou GPL Kotlin diary" },
        { name: "Blueturboguy07/nut-ai", href: "https://github.com/Blueturboguy07/nut-ai", stars: "59", license: "AGPL-3.0 (LICENSE file)", stack: "Expo / React Native; iPhone and Android; alpha", camera: "Photo, barcode, nutrition label, describe-a-meal; BYO Anthropic/OpenAI/Google key; bundled USDA search offline; grams from a reconciliation ladder (label, count, personal prior, reference object, standard portion, model last)", fit: "Best written accuracy design, but AGPL and alpha. Borrow the idea, not the code.", tags: ["ai-photo", "barcode"], search: "nut-ai AGPL Expo barcode label gram ladder" },
        { name: "antomanc/kateki", href: "https://github.com/antomanc/kateki", stars: "6", license: "GPL-3.0", stack: "Kotlin; Android; optional MCP server", camera: "Photo, text, voice. Two-call pipeline: model reads items and grams, local SQLite FTS5 / OFF lookup, model picks the match, app computes totals and checks Atwater. Publishes its own eval numbers.", fit: "Excellent pipeline reference. Copyleft, Android only.", tags: ["ai-photo"], search: "kateki GPL Kotlin Atwater FTS5 pipeline" },
        { name: "andreadelorenzis/libremeal", href: "https://github.com/andreadelorenzis/libremeal", stars: "2", license: "AGPL-3.0", stack: "One Docker container, SQLite", camera: "Text, voice or photo; 3.16M foods from OFF + USDA; local Ollama / LM Studio or Gemini", fit: "Small self-host with good fast-logging text flow.", tags: ["ai-photo", "self-host"], search: "libremeal AGPL Docker Ollama photo" },
        { name: "pkirilin/food-diary", href: "https://github.com/pkirilin/food-diary", stars: "31", license: "AGPL-3.0", stack: "Docker; PWA", camera: "AI nutrition from a photo; README says no barcode scanning", fit: "Limited.", tags: ["ai-photo", "self-host"], search: "food-diary AGPL Docker PWA photo" },
        { name: "schaurian/schautrack", href: "https://github.com/schaurian/schautrack", stars: "53", license: "AGPL-3.0", stack: "Go; self-hostable", camera: "Calories, macros, weight. AI scanning not confirmed from the metadata.", fit: "Tracker, not verified as a scanner.", tags: ["self-host"], search: "schautrack AGPL Go tracker" },
        { name: "CodeWithCJ/SparkyFitness", href: "https://github.com/CodeWithCJ/SparkyFitness", stars: "7,589", license: "Non-commercial source-available", stack: "Docker; web; native iOS and Android", camera: "Chat logging and food-image upload; Ollama, OpenAI-compatible, and many cloud providers; OFF, USDA, CIQUAL", fit: "Run it personally if wanted. Do not treat as open-source code to reuse.", tags: ["ai-photo", "self-host", "avoid"], search: "SparkyFitness non-commercial source-available photo Ollama" },
        { name: "OrellBuehler/bissbilanz", href: "https://github.com/OrellBuehler/bissbilanz", stars: "4", license: "PolyForm Noncommercial", stack: "SvelteKit + Vite; PWA; native iOS and Android", camera: "Barcode (@zxing/browser); on-device label OCR; Swiss FCD + OFF; assistant chat", fit: "Interesting stack, not open source.", tags: ["barcode", "avoid"], search: "bissbilanz PolyForm Noncommercial barcode zxing OCR" },
        { name: "acara-app/plate", href: "https://github.com/acara-app/plate", stars: "42", license: "O'Saasy (source-available)", stack: "Laravel + Inertia/React; PWA", camera: "\"Snap to Track\" photo analysis with BYO key", fit: "Not open source.", tags: ["ai-photo", "avoid"], search: "Acara Plate O'Saasy Snap to Track" },
        { name: "fitguyfitguy/Chompass", href: "https://github.com/fitguyfitguy/Chompass", stars: "20", license: "GPL-3.0 (LICENSE; mirror)", stack: "Android + PWA", camera: "Photo, voice, barcode, text; optional on-device Gemma 4 on Android", fit: "Copyleft.", tags: ["ai-photo", "barcode"], search: "Chompass GPL Android PWA Gemma barcode" },
        { name: "tahaygun/ai-calorie-tracker", href: "https://github.com/tahaygun/ai-calorie-tracker", stars: "24", license: "GPL-3.0 or commercial (LICENSE)", stack: "Next.js PWA", camera: "OpenAI text and image analysis; local storage", fit: "Copyleft for non-commercial use.", tags: ["ai-photo"], search: "ai-calorie-tracker GPL Next.js OpenAI" },
        { name: "junaidjamel/cal_scanner", href: "https://github.com/junaidjamel/cal_scanner", stars: "176", license: "No license", stack: "Flutter; Android and iOS", camera: "Photo via Grok AI", fit: "Not reusable.", tags: ["ai-photo", "avoid"], search: "cal_scanner no license Flutter Grok Cal AI" },
        { name: "ignoxx/caloriemate", href: "https://github.com/ignoxx/caloriemate", stars: "44", license: "No license", stack: "Go backend, Docker Compose", camera: "Photo via OpenRouter (default google/gemini-2.5-flash) or Ollama (default qwen3-vl:8b); CLIP similarity to past meals", fit: "Interesting, but no license.", tags: ["ai-photo", "self-host", "avoid"], search: "caloriemate no license Ollama qwen3-vl CLIP" },
        { name: "soroqn1/FoodShot", href: "https://github.com/soroqn1/FoodShot", stars: "13", license: "BUSL-1.1", stack: "Python; Telegram bot; Docker", camera: "Photo → GPT-4o vision → USDA macros", fit: "Not open source.", tags: ["ai-photo", "self-host", "avoid"], search: "FoodShot BUSL Telegram GPT-4o" },
        { name: "naborajs/FudCast", href: "https://github.com/naborajs/FudCast", stars: "0", license: "MIT", stack: "Android fork of Fud AI", camera: "Photo, label, barcode, voice", fit: "Too new / zero stars.", tags: ["permissive", "ai-photo", "barcode"], search: "FudCast MIT Android fork" }
      ]
    },
    {
      id: "vision",
      title: "Vision pipelines, portion models & Persian food resources",
      columns: [
        { key: "name", label: "Repo" },
        { key: "stars", label: "Stars" },
        { key: "license", label: "License" },
        { key: "what", label: "What it is" },
        { key: "use", label: "Use" }
      ],
      rows: [
        { name: "jamesjg/FoodSAM", href: "https://github.com/jamesjg/FoodSAM", stars: "184", license: "Apache-2.0", what: "SAM-based food semantic, instance and panoptic segmentation", use: "Research segmentation. Last push Jan 2024. Not needed for a first Imperium version.", tags: ["permissive", "ai-photo"], search: "FoodSAM Apache segmentation" },
        { name: "LARC-CMU-SMU/FoodSeg103-Benchmark-v1", href: "https://github.com/LARC-CMU-SMU/FoodSeg103-Benchmark-v1", stars: "127", license: "Apache-2.0", what: "FoodSeg103 benchmark (MM'21)", use: "Dataset/benchmark, not an app.", tags: ["permissive", "ai-photo"], search: "FoodSeg103 Apache benchmark" },
        { name: "google-research-datasets/Nutrition5k", href: "https://github.com/google-research-datasets/Nutrition5k", stars: "424", license: "No license file; README says the data is Creative Commons V4.0", what: "~5,006 cafeteria plates with RGB, depth, ingredients and nutrition. Archived. README notes it does not cover all cuisines.", use: "Evaluation data, not a product. Check the exact CC variant before redistributing.", tags: ["avoid"], search: "Nutrition5k Creative Commons cafeteria plates" },
        { name: "DepthAnything/Depth-Anything-V2", href: "https://github.com/DepthAnything/Depth-Anything-V2", stars: "9,413", license: "Repo Apache-2.0, but README: Small is Apache-2.0; Base/Large/Giant are CC-BY-NC-4.0", what: "Monocular depth", use: "Only the Small model is safe for permissive reuse.", tags: ["permissive", "avoid"], search: "Depth Anything V2 Apache CC-BY-NC monocular depth" },
        { name: "T0MYYY/calbro", href: "https://github.com/T0MYYY/calbro", stars: "3", license: "MIT", what: "iOS research prototype: Depth Anything V2 → DPF-Nutrition Core ML, overhead capture", use: "Its own README says it is not calibrated and the nutrition numbers have no reference value.", tags: ["permissive", "ai-photo"], search: "calbro MIT Depth Anything Core ML" },
        { name: "IS2AI/Multitask-Food-Portion-Estimation", href: "https://github.com/IS2AI/Multitask-Food-Portion-Estimation", stars: "10", license: "AGPL-3.0", what: "YOLOv12 with a weight-regression head; Food Portion Benchmark", use: "Research, copyleft.", tags: ["ai-photo"], search: "Multitask Food Portion Estimation AGPL YOLOv12" },
        { name: "AlexGraikos/food_volume_estimation", href: "https://github.com/AlexGraikos/food_volume_estimation", stars: "90", license: "MIT", what: "Deep-learning food volume from one image", use: "Research notebook, last push 2023.", tags: ["permissive", "ai-photo"], search: "food volume estimation MIT" },
        { name: "foodvision-bench/foodvision-bench", href: "https://github.com/foodvision-bench/foodvision-bench", stars: "10", license: "MIT", what: "Benchmark on 231 USDA-weighed meals", use: "Useful as an evaluation harness. December 2026 snapshot: PlateLens 10.4% MAPE, Bitesnap 14.7%, Calorie Mama 14.9%, Foodvisor 15.9%. Middle Eastern hardest for PlateLens at 13.6%. Indicative only.", tags: ["permissive", "ai-photo"], search: "foodvision-bench MIT MAPE PlateLens Middle Eastern" },
        { name: "Ali-Pourgheisari/Iranian-nutrition-fact-scanner-and-analyzer", href: "https://github.com/Ali-Pourgheisari/Iranian-nutrition-fact-scanner-and-analyzer", stars: "5", license: "Apache-2.0", what: "YOLOv8 label detection + CRAFT + OCR for product labels; models and an Iranian label dataset on Kaggle", use: "Relevant to Persian packaging labels. Small project, last push Jul 2025.", tags: ["permissive"], search: "Iranian nutrition fact scanner Apache YOLOv8 CRAFT OCR Persian" },
        { name: "amirparsadd/figfit-food-db", href: "https://github.com/amirparsadd/figfit-food-db", stars: "0", license: "ODbL-1.0", what: "Persian food nutrition JSON, 18,129 foods, per 100 g, serving units, barcodes. README says it was consolidated from Karafs, Zireh and Mankan.", use: "Candidate Persian lookup table. ODbL is share-alike for the database, and the upstream sources should be checked before bundling.", tags: ["barcode"], search: "figfit Persian food db ODbL Karafs Zireh Mankan" }
      ]
    },
    {
      id: "logging",
      title: "Fast-logging libraries (barcode, OCR, search, local DB, food APIs)",
      columns: [
        { key: "need", label: "Need" },
        { key: "name", label: "Verified option" },
        { key: "license", label: "License" },
        { key: "notes", label: "Notes" }
      ],
      rows: [
        { need: "Browser barcode scanning", name: "mebjas/html5-qrcode", href: "https://github.com/mebjas/html5-qrcode", license: "Apache-2.0", notes: "6,263 stars. Scans QR and linear barcodes including EAN-13 and UPC. README says maintenance mode and it is looking for maintainers.", tags: ["permissive", "barcode"], search: "html5-qrcode Apache barcode EAN UPC maintenance" },
        { need: "Browser barcode scanning", name: "zxing-js/browser", href: "https://github.com/zxing-js/browser", license: "MIT", notes: "322 stars. Used by Bissbilanz. Last push Jul 2026.", tags: ["permissive", "barcode"], search: "zxing-js browser MIT barcode" },
        { need: "Browser barcode scanning", name: "Sec-ant/zxing-wasm", href: "https://github.com/Sec-ant/zxing-wasm", license: "MIT", notes: "315 stars. ZXing-C++ as WebAssembly. Active (pushed Dec 25, 2026).", tags: ["permissive", "barcode"], search: "zxing-wasm MIT WebAssembly barcode iOS" },
        { need: "BarcodeDetector fallback", name: "Sec-ant/barcode-detector", href: "https://github.com/Sec-ant/barcode-detector", license: "MIT", notes: "252 stars. Ponyfill for the Barcode Detection API using zxing-wasm. Needed on iPhone Safari, where BarcodeDetector is not supported.", tags: ["permissive", "barcode"], search: "barcode-detector MIT ponyfill Safari iPhone" },
        { need: "Product lookup", name: "openfoodfacts/openfoodfacts-js", href: "https://github.com/openfoodfacts/openfoodfacts-js", license: "Apache-2.0", notes: "Official JS client. Database is ODbL; contents DbCL; product images CC BY-SA. Attribute Open Food Facts.", tags: ["permissive", "barcode"], search: "Open Food Facts JS Apache ODbL" },
        { need: "Generic food lookup", name: "USDA FoodData Central API", href: "", license: "API needs a data.gov key; default limit 1,000 requests/hour/IP", notes: "OpenNutriTracker describes USDA FoodData Central as CC0. Prefer a local subset for offline search so the key is not shipped in the PWA.", tags: [], search: "USDA FoodData Central CC0 API key" },
        { need: "Label OCR", name: "naptha/tesseract.js", href: "https://github.com/naptha/tesseract.js", license: "Apache-2.0", notes: "In-browser OCR. Fine for clean Latin labels; weaker on stylized or Persian print.", tags: ["permissive"], search: "tesseract.js Apache OCR Latin Persian" },
        { need: "Label OCR", name: "PaddlePaddle/PaddleOCR", href: "https://github.com/PaddlePaddle/PaddleOCR", license: "Apache-2.0", notes: "Server-side OCR toolkit, 100+ languages.", tags: ["permissive", "self-host"], search: "PaddleOCR Apache server OCR" },
        { need: "Label OCR", name: "Vision model JSON extraction", href: "", license: "Same provider as meal photos", notes: "Chopstats and nut-ai both use the AI to read labels. Confirm the transcribed numbers before saving.", tags: ["ai-photo"], search: "vision model JSON label OCR Chopstats nut-ai" },
        { need: "Natural-language entry", name: "Pattern used by openNutrition", href: "https://github.com/DuarteSantos8/openNutrition", license: "AGPL app", notes: "\"Describe your meal\": type or say \"2 eggs, a banana and 200 g skyr\", check matches, log. README says no AI is needed for this path.", tags: [], search: "openNutrition describe your meal natural language" },
        { need: "Natural-language entry", name: "Pattern used by Kateki", href: "https://github.com/antomanc/kateki", license: "GPL app", notes: "A weight plus one food, e.g. \"125 g tofu\", resolves on device with no model call. Free-form text goes through the two-stage pipeline.", tags: ["ai-photo"], search: "Kateki 125 g tofu zero-token path" },
        { need: "Local search", name: "lucaong/minisearch", href: "https://github.com/lucaong/minisearch", license: "MIT", notes: "6,248 stars. In-browser full-text search.", tags: ["permissive"], search: "MiniSearch MIT full-text search" },
        { need: "Local database", name: "electric-sql/pglite", href: "https://github.com/electric-sql/pglite", license: "Apache-2.0", notes: "16,486 stars. Postgres in WASM; openNutrition uses it for on-phone mode.", tags: ["permissive"], search: "PGlite Apache Postgres WASM" },
        { need: "Local database", name: "rhashimoto/wa-sqlite", href: "https://github.com/rhashimoto/wa-sqlite", license: "MIT", notes: "SQLite WASM with browser storage.", tags: ["permissive"], search: "wa-sqlite MIT SQLite WASM" }
      ]
    }
  ],

  galleryTabs: [
    { id: "all", label: "All 14" },
    { id: "opennutrition", label: "openNutrition" },
    { id: "openplate", label: "openplate" },
    { id: "fud-ai", label: "fud-ai" }
  ],

  gallery: [
    { src: "assets/screenshots/opennutrition-today-dark.png", title: "openNutrition Today", caption: "Dark Today overview with remaining kcal, protein, carbs, fat rings, weekly check-in prompt, and protein-meal pacing.", license: "AGPL-3.0 UI screenshot", source: "DuarteSantos8/openNutrition", href: "https://github.com/DuarteSantos8/openNutrition", category: "opennutrition" },
    { src: "assets/screenshots/opennutrition-track-dark.png", title: "openNutrition Track", caption: "Track sheet with Food, Scan, Photo, and Supplement actions, due supplements, Eat again repeats, and Repeat yesterday.", license: "AGPL-3.0 UI screenshot", source: "DuarteSantos8/openNutrition", href: "https://github.com/DuarteSantos8/openNutrition", category: "opennutrition" },
    { src: "assets/screenshots/opennutrition-food-sheet-dark.png", title: "openNutrition food sheet", caption: "Food confirmation sheet for chicken breast: gram stepper, USDA source, macros, meal picker, and Log action.", license: "AGPL-3.0 UI screenshot", source: "DuarteSantos8/openNutrition", href: "https://github.com/DuarteSantos8/openNutrition", category: "opennutrition" },
    { src: "assets/screenshots/opennutrition-checkin-dark.png", title: "openNutrition weekly check-in", caption: "Weekly check-in estimating burn from logged intake and weigh-ins, with pace goal.", license: "AGPL-3.0 UI screenshot", source: "DuarteSantos8/openNutrition", href: "https://github.com/DuarteSantos8/openNutrition", category: "opennutrition" },
    { src: "assets/screenshots/opennutrition-supplements-dark.png", title: "openNutrition supplements", caption: "Supplement stack with due creatine dose, reminders, and intake history.", license: "AGPL-3.0 UI screenshot", source: "DuarteSantos8/openNutrition", href: "https://github.com/DuarteSantos8/openNutrition", category: "opennutrition" },
    { src: "assets/screenshots/opennutrition-stats-dark.png", title: "openNutrition stats", caption: "Stats view with logged-day streak, average intake, weight change, weekly check-in, and goal heatmap.", license: "AGPL-3.0 UI screenshot", source: "DuarteSantos8/openNutrition", href: "https://github.com/DuarteSantos8/openNutrition", category: "opennutrition" },
    { src: "assets/screenshots/openplate-scan-mobile-light.webp", title: "openplate Scan plate", caption: "MIT PWA photo flow: Search / Describe / Photo tabs, BYOK connect, and add food without a photo.", license: "MIT", source: "LowCarbCheck/openplate", href: "https://github.com/LowCarbCheck/openplate", category: "openplate" },
    { src: "assets/screenshots/openplate-diary-mobile-light.webp", title: "openplate Diary", caption: "Carb-focused diary with net carbs, calories, protein, fat, fiber, and macro split.", license: "MIT", source: "LowCarbCheck/openplate", href: "https://github.com/LowCarbCheck/openplate", category: "openplate" },
    { src: "assets/screenshots/openplate-overview-mobile-light.webp", title: "openplate Overview", caption: "Today overview with remaining net carbs, Plate photo action, pantry photo, and diary shortcut.", license: "MIT", source: "LowCarbCheck/openplate", href: "https://github.com/LowCarbCheck/openplate", category: "openplate" },
    { src: "assets/screenshots/openplate-goals-mobile-light.webp", title: "openplate Goals", caption: "Eating-style goals: low-carb, calories, high protein, or just track, plus daily carb limits.", license: "MIT", source: "LowCarbCheck/openplate", href: "https://github.com/LowCarbCheck/openplate", category: "openplate" },
    { src: "assets/screenshots/fud-ai-home.webp", title: "fud-ai Today", caption: "Native Today dashboard with calorie ring, macros, water, breakfast log, and camera / voice / add actions.", license: "MIT", source: "apoorvdarshan/fud-ai", href: "https://github.com/apoorvdarshan/fud-ai", category: "fud-ai" },
    { src: "assets/screenshots/fud-ai-food.webp", title: "fud-ai Edit Food", caption: "Photo meal review with estimated kcal and macros, gram serving, and ingredient add before save.", license: "MIT", source: "apoorvdarshan/fud-ai", href: "https://github.com/apoorvdarshan/fud-ai", category: "fud-ai" },
    { src: "assets/screenshots/fud-ai-live-voice.webp", title: "fud-ai live voice", caption: "Live voice logging of eggs and a latte, with confirmation, macros, and undo.", license: "MIT", source: "apoorvdarshan/fud-ai", href: "https://github.com/apoorvdarshan/fud-ai", category: "fud-ai" },
    { src: "assets/screenshots/fud-ai-nutrition.webp", title: "fud-ai Nutrition Details", caption: "Nutrition details for water, calories, protein, carbs, fat, sugar, and added sugar against goals.", license: "MIT", source: "apoorvdarshan/fud-ai", href: "https://github.com/apoorvdarshan/fud-ai", category: "fud-ai" }
  ],

  sources: [
    { group: "Full apps and starters", name: "DuarteSantos8/openNutrition", href: "https://github.com/DuarteSantos8/openNutrition" },
    { group: "Full apps and starters", name: "LowCarbCheck/openplate", href: "https://github.com/LowCarbCheck/openplate" },
    { group: "Full apps and starters", name: "apoorvdarshan/fud-ai", href: "https://github.com/apoorvdarshan/fud-ai" },
    { group: "Full apps and starters", name: "AkiyamaKunka/Chopstats", href: "https://github.com/AkiyamaKunka/Chopstats" },
    { group: "Full apps and starters", name: "brandonp2412/FitBook", href: "https://github.com/brandonp2412/FitBook" },
    { group: "Full apps and starters", name: "KoaPeat/qingheng-mobile", href: "https://github.com/KoaPeat/qingheng-mobile" },
    { group: "Full apps and starters", name: "simonoppowa/OpenNutriTracker", href: "https://github.com/simonoppowa/OpenNutriTracker" },
    { group: "Full apps and starters", name: "davidhealey/waistline", href: "https://github.com/davidhealey/waistline" },
    { group: "Full apps and starters", name: "TraceApps/nutritrace", href: "https://github.com/TraceApps/nutritrace" },
    { group: "Full apps and starters", name: "wger-project/wger", href: "https://github.com/wger-project/wger" },
    { group: "Full apps and starters", name: "maksimowiczm/FoodYou", href: "https://github.com/maksimowiczm/FoodYou" },
    { group: "Full apps and starters", name: "Blueturboguy07/nut-ai", href: "https://github.com/Blueturboguy07/nut-ai" },
    { group: "Full apps and starters", name: "antomanc/kateki", href: "https://github.com/antomanc/kateki" },
    { group: "Full apps and starters", name: "andreadelorenzis/libremeal", href: "https://github.com/andreadelorenzis/libremeal" },
    { group: "Full apps and starters", name: "pkirilin/food-diary", href: "https://github.com/pkirilin/food-diary" },
    { group: "Full apps and starters", name: "schaurian/schautrack", href: "https://github.com/schaurian/schautrack" },
    { group: "Full apps and starters", name: "CodeWithCJ/SparkyFitness", href: "https://github.com/CodeWithCJ/SparkyFitness" },
    { group: "Full apps and starters", name: "OrellBuehler/bissbilanz", href: "https://github.com/OrellBuehler/bissbilanz" },
    { group: "Full apps and starters", name: "acara-app/plate", href: "https://github.com/acara-app/plate" },
    { group: "Full apps and starters", name: "fitguyfitguy/Chompass", href: "https://github.com/fitguyfitguy/Chompass" },
    { group: "Full apps and starters", name: "tahaygun/ai-calorie-tracker", href: "https://github.com/tahaygun/ai-calorie-tracker" },
    { group: "Full apps and starters", name: "junaidjamel/cal_scanner", href: "https://github.com/junaidjamel/cal_scanner" },
    { group: "Full apps and starters", name: "ignoxx/caloriemate", href: "https://github.com/ignoxx/caloriemate" },
    { group: "Full apps and starters", name: "soroqn1/FoodShot", href: "https://github.com/soroqn1/FoodShot" },
    { group: "Full apps and starters", name: "naborajs/FudCast", href: "https://github.com/naborajs/FudCast" },
    { group: "Vision, portion, Persian", name: "jamesjg/FoodSAM", href: "https://github.com/jamesjg/FoodSAM" },
    { group: "Vision, portion, Persian", name: "LARC-CMU-SMU/FoodSeg103-Benchmark-v1", href: "https://github.com/LARC-CMU-SMU/FoodSeg103-Benchmark-v1" },
    { group: "Vision, portion, Persian", name: "google-research-datasets/Nutrition5k", href: "https://github.com/google-research-datasets/Nutrition5k" },
    { group: "Vision, portion, Persian", name: "DepthAnything/Depth-Anything-V2", href: "https://github.com/DepthAnything/Depth-Anything-V2" },
    { group: "Vision, portion, Persian", name: "T0MYYY/calbro", href: "https://github.com/T0MYYY/calbro" },
    { group: "Vision, portion, Persian", name: "IS2AI/Multitask-Food-Portion-Estimation", href: "https://github.com/IS2AI/Multitask-Food-Portion-Estimation" },
    { group: "Vision, portion, Persian", name: "AlexGraikos/food_volume_estimation", href: "https://github.com/AlexGraikos/food_volume_estimation" },
    { group: "Vision, portion, Persian", name: "foodvision-bench/foodvision-bench", href: "https://github.com/foodvision-bench/foodvision-bench" },
    { group: "Vision, portion, Persian", name: "Ali-Pourgheisari/Iranian-nutrition-fact-scanner-and-analyzer", href: "https://github.com/Ali-Pourgheisari/Iranian-nutrition-fact-scanner-and-analyzer" },
    { group: "Vision, portion, Persian", name: "amirparsadd/figfit-food-db", href: "https://github.com/amirparsadd/figfit-food-db" },
    { group: "Fast-logging libraries", name: "mebjas/html5-qrcode", href: "https://github.com/mebjas/html5-qrcode" },
    { group: "Fast-logging libraries", name: "zxing-js/browser", href: "https://github.com/zxing-js/browser" },
    { group: "Fast-logging libraries", name: "Sec-ant/zxing-wasm", href: "https://github.com/Sec-ant/zxing-wasm" },
    { group: "Fast-logging libraries", name: "Sec-ant/barcode-detector", href: "https://github.com/Sec-ant/barcode-detector" },
    { group: "Fast-logging libraries", name: "openfoodfacts/openfoodfacts-js", href: "https://github.com/openfoodfacts/openfoodfacts-js" },
    { group: "Fast-logging libraries", name: "naptha/tesseract.js", href: "https://github.com/naptha/tesseract.js" },
    { group: "Fast-logging libraries", name: "PaddlePaddle/PaddleOCR", href: "https://github.com/PaddlePaddle/PaddleOCR" },
    { group: "Fast-logging libraries", name: "lucaong/minisearch", href: "https://github.com/lucaong/minisearch" },
    { group: "Fast-logging libraries", name: "electric-sql/pglite", href: "https://github.com/electric-sql/pglite" },
    { group: "Fast-logging libraries", name: "rhashimoto/wa-sqlite", href: "https://github.com/rhashimoto/wa-sqlite" }
  ],

  credits: [
    { name: "DuarteSantos8/openNutrition screenshots", href: "https://github.com/DuarteSantos8/openNutrition", note: "UI screenshots for research preview. App code is AGPL-3.0 — do not copy into a permissive Imperium repo." },
    { name: "LowCarbCheck/openplate screenshots", href: "https://github.com/LowCarbCheck/openplate", note: "MIT. Closest permissive web starter. Barcode and label OCR not described in README." },
    { name: "apoorvdarshan/fud-ai screenshots", href: "https://github.com/apoorvdarshan/fud-ai", note: "MIT. Native iOS/Android UX reference for photo, voice, barcode, and review-before-save." },
    { name: "Open Food Facts", href: "https://github.com/openfoodfacts/openfoodfacts-js", note: "Database is ODbL; contents DbCL; product images CC BY-SA. Attribute Open Food Facts." },
    { name: "USDA FoodData Central", href: "https://github.com/simonoppowa/OpenNutriTracker", note: "OpenNutriTracker describes USDA FoodData Central as CC0. API needs a data.gov key; keep the key off the PWA client." },
    { name: "amirparsadd/figfit-food-db", href: "https://github.com/amirparsadd/figfit-food-db", note: "ODbL-1.0 share-alike. Upstream Karafs / Zireh / Mankan provenance was not independently checked." },
    { name: "SparkyFitness, Bissbilanz, Acara Plate, FoodShot", href: "https://github.com/CodeWithCJ/SparkyFitness", note: "Non-commercial, PolyForm Noncommercial, O'Saasy, and BUSL-1.1. Not reusable open-source code." },
    { name: "cal_scanner and caloriemate", href: "https://github.com/junaidjamel/cal_scanner", note: "No license file. Not reusable." },
    { name: "Depth Anything V2 Base/Large/Giant", href: "https://github.com/DepthAnything/Depth-Anything-V2", note: "CC-BY-NC-4.0. Only the Small model is Apache-2.0." },
    { name: "Nutrition5k", href: "https://github.com/google-research-datasets/Nutrition5k", note: "No license file. README says Creative Commons V4.0 without naming BY, BY-SA, or CC0 in the excerpt reviewed." },
    { name: "Sister research portal", href: "https://github.com/AliNikkhah2001/IMPERIUM-Gym", note: "IMPERIUM-Gym covers workout trackers, exercise media, and muscle maps." }
  ]
};
