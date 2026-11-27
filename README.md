# SustainStyle — Eco-Conscious Fashion Prototype (FA-2)

Interactive mobile web app prototype for **Dhwanan Bhatt** (Student ID `2505556`), CRS Artificial Intelligence — Critical and Creative Thinking.

**Assignment:** Eco-App in Action: Design. Build. Validate — The SustainStyle Prototype (Formative Assessment-2).

The visual language, typography, colour palette, and six-screen journey are taken directly from the FA-1 storyboard blueprint (Fraunces + DM Sans; forest `#1B4332`, sage `#2D6A4F`, mint `#EDF6F0`; traffic-light Eco-Scores).

## Live links

- **GitHub Pages:** https://dhwanan722.github.io/sustainstyle-app/
- **Repository:** https://github.com/DHWANAN722/sustainstyle-app
- **Streamlit Community Cloud:** deploy this repo from branch `main`, entry file `app.py`.

## Run locally

### Static app (GitHub Pages / any static host)

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8503
# then visit http://localhost:8503/
```

### Streamlit

```bash
pip install -r requirements.txt
streamlit run app.py
```

`app.py` hides Streamlit’s default chrome and embeds the full HTML/CSS/JS app (styles and script inlined) so transitions, the scanner laser, the Eco-Score gauge, confetti, Style Swap, and `localStorage` state work the same way as the static site.

## Screens & features

1. **Home & Quick-Scan Launch** — greeting, eco-streak, live GreenPoints, “Scan Clothing Tag” CTA, Red / Yellow / Green quick-try cards, recent scans, daily eco-tip.
2. **Smart Barcode & Care-Tag Scanner** — camera viewfinder with Barcode, Care Tag OCR, and Upload Photo tabs (real file preview + simulated scan), six demo garments, 1.2s laser / OCR animation.
3. **Real-Time Eco-Impact Score** — animated SVG ring, traffic-light grade (Green 75–100, Yellow 45–74, Red 0–44), expandable metric bars, red flags, “Why this score?”, greener alternatives, skip (+100 pts), save, share.
4. **AI-Suggested Sustainable Alternatives & Style Swap** — filter pills, score-jump badge, price comparison, compare modal, “Choose Eco Swap (+150 pts)”, outfit pairing, local repair / no-buy option.
5. **Action Confirmation & GreenPoints Earned** — confetti, animated counters, water / CO₂ saved, streak update, shareable impact card.
6. **GreenPoints Rewards & Impact Dashboard** — cumulative impact, animated tier bar (Seedling → Eco Explorer → Green Champion → Planet Guardian), badges, redeemable rewards (points deduct and persist, voucher code revealed), eco-actions log, community leaderboard.
7. **Profile & Wardrobe** — editable profile (defaults to Dhwanan Bhatt), preference toggles, saved items, full scan history.
8. **Social sharing** — HTML5 Canvas PNG download + copyable summary text.
9. **Stage 7 usability helper** — testers answer the three FA-2 questions and export a testing log.

All demo state persists in `localStorage`. Use **Reset Demo** in the desktop toolbar (or the mobile prototype-tools menu) to restore the FA-1 starting balance (1,240 GreenPoints, 6-day streak).

## Design tokens (from FA-1)

| Token | Value |
| --- | --- |
| Forest | `#1B4332` |
| Sage | `#2D6A4F` |
| Leaf | `#40916C` |
| Mint | `#EDF6F0` / `#D8F3DC` |
| Display type | Fraunces |
| Body type | DM Sans |

On viewports wider than 520px the app sits in a centred phone frame, with a toolbar to jump the six-screen flow, toggle fullscreen, reset demo data, or open the feedback drawer. Below 520px it goes edge-to-edge like a native app.

Impact figures and garment scores in this prototype are **illustrative**, matching the FA-1 storyboard, and are not published life-cycle assessments of real SKUs.

## Author

Dhwanan Bhatt · 2505556 · GreenLab Innovations Pvt. Ltd. (assignment scenario).
