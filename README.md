# SustainStyle — Eco-Conscious Fashion Mobile App Prototype (FA-2)

**Student:** Dhwanan Bhatt (Student ID: `2505556`)
**Course:** CRS Artificial Intelligence — Critical and Creative Thinking
**Assessment:** Formative Assessment-2 (20 Marks) — *Eco-App in Action: Design. Build. Validate — The SustainStyle Prototype*
**Scenario organisation:** GreenLab Innovations Pvt. Ltd.

An interactive mobile-web prototype that turns the FA-1 storyboard into a working app: scan a clothing tag, see a garment-level Eco-Score, choose a greener swap (or skip the purchase), and build a habit loop with GreenPoints.

---

## Live links

| | URL |
| --- | --- |
| **Live Streamlit App** | https://sustainstyle-app.streamlit.app/ |
| **Live Web Mirror (GitHub Pages)** | https://dhwanan722.github.io/sustainstyle-app/ |
| **Repository** | https://github.com/DHWANAN722/sustainstyle-app |

Both live hosts serve the same `index.html` + `styles.css` + `app.js` experience. The Streamlit entry point (`app.py`) inlines those three files into a single document so every transition, animation, and `localStorage` feature works inside Streamlit Community Cloud. GitHub Pages serves the static files directly from branch `main`, path `/`.

---

## 1. What SustainStyle does (problem and solution)

### The problem, from FA-1 research

Fast fashion makes it hard for shoppers to act on good intentions at the moment of purchase. The FA-1 research report documented:

- Heavy environmental costs in textile production (water use, carbon, waste, and very low recycling rates).
- Persistent labour-ethics opacity — many major brands still do not disclose living-wage or wastewater data.
- An attitude–behaviour gap: people care about sustainability, yet few regularly buy sustainable clothes.
- Shopper friction: **greenwashing scepticism**, the perception that sustainable options are too expensive, and poor availability of better choices (including second-hand) in the aisle or checkout.
- A gap in existing apps (Good On You, Depop / Vinted, DoneGood): they are mostly brand-level or after-the-fact, with no garment-level barcode / care-tag scan at the point of decision, and little or no circular reward loop after the choice.

### The SustainStyle solution

SustainStyle is a point-of-decision companion. The product goal carried forward from FA-1 is to close that intention–action gap by delivering:

1. **Real-time, garment-level Eco-Scores** at the moment of choice (in-store or online).
2. **AI-suggested sustainable alternatives** filtered by style and budget — including second-hand and no-buy / repair options.
3. A **GreenPoints** system that rewards better choices, repair, resale, and, when appropriate, *not buying at all*.

The interactive prototype walks this as a six-screen journey, matching the FA-1 storyboard:

**Home & Scan → Tag Scanner → Eco-Score → AI Alternatives → Points Earned → Rewards & Impact**

The default profile is **Dhwanan Bhatt**, the starting demo balance matches the storyboard (**1,240 GreenPoints**, a **6-day eco streak**, **12,400 L** water saved, **18.2 kg** CO₂ avoided, **4** eco actions), and the hero garment is the storyboard’s **AeroDenim Slim Jeans (34/100, Grade D)**. All impact figures in the prototype are **illustrative** — they are not published life-cycle assessments of real SKUs.

---

## 2. Key features and screen-by-screen walkthrough

### 2.1 Home & Quick-Scan Launch (`home`)

Rendered by `htmlHome()` / `bindHome()`.

- Time-aware greeting via `greetingWord()` and `firstName()` (“Good morning / afternoon / evening, Dhwanan”).
- **Eco Streak** and live **GreenPoints** balance, with the current tier name from `tierOf()` (the demo starts in **Eco Explorer**).
- A prominent forest-green **Scan Clothing Tag** CTA, plus “or enter a barcode manually,” which opens `openBarcodeSheet()`.
- **Quick-try a garment** cards for every traffic-light state in one tap, driven by the `quickTry` flag on the catalogue:
  - Red — AeroDenim Slim Jeans, 34/100, Grade D
  - Yellow — Cotton-Poly Blend Hoodie, 56/100, Grade C
  - Green — Recycled Denim Jacket, 78/100, Grade B
- A dynamic **Recent scans** list (seeded with yesterday’s Organic Cotton Tee, 62/100). Tapping a row reopens its Eco-Score.
- A rotating **Daily eco-tip** from the `TIPS` array (`todayTip()` picks one by day-of-year).

### 2.2 Smart Barcode & Care-Tag Scanner (`scanner`)

Rendered by `htmlScanner()`, `setupScanner()`, `startScan()`, and `runScanAnimation()`.

Three tabs, stored in `scanTab`:

| Tab | What it does |
| --- | --- |
| **Barcode** | Optional live camera (`tryCamera()` / `getUserMedia` with `facingMode: "environment"`), a barcode lookup field (demo codes such as `8901000000341`), and a grid of all six demo garments. |
| **Care Tag OCR** | Same viewfinder, labelled as simulated OCR of fibre content. |
| **Upload Photo** | A real `<input type="file" accept="image/*">`. The photo is previewed in the viewfinder (`URL.createObjectURL`); “Scan uploaded tag” runs the same 1.2s animation and maps the file to a catalogue item. |

The viewfinder uses corner brackets, a `laserSweep` animation (1.2s), a fill bar (`fillBar`, 1.15s), and detection chips (“Barcode detected”, “OCR: …”). After the scan, `renderGarmentSheet()` identifies the garment; with `auto: true` (quick-try and demo taps) the app advances to Eco-Score after a short beat via `finishScan()`, which also appends a row to `state.scans` and `state.actions`.

If the device denies the camera, the illustrated clothing tag (AeroDenim by default) is the fallback — the prototype still works fully.

**Demo catalogue** (`GARMENTS` in `app.js`):

| ID | Garment | Brand | Price | Score / Grade | Band | Barcode |
| --- | --- | --- | ---: | --- | --- | --- |
| `aerodenim` | AeroDenim Slim Jeans | Brand X | Rs 1,799 | 34 / D | Red | `8901000000341` |
| `poly-tee` | Virgin Polyester Tee | TrendWear | Rs 499 | 34 / D | Red | `8901000000342` |
| `blend-hoodie` | Cotton-Poly Blend Hoodie | UrbanLayer | Rs 1,299 | 56 / C | Yellow | `8901000000563` |
| `recycled-jacket` | Recycled Denim Jacket | ReThread | Rs 2,499 | 78 / B | Green | `8901000000784` |
| `hemp-overshirt` | GOTS Organic Hemp Overshirt | Grove | Rs 2,199 | 91 / A | Green | `8901000000915` |
| `nylon-puffer` | Fast-Fashion Nylon Puffer | FrostFactory | Rs 1,899 | 28 / F | Red | `8901000000286` |

### 2.3 Real-time Eco-Impact Score (`score`)

Rendered by `htmlScore()`, animated by `animateScore()`.

- Animated circular SVG gauge (`#scoreArc`): radius `RING_R = 70`, circumference `RING_C = 2πr`. `stroke-dashoffset` tweens from a full hidden ring to `RING_C - (score / 100) * RING_C`. The centre number counts up with `countTo()`.
- Letter grade from `gradeFor()`: A ≥ 85, B ≥ 70, C ≥ 55, D ≥ 30, otherwise F.
- Traffic-light colour from `band()`: **Green 75–100**, **Yellow 45–74**, **Red 0–44**, painted with `bandColor()` / `bandSoft()` (`#15803D`, `#B45309`, `#B91C1C`).
- Four expandable breakdown bars — Water Footprint, Carbon Emissions, Material Sustainability, Labour Ethics. Tapping a row opens a plain-English `metricWhy` explanation.
- A “Why this score?” card, plus red-flag bullets when the garment has them.
- Primary CTA: **Find Greener Alternatives →**
- **Skip Fast Fashion (+100 pts)** — `commitAction("skip")`
- **Save / Bookmark** — `toggleSave()`, persisted in `state.saved`
- **Share Eco-Score** — `openShareModal("score")`

### 2.4 AI-suggested sustainable alternatives & Style Swap (`alternatives`)

Rendered by `htmlAlternatives()`, `altCard()`, and `filteredAlts()`.

- Context-aware swaps from `ALTERNATIVES[garmentId]` (for AeroDenim, the storyboard pair is AeroDenim Slim — 2nd-hand at 86/100, Rs 899, and Grove Organic Slim Jean at 78/100, Rs 1,499).
- A **Best match** banner with the Eco-Score jump (AeroDenim 34 → 86 is **+52 pts**).
- Filter pills: `All`, `Organic`, `Recycled`, `Secondhand`, `Budget Friendly` (`altFilter`). Profile preferences can re-sort the list (`budgetFirst`, `localSecondhand`).
- Each card shows price, tags, score/grade, and two actions: **Compare** (`openCompare()`, a side-by-side sheet) and **Choose Eco Swap (+150 pts)** (`commitAction("swap", alt)`). Repair-type rows use **Keep & repair (+80 pts)**.
- **Style Swap** (`STYLE_SWAPS`) suggests three outfit-pairing pieces for the scanned category (jeans, tee, hoodie, jacket, shirt, puffer).
- A **Local repair + restyle** card offers a no-buy path for +80 pts (`commitAction("repair")`).

### 2.5 Action confirmation & GreenPoints earned (`points`)

Rendered by `htmlPoints()`, `animateCounters()`, and `launchConfetti()`.

- Celebratory “Action logged” screen with a pop-in checkmark (`popIn`).
- `+100`, `+80`, or `+150` GreenPoints, counted up in `#ptsCount`.
- Estimated avoided impact (illustrative): water in litres and CO₂ in kg, also tweened.
- Canvas confetti (90 particles in the FA-1 forest / mint / gold palette, ~2.2 seconds) drawn on `#confettiCanvas`.
- Streak banner: after a 7-day streak, “7-day Eco Streak unlocked”; otherwise the current streak length.
- **Share My Impact Card** and **View Rewards Dashboard**.

Point rules in `commitAction()`:

| Action | Points | Typical savings source |
| --- | ---: | --- |
| Choose Eco Swap | +150 | The alternative’s `savings.waterL` / `savings.co2kg` |
| Skip Fast Fashion | +100 | 70% of the scanned garment’s `impact` |
| Repair / restyle / no-buy | +80 | Alternative savings, or 80% of the garment’s `impact` |

`bumpStreak()` increments the streak once per calendar day and resets it if a day was missed.

### 2.6 GreenPoints rewards & personal impact dashboard (`rewards`)

Rendered by `htmlRewards()`, with tabs in `dashTab`.

- Cumulative **Water** (`state.waterSaved`), **Carbon** (`state.co2Saved`), and **Actions** (`state.ecoActions`).
- Animated **tier progress bar** (`animateTier()`, `#tierFill`):

  `Seedling` (0) → `Eco Explorer` (800) → `Green Champion` (2,000) → `Planet Guardian` (3,500)

  The demo starts at 1,240 / 2,000, in Eco Explorer.
- **Redeem** tab — three real redemptions from `REWARDS`. Confirming calls `redeemReward()`, deducts `state.points`, persists the voucher in `state.redeemed`, and reveals a code of the form `SS-VOUC-XXXX` / `SS-TREE-XXXX` / `SS-REPA-XXXX` (`"SS-" + r.id.slice(0, 4).toUpperCase() + "-" + random`).
  - 15% off a certified eco brand — 800 pts (`voucher15`)
  - Plant a tree — 200 pts (`tree`)
  - Garment repair credit — 500 pts (`repair`)
- **Badges** tab — eight unlockable achievements from `achievements()`: First Scan, Week Streak, Eco Swapper, Skip Hero, Water Guardian (5,000 L), Reward Redeemer, Closet Curator (3 saved items), Planet Voice (shared an impact card).
- **Community** tab — a leaderboard that inserts the signed-in user (`firstName() + " (you)"`) into `BOARD_BASE` (Meera K., Arjun P., Sofia R., Kabir N., Elena V.) and sorts by points.
- A **Recent eco-actions** log from `state.actions`.

### 2.7 Additional enhancements

**Profile & wardrobe (`profile`)** — `htmlProfile()` / `bindProfile()`. Editable display name (defaults to Dhwanan Bhatt), initials avatar, and three preference toggles persisted under `state.preferences`:

- `vegan` — Prioritise vegan
- `budgetFirst` — Budget-first (sorts alternatives by price)
- `localSecondhand` — Local / secondhand (surfaces pre-loved options first; **on** by default)

Also includes the Saved Alternatives list (`state.saved`) and full scan history (`state.scans`).

**Social sharing modal** — `openShareModal(kind)` and `drawShareCard(kind)`. Builds a 900×1140 HTML5 Canvas PNG (forest-to-sage gradient, score or GreenPoints headline, water / CO₂ tiles) and downloads `sustainstyle-impact.png`. A **Copy text** button writes a ready-to-post summary (`navigator.clipboard`, with `fallbackCopy()` as backup). Downloading sets `state.sharedOnce`, which unlocks the Planet Voice badge.

**Stage 7 usability feedback drawer** — `openFeedback()` / `exportFeedback()`. See [Section 7](#7-stage-7-usability-testing-guide).

**Persistence & Reset Demo** — all of the above is written to `localStorage` under the key `sustainstyle-fa2-v1`. The desktop **Reset Demo** button (and the mobile prototype-tools menu) calls `confirmReset()` → `resetState()`, which removes that key and restores the FA-1 starting balance.

**Prototype toolbar** (desktop; hidden below 520px). Jump the six FA-1 screens (`FLOW` / `jumpTo()`), toggle **Fullscreen** (`body.fullscreen`, which drops the phone bezel), open Feedback, or Reset Demo. On a phone, the same tools sit behind the `…` button (`#btnMobileMore`). Deep links such as `?screen=score` are also supported from `boot()`.

**Persistent tab bar:** Home, Scan, Rewards, Profile. Journey screens (score, alternatives, points) keep the Home tab highlighted.

---

## 3. Design system and UX decisions (FA-1 → FA-2 continuity)

The visual language is taken directly from the FA-1 storyboard blueprint (`blueprint.html` / storyboard PDF). No new palette or type family was invented for FA-2.

### Colour tokens (`:root` in `styles.css`)

| Token | Hex | Role |
| --- | --- | --- |
| `--forest` | `#1B4332` | Primary brand, toolbar, primary buttons, phone bezel |
| `--sage` | `#2D6A4F` | Secondary brand, tab active, accents |
| `--leaf` | `#40916C` | Mid green, icons |
| `--mint` / `--mint2` / `--mint3` | `#EDF6F0` / `#D8F3DC` / `#95D5B2` | Surfaces and on-dark labels |
| `--paper` / `--white` / `--ink` / `--slate` | `#F8FAFC` / `#FFFFFF` / `#111827` / `#1F2937` | App background and text |
| `--green` / `--greensoft` | `#15803D` / `#F0FDF4` | Traffic-light green |
| `--amber` / `--ambersoft` | `#B45309` / `#FEF3C7` | Traffic-light yellow / streak banner |
| `--red` / `--redsoft` | `#B91C1C` / `#FEE2E2` | Traffic-light red / red flags |
| `--gold` / `--goldsoft` / `--goldhi` | `#C4A35A` / `#F8F1DE` / `#FFE8A3` | Tier bar and highlight chips |

Traffic-light thresholds (function `band(score)`): **Green 75–100**, **Yellow 45–74**, **Red 0–44**.

### Typography

- **Display / headings / large numerals:** `Fraunces`, with fallbacks `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif` (`--font-display`).
- **UI / body:** `DM Sans`, with fallbacks `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` (`--font-body`).
- Loaded in `index.html` from Google Fonts (variable Fraunces `opsz,wght` 500–800, DM Sans 400–700 italic 400).

### Responsive shell

- Desktop (wider than 520px): the app sits in a centred phone frame (`--phone-w: 390px`, `--phone-h: 844px`) with a realistic status bar (`#clock` updates every 15 seconds via `tickClock()`), notch, and side-button details. An outer forest toolbar stays outside the device.
- Mobile (`@media (max-width: 520px)`): the bezel, notch, and desktop toolbar are removed; `.phone` fills `100dvh` edge-to-edge like a native app. Prototype tools move to `#mobileTools`.
- Streamlit: `body.embedded` lets the frame sit inside the iframe.

### Transitions and micro-interactions

Defined in `styles.css`, driven by `navigate(to, dir)`:

| Class / keyframe | Behaviour |
| --- | --- |
| `enter-left` / `slideInLeft` | Forward navigation (0.38s, cubic-bezier `.22,.8,.28,1`) |
| `enter-right` / `slideInRight` | Back navigation |
| `leave-left` / `leave-right` | Outgoing view; removed after 380ms |
| `no-anim` | First paint (and deep links) skip the slide so the first screen is not clipped |
| `laserSweep` / `fillBar` / `chipIn` | 1.2s scanner laser, progress bar, detection chips |
| SVG `stroke-dashoffset` + bar `width` | Eco-Score ring and metric bars (1s ease) |
| `popIn`, `countTo()`, `launchConfetti()` | Points-earned celebration |
| `fadeUp` / `fadeScale` | Bottom sheets and centred modals (`openSheet()`) |
| Toasts | Forest-green `#toastWrap` notifications |

---

## 4. How it was built (architecture and file-by-file walkthrough)

The prototype is a static front-end (one HTML page, one stylesheet, one vanilla JavaScript file) plus a thin Streamlit wrapper so the same app can run on Streamlit Community Cloud *and* GitHub Pages without a backend. All “smart” behaviour — scoring, alternatives, rewards, feedback — is simulated in the browser and persisted with `localStorage`.

### Repository file tree

```text
sustainstyle-app/
├── index.html          # Semantic shell: toolbar, phone frame, tab bar, modal host
├── styles.css          # FA-1 design tokens, layout, transitions, keyframes
├── app.js              # Catalogue, state, navigation, every screen and modal
├── app.py              # Streamlit Community Cloud entry point (inlines the three files)
├── requirements.txt    # streamlit>=1.32.0
├── README.md           # This document
├── .gitignore          # __pycache__, .streamlit, venv, logs
└── .nojekyll           # Ensures GitHub Pages serves the site as a plain static app
```

### 4.1 `app.py` — Streamlit host

`app.py` is not a second implementation of the UI. It is a 73-line wrapper that embeds the real web app inside Streamlit.

1. `DIR = Path(__file__).resolve().parent` locates the repo root, so the app works no matter where Streamlit is launched from.
2. `st.set_page_config(page_title="SustainStyle — Eco-Fashion Prototype", page_icon="🌿", layout="wide", initial_sidebar_state="collapsed")` sets the browser tab and a wide, sidebar-collapsed layout.
3. An `st.markdown(..., unsafe_allow_html=True)` block hides Streamlit chrome (`#MainMenu`, `header`, `footer`, and the `stHeader` / `stToolbar` / `stDecoration` / `stStatusWidget` test IDs), zeroes `.block-container` padding, and paints the page mint (`#EDF6F0`) so the iframe does not sit on Streamlit’s default white frame.
4. `_inline_app_html()` reads `index.html`, `styles.css`, and `app.js` as UTF-8 text. If the JavaScript ever contained a literal `</script>`, it is escaped to `<\/script>` so the inlined tag cannot break early. The function then replaces:
   - `<link rel="stylesheet" href="styles.css" />` (and the no-slash variant) with a `<style>` block containing the CSS
   - `<script src="app.js"></script>` with a `<script>` block containing the JS
   - `<body>` with `<body class="embedded">` so Streamlit-specific CSS in `styles.css` can relax the frame
5. `streamlit.components.v1.html(_inline_app_html(), height=920, scrolling=True)` mounts that single document in an iframe. Because CSS and JS travel *inside* the HTML, Streamlit does not have to serve `styles.css` or `app.js` as static files — every animation and `localStorage` write behaves the same as on GitHub Pages.

### 4.2 `index.html` — semantic shell

The HTML does not contain the six screens as static pages. It is a chrome shell; `app.js` injects each view into `#screenStack`.

- `<head>` sets `theme-color` to `#1B4332`, a short meta description, Google Fonts preconnects, `styles.css`, and an inline SVG leaf favicon.
- **Desktop toolbar** (`#desktopToolbar`): brand lock-up, `#tbFlow` (filled by `renderToolbar()` with the six `FLOW` steps), and actions `#btnFullscreen`, `#btnFeedback`, `#btnReset`.
- **Phone frame** (`#phone` → `#phoneScreen`): notch, live `#clock` status bar, `#mobileTools` / `#btnMobileMore`, the scrolling `#screenStack`, and the four-tab `#tabbar` (`data-tab="home|scanner|rewards|profile"`).
- Overlay hosts that stay *inside* the phone so they feel native: `#toastWrap`, `#modalRoot`, and `#confettiCanvas`.
- `app.js` is loaded at the bottom of `<body>`.

### 4.3 `styles.css` — design system and motion

About 1,007 lines, organised as:

1. **`:root` custom properties** — the full token set listed in Section 3, plus `--phone-w`, `--phone-h`, `--safe-top: 44px`, and `--tabbar-h: 68px`.
2. **Desktop chrome and phone frame** — toolbar, 48px rounded bezel, notch, fullscreen overrides (`body.fullscreen`).
3. **Status bar and tab bar** — fixed to the screen; only `#screenStack` scrolls.
4. **View stack and directional slides** — absolutely positioned `.view` panes and the `slideIn*` / `slideOut*` / `no-anim` rules above.
5. **Component styles** for every screen: `.scan-cta`, `.quick-card`, `.viewfinder` and `.laser`, `.score-ring-wrap`, `.metric`, `.filter-pill`, `.alt-card`, `.style-swap`, `.celebrate`, `.tier-card`, `.redeem-btn`, `.toggle`, `.sheet`, `.toast`.
6. **Responsive rule** `@media (max-width: 520px)` and the `.embedded` tweaks for Streamlit.

Scanner motion worth calling out: `.viewfinder.scanning .laser` runs `laserSweep 1.2s ease-in-out forwards`; the progress bar runs `fillBar 1.15s`; detected chips run `chipIn`. The Eco-Score ring is a CSS `stroke-dashoffset` transition (1s, same easing as the slides). Modal sheets use `fadeUp` (bottom sheet) or `fadeScale` (centred dialogs, `.modal-root.center`).

### 4.4 `app.js` — application logic

A single IIFE (`(function () { "use strict"; ... })();`) so nothing leaks onto `window`. Rough map:

**Data model (top of the file)**

- `STORAGE_KEY = "sustainstyle-fa2-v1"`
- `GARMENTS` — the six demo items, each with `metrics`, `metricWhy`, `flags`, `why`, `impact`, `category`, and `barcode`
- `ALTERNATIVES` — two (or more) swaps keyed by garment id, with `filters`, `savings`, and optional `best` / `isRepair`
- `STYLE_SWAPS` — three pairing suggestions per category
- `REWARDS`, `TIPS`, `TIERS`, `FLOW`, `BOARD_BASE`

**State**

`state` is created by `loadState()` (JSON from `localStorage`, missing keys filled from `defaultState()`). Session-only variables sit beside it: `current`, `animating`, `selected`, `chosenAlt`, `lastAction`, `scanTab`, `altFilter`, `dashTab`, `uploadedUrl`, `cameraStream`, `confettiTimer`.

Persisted keys in `defaultState()` / `saveState()`:

`userName`, `fullName`, `points`, `streak`, `lastStreakDate`, `waterSaved`, `co2Saved`, `ecoActions`, `scans`, `saved`, `redeemed`, `actions`, `feedback`, `preferences` (`vegan`, `budgetFirst`, `localSecondhand`). Downloading a share card also sets `sharedOnce`.

**Navigation**

`navigate(to, dir)` is the screen controller. It stops the camera and confetti when leaving those screens, builds a new `.view` with `htmlFor(to)`, binds events with `bindView()`, plays a forward or back slide (or `no-anim` on first paint), and calls `afterRender()` so score rings, tier bars, counters, confetti, or the scanner can start. `jumpTo()` is used by the toolbar; if you jump to score / alternatives / points with no garment selected, it loads AeroDenim so an evaluator can walk the storyboard cold.

**Screen renderers** are paired: `htmlHome`+`bindHome`, `htmlScanner`+`bindScanner`+`setupScanner`, `htmlScore`+`bindScore`, `htmlAlternatives`+`bindAlternatives`, `htmlPoints`+`bindPoints`, `htmlRewards`+`bindRewards`, `htmlProfile`+`bindProfile`.

**Scanner flow:** `startScan` → `runScanAnimation` (1,200 ms) → `renderGarmentSheet` → `finishScan` → `navigate("score")`. `tryCamera()` / `stopCamera()` manage the media stream. Unknown barcodes are hashed onto a catalogue item so the demo never dead-ends.

**Scoring helpers:** `gradeFor`, `band`, `bandColor`, `bandSoft`, `animateScore`, `countTo`.

**Rewards loop:** `commitAction` updates points, water, CO₂, actions, and streak, then `saveState()` and `navigate("points")`. `redeemReward` confirms, deducts points, and stores a voucher code. `achievements()` is derived from current state (it is not a hard-coded unlocked list).

**Share and feedback:** `drawShareCard` paints a 900×1140 canvas (`wrapText`, `roundRect`) and returns a PNG data URL. `openFeedback` writes answers into `state.feedback`; `exportFeedback` downloads `SustainStyle_FA2_Testing_Log.txt`.

**Chrome:** `bindChrome()` wires Fullscreen, Feedback, Reset, the tab bar, and the mobile tools sheet. `boot()` starts the clock, binds chrome, honours `?screen=`, and navigates to the first view. The IIFE starts `boot` on `DOMContentLoaded` (or immediately if the document is already ready).

User-facing strings go through `esc()` before they are inserted into HTML.

### 4.5 `requirements.txt`

A single pinned floor, so Streamlit Community Cloud has a minimal, predictable environment:

```text
streamlit>=1.32.0
```

There are no other Python dependencies. The app itself is HTML, CSS, and JavaScript.

---

## 5. How to run locally and how it is deployed

### Run as a Streamlit app (same path as Community Cloud)

```bash
git clone https://github.com/DHWANAN722/sustainstyle-app.git
cd sustainstyle-app
pip install -r requirements.txt
streamlit run app.py
```

Streamlit will open a local URL (typically `http://localhost:8501`). The wrapper hides its own header/footer and shows the phone-framed app at height 920.

### Run as a static web app (same path as GitHub Pages)

```bash
cd sustainstyle-app
python3 -m http.server 8503
```

Then open http://localhost:8503/. You can also open `index.html` directly in a browser; a local server is preferred so the camera permission and ES-free module-free file loads behave as they do in production.

Optional deep links for evaluators, handled in `boot()`: `?screen=home`, `?screen=scanner`, `?screen=score`, `?screen=alternatives`, `?screen=points`, `?screen=rewards`, or `?screen=profile`.

### Deployment

| Host | What is deployed | How |
| --- | --- | --- |
| **Streamlit Community Cloud** | https://sustainstyle-app.streamlit.app/ | Connected to `DHWANAN722/sustainstyle-app`, branch **`main`**, entry file **`app.py`**. Streamlit installs `requirements.txt` and runs `streamlit run app.py`. |
| **GitHub Pages** | https://dhwanan722.github.io/sustainstyle-app/ | Source is branch **`main`**, path **`/`**. `index.html` is the site root; `.nojekyll` tells Pages not to process the tree with Jekyll. |

The two deployments stay in sync because they share the same commit of `index.html`, `styles.css`, and `app.js`. Updating the UI is one commit to `main`.

---

## 6. Stage 7 usability testing guide

FA-2 asks for feedback from at least 2–3 classmates, friends, or a teacher, using three questions: *Was anything confusing?*, *What would you improve?*, and *Was the purpose of each screen clear?* The prototype includes a helper so testers can answer those questions inside the app, and so the log can be exported into the Testing Log for the written submission.

**For a tester**

1. Open the [live Streamlit app](https://sustainstyle-app.streamlit.app/) or the [GitHub Pages mirror](https://dhwanan722.github.io/sustainstyle-app/).
2. Walk the six-screen journey. The fastest path: tap a **Quick-try** card on Home (try one Red, one Yellow, and one Green if you can), wait for the 1.2s scan, read the Eco-Score (open a metric bar), choose an eco swap or skip, then open Rewards and Profile.
3. Open the feedback drawer:
   - **Desktop:** click **Feedback** in the top toolbar.
   - **Phone:** tap the `…` button in the top-right, then **Stage 7 · Usability feedback**.
   - **Profile tab:** the same drawer is linked at the bottom of the profile screen.
4. Optionally add a name and a role (Classmate, Teacher, Friend, or Other).
5. Answer the three questions. At least one answer is required. Submit. The entry is saved on *this device* under `state.feedback` (still inside `sustainstyle-fa2-v1`).

**For the student (exporting the Testing Log)**

1. After two or three testers have submitted (they can use the same browser, or you can collect exports), open the drawer again.
2. Click **Export log**. The browser downloads `SustainStyle_FA2_Testing_Log.txt`, headed “SustainStyle FA-2 Usability Testing Log” and “Student: Dhwanan Bhatt  2505556”, with each entry’s name, role, timestamp, and the three answers.
3. Paste or attach that log in the FA-2 UX / testing document, then implement and document at least two refinements as the brief requires.

Reset Demo clears feedback along with points and history, so export the log before a reset if you still need it.

---

## Author

Dhwanan Bhatt · Student ID `2505556` · CRS Artificial Intelligence — Critical and Creative Thinking · GreenLab Innovations Pvt. Ltd. (assignment scenario).

Impact numbers, garment scores, and avoided-water / CO₂ figures in this prototype are illustrative screen values aligned with the FA-1 storyboard. They are not published life-cycle assessments of real SKUs.
