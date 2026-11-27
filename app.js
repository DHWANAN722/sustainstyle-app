/* SustainStyle FA-2 prototype — interactive app logic */
(function () {
  "use strict";

  var STORAGE_KEY = "sustainstyle-fa2-v1";
  var RING_R = 70;
  var RING_C = 2 * Math.PI * RING_R;

  var GARMENTS = [
    {
      id: "aerodenim",
      name: "AeroDenim Slim Jeans",
      brand: "Brand X",
      price: 1799,
      material: "100% Conventional Cotton",
      care: "Machine wash 30° · ML",
      sku: "SLIM JEANS · 32/32",
      score: 34,
      metrics: { water: 22, carbon: 31, materials: 28, labour: 48 },
      metricWhy: {
        water: "Conventional cotton is one of the thirstiest fibres in fashion — a single pair can require thousands of litres of irrigation water.",
        carbon: "Dyeing, finishing and long-distance shipping add a mid-to-high carbon load for a basic wardrobe staple.",
        materials: "Virgin conventional cotton, no recycled content, and no organic or regenerative certification.",
        labour: "Brand X does not disclose living-wage data or wastewater test results for this line."
      },
      flags: [
        "Conventional cotton — high irrigation demand",
        "Living-wage data not disclosed by brand",
        "No published wastewater test results"
      ],
      why: "This pair scores low because the fibre is water-intensive conventional cotton, the brand publishes almost no supply-chain data, and there is no recycled or organic content to offset the impact.",
      impact: { waterL: 8200, co2kg: 9.6 },
      category: "jeans",
      barcode: "8901000000341",
      quickTry: "red"
    },
    {
      id: "poly-tee",
      name: "Virgin Polyester Tee",
      brand: "TrendWear",
      price: 499,
      material: "100% Virgin Polyester",
      care: "Wash cold · Do not tumble dry",
      sku: "FF TEE · M",
      score: 34,
      metrics: { water: 40, carbon: 22, materials: 18, labour: 38 },
      metricWhy: {
        water: "Polyester uses less irrigation water than cotton, but dyeing and finishing still pollute local waterways.",
        carbon: "Virgin polyester is made from fossil fuels, so the carbon cost of the fibre itself is high.",
        materials: "100% virgin fossil-derived polyester — sheds microplastics and has no recycled content.",
        labour: "TrendWear ranks poorly on living-wage and factory-safety disclosure."
      },
      flags: [
        "Fossil-derived virgin polyester",
        "Sheds microplastics in every wash",
        "Brand does not disclose living-wage data"
      ],
      why: "A low Grade D because the fibre is brand-new virgin polyester (fossil-based, microplastic-shedding) and the brand publishes almost no labour or wastewater data.",
      impact: { waterL: 2500, co2kg: 7.4 },
      category: "tee",
      barcode: "8901000000342"
    },
    {
      id: "blend-hoodie",
      name: "Cotton-Poly Blend Hoodie",
      brand: "UrbanLayer",
      price: 1299,
      material: "60% Cotton / 40% Polyester",
      care: "Machine wash 30°",
      sku: "HOODIE · L",
      score: 56,
      metrics: { water: 48, carbon: 52, materials: 54, labour: 62 },
      metricWhy: {
        water: "A cotton-rich blend still needs substantial irrigation, though less than a 100% conventional cotton fleece.",
        carbon: "Mid-range emissions from mixed fibre production and typical overseas cut-make-trim.",
        materials: "A conventional blend — not organic, not recycled, and harder to recycle at end of life.",
        labour: "UrbanLayer publishes a partial supplier list but no living-wage evidence."
      },
      flags: [
        "Mixed fibres are difficult to recycle",
        "No organic or recycled content",
        "Only partial supplier disclosure"
      ],
      why: "A mid Grade C: better labour disclosure than fast-fashion basics, but conventional mixed fibres keep material and water scores stuck in the middle.",
      impact: { waterL: 5400, co2kg: 8.1 },
      category: "hoodie",
      barcode: "8901000000563",
      quickTry: "yellow"
    },
    {
      id: "recycled-jacket",
      name: "Recycled Denim Jacket",
      brand: "ReThread",
      price: 2499,
      material: "78% Recycled Denim, 22% Organic Cotton",
      care: "Wash cold, hang dry",
      sku: "JACKET · M",
      score: 78,
      metrics: { water: 80, carbon: 74, materials: 86, labour: 72 },
      metricWhy: {
        water: "Recycled denim avoids most of the irrigation burden of virgin cotton.",
        carbon: "Reusing existing fibre cuts the emissions of growing and spinning new cotton.",
        materials: "High recycled content plus a share of GOTS organic cotton — a strong materials story.",
        labour: "ReThread publishes factory lists and annually audited wage progress, though living wage is not yet fully met."
      },
      flags: [],
      why: "A solid Grade B: high recycled content pulls water and materials up, and the brand is transparent about the labour progress it still needs to make.",
      impact: { waterL: 2100, co2kg: 4.2 },
      category: "jacket",
      barcode: "8901000000784",
      quickTry: "green"
    },
    {
      id: "hemp-overshirt",
      name: "GOTS Organic Hemp Overshirt",
      brand: "Grove",
      price: 2199,
      material: "55% GOTS Organic Hemp / 45% GOTS Organic Cotton",
      care: "Wash cold, line dry",
      sku: "OVERSHIRT · M",
      score: 91,
      metrics: { water: 94, carbon: 88, materials: 96, labour: 86 },
      metricWhy: {
        water: "Hemp and organic cotton grown without flood irrigation use a fraction of the water of conventional cotton.",
        carbon: "Low-input organic farming and regional dyeing keep the carbon footprint modest.",
        materials: "GOTS-certified organic hemp and cotton — renewable, durable, and designed to last.",
        labour: "Grove is a certified living-wage licensee and publishes wastewater test results."
      },
      flags: [],
      why: "A high Grade A because the fibres are GOTS organic, hemp is naturally low-water, and Grove publishes living-wage and wastewater data.",
      impact: { waterL: 900, co2kg: 2.1 },
      category: "shirt",
      barcode: "8901000000915"
    },
    {
      id: "nylon-puffer",
      name: "Fast-Fashion Nylon Puffer",
      brand: "FrostFactory",
      price: 1899,
      material: "100% Virgin Nylon, polyester fill",
      care: "Wipe clean · Do not machine wash",
      sku: "PUFFER · L",
      score: 28,
      metrics: { water: 36, carbon: 16, materials: 14, labour: 32 },
      metricWhy: {
        water: "Nylon production is less irrigation-heavy than cotton, but finishing chemicals often reach waterways untreated.",
        carbon: "Virgin nylon and polyester fill are energy-intensive fossil fibres — this is the weakest metric.",
        materials: "Brand-new virgin synthetics with no recycled fill, plus a short expected lifespan.",
        labour: "FrostFactory discloses almost none of its cut-make-trim supply chain."
      },
      flags: [
        "Virgin nylon + polyester fill (fossil-derived)",
        "Very high carbon intensity for a seasonal piece",
        "No living-wage or wastewater disclosure"
      ],
      why: "A Grade F: fossil-derived virgin nylon, a high carbon footprint, and almost no labour or wastewater transparency — a high-impact seasonal buy.",
      impact: { waterL: 3100, co2kg: 18.4 },
      category: "puffer",
      barcode: "8901000000286"
    }
  ];

  var ALTERNATIVES = {
    aerodenim: [
      { id: "aero-2nd", name: "AeroDenim Slim — 2nd-hand", brand: "Relove Marketplace", price: 899, score: 86, detail: "Size 32, very good condition", tags: ["Second-hand", "Recycled"], filters: ["secondhand", "recycled", "budget"], blurb: "Extends garment life — no new production.", savings: { waterL: 3200, co2kg: 4.8 }, best: true },
      { id: "grove-jean", name: "Grove Organic Slim Jean", brand: "Grove", price: 1499, score: 78, detail: "GOTS organic cotton", tags: ["Organic", "New · mid-impact"], filters: ["organic"], blurb: "Lower irrigation and certified labour standards.", savings: { waterL: 2400, co2kg: 3.1 } }
    ],
    "poly-tee": [
      { id: "hemp-tee", name: "Grove Organic Hemp Tee", brand: "Grove", price: 1290, score: 90, detail: "GOTS organic hemp-cotton", tags: ["Organic", "Vegan"], filters: ["organic"], blurb: "A plant-based fibre that lasts, with full GOTS certification.", savings: { waterL: 1600, co2kg: 5.2 }, best: true },
      { id: "thrift-tee", name: "Pre-loved Cotton Tee", brand: "Wardrobe Exchange", price: 250, score: 88, detail: "Gently worn, size M", tags: ["Second-hand", "Budget friendly"], filters: ["secondhand", "budget"], blurb: "The lowest-impact tee is the one already in circulation.", savings: { waterL: 2000, co2kg: 6.0 } }
    ],
    "blend-hoodie": [
      { id: "recycled-hoodie", name: "ReThread Recycled Fleece", brand: "ReThread", price: 2199, score: 82, detail: "62% recycled cotton fleece", tags: ["Recycled"], filters: ["recycled"], blurb: "Same silhouette, far less virgin fibre.", savings: { waterL: 2800, co2kg: 3.8 }, best: true },
      { id: "2nd-hoodie", name: "Second-hand Studio Hoodie", brand: "Relove Marketplace", price: 699, score: 84, detail: "Very good condition, size L", tags: ["Second-hand", "Budget friendly"], filters: ["secondhand", "budget"], blurb: "A pre-loved layer with years of wear left.", savings: { waterL: 3100, co2kg: 4.4 } }
    ],
    "recycled-jacket": [
      { id: "vintage-jacket", name: "Vintage Denim Jacket", brand: "Relove Marketplace", price: 1199, score: 89, detail: "Heritage wash, size M", tags: ["Second-hand", "Recycled"], filters: ["secondhand", "recycled", "budget"], blurb: "Even lower impact — already existed for decades.", savings: { waterL: 1500, co2kg: 2.2 }, best: true },
      { id: "hemp-chore", name: "Grove Hemp Chore Coat", brand: "Grove", price: 2899, score: 92, detail: "GOTS organic hemp canvas", tags: ["Organic"], filters: ["organic"], blurb: "A longer-life organic alternative if you need a new piece.", savings: { waterL: 1200, co2kg: 1.8 } }
    ],
    "hemp-overshirt": [
      { id: "2nd-overshirt", name: "Pre-loved Linen Overshirt", brand: "Relove Marketplace", price: 850, score: 93, detail: "Excellent condition, size M", tags: ["Second-hand", "Budget friendly"], filters: ["secondhand", "budget"], blurb: "A like-for-like layer with no new production.", savings: { waterL: 400, co2kg: 1.0 }, best: true },
      { id: "repair-grove", name: "Keep & repair this Grove piece", brand: "Local tailor", price: 0, score: 96, detail: "Restyle credit instead of a new buy", tags: ["Repair", "No new production"], filters: ["secondhand"], blurb: "The greenest option is to keep a Grade A piece in rotation.", savings: { waterL: 900, co2kg: 2.1 }, isRepair: true }
    ],
    "nylon-puffer": [
      { id: "recycled-puff", name: "ReThread Recycled Puffer", brand: "ReThread", price: 3499, score: 80, detail: "100% recycled nylon + recycled fill", tags: ["Recycled"], filters: ["recycled"], blurb: "Same warmth, no virgin fossil fibre.", savings: { waterL: 1400, co2kg: 11.2 }, best: true },
      { id: "2nd-puff", name: "Second-hand Down Jacket", brand: "Relove Marketplace", price: 1299, score: 85, detail: "Very good condition, size L", tags: ["Second-hand"], filters: ["secondhand"], blurb: "A pre-loved insulated jacket already in the world.", savings: { waterL: 1800, co2kg: 13.5 } }
    ]
  };

  var STYLE_SWAPS = {
    jeans: [
      { name: "Grove Hemp Tee", score: 90 },
      { name: "Organic Crew Socks", score: 84 },
      { name: "Recycled Court Sneakers", score: 76 }
    ],
    tee: [
      { name: "Hemp Overshirt", score: 91 },
      { name: "Vintage Work Jacket", score: 88 },
      { name: "Organic Chinos", score: 79 }
    ],
    hoodie: [
      { name: "Organic Everyday Tee", score: 86 },
      { name: "Recycled Joggers", score: 77 },
      { name: "Second-hand Cap", score: 83 }
    ],
    jacket: [
      { name: "Organic Tee", score: 86 },
      { name: "Straight Recycled Jean", score: 81 },
      { name: "Canvas Tote (used)", score: 92 }
    ],
    shirt: [
      { name: "Organic Tank", score: 88 },
      { name: "Vintage Denim", score: 87 },
      { name: "Leather-free Trainer", score: 80 }
    ],
    puffer: [
      { name: "Merino Base Layer", score: 83 },
      { name: "Second-hand Knit", score: 86 },
      { name: "Recycled Beanie", score: 82 }
    ]
  };

  var REWARDS = [
    { id: "voucher15", name: "15% off a certified eco brand", cost: 800, detail: "Partner discount · one-time code", kind: "voucher" },
    { id: "tree", name: "Plant a tree", cost: 200, detail: "Partnered reforestation", kind: "tree" },
    { id: "repair", name: "Garment repair credit", cost: 500, detail: "Local tailor / cobbler", kind: "credit" }
  ];

  var TIPS = [
    "Washing at 30° and skipping the dryer can cut a garment's use-phase emissions by more than half.",
    "The greenest jacket is often the one already in your wardrobe — restyle before you replace.",
    "A pre-loved pair of jeans typically avoids thousands of litres of irrigation water versus a new conventional pair.",
    "Look for GOTS, Fair Trade, or a published living-wage commitment — a leaf icon on its own is not evidence.",
    "Repairing a small tear for a few hundred rupees can add years of wear and earn GreenPoints in SustainStyle.",
    "When you do buy new, fibres like organic hemp, linen, and recycled denim usually beat virgin synthetics."
  ];

  var TIERS = [
    { id: "seedling", name: "Seedling", min: 0, next: 800 },
    { id: "explorer", name: "Eco Explorer", min: 800, next: 2000 },
    { id: "champion", name: "Green Champion", min: 2000, next: 3500 },
    { id: "guardian", name: "Planet Guardian", min: 3500, next: 5000 }
  ];

  var FLOW = [
    { id: "home", label: "Home & Scan" },
    { id: "scanner", label: "Tag Scanner" },
    { id: "score", label: "Eco-Score" },
    { id: "alternatives", label: "AI Alternatives" },
    { id: "points", label: "Points Earned" },
    { id: "rewards", label: "Rewards" }
  ];

  var BOARD_BASE = [
    { name: "Meera K.", points: 2180 },
    { name: "Arjun P.", points: 1860 },
    { name: "Sofia R.", points: 1540 },
    { name: "Kabir N.", points: 980 },
    { name: "Elena V.", points: 760 }
  ];

  var state = loadState();
  var current = "home";
  var animating = false;
  var selected = null;
  var chosenAlt = null;
  var lastAction = null;
  var scanTab = "barcode";
  var altFilter = "all";
  var dashTab = "rewards";
  var uploadedUrl = null;
  var cameraStream = null;
  var confettiTimer = null;

  function defaultState() {
    return {
      userName: "Dhwanan",
      fullName: "Dhwanan Bhatt",
      points: 1240,
      streak: 6,
      lastStreakDate: null,
      waterSaved: 12400,
      co2Saved: 18.2,
      ecoActions: 4,
      scans: [
        { id: "hist-organic-tee", garmentId: null, name: "Organic Cotton Tee", brand: "Grove", score: 62, at: Date.now() - 86400000, saved: false }
      ],
      saved: [],
      redeemed: [],
      actions: [
        { label: "Chose a second-hand eco swap", pts: 150, at: Date.now() - 86400000 * 2 },
        { label: "Skipped a high-impact buy", pts: 100, at: Date.now() - 86400000 * 4 },
        { label: "Logged a garment scan", pts: 20, at: Date.now() - 86400000 * 5 },
        { label: "Planted a tree with GreenPoints", pts: 0, at: Date.now() - 86400000 * 9 }
      ],
      feedback: [],
      preferences: { vegan: false, budgetFirst: false, localSecondhand: true }
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      var base = defaultState();
      Object.keys(base).forEach(function (k) {
        if (parsed[k] == null) parsed[k] = base[k];
      });
      if (!parsed.preferences) parsed.preferences = base.preferences;
      return parsed;
    } catch (err) {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) {}
  }

  function resetState() {
    stopCamera();
    try { localStorage.removeItem(STORAGE_KEY); } catch (err) {}
    state = defaultState();
    selected = null;
    chosenAlt = null;
    lastAction = null;
    altFilter = "all";
    dashTab = "rewards";
    saveState();
    toast("Demo data reset.");
    navigate("home", "back");
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function gradeFor(score) {
    if (score >= 85) return "A";
    if (score >= 70) return "B";
    if (score >= 55) return "C";
    if (score >= 30) return "D";
    return "F";
  }

  function band(score) {
    if (score >= 75) return "green";
    if (score >= 45) return "yellow";
    return "red";
  }

  function bandColor(score) {
    var b = band(score);
    return b === "green" ? "#15803D" : b === "yellow" ? "#B45309" : "#B91C1C";
  }

  function bandSoft(score) {
    var b = band(score);
    return b === "green" ? "#D8F3DC" : b === "yellow" ? "#FEF3C7" : "#FEE2E2";
  }

  function rupees(n) {
    return "Rs " + Number(n).toLocaleString("en-IN");
  }

  function garmentById(id) {
    for (var i = 0; i < GARMENTS.length; i++) if (GARMENTS[i].id === id) return GARMENTS[i];
    return null;
  }

  function firstName() {
    return (state.userName || state.fullName || "there").split(" ")[0];
  }

  function greetingWord() {
    var h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  }

  function todayTip() {
    var i = Math.floor(Date.now() / 86400000) % TIPS.length;
    return TIPS[i];
  }

  function tierOf(pts) {
    var t = TIERS[0];
    for (var i = 0; i < TIERS.length; i++) if (pts >= TIERS[i].min) t = TIERS[i];
    return t;
  }

  function formatWhen(ts) {
    var now = new Date();
    var startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (ts >= startToday) return "Today";
    if (ts >= startToday - 86400000) return "Yesterday";
    return new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  }

  function toast(msg) {
    var wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transform = "translateY(-6px)";
      el.style.transition = "opacity .3s, transform .3s";
      setTimeout(function () { el.remove(); }, 300);
    }, 2400);
  }

  function closeModal() {
    var root = document.getElementById("modalRoot");
    root.className = "modal-root";
    root.innerHTML = "";
    root.onclick = null;
  }

  function openSheet(html, centered) {
    var root = document.getElementById("modalRoot");
    root.className = "modal-root show" + (centered ? " center" : "");
    root.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' +
      (centered ? "" : '<div class="sheet-handle"></div>') + html + "</div>";
    root.onclick = function (e) { if (e.target === root) closeModal(); };
    var sheet = root.querySelector(".sheet");
    if (sheet) sheet.addEventListener("click", function (e) { e.stopPropagation(); });
    return sheet;
  }

  function tickClock() {
    var el = document.getElementById("clock");
    if (!el) return;
    var n = new Date();
    var h = n.getHours();
    var m = n.getMinutes();
    el.textContent = (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
  }

  function renderToolbar() {
    var nav = document.getElementById("tbFlow");
    if (!nav) return;
    nav.innerHTML = FLOW.map(function (s, i) {
      var active = current === s.id ? " active" : "";
      return '<button type="button" class="tb-step' + active + '" data-flow="' + s.id + '">' +
        '<span class="n">' + (i + 1) + "</span>" + esc(s.label) + "</button>";
    }).join("");
    nav.querySelectorAll("[data-flow]").forEach(function (btn) {
      btn.addEventListener("click", function () { jumpTo(btn.getAttribute("data-flow")); });
    });
  }

  function jumpTo(id) {
    if ((id === "score" || id === "alternatives" || id === "points") && !selected) {
      selected = garmentById("aerodenim");
    }
    if (id === "points" && !lastAction) {
      var best = (ALTERNATIVES[selected.id] || [])[0];
      lastAction = {
        type: "swap",
        points: 150,
        waterL: best ? best.savings.waterL : 3200,
        co2kg: best ? best.savings.co2kg : 4.8,
        label: "You chose the second-hand eco swap.",
        preview: true
      };
      chosenAlt = best || null;
    }
    var back = FLOW.findIndex(function (s) { return s.id === id; }) < FLOW.findIndex(function (s) { return s.id === current; });
    navigate(id, back ? "back" : "forward");
  }

  function updateTabs() {
    var highlight = current;
    if (current === "score" || current === "alternatives" || current === "points") highlight = "home";
    document.querySelectorAll("#tabbar .tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-tab") === highlight);
    });
  }

  function navigate(to, dir) {
    if (to !== "scanner") stopCamera();
    if (to !== "points") hideConfetti();
    dir = dir || "forward";
    var stack = document.getElementById("screenStack");
    var prev = null;
    stack.querySelectorAll(".view").forEach(function (v) {
      if (!v.classList.contains("leave-left") && !v.classList.contains("leave-right")) prev = v;
    });
    if (animating) return;
    if (prev && prev.getAttribute("data-view") === to) {
      current = to;
      renderToolbar();
      updateTabs();
      prev.innerHTML = htmlFor(to);
      bindView(prev, to);
      afterRender(to);
      return;
    }
    current = to;
    renderToolbar();
    updateTabs();
    var next = document.createElement("div");
    var firstPaint = !prev;
    next.className = "view" + (firstPaint ? " no-anim" : (dir === "back" ? " enter-right" : " enter-left"));
    next.setAttribute("data-view", to);
    next.innerHTML = htmlFor(to);
    stack.appendChild(next);
    bindView(next, to);
    if (prev) {
      prev.classList.remove("enter-left", "enter-right");
      prev.classList.add(dir === "back" ? "leave-right" : "leave-left");
      animating = true;
      setTimeout(function () { prev.remove(); animating = false; }, 380);
    }
    afterRender(to);
  }

  function afterRender(to) {
    if (to === "score") animateScore();
    if (to === "rewards") animateTier();
    if (to === "points") {
      animateCounters();
      launchConfetti();
    }
    if (to === "scanner") setupScanner();
  }

  function htmlFor(to) {
    switch (to) {
      case "home": return htmlHome();
      case "scanner": return htmlScanner();
      case "score": return htmlScore();
      case "alternatives": return htmlAlternatives();
      case "points": return htmlPoints();
      case "rewards": return htmlRewards();
      case "profile": return htmlProfile();
      default: return htmlHome();
    }
  }

  function bindView(root, to) {
    root.querySelectorAll("[data-go]").forEach(function (el) {
      el.addEventListener("click", function () {
        navigate(el.getAttribute("data-go"), el.getAttribute("data-dir") || "forward");
      });
    });
    if (to === "home") bindHome(root);
    if (to === "scanner") bindScanner(root);
    if (to === "score") bindScore(root);
    if (to === "alternatives") bindAlternatives(root);
    if (to === "points") bindPoints(root);
    if (to === "rewards") bindRewards(root);
    if (to === "profile") bindProfile(root);
  }

  function htmlHome() {
    var quick = GARMENTS.filter(function (g) { return g.quickTry; });
    var scans = (state.scans || []).slice().sort(function (a, b) { return b.at - a.at; }).slice(0, 4);
    var scanHtml = scans.length ? scans.map(function (s) {
      var sc = s.score;
      return '<button type="button" class="list-card" data-open-hist="' + esc(s.id) + '">' +
        '<span class="grade-sq bg-' + band(sc) + '">' + gradeFor(sc) + "</span>" +
        '<span class="meta"><span class="nm">' + esc(s.name) + '</span><span class="sub">' +
        formatWhen(s.at) + "  ·  " + sc + "/100</span></span>" +
        '<span class="pill-score tl-' + band(sc) + '">' + sc + "</span></button>";
    }).join("") : '<div class="empty">No scans yet — start with a clothing tag.</div>';

    return (
      '<div class="brand-row"><div class="brand">' + markSvg(18) + " SustainStyle</div></div>" +
      '<h1 class="greeting">' + esc(greetingWord()) + ", " + esc(firstName()) + "</h1>" +
      '<p class="subhead">Scan before you buy — score first, then decide.</p>' +
      '<div class="stat-pair">' +
        '<div class="stat-card"><div class="lbl">Eco Streak</div><div class="val">' + state.streak + ' days</div><div class="hint">Keep it going today</div></div>' +
        '<div class="stat-card"><div class="lbl">GreenPoints</div><div class="val">' + Number(state.points).toLocaleString("en-IN") + ' pts</div><div class="hint">' + esc(tierOf(state.points).name) + "</div></div>" +
      "</div>" +
      '<button type="button" class="scan-cta" id="ctaScan">' +
        '<span class="cam">' + camIcon() + "</span>" +
        '<span class="title">Scan Clothing Tag</span>' +
        '<span class="hint">Barcode, care-tag, or both</span>' +
      "</button>" +
      '<button type="button" class="manual-link" id="btnManual">or enter a barcode manually</button>' +
      '<div class="section-h"><h2>Quick-try a garment</h2></div>' +
      '<div class="quick-row">' + quick.map(function (g) {
        return '<button type="button" class="quick-card" data-quick="' + g.id + '">' +
          '<span class="badge tl-' + band(g.score) + '">Grade ' + gradeFor(g.score) + "</span>" +
          '<div class="nm">' + esc(g.name) + "</div>" +
          '<div class="sc">' + g.score + "/100 · " + band(g.score) + "</div></button>";
      }).join("") + "</div>" +
      '<div class="section-h"><h2>Recent scans</h2></div>' +
      scanHtml +
      '<div class="tip-card"><div class="k">Daily eco-tip</div><p>' + esc(todayTip()) + "</p></div>"
    );
  }

  function bindHome(root) {
    var cta = root.querySelector("#ctaScan");
    if (cta) cta.addEventListener("click", function () { navigate("scanner", "forward"); });
    root.querySelectorAll("[data-quick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var g = garmentById(btn.getAttribute("data-quick"));
        startScan(g, { auto: true, from: "home" });
      });
    });
    var man = root.querySelector("#btnManual");
    if (man) man.addEventListener("click", function () { openBarcodeSheet(); });
    root.querySelectorAll("[data-open-hist]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-open-hist");
        var rec = (state.scans || []).filter(function (s) { return s.id === id; })[0];
        if (!rec) return;
        selected = rec.garmentId ? garmentById(rec.garmentId) : {
          id: rec.id, name: rec.name, brand: rec.brand || "", price: rec.price || 0,
          material: rec.material || "Cotton", score: rec.score,
          metrics: rec.metrics || { water: rec.score, carbon: rec.score, materials: rec.score, labour: rec.score },
          metricWhy: { water: "Saved from a previous scan.", carbon: "Saved from a previous scan.", materials: "Saved from a previous scan.", labour: "Saved from a previous scan." },
          flags: rec.flags || [], why: rec.why || "This score was saved from an earlier scan in your history.",
          impact: rec.impact || { waterL: 3000, co2kg: 4 }, category: "tee", care: "", sku: ""
        };
        navigate("score", "forward");
      });
    });
  }

  function htmlScanner() {
    return (
      '<div class="back-row"><button type="button" class="icon-btn" data-go="home" data-dir="back" aria-label="Back">' + chevron() + "</button><span class=\"crumb\">Scan a tag</span></div>" +
      '<h1 class="page-title">Smart Tag Scanner</h1>' +
      '<p class="page-sub">Frame a barcode or care tag. We will read it in a moment — no research tab needed.</p>' +
      '<div class="scan-tabs" role="tablist">' +
        tabBtn("barcode", "Barcode") + tabBtn("ocr", "Care Tag OCR") + tabBtn("upload", "Upload Photo") +
      "</div>" +
      '<div class="viewfinder" id="viewfinder">' +
        '<video id="camVideo" autoplay muted playsinline style="display:none"></video>' +
        '<div class="fallback-scene" id="fallbackScene"><div class="clothing-tag" id="tagCard">' + defaultTagInner() + "</div></div>" +
        '<img class="upload-preview" id="uploadPreview" alt="Uploaded clothing tag" style="display:none" />' +
        '<div class="vf-overlay">' +
          '<div class="brackets"><span class="tl"></span><span class="tr"></span><span class="bl"></span><span class="br"></span></div>' +
          '<div class="laser"></div>' +
          '<div class="scan-progress"><div class="row"><span id="scanStatus">Looking for a tag…</span><span id="scanPct">0%</span></div><div class="bar"><i></i></div></div>' +
          '<div class="detect-chips"><span class="detect-chip" id="chipBar">Barcode detected</span><span class="detect-chip" id="chipOcr">OCR: —</span></div>' +
        "</div>" +
      "</div>" +
      '<div id="scanExtras"></div>' +
      '<div id="garmentSheet"></div>'
    );
  }

  function tabBtn(id, label) {
    return '<button type="button" role="tab" data-scantab="' + id + '" class="' + (scanTab === id ? "active" : "") + '">' + label + "</button>";
  }

  function defaultTagInner() {
    return '<div class="brand-t">AERODENIM</div><h3>SLIM JEANS · 32/32</h3><div class="bar"></div><div class="mat">100% COTTON</div><div class="care">Machine wash 30° · ML</div>';
  }

  function tagInner(g) {
    if (!g) return defaultTagInner();
    return '<div class="brand-t">' + esc(g.brand) + "</div><h3>" + esc(g.sku || g.name) + '</h3><div class="bar"></div><div class="mat">' +
      esc(g.material) + '</div><div class="care">' + esc(g.care || "") + "</div>";
  }

  function bindScanner(root) {
    root.querySelectorAll("[data-scantab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        scanTab = btn.getAttribute("data-scantab");
        navigate("scanner", "forward");
      });
    });
  }

  function setupScanner() {
    var extras = document.getElementById("scanExtras");
    if (!extras) return;
    if (scanTab === "barcode") {
      extras.innerHTML =
        '<div class="barcode-entry"><input id="barcodeInput" type="text" inputmode="numeric" placeholder="e.g. 8901000000341" aria-label="Barcode number" />' +
        '<button type="button" class="btn btn-primary btn-sm" id="btnLookup" style="width:auto;padding:10px 14px">Look up</button></div>' +
        '<div class="section-h"><h2>Demo garments to scan</h2></div>' +
        '<div class="demo-grid">' + GARMENTS.map(function (g) {
          return '<button type="button" class="demo-item" data-scan="' + g.id + '">' +
            '<span class="badge tl-' + band(g.score) + '" style="display:inline-block;font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;margin-bottom:4px">Grade ' + gradeFor(g.score) + "</span>" +
            '<div class="nm">' + esc(g.name) + '</div><div class="br">' + esc(g.brand) + " · " + rupees(g.price) + "</div></button>";
        }).join("") + "</div>" +
        '<p class="fine">Camera is used when permission is available; otherwise the demo tag is simulated.</p>';
      extras.querySelectorAll("[data-scan]").forEach(function (b) {
        b.addEventListener("click", function () { startScan(garmentById(b.getAttribute("data-scan")), { auto: true }); });
      });
      var lookup = extras.querySelector("#btnLookup");
      var input = extras.querySelector("#barcodeInput");
      function doLookup() {
        var code = (input.value || "").trim();
        if (!code) { toast("Enter a barcode to look up."); return; }
        var found = GARMENTS.filter(function (g) { return g.barcode === code; })[0];
        if (!found) {
          var idx = 0;
          for (var i = 0; i < code.length; i++) idx += code.charCodeAt(i);
          found = GARMENTS[idx % GARMENTS.length];
          toast("Matched a nearby garment in the demo index.");
        }
        startScan(found, { auto: true });
      }
      if (lookup) lookup.addEventListener("click", doLookup);
      if (input) input.addEventListener("keydown", function (e) { if (e.key === "Enter") doLookup(); });
      tryCamera();
    } else if (scanTab === "ocr") {
      extras.innerHTML =
        '<p class="page-sub" style="margin-top:0">Point the camera at a care label. We will read fibre content with simulated OCR.</p>' +
        '<div class="section-h"><h2>Demo care tags</h2></div>' +
        '<div class="demo-grid">' + GARMENTS.map(function (g) {
          return '<button type="button" class="demo-item" data-scan="' + g.id + '"><div class="nm">' + esc(g.name) + '</div><div class="br">' + esc(g.material) + "</div></button>";
        }).join("") + "</div>";
      extras.querySelectorAll("[data-scan]").forEach(function (b) {
        b.addEventListener("click", function () { startScan(garmentById(b.getAttribute("data-scan")), { auto: true, ocr: true }); });
      });
      tryCamera();
    } else {
      stopCamera();
      extras.innerHTML =
        '<label class="upload-box">Tap to upload a photo of a clothing tag' +
        '<input type="file" id="tagFile" accept="image/*" capture="environment" /></label>' +
        '<div id="uploadActions"></div>' +
        '<div class="section-h"><h2>Or identify it as</h2></div>' +
        '<div class="demo-grid">' + GARMENTS.map(function (g) {
          return '<button type="button" class="demo-item" data-scan="' + g.id + '"><div class="nm">' + esc(g.name) + '</div><div class="br">' + esc(g.brand) + "</div></button>";
        }).join("") + "</div>";
      var file = extras.querySelector("#tagFile");
      file.addEventListener("change", function () {
        var f = file.files && file.files[0];
        if (!f) return;
        if (uploadedUrl) URL.revokeObjectURL(uploadedUrl);
        uploadedUrl = URL.createObjectURL(f);
        var img = document.getElementById("uploadPreview");
        var fb = document.getElementById("fallbackScene");
        var vid = document.getElementById("camVideo");
        if (vid) vid.style.display = "none";
        if (fb) fb.style.display = "none";
        img.src = uploadedUrl;
        img.style.display = "block";
        var actions = extras.querySelector("#uploadActions");
        actions.innerHTML = '<button type="button" class="btn btn-primary" id="btnScanUpload">Scan uploaded tag</button>';
        actions.querySelector("#btnScanUpload").addEventListener("click", function () {
          var idx = f.size + f.name.length;
          var g = GARMENTS[idx % GARMENTS.length];
          startScan(g, { auto: true, ocr: true });
        });
        toast("Photo ready — scan the uploaded tag, or pick a match below.");
      });
      extras.querySelectorAll("[data-scan]").forEach(function (b) {
        b.addEventListener("click", function () { startScan(garmentById(b.getAttribute("data-scan")), { auto: true }); });
      });
    }
  }

  function tryCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false }).then(function (stream) {
      cameraStream = stream;
      var vid = document.getElementById("camVideo");
      var fb = document.getElementById("fallbackScene");
      if (!vid) { stopCamera(); return; }
      vid.srcObject = stream;
      vid.style.display = "block";
      if (fb) fb.style.display = "none";
    }).catch(function () {});
  }

  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach(function (t) { t.stop(); });
      cameraStream = null;
    }
    var vid = document.getElementById("camVideo");
    if (vid) { vid.srcObject = null; vid.style.display = "none"; }
  }

  function startScan(g, opts) {
    if (!g) return;
    selected = g;
    opts = opts || {};
    if (current !== "scanner") {
      navigate("scanner", "forward");
      setTimeout(function () { runScanAnimation(g, opts); }, 420);
      return;
    }
    runScanAnimation(g, opts);
  }

  function runScanAnimation(g, opts) {
    var vf = document.getElementById("viewfinder");
    var tag = document.getElementById("tagCard");
    var status = document.getElementById("scanStatus");
    var pct = document.getElementById("scanPct");
    var chipOcr = document.getElementById("chipOcr");
    if (tag) tag.innerHTML = tagInner(g);
    if (vf) {
      vf.classList.remove("detected", "scanning");
      void vf.offsetWidth;
      vf.classList.add("scanning");
    }
    if (status) status.textContent = opts.ocr ? "Reading care-tag…" : "Detecting barcode…";
    var started = Date.now();
    var tick = setInterval(function () {
      var p = Math.min(100, Math.round(((Date.now() - started) / 1200) * 100));
      if (pct) pct.textContent = p + "%";
      if (p >= 100) clearInterval(tick);
    }, 80);
    setTimeout(function () {
      if (vf) { vf.classList.remove("scanning"); vf.classList.add("detected"); }
      if (status) status.textContent = "Tag identified";
      if (chipOcr) chipOcr.textContent = "OCR: " + (g.material.split(/[/,]/)[0].trim());
      renderGarmentSheet(g, opts.auto);
      if (opts.auto) {
        setTimeout(function () { finishScan(g); }, 450);
      }
    }, 1200);
  }

  function renderGarmentSheet(g, hideButton) {
    var el = document.getElementById("garmentSheet");
    if (!el) return;
    el.innerHTML = '<div class="garment-sheet">' +
      '<div class="k">' + esc(g.brand) + " · in-store tag</div>" +
      "<h3>" + esc(g.name) + "</h3>" +
      '<div class="price">' + rupees(g.price) + "  ·  " + esc(g.material) + "</div>" +
      (hideButton ? '<p class="fine">Analysing eco-impact…</p>' :
        '<button type="button" class="btn btn-primary" id="btnAnalyze">Analyze Eco-Impact</button>') +
      "</div>";
    var btn = el.querySelector("#btnAnalyze");
    if (btn) btn.addEventListener("click", function () { finishScan(g); });
  }

  function finishScan(g) {
    selected = g;
    var rec = {
      id: "scan-" + Date.now(),
      garmentId: g.id,
      name: g.name,
      brand: g.brand,
      score: g.score,
      at: Date.now(),
      saved: isSaved(g.id)
    };
    state.scans = [rec].concat((state.scans || []).filter(function (s) { return s.garmentId !== g.id; }));
    state.actions = [{ label: "Logged a garment scan — " + g.name, pts: 20, at: Date.now() }].concat(state.actions || []).slice(0, 20);
    saveState();
    navigate("score", "forward");
  }

  function htmlScore() {
    var g = selected || garmentById("aerodenim");
    selected = g;
    var col = bandColor(g.score);
    var soft = bandSoft(g.score);
    var saved = isSaved(g.id);
    var flags = (g.flags || []);
    var metrics = [
      { key: "water", lab: "Water Footprint" },
      { key: "carbon", lab: "Carbon Emissions" },
      { key: "materials", lab: "Material Sustainability" },
      { key: "labour", lab: "Labour Ethics" }
    ];
    return (
      '<div class="back-row"><button type="button" class="icon-btn" data-go="scanner" data-dir="back" aria-label="Back">' + chevron() + '</button><span class="crumb">Scan result</span></div>' +
      '<div class="page-sub" style="margin-bottom:4px">' + esc(g.brand) + (g.price ? "  ·  " + rupees(g.price) : "") + "</div>" +
      '<h1 class="page-title">' + esc(g.name) + "</h1>" +
      '<div class="score-hero">' +
        '<div class="score-ring-wrap">' +
          '<svg viewBox="0 0 168 168" aria-hidden="true">' +
            '<circle cx="84" cy="84" r="' + RING_R + '" fill="none" stroke="#E5E7EB" stroke-width="12"/>' +
            '<circle id="scoreArc" cx="84" cy="84" r="' + RING_R + '" fill="none" stroke="' + col + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + RING_C.toFixed(2) + '" stroke-dashoffset="' + RING_C.toFixed(2) + '"/>' +
          "</svg>" +
          '<div class="center"><div class="num" id="scoreNum" style="color:' + col + '">0</div><div class="den">/100</div></div>' +
        "</div>" +
        '<span class="grade-badge" style="background:' + soft + ";color:" + col + '">GRADE ' + gradeFor(g.score) + "</span>" +
      "</div>" +
      '<div class="metrics">' + metrics.map(function (m) {
        var v = g.metrics[m.key];
        return '<button type="button" class="metric" data-metric="' + m.key + '">' +
          '<div class="top"><span class="lab">' + m.lab + '</span><span class="val" style="color:' + bandColor(v) + '">' + v + "</span></div>" +
          '<div class="track"><i data-w="' + v + '" style="background:' + bandColor(v) + ';width:0"></i></div>' +
          '<div class="why">' + esc(g.metricWhy[m.key]) + "</div></button>";
      }).join("") + "</div>" +
      '<button type="button" class="btn btn-primary" id="btnAlts">Find Greener Alternatives →</button>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-soft btn-sm" id="btnSkip">Skip Fast Fashion (+100 pts)</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="btnSave">' + (saved ? "Saved ★" : "Save / Bookmark") + "</button>" +
      "</div>" +
      '<button type="button" class="btn btn-ghost btn-sm" id="btnShareScore" style="margin-top:8px">Share Eco-Score</button>' +
      (flags.length ? '<div class="flag-card" style="margin-top:12px"><h3>Red flags</h3><ul>' + flags.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul></div>" : "") +
      '<div class="why-card"><h3>Why this score?</h3><p>' + esc(g.why) + "</p></div>" +
      '<p class="fine">Illustrative screen values for this prototype — not a published life-cycle assessment of a real SKU.</p>'
    );
  }

  function bindScore(root) {
    root.querySelectorAll(".metric").forEach(function (btn) {
      btn.addEventListener("click", function () { btn.classList.toggle("open"); });
    });
    var alts = root.querySelector("#btnAlts");
    if (alts) alts.addEventListener("click", function () { navigate("alternatives", "forward"); });
    var skip = root.querySelector("#btnSkip");
    if (skip) skip.addEventListener("click", function () { commitAction("skip"); });
    var sv = root.querySelector("#btnSave");
    if (sv) sv.addEventListener("click", function () { toggleSave(selected); navigate("score"); });
    var sh = root.querySelector("#btnShareScore");
    if (sh) sh.addEventListener("click", function () { openShareModal("score"); });
  }

  function animateScore() {
    var g = selected;
    if (!g) return;
    var arc = document.getElementById("scoreArc");
    var num = document.getElementById("scoreNum");
    var target = RING_C - (g.score / 100) * RING_C;
    if (arc) {
      arc.style.transition = "stroke-dashoffset 1s cubic-bezier(.22,.8,.28,1)";
      requestAnimationFrame(function () { arc.style.strokeDashoffset = String(target); });
    }
    countTo(num, g.score, 900);
    document.querySelectorAll(".track > i[data-w]").forEach(function (el) {
      var w = el.getAttribute("data-w");
      requestAnimationFrame(function () { el.style.width = w + "%"; });
    });
  }

  function countTo(el, target, ms) {
    if (!el) return;
    var t0 = Date.now();
    function frame() {
      var p = Math.min(1, (Date.now() - t0) / ms);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function filteredAlts(g) {
    var list = (ALTERNATIVES[g.id] || []).slice();
    var prefs = state.preferences || {};
    if (altFilter !== "all") {
      var key = altFilter === "budget" ? "budget" : altFilter;
      list = list.filter(function (a) { return (a.filters || []).indexOf(key) !== -1; });
    }
    if (prefs.budgetFirst) {
      list.sort(function (a, b) { return a.price - b.price; });
    }
    if (prefs.localSecondhand) {
      list.sort(function (a, b) {
        var as = (a.filters || []).indexOf("secondhand") !== -1 ? 0 : 1;
        var bs = (b.filters || []).indexOf("secondhand") !== -1 ? 0 : 1;
        return as - bs;
      });
    }
    return list;
  }

  function htmlAlternatives() {
    var g = selected || garmentById("aerodenim");
    selected = g;
    var list = filteredAlts(g);
    var best = (ALTERNATIVES[g.id] || []).filter(function (a) { return a.best; })[0] || list[0];
    var jump = best ? (best.score - g.score) : 0;
    var pills = [
      ["all", "All"], ["organic", "Organic"], ["recycled", "Recycled"],
      ["secondhand", "Secondhand"], ["budget", "Budget Friendly"]
    ];
    var swap = STYLE_SWAPS[g.category] || STYLE_SWAPS.jeans;
    var cards = list.length ? list.map(function (a) { return altCard(g, a); }).join("") :
      '<div class="empty">No swaps in this filter — try All.</div>';

    return (
      '<div class="back-row"><button type="button" class="icon-btn" data-go="score" data-dir="back" aria-label="Back">' + chevron() + '</button><span class="crumb">Eco-Score ' + g.score + " · Grade " + gradeFor(g.score) + "</span></div>" +
      '<h1 class="page-title">AI-suggested swaps</h1>' +
      '<p class="page-sub">Matched to this ' + esc(g.category) + " · style and budget</p>" +
      '<div class="filters">' + pills.map(function (p) {
        return '<button type="button" class="filter-pill' + (altFilter === p[0] ? " active" : "") + '" data-filter="' + p[0] + '">' + p[1] + "</button>";
      }).join("") + "</div>" +
      (best ? '<div class="jump-banner"><div><div class="k">Best match</div><div class="t">Score jump ' + g.score + " → " + best.score + "</div></div>" +
        '<span class="jump-badge">+' + jump + " pts</span></div>" : "") +
      cards +
      '<div class="style-swap"><h3>Style Swap</h3><p class="lead">Pair your eco pick with these certified or pre-loved pieces — keep the look, lower the impact.</p>' +
      '<div class="swap-row">' + swap.map(function (s) {
        return '<div class="swap-item"><div class="ic">' + miniLeaf() + '</div><div class="nm">' + esc(s.name) + '</div><div class="sc">' + s.score + "/100</div></div>";
      }).join("") + "</div></div>" +
      '<div class="repair-card"><h3>Local repair + restyle option</h3><p>Keep your pair and earn GreenPoints for a no-buy. A tailor restyle often costs less than a new garment.</p>' +
      '<button type="button" class="btn btn-primary btn-sm" id="btnRepair">Repair / restyle · no buy  (+80 pts)</button></div>'
    );
  }

  function altCard(g, a) {
    var jump = a.score - g.score;
    var tags = (a.tags || []).map(function (t) {
      var cls = /second/i.test(t) ? "sec" : /recycl/i.test(t) ? "rec" : /budget/i.test(t) ? "bud" : "";
      return '<span class="tag ' + cls + '">' + esc(t) + "</span>";
    }).join("");
    return '<article class="alt-card' + (a.best ? " best" : "") + '">' +
      (a.best ? '<div class="k" style="font-size:10px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--sage);margin-bottom:4px">Best match · score jump ' + g.score + " → " + a.score + "</div>" : "") +
      "<h3>" + esc(a.name) + "</h3>" +
      '<div class="meta">' + esc(a.detail) + (a.price ? "  ·  " + rupees(a.price) : "  ·  No new purchase") + "</div>" +
      '<div class="tags"><span class="tag">' + a.score + " / " + gradeFor(a.score) + "</span>" + tags +
      (jump > 0 ? '<span class="tag">+' + jump + " eco pts</span>" : "") + "</div>" +
      "<p class='meta'>" + esc(a.blurb) + "</p>" +
      '<div class="alt-actions">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-compare="' + a.id + '">Compare</button>' +
        '<button type="button" class="btn btn-primary btn-sm" data-choose="' + a.id + '">' + (a.isRepair ? "Keep &amp; repair (+80 pts)" : "Choose Eco Swap (+150 pts)") + "</button>" +
      "</div></article>";
  }

  function bindAlternatives(root) {
    root.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        altFilter = btn.getAttribute("data-filter");
        navigate("alternatives");
      });
    });
    root.querySelectorAll("[data-compare]").forEach(function (btn) {
      btn.addEventListener("click", function () { openCompare(btn.getAttribute("data-compare")); });
    });
    root.querySelectorAll("[data-choose]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-choose");
        var alt = (ALTERNATIVES[selected.id] || []).filter(function (a) { return a.id === id; })[0];
        commitAction(alt && alt.isRepair ? "repair" : "swap", alt);
      });
    });
    var repair = root.querySelector("#btnRepair");
    if (repair) repair.addEventListener("click", function () { commitAction("repair"); });
  }

  function openCompare(altId) {
    var g = selected;
    var a = (ALTERNATIVES[g.id] || []).filter(function (x) { return x.id === altId; })[0];
    if (!g || !a) return;
    var rows = [
      ["Eco-Score", g.score + " / " + gradeFor(g.score), a.score + " / " + gradeFor(a.score)],
      ["Price", g.price ? rupees(g.price) : "—", a.price ? rupees(a.price) : "No new buy"],
      ["Water saved", "—", "~" + a.savings.waterL.toLocaleString("en-IN") + " L"],
      ["CO₂ avoided", "—", "~" + a.savings.co2kg + " kg"]
    ];
    openSheet(
      "<h2>Compare</h2>" +
      '<div class="compare-grid">' +
        '<div class="compare-col"><h3>' + esc(g.name) + "</h3>" + rows.map(function (r) { return '<div class="line"><span>' + r[0] + "</span><strong>" + r[1] + "</strong></div>"; }).join("") + "</div>" +
        '<div class="compare-col win"><h3>' + esc(a.name) + "</h3>" + rows.map(function (r) { return '<div class="line"><span>' + r[0] + "</span><strong>" + r[2] + "</strong></div>"; }).join("") + "</div>" +
      "</div>" +
      '<div class="btn-row" style="margin-top:14px"><button type="button" class="btn btn-ghost btn-sm" id="cmpClose">Close</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="cmpChoose">Choose Eco Swap (+150 pts)</button></div>',
      true
    );
    document.getElementById("cmpClose").addEventListener("click", closeModal);
    document.getElementById("cmpChoose").addEventListener("click", function () {
      closeModal();
      commitAction(a.isRepair ? "repair" : "swap", a);
    });
  }

  function bumpStreak() {
    var today = new Date().toISOString().slice(0, 10);
    if (state.lastStreakDate === today) return false;
    var y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (state.lastStreakDate === y || !state.lastStreakDate) state.streak += 1;
    else state.streak = 1;
    state.lastStreakDate = today;
    return true;
  }

  function commitAction(type, alt) {
    var g = selected || garmentById("aerodenim");
    selected = g;
    chosenAlt = alt || null;
    var pts = type === "skip" ? 100 : type === "repair" ? 80 : 150;
    var water = 0, co2 = 0, label = "";
    if (type === "skip") {
      water = Math.round((g.impact.waterL || 3000) * 0.7);
      co2 = Math.round((g.impact.co2kg || 5) * 70) / 100;
      label = "You skipped this fast-fashion piece.";
    } else if (type === "repair") {
      water = (alt && alt.savings ? alt.savings.waterL : Math.round((g.impact.waterL || 2000) * 0.8));
      co2 = (alt && alt.savings ? alt.savings.co2kg : Math.round((g.impact.co2kg || 3) * 80) / 100);
      label = "You chose repair / restyle — no new buy.";
    } else {
      water = alt ? alt.savings.waterL : 3200;
      co2 = alt ? alt.savings.co2kg : 4.8;
      label = "You chose the " + (alt && (alt.filters || []).indexOf("secondhand") !== -1 ? "second-hand " : "") + "eco swap.";
    }
    state.points += pts;
    state.waterSaved += water;
    state.co2Saved = Math.round((state.co2Saved + co2) * 10) / 10;
    state.ecoActions += 1;
    var streaked = bumpStreak();
    state.actions = [{ label: label, pts: pts, at: Date.now() }].concat(state.actions || []).slice(0, 20);
    saveState();
    lastAction = { type: type, points: pts, waterL: water, co2kg: co2, label: label, streaked: streaked, preview: false };
    navigate("points", "forward");
  }

  function htmlPoints() {
    var a = lastAction || { points: 150, waterL: 3200, co2kg: 4.8, label: "You chose the second-hand eco swap.", type: "swap" };
    var streakMsg = state.streak >= 7 ? state.streak + "-day Eco Streak unlocked" : "Eco Streak · " + state.streak + " days";
    return (
      '<div class="celebrate">' +
        '<div class="check">' + checkIcon() + "</div>" +
        "<h1>Action logged</h1>" +
        '<p class="logged">' + esc(a.label) + "</p>" +
        '<div class="points-hero"><div class="k">GreenPoints earned</div><div class="big">+' + '<span id="ptsCount">0</span> pts</div></div>' +
        '<div class="section-h"><h2>Estimated avoided impact · illustrative</h2></div>' +
        '<div class="impact-pair">' +
          '<div class="impact-box"><div class="k">Water</div><div class="v">~<span id="waterCount">0</span> L</div><div class="u">litres saved</div></div>' +
          '<div class="impact-box"><div class="k">Carbon</div><div class="v">~<span id="co2Count">0</span> kg</div><div class="u">CO₂ avoided</div></div>' +
        "</div>" +
        '<div class="streak-banner">' + esc(streakMsg) + "</div>" +
        '<button type="button" class="btn btn-primary" data-go="rewards">View Rewards Dashboard</button>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-ghost btn-sm" id="btnShareImpact">Share My Impact Card</button>' +
          '<button type="button" class="btn btn-soft btn-sm" data-go="home" data-dir="back">Back to Home</button>' +
        "</div>" +
      "</div>"
    );
  }

  function bindPoints(root) {
    var sh = root.querySelector("#btnShareImpact");
    if (sh) sh.addEventListener("click", function () { openShareModal("impact"); });
  }

  function animateCounters() {
    var a = lastAction || { points: 150, waterL: 3200, co2kg: 4.8 };
    countTo(document.getElementById("ptsCount"), a.points, 800);
    countTo(document.getElementById("waterCount"), a.waterL, 900);
    var co2 = document.getElementById("co2Count");
    if (co2) {
      var t0 = Date.now();
      function frame() {
        var p = Math.min(1, (Date.now() - t0) / 900);
        var eased = 1 - Math.pow(1 - p, 3);
        co2.textContent = (a.co2kg * eased).toFixed(1);
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
  }

  function htmlRewards() {
    var t = tierOf(state.points);
    var span = t.next - t.min;
    var pct = t.id === "guardian" ? 100 : Math.min(100, Math.round(((state.points - t.min) / span) * 100));
    var tabs = [["rewards", "Redeem"], ["badges", "Badges"], ["community", "Community"]];
    var body = "";
    if (dashTab === "rewards") {
      body = REWARDS.map(function (r) {
        var owned = (state.redeemed || []).filter(function (x) { return x.id === r.id; }).slice(-1)[0];
        var can = state.points >= r.cost;
        return '<div class="reward-row"><div class="info"><div class="nm">' + esc(r.name) + '</div><div class="sub">' +
          r.cost + " pts · " + esc(r.detail) + "</div>" +
          (owned ? '<div class="voucher">Code ' + esc(owned.code) + " · redeemed " + formatWhen(owned.at) + "</div>" : "") +
          '</div><button type="button" class="redeem-btn" data-redeem="' + r.id + '"' + (can ? "" : " disabled") + ">Redeem</button></div>";
      }).join("") +
      '<div class="section-h" style="margin-top:14px"><h2>Recent eco-actions</h2></div>' +
      (state.actions || []).slice(0, 6).map(function (a) {
        return '<div class="action-row"><div class="info"><div class="nm">' + esc(a.label) + '</div><div class="sub">' +
          formatWhen(a.at) + (a.pts ? "  ·  +" + a.pts + " pts" : "") + "</div></div></div>";
      }).join("");
    } else if (dashTab === "badges") {
      body = '<div class="badges-grid">' + achievements().map(function (b) {
        return '<div class="ach' + (b.on ? "" : " locked") + '"><div class="ic">' + (b.on ? badgeIcon() : lockIcon()) +
          '</div><div class="nm">' + esc(b.name) + '</div><div class="sub">' + esc(b.sub) + "</div></div>";
      }).join("") + "</div>";
    } else {
      var mine = { name: firstName() + " (you)", points: state.points, me: true };
      var board = BOARD_BASE.concat([mine]).sort(function (a, b) { return b.points - a.points; });
      body = '<p class="page-sub">Community challenge · No-new-buy week · 1,204 shoppers joined</p>' +
        board.map(function (p, i) {
          return '<div class="board-row' + (p.me ? " me" : "") + '"><div class="rank">' + (i + 1) + '</div><div class="info"><div class="nm">' +
            esc(p.name) + '</div><div class="sub">' + Number(p.points).toLocaleString("en-IN") + " GreenPoints</div></div></div>";
        }).join("");
    }

    return (
      '<div class="brand-row"><div class="brand">' + markSvg(18) + " Impact &amp; Rewards</div></div>" +
      '<p class="page-sub">Your circular loop after the decision.</p>' +
      '<div class="dash-stats">' +
        '<div class="dash-stat"><div class="k">Water</div><div class="v">' + formatCompact(state.waterSaved) + '</div><div class="u">L saved</div></div>' +
        '<div class="dash-stat"><div class="k">Carbon</div><div class="v">' + state.co2Saved + '</div><div class="u">kg avoided</div></div>' +
        '<div class="dash-stat"><div class="k">Actions</div><div class="v">' + state.ecoActions + '</div><div class="u">eco choices</div></div>' +
      "</div>" +
      '<div class="tier-card"><div class="k">Tier progress</div><div class="row"><h3>' + esc(t.name) + '</h3><div class="pts">' +
        Number(state.points).toLocaleString("en-IN") + (t.id === "guardian" ? "" : " / " + t.next.toLocaleString("en-IN")) + "</div></div>" +
        '<div class="tier-bar"><i id="tierFill" data-w="' + pct + '"></i></div>' +
        '<div class="next">Seedling → Eco Explorer → Green Champion → Planet Guardian' +
        (t.id === "guardian" ? "" : " · " + (t.next - state.points) + " pts to the next tier") + "</div></div>" +
      '<div class="dash-tabs">' + tabs.map(function (tb) {
        return '<button type="button" class="' + (dashTab === tb[0] ? "active" : "") + '" data-dashtab="' + tb[0] + '">' + tb[1] + "</button>";
      }).join("") + "</div>" + body
    );
  }

  function formatCompact(n) {
    if (n >= 1000) return (Math.round(n / 100) / 10).toFixed(1).replace(/\.0$/, "") + "k";
    return String(n);
  }

  function achievements() {
    var scans = (state.scans || []).length;
    var swaps = (state.actions || []).filter(function (a) { return /swap/i.test(a.label); }).length;
    var skips = (state.actions || []).filter(function (a) { return /skip/i.test(a.label); }).length;
    return [
      { name: "First Scan", sub: "Log a clothing tag", on: scans > 0 },
      { name: "Week Streak", sub: "Hold a 7-day eco streak", on: state.streak >= 7 },
      { name: "Eco Swapper", sub: "Choose a greener alternative", on: swaps > 0 },
      { name: "Skip Hero", sub: "Skip a high-impact buy", on: skips > 0 },
      { name: "Water Guardian", sub: "Save 5,000 L of water", on: state.waterSaved >= 5000 },
      { name: "Reward Redeemer", sub: "Redeem a GreenPoints reward", on: (state.redeemed || []).length > 0 },
      { name: "Closet Curator", sub: "Save 3 alternatives or scans", on: (state.saved || []).length >= 3 },
      { name: "Planet Voice", sub: "Share an impact card", on: !!(state.sharedOnce) }
    ];
  }

  function bindRewards(root) {
    root.querySelectorAll("[data-dashtab]").forEach(function (btn) {
      btn.addEventListener("click", function () { dashTab = btn.getAttribute("data-dashtab"); navigate("rewards"); });
    });
    root.querySelectorAll("[data-redeem]").forEach(function (btn) {
      btn.addEventListener("click", function () { redeemReward(btn.getAttribute("data-redeem")); });
    });
  }

  function animateTier() {
    var el = document.getElementById("tierFill");
    if (!el) return;
    var w = el.getAttribute("data-w");
    requestAnimationFrame(function () { el.style.width = w + "%"; });
  }

  function redeemReward(id) {
    var r = REWARDS.filter(function (x) { return x.id === id; })[0];
    if (!r) return;
    if (state.points < r.cost) { toast("You need " + r.cost + " GreenPoints to redeem this."); return; }
    openSheet(
      "<h2>Redeem reward?</h2>" +
      "<p class='page-sub'>" + esc(r.name) + " costs " + r.cost + " GreenPoints. This will be deducted from your balance and saved on this device.</p>" +
      '<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" id="rdCancel">Cancel</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="rdYes">Confirm redeem</button></div>',
      true
    );
    document.getElementById("rdCancel").addEventListener("click", closeModal);
    document.getElementById("rdYes").addEventListener("click", function () {
      state.points -= r.cost;
      var code = "SS-" + r.id.slice(0, 4).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
      state.redeemed = (state.redeemed || []).concat([{ id: r.id, name: r.name, code: code, at: Date.now(), cost: r.cost }]);
      state.actions = [{ label: "Redeemed: " + r.name, pts: 0, at: Date.now() }].concat(state.actions || []).slice(0, 20);
      saveState();
      closeModal();
      dashTab = "rewards";
      toast("Redeemed · code " + code);
      navigate("rewards");
    });
  }

  function htmlProfile() {
    var initials = (state.fullName || "DB").split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
    var prefs = state.preferences || {};
    var savedItems = (state.saved || []).map(function (id) {
      var g = garmentById(id);
      if (!g) {
        Object.keys(ALTERNATIVES).some(function (k) {
          return (ALTERNATIVES[k] || []).some(function (a) { if (a.id === id) { g = a; return true; } return false; });
        });
      }
      var name = g ? g.name : id;
      var score = g && g.score != null ? g.score : "";
      return '<button type="button" class="list-card" data-unsav="' + esc(id) + '"><span class="meta"><span class="nm">' + esc(name) +
        '</span><span class="sub">' + (score !== "" ? score + "/100 · " : "") + 'Saved</span></span><span class="pill-score tl-green">★</span></button>';
    }).join("") || '<div class="empty">Nothing saved yet — bookmark a score you want to revisit.</div>';
    var hist = (state.scans || []).slice().sort(function (a, b) { return b.at - a.at; }).map(function (s) {
      return '<div class="list-card"><span class="grade-sq bg-' + band(s.score) + '">' + gradeFor(s.score) + '</span><span class="meta"><span class="nm">' +
        esc(s.name) + '</span><span class="sub">' + formatWhen(s.at) + "  ·  " + s.score + "/100</span></span></div>";
    }).join("") || '<div class="empty">No scan history yet.</div>';

    return (
      '<div class="profile-hero"><div class="avatar">' + esc(initials) + "</div>" +
      "<h1>" + esc(state.fullName) + "</h1>" +
      '<div class="role">SustainStyle member · ' + esc(tierOf(state.points).name) + "</div>" +
      '<input class="name-edit" id="nameEdit" maxlength="48" value="' + esc(state.fullName) + '" aria-label="Display name" />' +
      "</div>" +
      '<div class="section-h"><h2>Sustainability preferences</h2></div>' +
      toggleHtml("vegan", "Prioritise vegan", "Prefer plant-based fibres and leather-free swaps", prefs.vegan) +
      toggleHtml("budgetFirst", "Budget-first", "Sort alternatives by price when you can", prefs.budgetFirst) +
      toggleHtml("localSecondhand", "Local / secondhand", "Surface pre-loved and no-buy options first", prefs.localSecondhand) +
      '<div class="section-h" style="margin-top:14px"><h2>Saved alternatives</h2></div>' + savedItems +
      '<div class="section-h" style="margin-top:14px"><h2>Full scan history</h2></div>' + hist +
      '<button type="button" class="btn btn-ghost btn-sm" id="btnFbProfile" style="margin-top:14px">Stage 7 · Usability feedback</button>' +
      '<p class="fine">Prototype by Dhwanan Bhatt · 2505556 · CRS AI — Critical and Creative Thinking. GreenPoints and impact figures persist in this browser.</p>'
    );
  }

  function toggleHtml(key, name, sub, on) {
    return '<button type="button" class="toggle' + (on ? " on" : "") + '" data-pref="' + key + '"><div><div class="nm">' +
      esc(name) + '</div><div class="sub">' + esc(sub) + '</div></div><span class="switch"><i></i></span></button>';
  }

  function bindProfile(root) {
    var input = root.querySelector("#nameEdit");
    if (input) {
      input.addEventListener("change", function () {
        var v = input.value.trim() || "Dhwanan Bhatt";
        state.fullName = v;
        state.userName = v.split(" ")[0];
        saveState();
        toast("Profile updated.");
        navigate("profile");
      });
    }
    root.querySelectorAll("[data-pref]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var k = btn.getAttribute("data-pref");
        state.preferences[k] = !state.preferences[k];
        saveState();
        navigate("profile");
      });
    });
    root.querySelectorAll("[data-unsav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-unsav");
        state.saved = (state.saved || []).filter(function (x) { return x !== id; });
        saveState();
        toast("Removed from saved.");
        navigate("profile");
      });
    });
    var fb = root.querySelector("#btnFbProfile");
    if (fb) fb.addEventListener("click", openFeedback);
  }

  function isSaved(id) { return (state.saved || []).indexOf(id) !== -1; }

  function toggleSave(g) {
    if (!g) return;
    if (isSaved(g.id)) {
      state.saved = state.saved.filter(function (x) { return x !== g.id; });
      toast("Removed bookmark.");
    } else {
      state.saved = (state.saved || []).concat([g.id]);
      toast("Saved to your wardrobe.");
    }
    saveState();
  }

  function openShareModal(kind) {
    var g = selected || garmentById("aerodenim");
    var a = lastAction;
    var title = kind === "impact" ? "My Eco-Impact" : "Eco-Score";
    var scoreLine = kind === "impact" && a
      ? "+" + a.points + " GreenPoints"
      : (g.score + " / 100  ·  Grade " + gradeFor(g.score));
    openSheet(
      "<h2>Share " + title + "</h2>" +
      '<div class="share-preview">' + markSvg(16) +
        '<div class="brand" style="color:#fff;margin:6px 0 10px">SustainStyle</div>' +
        "<div style='font-size:13px;color:#d8f3dc'>" + esc(g.name) + "</div>" +
        '<div class="big">' + esc(scoreLine) + "</div>" +
        (a ? '<div class="muted">~' + a.waterL.toLocaleString("en-IN") + " L water · ~" + a.co2kg + " kg CO₂ avoided</div>" : "") +
        '<div class="muted" style="margin-top:8px">Score first, then decide.</div>' +
      "</div>" +
      '<div class="btn-row"><button type="button" class="btn btn-soft btn-sm" id="btnCopyShare">Copy text</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="btnDlShare">Download PNG</button></div>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="btnCloseShare" style="margin-top:8px">Close</button>',
      true
    );
    document.getElementById("btnCloseShare").addEventListener("click", closeModal);
    document.getElementById("btnCopyShare").addEventListener("click", function () {
      var text = "I just used SustainStyle to score " + g.name + " at " + g.score + "/100 (Grade " + gradeFor(g.score) + ")." +
        (a ? " I " + a.label.replace(/^You /, "").replace(/\.$/, "") + " and earned +" + a.points + " GreenPoints, avoiding ~" + a.waterL + " L of water and ~" + a.co2kg + " kg CO2." : "") +
        " Score first, then decide. #SustainStyle";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { toast("Copied to clipboard."); }).catch(function () { fallbackCopy(text); });
      } else fallbackCopy(text);
    });
    document.getElementById("btnDlShare").addEventListener("click", function () {
      var url = drawShareCard(kind);
      var link = document.createElement("a");
      link.href = url;
      link.download = "sustainstyle-impact.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      state.sharedOnce = true;
      saveState();
      toast("Impact card downloaded.");
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("Copied to clipboard."); } catch (err) { toast("Copy not available on this device."); }
    ta.remove();
  }

  function drawShareCard(kind) {
    var g = selected || garmentById("aerodenim");
    var a = lastAction;
    var c = document.createElement("canvas");
    c.width = 900; c.height = 1140;
    var ctx = c.getContext("2d");
    var grd = ctx.createLinearGradient(0, 0, 900, 1140);
    grd.addColorStop(0, "#1B4332");
    grd.addColorStop(1, "#2D6A4F");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 900, 1140);
    ctx.fillStyle = "#95D5B2";
    ctx.font = "700 22px DM Sans, sans-serif";
    ctx.fillText("SUSTAINSTYLE", 72, 100);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 48px Fraunces, Georgia, serif";
    ctx.fillText(kind === "impact" ? "My Eco-Impact" : "Eco-Score", 72, 170);
    ctx.fillStyle = "#D8F3DC";
    ctx.font = "500 26px DM Sans, sans-serif";
    wrapText(ctx, g.name + (g.brand ? "  ·  " + g.brand : ""), 72, 230, 756, 34);
    ctx.fillStyle = "#FFE8A3";
    ctx.font = "700 96px Fraunces, Georgia, serif";
    var headline = kind === "impact" && a ? "+" + a.points + " pts" : String(g.score);
    ctx.fillText(headline, 72, 400);
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 28px DM Sans, sans-serif";
    ctx.fillText(kind === "impact" && a ? "GreenPoints earned" : "/ 100   Grade " + gradeFor(g.score), 72, 460);
    if (a) {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      roundRect(ctx, 72, 530, 340, 160, 24);
      ctx.fill();
      roundRect(ctx, 432, 530, 340, 160, 24);
      ctx.fill();
      ctx.fillStyle = "#95D5B2";
      ctx.font = "700 16px DM Sans, sans-serif";
      ctx.fillText("WATER SAVED", 96, 580);
      ctx.fillText("CO2 AVOIDED", 456, 580);
      ctx.fillStyle = "#fff";
      ctx.font = "700 44px Fraunces, Georgia, serif";
      ctx.fillText("~" + a.waterL.toLocaleString("en-IN") + " L", 96, 645);
      ctx.fillText("~" + a.co2kg + " kg", 456, 645);
    }
    ctx.fillStyle = "#D8F3DC";
    ctx.font = "500 22px DM Sans, sans-serif";
    ctx.fillText("Score first, then decide.", 72, 980);
    ctx.font = "500 18px DM Sans, sans-serif";
    ctx.fillText("Illustrative prototype  ·  Dhwanan Bhatt  ·  2505556", 72, 1040);
    return c.toDataURL("image/png");
  }

  function wrapText(ctx, text, x, y, max, lh) {
    var words = text.split(" ");
    var line = "";
    for (var n = 0; n < words.length; n++) {
      var test = line + words[n] + " ";
      if (ctx.measureText(test).width > max && n > 0) {
        ctx.fillText(line, x, y);
        line = words[n] + " ";
        y += lh;
      } else line = test;
    }
    ctx.fillText(line, x, y);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function openFeedback() {
    var entries = (state.feedback || []);
    var list = entries.length ? '<div class="feedback-list">' + entries.map(function (f) {
      return '<div class="fb-item"><div class="who">' + esc(f.name || "Anonymous") + (f.role ? " · " + esc(f.role) : "") +
        " · " + formatWhen(f.at) + "</div>" +
        "<div><b>Confusing?</b> " + esc(f.q1) + "</div>" +
        "<div><b>Improve?</b> " + esc(f.q2) + "</div>" +
        "<div><b>Screens clear?</b> " + esc(f.q3) + "</div></div>";
    }).join("") + "</div>" : '<p class="page-sub">No feedback yet — ask 2–3 classmates or a teacher to try the prototype.</p>';
    openSheet(
      "<h2>Stage 7 · Usability feedback</h2>" +
      '<p class="page-sub">The three FA-2 testing questions. Submissions stay on this device so you can export them into your Testing Log.</p>' +
      '<div class="field"><label for="fbName">Name (optional)</label><input id="fbName" placeholder="Peer or teacher name" /></div>' +
      '<div class="field"><label for="fbRole">Role</label><select id="fbRole"><option>Classmate</option><option>Teacher</option><option>Friend</option><option>Other</option></select></div>' +
      '<div class="field"><label for="fbQ1">Was anything confusing?</label><textarea id="fbQ1" placeholder="Navigation, labels, score meaning…"></textarea></div>' +
      '<div class="field"><label for="fbQ2">What would you improve?</label><textarea id="fbQ2" placeholder="A feature, a layout, a wording change…"></textarea></div>' +
      '<div class="field"><label for="fbQ3">Was the purpose of each screen clear?</label><textarea id="fbQ3" placeholder="Yes / no — and which screen felt unclear."></textarea></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" id="fbExport">Export log</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="fbSubmit">Submit feedback</button></div>' +
      list +
      '<button type="button" class="btn btn-ghost btn-sm" id="fbClose" style="margin-top:8px">Close</button>'
    );
    document.getElementById("fbClose").addEventListener("click", closeModal);
    document.getElementById("fbSubmit").addEventListener("click", function () {
      var q1 = document.getElementById("fbQ1").value.trim();
      var q2 = document.getElementById("fbQ2").value.trim();
      var q3 = document.getElementById("fbQ3").value.trim();
      if (!q1 && !q2 && !q3) { toast("Please answer at least one question."); return; }
      state.feedback = (state.feedback || []).concat([{
        name: document.getElementById("fbName").value.trim(),
        role: document.getElementById("fbRole").value,
        q1: q1, q2: q2, q3: q3, at: Date.now()
      }]);
      saveState();
      toast("Feedback saved on this device.");
      closeModal();
      openFeedback();
    });
    document.getElementById("fbExport").addEventListener("click", exportFeedback);
  }

  function exportFeedback() {
    var entries = state.feedback || [];
    if (!entries.length) { toast("No feedback to export yet."); return; }
    var lines = ["SustainStyle FA-2 Usability Testing Log", "Student: Dhwanan Bhatt  2505556", ""];
    entries.forEach(function (f, i) {
      lines.push("Entry " + (i + 1) + " — " + (f.name || "Anonymous") + " (" + f.role + ") — " + new Date(f.at).toLocaleString());
      lines.push("1. Was anything confusing? " + (f.q1 || "—"));
      lines.push("2. What would you improve? " + (f.q2 || "—"));
      lines.push("3. Was the purpose of each screen clear? " + (f.q3 || "—"));
      lines.push("");
    });
    var blob = new Blob([lines.join("\n")], { type: "text/plain" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "SustainStyle_FA2_Testing_Log.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
    toast("Testing log downloaded.");
  }

  function openBarcodeSheet() {
    openSheet(
      "<h2>Enter a barcode</h2>" +
      '<p class="page-sub">Try a demo code such as 8901000000341 (AeroDenim), 8901000000563 (Hoodie) or 8901000000915 (Hemp Overshirt).</p>' +
      '<div class="field"><label for="manCode">Barcode</label><input id="manCode" inputmode="numeric" placeholder="8901000000341" /></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" id="manCancel">Cancel</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="manGo">Look up</button></div>',
      true
    );
    document.getElementById("manCancel").addEventListener("click", closeModal);
    document.getElementById("manGo").addEventListener("click", function () {
      var code = document.getElementById("manCode").value.trim();
      closeModal();
      navigate("scanner", "forward");
      setTimeout(function () {
        var input = document.getElementById("barcodeInput");
        if (input) input.value = code;
        var found = GARMENTS.filter(function (g) { return g.barcode === code; })[0] || GARMENTS[0];
        startScan(found, { auto: true });
      }, 420);
    });
  }

  function launchConfetti() {
    var canvas = document.getElementById("confettiCanvas");
    if (!canvas) return;
    var screen = document.getElementById("phoneScreen");
    canvas.style.display = "block";
    canvas.width = screen.clientWidth;
    canvas.height = screen.clientHeight;
    var ctx = canvas.getContext("2d");
    var colors = ["#1B4332", "#2D6A4F", "#40916C", "#95D5B2", "#C4A35A", "#FFE8A3", "#D8F3DC", "#FFFFFF"];
    var bits = [];
    for (var i = 0; i < 90; i++) {
      bits.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 200,
        w: 5 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        vy: 2.2 + Math.random() * 3.2,
        vx: -1.2 + Math.random() * 2.4,
        rot: Math.random() * Math.PI,
        vr: -0.12 + Math.random() * 0.24,
        color: colors[i % colors.length]
      });
    }
    var start = Date.now();
    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bits.forEach(function (b) {
        b.x += b.vx; b.y += b.vy; b.rot += b.vr;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.restore();
      });
      if (Date.now() - start < 2200) confettiTimer = requestAnimationFrame(frame);
      else hideConfetti();
    }
    confettiTimer = requestAnimationFrame(frame);
  }

  function hideConfetti() {
    if (confettiTimer) cancelAnimationFrame(confettiTimer);
    confettiTimer = null;
    var canvas = document.getElementById("confettiCanvas");
    if (canvas) {
      var ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = "none";
    }
  }

  function markSvg(size) {
    return '<span class="mark" style="width:' + size + "px;height:" + size + 'px">' +
      '<svg width="' + Math.round(size * 0.62) + '" height="' + Math.round(size * 0.62) + '" viewBox="0 0 24 24" fill="none">' +
      '<path d="M12 3c6 4 9 10 9 16-5 0-9-2.5-9-2.5S8 19 3 19C3 13 6 7 12 3Z" fill="#D8F3DC"/>' +
      '<path d="M12 8v10" stroke="#1B4332" stroke-width="1.8" stroke-linecap="round"/></svg></span>';
  }
  function camIcon() {
    return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D8F3DC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.2"/><path d="M8 7 9.2 4.8h5.6L16 7"/></svg>';
  }
  function chevron() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5 8 12l7 7"/></svg>';
  }
  function checkIcon() {
    return '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#15803D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17.5 19 7"/></svg>';
  }
  function badgeIcon() {
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1B4332" stroke-width="1.8"><path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.8 7.2 17.9l.9-5.4L4.2 8.7l5.4-.8L12 3Z"/></svg>';
  }
  function lockIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  }
  function miniLeaf() {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3c6 4 9 10 9 16-5 0-9-2.5-9-2.5S8 19 3 19C3 13 6 7 12 3Z" fill="#2D6A4F"/><path d="M12 8v10" stroke="#D8F3DC" stroke-width="1.6" stroke-linecap="round"/></svg>';
  }

  function toggleFullscreen() {
    document.body.classList.toggle("fullscreen");
    var btn = document.getElementById("btnFullscreen");
    if (btn) btn.textContent = document.body.classList.contains("fullscreen") ? "Exit Fullscreen" : "Fullscreen";
  }

  function confirmReset() {
    openSheet(
      "<h2>Reset demo data?</h2>" +
      "<p class='page-sub'>This clears GreenPoints, streak, scans, saved items, redeemed vouchers and feedback stored in this browser, and restores the FA-1 starting balance (1,240 pts, 6-day streak).</p>" +
      '<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" id="rsCancel">Cancel</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="rsYes">Reset demo</button></div>',
      true
    );
    document.getElementById("rsCancel").addEventListener("click", closeModal);
    document.getElementById("rsYes").addEventListener("click", function () { closeModal(); resetState(); });
  }

  function bindChrome() {
    document.getElementById("btnFullscreen").addEventListener("click", toggleFullscreen);
    document.getElementById("btnFeedback").addEventListener("click", openFeedback);
    document.getElementById("btnReset").addEventListener("click", confirmReset);
    document.querySelectorAll("#tabbar .tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var to = tab.getAttribute("data-tab");
        var back = (to === "home" && current !== "home");
        navigate(to, back ? "back" : "forward");
      });
    });
    var more = document.getElementById("btnMobileMore");
    if (more) more.addEventListener("click", function () {
      openSheet(
        "<h2>Prototype tools</h2>" +
        '<button type="button" class="btn btn-soft btn-sm" id="mFb" style="margin-bottom:8px">Stage 7 · Usability feedback</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="mReset" style="margin-bottom:8px">Reset demo data</button>' +
        '<p class="page-sub">Jump the FA-1 six-screen journey</p>' +
        FLOW.map(function (s, i) {
          return '<button type="button" class="btn btn-ghost btn-sm" data-mflow="' + s.id + '" style="margin-bottom:6px">' + (i + 1) + ". " + esc(s.label) + "</button>";
        }).join("") +
        '<button type="button" class="btn btn-primary btn-sm" id="mClose" style="margin-top:8px">Close</button>'
      );
      document.getElementById("mFb").addEventListener("click", function () { closeModal(); openFeedback(); });
      document.getElementById("mReset").addEventListener("click", function () { closeModal(); confirmReset(); });
      document.getElementById("mClose").addEventListener("click", closeModal);
      document.querySelectorAll("[data-mflow]").forEach(function (b) {
        b.addEventListener("click", function () { closeModal(); jumpTo(b.getAttribute("data-mflow")); });
      });
    });
  }

  function boot() {
    tickClock();
    setInterval(tickClock, 15000);
    bindChrome();
    renderToolbar();
    var start = "home";
    try {
      var q = new URLSearchParams(location.search || "").get("screen");
      if (q && "home scanner score alternatives points rewards profile".split(" ").indexOf(q) !== -1) start = q;
    } catch (err) {}
    if ((start === "score" || start === "alternatives" || start === "points") && !selected) {
      selected = garmentById("aerodenim");
    }
    if (start === "points" && !lastAction) {
      var best = (ALTERNATIVES[selected.id] || [])[0];
      lastAction = {
        type: "swap",
        points: 150,
        waterL: best ? best.savings.waterL : 3200,
        co2kg: best ? best.savings.co2kg : 4.8,
        label: "You chose the second-hand eco swap.",
        preview: true
      };
    }
    navigate(start, "forward");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
