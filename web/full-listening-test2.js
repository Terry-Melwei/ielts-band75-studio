/* ==========================================================================
   IELTS Listening — Full Exam 2 (Complete Linked 4-Part Mock · 40 Questions)
   4 Offline Multi-Accent Practice Audio Tracks (.m4a) + Interactive SVG Map
   Self-contained offline module mounting into #pane-listening-t2
   ========================================================================== */
(function () {
  "use strict";

  var MOD = "listening";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[£$,]/g, "")
      .replace(/\s+/g, " ");
  }

  /* ========================================================================
     INTERACTIVE INLINE SVG MAP: HARBOURFRONT BOTANIC CONSERVATORY (Q11–16)
     ======================================================================== */
  function renderBotanicMapSVG(prefix, boxStates) {
    var states = boxStates || {};
    var boxes = [
      { id: "A", x: 64,  y: 230, label: "A" },  // Q12 Seed Vault (west side along West Path)
      { id: "B", x: 108, y: 74,  label: "B" },  // Q15 Herb Terrace (north-west, overlooking Pond)
      { id: "C", x: 478, y: 66,  label: "C" },  // Q11 Orchid Gallery (north-east corner, behind Glass Pavilion)
      { id: "D", x: 268, y: 74,  label: "D" },  // distractor north-center
      { id: "E", x: 162, y: 214, label: "E" },  // distractor west of fountain
      { id: "F", x: 374, y: 214, label: "F" },  // Q13 Bamboo Courtyard (east of Central Fountain, south of Glass Pavilion)
      { id: "G", x: 184, y: 318, label: "G" },  // Q16 Gift Shop (immediately inside Main Entrance on the left)
      { id: "H", x: 474, y: 318, label: "H" }   // Q14 Education Centre (south-east corner, beside River Walkway)
    ];

    var boxesMarkup = boxes.map(function (b) {
      var st = states[b.id] || {};
      var fill = st.fill || "#FFFFFF";
      var stroke = st.stroke || "#13293D";
      var badge = st.badge
        ? '<text x="' + (b.x + 16) + '" y="' + (b.y + 41) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="' + (st.badgeColor || "#146C4E") + '">' + esc(st.badge) + '</text>'
        : "";
      return (
        '<g data-lt2-box="' + b.id + '">' +
          '<rect x="' + b.x + '" y="' + b.y + '" width="32" height="28" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
          '<text x="' + (b.x + 16) + '" y="' + (b.y + 19) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#13293D" font-family="ui-monospace, monospace">' + b.label + '</text>' +
          badge +
        '</g>'
      );
    }).join("");

    return (
      '<svg id="' + prefix + '-svg" viewBox="0 0 660 410" role="img" aria-label="Harbourfront Botanic Conservatory Map showing Main Entrance, Central Fountain, Pond, Glass Pavilion, West Path, River Walkway, Compass, and Boxes A to H">' +
        '<rect x="0" y="0" width="660" height="410" fill="#FFFFFF"/>' +
        '<text x="295" y="24" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-weight="700" fill="#13293D">Harbourfront Botanic Conservatory</text>' +

        /* Outer grounds boundary */
        '<rect x="36" y="44" width="516" height="326" fill="#FAF9F6" stroke="#13293D" stroke-width="2.2" rx="4"/>' +

        /* River band along East/South-East edge */
        '<path d="M 552 260 L 552 370 L 380 370" fill="none" stroke="#94A3B8" stroke-width="6" stroke-dasharray="6,4"/>' +
        '<text x="456" y="388" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">River Walkway &amp; Harbour Edge</text>' +

        /* Main Walkways */
        '<g fill="none" stroke="#CBD5E1" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M 282 370 L 282 228"/>' +
          '<path d="M 282 228 L 410 228"/>' +
          '<path d="M 282 346 L 80 346 L 80 154 L 146 154"/>' +
          '<path d="M 282 346 L 490 346"/>' +
          '<path d="M 282 228 L 282 146 L 440 146"/>' +
        '</g>' +
        '<g fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M 282 370 L 282 228"/>' +
          '<path d="M 282 228 L 410 228"/>' +
          '<path d="M 282 346 L 80 346 L 80 154 L 146 154"/>' +
          '<path d="M 282 346 L 490 346"/>' +
          '<path d="M 282 228 L 282 146 L 440 146"/>' +
        '</g>' +

        /* West Path label */
        '<text x="58" y="295" font-size="10.5" font-weight="700" fill="#52606D" transform="rotate(-90 58 295)">West Path</text>' +

        /* Landmarks */
        '<ellipse cx="146" cy="148" rx="48" ry="26" fill="#E6F4EE" stroke="#146C4E" stroke-width="1.6"/>' +
        '<text x="146" y="152" text-anchor="middle" font-size="12.5" font-weight="700" fill="#13293D">Pond</text>' +

        '<rect x="354" y="114" width="154" height="58" rx="4" fill="#FFFFFF" stroke="#13293D" stroke-width="1.8"/>' +
        '<text x="431" y="148" text-anchor="middle" font-size="13" font-weight="700" fill="#13293D">Glass Pavilion</text>' +

        '<circle cx="282" cy="228" r="28" fill="#E6F4EE" stroke="#146C4E" stroke-width="1.8"/>' +
        '<text x="282" y="225" text-anchor="middle" font-size="10.5" font-weight="700" fill="#13293D">Central</text>' +
        '<text x="282" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#13293D">Fountain</text>' +

        /* Main Entrance */
        '<rect x="224" y="358" width="116" height="24" rx="3" fill="#13293D"/>' +
        '<text x="282" y="374" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">Main Entrance</text>' +

        /* Compass Rose */
        '<g transform="translate(606,108)">' +
          '<line x1="0" y1="-26" x2="0" y2="26" stroke="#13293D" stroke-width="2"/>' +
          '<line x1="-24" y1="0" x2="24" y2="0" stroke="#13293D" stroke-width="2"/>' +
          '<polygon points="0,-30 -4,-20 4,-20" fill="#13293D"/>' +
          '<text x="0" y="-36" text-anchor="middle" font-size="12.5" font-weight="800" fill="#13293D">N</text>' +
          '<text x="0" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#52606D">S</text>' +
          '<text x="-35" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#52606D">W</text>' +
          '<text x="35" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#52606D">E</text>' +
        '</g>' +

        boxesMarkup +
      '</svg>'
    );
  }

  /* ========================================================================
     TEST 2 DATA: 4 PARTS · EXACTLY 40 CONSECUTIVE QUESTIONS (Q1–40)
     ======================================================================== */
  var PART_META = {
    t2_part1: { num: 1, title: "Part 1 (Q1–10): Pelican Bay Coastal Kayak Club", taskType: "Form Completion (ONE WORD AND/OR A NUMBER)", audio: "audio/practice_t2_part1_coastal_kayak.m4a", voices: "AU + UK Voices" },
    t2_part2: { num: 2, title: "Part 2 (Q11–20): Harbourfront Botanic Conservatory", taskType: "Map Labeling + Two-of-Five Multi-Select", audio: "audio/practice_t2_part2_botanic_dome.m4a", voices: "IE Voice" },
    t2_part3: { num: 3, title: "Part 3 (Q21–30): Bioluminescent Algae Field Project", taskType: "Academic MCQ + Matching Editing Decisions", audio: "audio/practice_t2_part3_bioluminescent_algae.m4a", voices: "ZA + UK Voices" },
    t2_part4: { num: 4, title: "Part 4 (Q31–40): Vertical Forests & Biophilic High-Rises", taskType: "Academic Lecture Notes (ONE WORD ONLY)", audio: "audio/practice_t2_part4_vertical_forests.m4a", voices: "US Voice" }
  };

  var P1_ITEMS = [
    { q: 1, label: "Caller surname: Oliver ____", key: "Brennan", accept: ["brennan"], trap: "Spelt aloud letter by letter: B-R-E-N-N-A-N (double 'N')." },
    { q: 2, label: "Current local address: ____ Harbourview Road", key: "14", accept: ["14", "fourteen"], trap: "Self-correction trap: 'used to live at number forty, but now I am at fourteen Harbourview Road'." },
    { q: 3, label: "Day booked for coastal paddle", key: "Saturday", accept: ["saturday"], trap: "Distractor trap: Friday is booked out by a visiting school group; spaces remain on Saturday." },
    { q: 4, label: "Discounted student trip fee: £ ____", key: "36.50", accept: ["36.50", "36.5", "36,50"], trap: "Standard adult fee is £42, but student discount reduces it to £36.50." },
    { q: 5, label: "Personal gear paddler must bring: paddling ____", key: "gloves", accept: ["gloves"], trap: "Plural '-s' mandatory: wetsuits, jackets, and sun hats are supplied; bring your own 'gloves'." },
    { q: 6, label: "Registered kayaking skill level", key: "beginner", accept: ["beginner"], trap: "Three bands listed (beginner, intermediate, advanced); caller registers as 'beginner'." },
    { q: 7, label: "Medical condition noted on safety form", key: "asthma", accept: ["asthma"], trap: "No food allergies; caller notes mild 'asthma' (watch silent 'th' spelling)." },
    { q: 8, label: "Meeting landmark: beside the old ____", key: "lighthouse", accept: ["lighthouse"], trap: "Distractor trap: wooden pier is closed for repairs; meet beside the old 'lighthouse'." },
    { q: 9, label: "Required arrival time for briefing", key: "8:30", accept: ["8:30", "08:30", "8.30", "08.30", "8:30 am", "8:30am"], trap: "Temporal trap: boats launch at 9:00, so paddlers must arrive at 8:30 sharp." },
    { q: 10, label: "Free storage inside boathouse reception: ____", key: "lockers", accept: ["lockers"], trap: "Plural '-s' mandatory: 'free lockers inside the boathouse reception'." }
  ];

  var P2_MAP_ITEMS = [
    { q: 11, label: "Orchid Gallery", key: "C", trap: "Temporal trap: used to be beside the Pond; relocated to north-east corner behind Glass Pavilion -> C." },
    { q: 12, label: "Seed Vault", key: "A", trap: "Follow West Path north from Main Entrance; building on western side before curve to Pond -> A." },
    { q: 13, label: "Bamboo Courtyard", key: "F", trap: "Walk north to Central Fountain, turn right -> directly east of Fountain and south of Glass Pavilion -> F." },
    { q: 14, label: "Education Centre", key: "H", trap: "Turn right from Main Entrance along River Walkway to south-east corner -> H." },
    { q: 15, label: "Herb Terrace", key: "B", trap: "North-west side of the map, sitting right above the Pond -> B." },
    { q: 16, label: "Gift Shop", key: "G", trap: "Immediately inside Main Entrance on the southern side, left of the main walkway -> G." }
  ];

  var P2_PAIR_GROUPS = [
    {
      id: "lt2_q17_18",
      qs: [17, 18],
      stem: "Which TWO things are included in a standard admission ticket today?",
      keys: ["B", "E"],
      options: [
        { l: "A", text: "A guided specialist photography walk" },
        { l: "B", text: "A multilingual audio guide handset" },
        { l: "C", text: "Access to the rooftop viewing deck" },
        { l: "D", text: "Complimentary printed seed packets" },
        { l: "E", text: "The electric shuttle boat to the ferry terminal" }
      ],
      trap: "Photography walk costs £10 extra (A), rooftop is closed (C), seed packets were discontinued (D). Included: audio guide (B) + shuttle boat (E)."
    },
    {
      id: "lt2_q19_20",
      qs: [19, 20],
      stem: "Which TWO seasonal rules or changes apply this autumn?",
      keys: ["A", "D"],
      options: [
        { l: "A", text: "Camera tripods are not allowed inside the glasshouse." },
        { l: "B", text: "All visitors must bring their own umbrellas for outdoor paths." },
        { l: "C", text: "The conservatory gardens now close at 3 p.m. daily." },
        { l: "D", text: "The conservatory café closes earlier on Tuesdays." },
        { l: "E", text: "Assistance dogs are temporarily restricted from entry." }
      ],
      trap: "Gardens stay open until 6 p.m. (C false); covered arcades protect from rain (B); assistance dogs remain welcome (E). Changes: no tripods in glasshouse (A) + café closes at 3 p.m. on Tuesdays (D)."
    }
  ];

  var P3_MCQ_ITEMS = [
    {
      q: 21,
      stem: "What surprised BOTH Tessa and Liam during their tank observations?",
      key: "C",
      options: [
        { l: "A", text: "How difficult it was to keep the algae alive in portable tanks" },
        { l: "B", text: "How long it took to calibrate the low-light camera" },
        { l: "C", text: "How rapidly the light faded once they stopped stirring the water" }
      ],
      trap: "Both expected tank survival (A) and calibration (B) to be hard, but both went smoothly. Both were surprised the glow vanished in barely two seconds (= C)."
    },
    {
      q: 22,
      stem: "What criticism does Tessa make of the three earlier coastal studies?",
      key: "A",
      options: [
        { l: "A", text: "Their sample size was too small to support broad conclusions." },
        { l: "B", text: "Their laboratory instruments were outdated and inaccurate." },
        { l: "C", text: "They failed to consult local environmental regulators." }
      ],
      trap: "Instruments were actually expensive (eliminates B). Tessa criticises collecting from only two coves on one evening ('such a tiny sample size') -> A."
    },
    {
      q: 23,
      stem: "Which extra measurement do both students agree to add on Friday?",
      key: "B",
      options: [
        { l: "A", text: "Lunar brightness above the cove" },
        { l: "B", text: "Water salinity at every depth" },
        { l: "C", text: "Wind speed across the bay" }
      ],
      trap: "Liam suggests lunar brightness (A), but Tessa rejects it due to fluctuating cloud cover. Both agree to log water salinity alongside temperature -> B."
    },
    {
      q: 24,
      stem: "How do the students decide to present their findings at next week's seminar?",
      key: "B",
      options: [
        { l: "A", text: "By handing out printed colour photographs" },
        { l: "B", text: "By showing an interactive time-lapse video" },
        { l: "C", text: "By bringing a live jar of algae into the lecture room" }
      ],
      trap: "Tessa initially considered photos (A) or a live jar (C); Liam rejects both and proposes an interactive time-lapse video, which Tessa enthusiastically accepts -> B."
    }
  ];

  var P3_ACTIONS = [
    { k: "A", text: "Expand with more data" },
    { k: "B", text: "Cut / remove from main text" },
    { k: "C", text: "Re-verify calculations or raw numbers" },
    { k: "D", text: "Leave unchanged" }
  ];

  var P3_MATCH_ITEMS = [
    { q: 25, label: "Literature review", key: "B", trap: "Too long (nearly 2,000 words of 1980s summaries) -> 'cut at least half' -> B." },
    { q: 26, label: "Sampling methodology", key: "D", trap: "Dr. Patel praised it as crystal clear and reproducible -> 'leave completely unchanged' -> D." },
    { q: 27, label: "Nutrient concentration chart", key: "C", trap: "Suspicious day-four nitrogen spike; suspect mistyped decimal -> 're-verify raw numbers' -> C." },
    { q: 28, label: "Economic tourism impact", key: "A", trap: "Only one brief paragraph -> 'expand by adding real visitor revenue figures' -> A." },
    { q: 29, label: "Statistical error bars", key: "C", trap: "Uncertain about copied standard deviation formula -> 're-verify calculations from scratch' -> C." },
    { q: 30, label: "Equipment budget table", key: "B", trap: "Invoices already in Appendix B -> 'cut the budget table out of the main text' -> B." }
  ];

  var P4_ITEMS = [
    { q: 31, group: "Environmental Performance", label: "Dense deciduous foliage provides natural ____ across glass facades in summer.", key: "shade", trap: "Exact uncountable noun 'shade' ('casts natural shade across glass facades')." },
    { q: 32, group: "Environmental Performance", label: "Leafy canopies trap fine dust and absorb street-level traffic ____ .", key: "noise", trap: "Exact noun 'noise' ('absorbing significant amounts of street-level traffic noise')." },
    { q: 33, group: "Structural Engineering", label: "Cantilevered balconies must be poured from thick reinforced ____ to hold wet soil.", key: "concrete", trap: "Distractor check: lightweight aluminium decks cannot be used; reinforced 'concrete' is required." },
    { q: 34, group: "Structural Engineering", label: "At eighty metres above ground, saplings face severe ____ .", key: "wind", trap: "Exact noun 'wind' ('experience severe wind that would snap ordinary park saplings')." },
    { q: 35, group: "Structural Engineering", label: "Engineers fasten tree trunks with concealed steel ____ bolted into the frame.", key: "anchors", trap: "Plural '-s' mandatory: 'concealed steel anchors bolted straight into the structural frame'." },
    { q: 36, group: "Irrigation & Maintenance", label: "Modern vertical forests collect ____ from rooftops rather than using drinking water.", key: "rainwater", trap: "Single compound word 'rainwater' ('collect rainwater from rooftops and terraces')." },
    { q: 37, group: "Irrigation & Maintenance", label: "Automated drip lines are guided by electronic ____ monitoring soil moisture.", key: "sensors", trap: "Plural '-s' mandatory: 'electronic sensors embedded inside every planter bed'." },
    { q: 38, group: "Irrigation & Maintenance", label: "Twice a year, trained abseiling ____ descend on ropes to prune branches.", key: "gardeners", trap: "Plural '-s' mandatory: 'trained abseiling gardeners who descend the facade on ropes'." },
    { q: 39, group: "Biodiversity & Equity", label: "Milan's towers now provide sheltered nesting sites for migratory ____ .", key: "birds", trap: "Plural '-s' mandatory: 'more than twenty species of migratory birds'." },
    { q: 40, group: "Biodiversity & Equity", label: "Sociologists warn that luxury vertical forests can worsen housing ____ in city centres.", key: "affordability", trap: "Exact abstract noun 'affordability' ('worsen housing affordability in already expensive city centres')." }
  ];

  var TRANSCRIPTS = {
    t2_part1: "Receptionist (AU): Good morning, Pelican Bay Coastal Kayak Club, Claire speaking. How can I help you today?\nOliver (UK): Hi Claire. I saw your poster on campus and I'd like to book a place on one of your guided coastal trips.\nClaire: Could I start with your full name? — Oliver: Oliver Brennan, spelt B-R-E-N-N-A-N.\nClaire: Current local address? — Oliver: I used to live at number 40, but now I am at 14 Harbourview Road.\nClaire: Friday is completely booked out by a school group; we still have three spaces on Saturday.\nOliver: Saturday works fine. How much is the trip? — Claire: Standard adult fee is £42, but with student discount it is £36.50.\nClaire: We supply wetsuits, waterproof jackets, and spare sun hats. Please bring your own paddling gloves.\nOliver: I've only paddled on a calm lake twice, so I should register as a beginner. No food allergies, but I have mild asthma.\nClaire: Normally we meet at the wooden pier, which is under repair, so please meet beside the old lighthouse. Boats launch at 9:00, so arrive at 8:30 sharp for briefing. Free lockers are available inside the boathouse reception.",
    t2_part2: "Guide (IE): Welcome to Harbourfront Botanic Conservatory! Starting at the Main Entrance facing north toward the Central Fountain:\n• Orchid Gallery: relocated from the Pond to the north-east corner behind the Glass Pavilion (Box C).\n• Seed Vault: follow West Path north from Main Entrance; on the western side before the curve to the Pond (Box A).\n• Bamboo Courtyard: north to Central Fountain, turn right — east of Fountain, south of Glass Pavilion (Box F).\n• Education Centre: right from Main Entrance along River Walkway to the south-east corner (Box H).\n• Herb Terrace: north-west side, right above the Pond (Box B).\n• Gift Shop: immediately inside Main Entrance on the southern side, left of main walkway (Box G).\nAdmission includes a free multilingual audio guide (B) and electric shuttle boat to the ferry terminal (E). Photography walk costs £10 extra, rooftop is closed, seed packets discontinued.\nAutumn changes: camera tripods banned inside the Glass Pavilion (A), and conservatory café closes earlier at 3 p.m. on Tuesdays (D).",
    t2_part3: "Tessa (ZA) & Liam (UK): Both thought keeping algae alive or calibrating the camera would be hard, but both went smoothly; both were genuinely surprised how quickly the glow vanished—barely two seconds—after stirring stopped (Q21: C).\nTessa criticises earlier studies for tiny sample sizes—only two coves on one evening (Q22: A).\nLiam suggests lunar brightness, Tessa rejects it due to cloud cover; both agree to log water salinity alongside temperature (Q23: B).\nLiam rejects printed photos and live jars, proposing an interactive time-lapse video; Tessa loves it (Q24: B).\nEditing plan: Literature review -> Cut (Q25: B); Sampling methodology -> Leave unchanged (Q26: D); Nutrient concentration chart -> Re-verify raw numbers (Q27: C); Economic tourism impact -> Expand with kayak operator revenue (Q28: A); Statistical error bars -> Re-verify standard deviation formula (Q29: C); Equipment budget table -> Cut from main text since Appendix B covers it (Q30: B).",
    t2_part4: "Professor (US): Vertical forests embed trees onto cantilevered high-rise balconies. Dense deciduous foliage casts natural shade across glass facades (Q31) and absorbs street-level traffic noise (Q32). Balconies must be poured from thick reinforced concrete (Q33) rather than aluminium. At 80m height, trees face severe wind (Q34), so engineers fasten trunks with concealed steel anchors (Q35). Systems harvest rainwater (Q36) into tanks, delivered by drip lines guided by electronic sensors (Q37). Trained abseiling gardeners (Q38) prune canopies twice a year. Towers provide nesting sites for migratory birds (Q39), though high costs prompt concerns over housing affordability (Q40)."
  };

  /* ========================================================================
     MOUNT FULL EXAM 2 INTO #pane-listening-t2
     ======================================================================== */
  function mountListeningTest2() {
    var host = document.getElementById("pane-listening-t2");
    if (!host || typeof IELTSCore === "undefined") return;

    var activePart = "t2_part1";
    var examTimer = null;
    var lastMapStates = {};

    var html =
      '<div class="full-score-strip" id="lt2-score-strip">' +
        '<div class="fs-metrics">' +
          '<div><div class="fs-item-lbl">Full Exam 2 Clock (40m)</div><div class="fs-item-val" id="lt2-clock">40:00</div></div>' +
          '<div><div class="fs-item-lbl">Answered</div><div class="fs-item-val" id="lt2-answered">0 / 40</div></div>' +
          '<div><div class="fs-item-lbl">Combined Raw Score</div><div class="fs-item-val" id="lt2-raw">&mdash; / 40</div></div>' +
          '<div><div class="fs-item-lbl">Official Band</div><div class="fs-item-val" id="lt2-band">&mdash;</div></div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="lt2-start">Start 40:00</button>' +
          '<button type="button" class="btn btn-outline btn-sm" style="background:#FFFFFF;" id="lt2-pause">Pause</button>' +
          '<button type="button" class="btn btn-outline btn-sm" style="background:#FFFFFF;" id="lt2-reset">Reset</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="lt2-grade-all">Grade All 40 Qs</button>' +
        '</div>' +
      '</div>' +

      '<div class="anchor-card" style="margin-bottom:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
        '<div><strong>Exam-Calibrated Full Mock 2 (4 Linked Parts &bull; 40 Qs &bull; Offline Multi-Accent Audio):</strong> Each part includes an offline spoken track (AU / UK / IE / ZA / US voices) matching all 40 questions.</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">' +
          '<label style="font-size:0.8rem;font-weight:600;color:var(--navy);display:inline-flex;align-items:center;gap:6px;cursor:pointer;">' +
            '<input type="checkbox" id="lt2-autoplay-next" checked /> Play Next Part Automatically' +
          '</label>' +
          '<span style="display:inline-flex;gap:4px;">' +
            '<button type="button" class="btn btn-outline btn-sm lt2-speed" data-spd="0.85">0.85x</button>' +
            '<button type="button" class="btn btn-primary btn-sm lt2-speed" data-spd="1">1.0x</button>' +
            '<button type="button" class="btn btn-outline btn-sm lt2-speed" data-spd="1.15">1.15x</button>' +
          '</span>' +
        '</div>' +
      '</div>' +

      '<div class="task-selector" id="lt2-pills" role="tablist" aria-label="Full Exam 2 Parts">' +
        '<button type="button" class="task-pill active" data-lt2-part="t2_part1" id="lt2-pill-t2_part1">Part 1 (Q1&ndash;10): Coastal Kayak Club</button>' +
        '<button type="button" class="task-pill" data-lt2-part="t2_part2" id="lt2-pill-t2_part2">Part 2 (Q11&ndash;20): Botanic Conservatory</button>' +
        '<button type="button" class="task-pill" data-lt2-part="t2_part3" id="lt2-pill-t2_part3">Part 3 (Q21&ndash;30): Bioluminescent Algae</button>' +
        '<button type="button" class="task-pill" data-lt2-part="t2_part4" id="lt2-pill-t2_part4">Part 4 (Q31&ndash;40): Vertical Forests</button>' +
      '</div>';

    /* Build each of the 4 part panes */
    ["t2_part1", "t2_part2", "t2_part3", "t2_part4"].forEach(function (pid, idx) {
      var meta = PART_META[pid];
      var nextPid = idx < 3 ? ["t2_part1", "t2_part2", "t2_part3", "t2_part4"][idx + 1] : null;
      html += '<div class="part-pane' + (idx === 0 ? " active" : "") + '" id="lt2-pane-' + pid + '">';

      /* Offline Audio Player Bar */
      html +=
        '<div class="audio-bar">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<strong style="font-size:0.84rem;color:var(--navy);">' + esc(meta.title) + ' &bull; Offline Practice Audio (TTS Stand-In &bull; ' + esc(meta.voices) + ')</strong>' +
            '<span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-soft);">' + esc(meta.audio) + '</span>' +
          '</div>' +
          '<audio controls preload="metadata" id="lt2-audio-' + pid + '" src="' + esc(meta.audio) + '"></audio>' +
        '</div>';

      /* Part-specific Question Layout */
      if (pid === "t2_part1") {
        html += '<div class="card"><div class="card-header" style="margin-bottom:10px;"><div><div class="chain-tag">Part 1 &bull; Q1&ndash;10</div><h3 class="card-title">Pelican Bay Coastal Kayak Club &mdash; Booking Form</h3><p class="card-sub">Write <strong>ONE WORD AND/OR A NUMBER</strong> for each answer.</p></div><span class="part-score-badge" id="lt2-badge-t2_part1">Not graded</span></div>';
        P1_ITEMS.forEach(function (it) {
          html +=
            '<div class="q-row" id="lt2-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.label) + '</span></div><span id="lt2-qbadge-' + it.q + '"></span></div>' +
              '<input type="text" class="q-input" id="lt2-qinp-' + it.q + '" data-lt2-part="t2_part1" autocomplete="off" spellcheck="false" placeholder="ONE WORD AND/OR A NUMBER..." />' +
              '<div class="q-rationale" id="lt2-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        html += '</div>';
      } else if (pid === "t2_part2") {
        html += '<div class="practice-split">';
        html +=
          '<div class="card sticky-pane">' +
            '<div class="card-header" style="margin-bottom:8px;"><div><div class="chain-tag">Part 2 &bull; Q11&ndash;16 Map</div><h3 class="card-title">Harbourfront Botanic Conservatory</h3></div>' +
            '<button type="button" class="btn btn-outline btn-sm" id="lt2-zoom-map">Zoom Map</button></div>' +
            '<div id="lt2-map-mount"></div>' +
            '<p style="font-size:0.78rem;color:var(--ink-soft);margin-top:8px;">Start at <strong>Main Entrance (South)</strong> facing North toward Central Fountain. Choose letters A&ndash;H.</p>' +
          '</div>';
        html += '<div class="card"><div class="card-header" style="margin-bottom:10px;"><div><div class="chain-tag">Part 2 &bull; Q11&ndash;20</div><h3 class="card-title">Map Labeling &amp; Two-of-Five Multi-Select</h3></div><span class="part-score-badge" id="lt2-badge-t2_part2">Not graded</span></div>';
        P2_MAP_ITEMS.forEach(function (it) {
          html +=
            '<div class="q-row" id="lt2-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.label) + '</span></div><span id="lt2-qbadge-' + it.q + '"></span></div>' +
              '<select class="q-select" id="lt2-qinp-' + it.q + '" data-lt2-part="t2_part2">' +
                '<option value="">— Select letter (A–H) —</option>' +
                ["A","B","C","D","E","F","G","H"].map(function (L) { return '<option value="' + L + '">Box ' + L + '</option>'; }).join("") +
              '</select>' +
              '<div class="q-rationale" id="lt2-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        P2_PAIR_GROUPS.forEach(function (grp) {
          html +=
            '<div class="q-row" id="lt2-qrow-' + grp.id + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + grp.qs[0] + '&ndash;' + grp.qs[1] + '.</span> <span>' + esc(grp.stem) + ' <em>(Choose TWO letters, A&ndash;E)</em></span></div><span id="lt2-qbadge-' + grp.id + '"></span></div>' +
              '<div class="mcq-options">' +
              grp.options.map(function (o) {
                return '<label class="mcq-opt"><input type="checkbox" name="' + grp.id + '" value="' + o.l + '" data-lt2-pair="' + grp.id + '" /> <span><strong>' + o.l + '.</strong> ' + esc(o.text) + '</span></label>';
              }).join("") +
              '</div>' +
              '<div class="q-rationale" id="lt2-qrat-' + grp.id + '"></div>' +
            '</div>';
        });
        html += '</div></div>';
      } else if (pid === "t2_part3") {
        html += '<div class="card"><div class="card-header" style="margin-bottom:10px;"><div><div class="chain-tag">Part 3 &bull; Q21&ndash;30</div><h3 class="card-title">Marine Biology Tutorial: Bioluminescent Algae</h3></div><span class="part-score-badge" id="lt2-badge-t2_part3">Not graded</span></div>';
        html += '<div class="q-section-banner"><h4>Questions 21&ndash;24: Multiple Choice</h4><p>Choose the correct letter, A, B, or C. Listen for agreement vs. rejection.</p></div>';
        P3_MCQ_ITEMS.forEach(function (it) {
          html +=
            '<div class="q-row" id="lt2-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.stem) + '</span></div><span id="lt2-qbadge-' + it.q + '"></span></div>' +
              '<div class="mcq-options">' +
              it.options.map(function (o) {
                return '<label class="mcq-opt"><input type="radio" name="lt2-qradio-' + it.q + '" value="' + o.l + '" data-lt2-part="t2_part3" /> <span><strong>' + o.l + '.</strong> ' + esc(o.text) + '</span></label>';
              }).join("") +
              '</div>' +
              '<div class="q-rationale" id="lt2-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        html += '<div class="q-section-banner"><h4>Questions 25&ndash;30: Matching Editing Decisions</h4><p>What do Tessa and Liam decide to do with each section of their report? Choose A, B, C, or D.</p></div>';
        html += '<div class="phrase-bank"><div class="bank-title">Decision Options (A&ndash;D)</div><div class="bank-grid">' +
          P3_ACTIONS.map(function (a) { return '<div><strong>' + a.k + '.</strong> ' + esc(a.text) + '</div>'; }).join("") +
        '</div></div>';
        P3_MATCH_ITEMS.forEach(function (it) {
          html +=
            '<div class="q-row" id="lt2-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.label) + '</span></div><span id="lt2-qbadge-' + it.q + '"></span></div>' +
              '<select class="q-select" id="lt2-qinp-' + it.q + '" data-lt2-part="t2_part3"><option value="">— Select decision (A–D) —</option>' +
                P3_ACTIONS.map(function (a) { return '<option value="' + a.k + '">' + a.k + '. ' + esc(a.text) + '</option>'; }).join("") +
              '</select>' +
              '<div class="q-rationale" id="lt2-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        html += '</div>';
      } else if (pid === "t2_part4") {
        html += '<div class="card"><div class="card-header" style="margin-bottom:10px;"><div><div class="chain-tag">Part 4 &bull; Q31&ndash;40</div><h3 class="card-title">Architecture Lecture: Vertical Forests &amp; Biophilic High-Rises</h3><p class="card-sub">Complete the notes below. Write <strong>ONE WORD ONLY</strong> for each answer.</p></div><span class="part-score-badge" id="lt2-badge-t2_part4">Not graded</span></div>';
        var lastGrp = "";
        P4_ITEMS.forEach(function (it) {
          if (it.group !== lastGrp) {
            lastGrp = it.group;
            html += '<div class="q-section-banner"><h4>' + esc(it.group) + '</h4></div>';
          }
          html +=
            '<div class="q-row" id="lt2-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.label) + '</span></div><span id="lt2-qbadge-' + it.q + '"></span></div>' +
              '<input type="text" class="q-input" id="lt2-qinp-' + it.q + '" data-lt2-part="t2_part4" autocomplete="off" spellcheck="false" placeholder="ONE WORD ONLY (watch plurals!)" />' +
              '<div class="q-rationale" id="lt2-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        html += '</div>';
      }

      /* Collapsible Verbatim Transcript */
      html +=
        '<details style="margin:12px 0;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px 14px;">' +
          '<summary style="cursor:pointer;font-size:0.83rem;font-weight:700;color:var(--navy);">Show / Hide Verbatim Transcript (' + esc(meta.title) + ')</summary>' +
          '<pre style="white-space:pre-wrap;font-family:var(--font-sans);font-size:0.82rem;color:var(--ink-soft);margin-top:8px;line-height:1.55;">' + esc(TRANSCRIPTS[pid]) + '</pre>' +
        '</details>';

      /* Action & Next Part Strip */
      html +=
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin:14px 0;">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="lt2-grade-' + pid + '">Grade Part ' + meta.num + ' (10 Qs)</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="lt2-clear-' + pid + '">Clear Part ' + meta.num + '</button>' +
          '</div>' +
          (nextPid
            ? '<button type="button" class="btn btn-primary btn-sm lt2-next-btn" data-lt2-goto="' + nextPid + '">Next Part (Part ' + (meta.num + 1) + ') &rarr;</button>'
            : '<button type="button" class="btn btn-emerald btn-sm" id="lt2-finish-all">Finish &amp; Grade All 40 Qs</button>') +
        '</div>';

      html += '</div>';
    });

    /* Full Exam 2 Export Bar */
    html +=
      '<div class="export-bar" style="margin-top:20px;">' +
        '<div class="export-bar-text"><strong>Full Exam 2 (40 Qs) Export:</strong> combines all 4 parts, 40-Q Band estimate, and distractor breakdown.</div>' +
        '<div class="export-actions">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="lt2-copy-all">Copy Grading Prompt (Exam 2 · 40 Qs)</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="lt2-dl-all">Download .md Packet (Exam 2)</button>' +
        '</div>' +
      '</div>';

    host.innerHTML = html;

    /* Render initial Map SVG */
    function renderMap(states) {
      lastMapStates = states || {};
      var m = document.getElementById("lt2-map-mount");
      if (m) m.innerHTML = renderBotanicMapSVG("lt2-p2", lastMapStates);
    }
    renderMap({});

    document.getElementById("lt2-zoom-map").addEventListener("click", function () {
      IELTSCore.openModal("Harbourfront Botanic Conservatory — Map (Q11–16)", renderBotanicMapSVG("lt2-zoom", lastMapStates));
    });

    /* Unified 40:00 Exam Timer */
    examTimer = IELTSCore.createTimer({
      moduleId: MOD,
      taskId: "t2_clock",
      targetSeconds: 40 * 60,
      displayEl: document.getElementById("lt2-clock"),
      startBtn: document.getElementById("lt2-start"),
      pauseBtn: document.getElementById("lt2-pause"),
      resetBtn: document.getElementById("lt2-reset")
    });

    /* Playback speed across all 4 audio players */
    host.querySelectorAll(".lt2-speed").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sp = parseFloat(btn.getAttribute("data-spd")) || 1.0;
        host.querySelectorAll("audio").forEach(function (a) { a.playbackRate = sp; });
        host.querySelectorAll(".lt2-speed").forEach(function (b) {
          b.className = "btn btn-sm lt2-speed " + (b === btn ? "btn-primary" : "btn-outline");
        });
        IELTSCore.toast("Exam 2 audio speed: " + sp + "x");
      });
    });

    function switchPart(pid) {
      activePart = pid;
      host.querySelectorAll("[data-lt2-part].task-pill").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-lt2-part") === pid);
      });
      ["t2_part1", "t2_part2", "t2_part3", "t2_part4"].forEach(function (id) {
        var pn = document.getElementById("lt2-pane-" + id);
        if (pn) pn.classList.toggle("active", id === pid);
      });
      if (IELTSCore.reapplyHighlights) IELTSCore.reapplyHighlights();
    }

    host.querySelectorAll("[data-lt2-part].task-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchPart(btn.getAttribute("data-lt2-part"));
      });
    });

    host.querySelectorAll(".lt2-next-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchPart(btn.getAttribute("data-lt2-goto"));
        host.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    /* Auto-advance audio to next part when "Play Next Part Automatically" is checked */
    var partOrder = ["t2_part1", "t2_part2", "t2_part3", "t2_part4"];
    partOrder.forEach(function (pid, idx) {
      if (idx >= 3) return;
      var audioEl = document.getElementById("lt2-audio-" + pid);
      if (!audioEl) return;
      audioEl.addEventListener("ended", function () {
        var autoCb = document.getElementById("lt2-autoplay-next");
        if (!autoCb || !autoCb.checked) return;
        var nextId = partOrder[idx + 1];
        IELTSCore.toast("Advancing to Part " + (idx + 2) + " in 3 seconds...");
        window.setTimeout(function () {
          switchPart(nextId);
          var nextAudio = document.getElementById("lt2-audio-" + nextId);
          if (nextAudio) nextAudio.play().catch(function () {});
        }, 3000);
      });
    });

    /* Enforce max-2 checkboxes on Q17-18 & Q19-20 */
    host.querySelectorAll("input[data-lt2-pair]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var grp = cb.getAttribute("data-lt2-pair");
        var checked = host.querySelectorAll('input[name="' + grp + '"]:checked');
        if (checked.length > 2) {
          cb.checked = false;
          IELTSCore.toast("Choose at most TWO letters for this pair.");
          return;
        }
        savePartAnswers("t2_part2");
      });
    });

    function getPartAnswers(pid) {
      var ans = {};
      if (pid === "t2_part1") {
        P1_ITEMS.forEach(function (it) {
          var el = document.getElementById("lt2-qinp-" + it.q);
          ans["Q" + it.q] = el ? el.value : "";
        });
      } else if (pid === "t2_part2") {
        P2_MAP_ITEMS.forEach(function (it) {
          var el = document.getElementById("lt2-qinp-" + it.q);
          ans["Q" + it.q] = el ? el.value : "";
        });
        P2_PAIR_GROUPS.forEach(function (grp) {
          ans[grp.id] = Array.prototype.slice.call(host.querySelectorAll('input[name="' + grp.id + '"]:checked')).map(function (c) { return c.value; });
        });
      } else if (pid === "t2_part3") {
        P3_MCQ_ITEMS.forEach(function (it) {
          var r = host.querySelector('input[name="lt2-qradio-' + it.q + '"]:checked');
          ans["Q" + it.q] = r ? r.value : "";
        });
        P3_MATCH_ITEMS.forEach(function (it) {
          var el = document.getElementById("lt2-qinp-" + it.q);
          ans["Q" + it.q] = el ? el.value : "";
        });
      } else if (pid === "t2_part4") {
        P4_ITEMS.forEach(function (it) {
          var el = document.getElementById("lt2-qinp-" + it.q);
          ans["Q" + it.q] = el ? el.value : "";
        });
      }
      return ans;
    }

    function updateAnsweredCount() {
      var n = 0;
      P1_ITEMS.forEach(function (it) { if (norm(document.getElementById("lt2-qinp-" + it.q).value)) n += 1; });
      P2_MAP_ITEMS.forEach(function (it) { if (document.getElementById("lt2-qinp-" + it.q).value) n += 1; });
      P2_PAIR_GROUPS.forEach(function (grp) { n += host.querySelectorAll('input[name="' + grp.id + '"]:checked').length; });
      P3_MCQ_ITEMS.forEach(function (it) { if (host.querySelector('input[name="lt2-qradio-' + it.q + '"]:checked')) n += 1; });
      P3_MATCH_ITEMS.forEach(function (it) { if (document.getElementById("lt2-qinp-" + it.q).value) n += 1; });
      P4_ITEMS.forEach(function (it) { if (norm(document.getElementById("lt2-qinp-" + it.q).value)) n += 1; });
      var el = document.getElementById("lt2-answered");
      if (el) el.textContent = n + " / 40";
    }

    function savePartAnswers(pid) {
      IELTSCore.saveTaskState(MOD, pid, {
        title: "Exam 2 — " + PART_META[pid].title,
        taskType: PART_META[pid].taskType,
        answers: getPartAnswers(pid)
      });
      updateAnsweredCount();
    }

    partOrder.forEach(function (pid) {
      var pane = document.getElementById("lt2-pane-" + pid);
      pane.addEventListener("input", function (e) {
        if (e.target && e.target.matches(".q-input")) savePartAnswers(pid);
      });
      pane.addEventListener("change", function (e) {
        if (e.target && e.target.matches(".q-select, input[type='radio']")) savePartAnswers(pid);
      });
    });

    function markRow(rowId, badgeId, ratId, ok, keyDisplay, userVal, trapNote) {
      var row = document.getElementById(rowId);
      var badge = document.getElementById(badgeId);
      var rat = document.getElementById(ratId);
      if (row) { row.classList.remove("correct", "wrong"); row.classList.add(ok ? "correct" : "wrong"); }
      if (badge) { badge.className = "status-pill " + (ok ? "pass" : "miss"); badge.textContent = ok ? "Correct" : "Missed"; }
      if (rat) {
        rat.innerHTML = '<strong>Key:</strong> ' + esc(keyDisplay) + (ok ? "" : ' &nbsp;|&nbsp; <strong>Yours:</strong> ' + esc(userVal || "(blank)")) + '<div style="margin-top:3px;">' + esc(trapNote) + '</div>';
        rat.classList.add("visible");
      }
    }

    function refreshSummary() {
      var graded = 0;
      var totalRaw = 0;
      partOrder.forEach(function (pid) {
        var ts = IELTSCore.getTaskState(MOD, pid);
        var badge = document.getElementById("lt2-badge-" + pid);
        var pill = document.getElementById("lt2-pill-" + pid);
        if (ts && ts.objectiveResult) {
          graded += 1;
          totalRaw += ts.objectiveResult.correct;
          if (badge) badge.textContent = ts.objectiveResult.correct + "/10 • Band " + Number(ts.objectiveResult.band).toFixed(1);
          if (pill) pill.classList.add("done-pill");
        } else {
          if (badge) badge.textContent = "Not graded";
          if (pill) pill.classList.remove("done-pill");
        }
      });
      var rawEl = document.getElementById("lt2-raw");
      var bandEl = document.getElementById("lt2-band");
      if (graded === 4) {
        rawEl.textContent = totalRaw + " / 40";
        bandEl.textContent = "Band " + IELTSCore.rawToBand(totalRaw, 40).toFixed(1);
      } else if (graded > 0) {
        rawEl.textContent = totalRaw + " / " + (graded * 10) + " (Partial)";
        bandEl.textContent = "Est. " + IELTSCore.rawToBand(totalRaw, graded * 10).toFixed(1);
      } else {
        rawEl.innerHTML = "&mdash; / 40";
        bandEl.innerHTML = "&mdash;";
      }
      updateAnsweredCount();
    }

    function gradePart(pid, silent) {
      var ans = getPartAnswers(pid);
      var correct = 0;
      var missed = [];

      if (pid === "t2_part1") {
        P1_ITEMS.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = it.accept.indexOf(norm(u)) !== -1;
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow("lt2-qrow-" + it.q, "lt2-qbadge-" + it.q, "lt2-qrat-" + it.q, ok, it.key, u, it.trap);
        });
      } else if (pid === "t2_part2") {
        var boxStates = {};
        P2_MAP_ITEMS.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = u === it.key;
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow("lt2-qrow-" + it.q, "lt2-qbadge-" + it.q, "lt2-qrat-" + it.q, ok, "Box " + it.key, u ? ("Box " + u) : "(blank)", it.trap);
          boxStates[it.key] = {
            fill: ok ? "#E6F4EE" : "#EEF1F4",
            stroke: ok ? "#146C4E" : "#52606D",
            badge: "Q" + it.q,
            badgeColor: ok ? "#146C4E" : "#52606D"
          };
        });
        renderMap(boxStates);
        P2_PAIR_GROUPS.forEach(function (grp) {
          var chosen = ans[grp.id] || [];
          var hits = 0;
          grp.keys.forEach(function (k) { if (chosen.indexOf(k) !== -1) hits += 1; });
          correct += hits;
          var ok = hits === 2;
          if (!ok) {
            missed.push({ qNum: grp.qs[0] + "–" + grp.qs[1], userAns: chosen.join(", ") || "(blank)", correctAns: grp.keys.join(" & "), trapNote: grp.trap });
          }
          markRow("lt2-qrow-" + grp.id, "lt2-qbadge-" + grp.id, "lt2-qrat-" + grp.id, ok, grp.keys.join(" & ") + " (" + hits + "/2)", chosen.join(", ") || "(blank)", grp.trap);
        });
      } else if (pid === "t2_part3") {
        P3_MCQ_ITEMS.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = u === it.key;
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow("lt2-qrow-" + it.q, "lt2-qbadge-" + it.q, "lt2-qrat-" + it.q, ok, it.key, u, it.trap);
        });
        P3_MATCH_ITEMS.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = u === it.key;
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow("lt2-qrow-" + it.q, "lt2-qbadge-" + it.q, "lt2-qrat-" + it.q, ok, it.key, u, it.trap);
        });
      } else if (pid === "t2_part4") {
        P4_ITEMS.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = norm(u) === norm(it.key);
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow("lt2-qrow-" + it.q, "lt2-qbadge-" + it.q, "lt2-qrat-" + it.q, ok, it.key, u, it.trap);
        });
      }

      var band = IELTSCore.rawToBand(correct, 10);
      IELTSCore.saveTaskState(MOD, pid, {
        title: "Exam 2 — " + PART_META[pid].title,
        taskType: PART_META[pid].taskType,
        answers: ans,
        completed: true
      });
      IELTSCore.setObjectiveResult(MOD, pid, {
        correct: correct,
        total: 10,
        band: band,
        missedItems: missed
      });
      refreshSummary();
      if (!silent) IELTSCore.toast("Exam 2 Part " + PART_META[pid].num + ": " + correct + "/10 (scaled Band " + band.toFixed(1) + ")");
      return correct;
    }

    function gradeAllExam2() {
      if (examTimer) examTimer.pause();
      var total = 0;
      partOrder.forEach(function (pid) { total += gradePart(pid, true); });
      IELTSCore.toast("Full Listening Exam 2 Graded: " + total + "/40 (Official Band " + IELTSCore.rawToBand(total, 40).toFixed(1) + ").");
    }

    partOrder.forEach(function (pid) {
      document.getElementById("lt2-grade-" + pid).addEventListener("click", function () { gradePart(pid, false); });
      document.getElementById("lt2-clear-" + pid).addEventListener("click", function () {
        if (!window.confirm("Clear answers for Exam 2 Part " + PART_META[pid].num + "?")) return;
        var pane = document.getElementById("lt2-pane-" + pid);
        pane.querySelectorAll(".q-input").forEach(function (i) { i.value = ""; });
        pane.querySelectorAll(".q-select").forEach(function (s) { s.value = ""; });
        pane.querySelectorAll("input[type='radio'], input[type='checkbox']").forEach(function (c) { c.checked = false; });
        pane.querySelectorAll(".q-row").forEach(function (r) { r.classList.remove("correct", "wrong"); });
        pane.querySelectorAll(".status-pill").forEach(function (b) { b.className = ""; b.textContent = ""; });
        pane.querySelectorAll(".q-rationale").forEach(function (r) { r.classList.remove("visible"); r.innerHTML = ""; });
        if (pid === "t2_part2") renderMap({});
        IELTSCore.saveTaskState(MOD, pid, { answers: {}, objectiveResult: null, completed: false });
        refreshSummary();
      });

      /* Hydrate saved answers */
      var saved = IELTSCore.getTaskState(MOD, pid);
      if (saved && saved.answers) {
        var a = saved.answers;
        if (pid === "t2_part1") {
          P1_ITEMS.forEach(function (it) { if (a["Q" + it.q]) document.getElementById("lt2-qinp-" + it.q).value = a["Q" + it.q]; });
        } else if (pid === "t2_part2") {
          P2_MAP_ITEMS.forEach(function (it) { if (a["Q" + it.q]) document.getElementById("lt2-qinp-" + it.q).value = a["Q" + it.q]; });
          P2_PAIR_GROUPS.forEach(function (grp) {
            (a[grp.id] || []).forEach(function (v) {
              var cb = host.querySelector('input[name="' + grp.id + '"][value="' + v + '"]');
              if (cb) cb.checked = true;
            });
          });
        } else if (pid === "t2_part3") {
          P3_MCQ_ITEMS.forEach(function (it) {
            if (a["Q" + it.q]) {
              var r = host.querySelector('input[name="lt2-qradio-' + it.q + '"][value="' + a["Q" + it.q] + '"]');
              if (r) r.checked = true;
            }
          });
          P3_MATCH_ITEMS.forEach(function (it) { if (a["Q" + it.q]) document.getElementById("lt2-qinp-" + it.q).value = a["Q" + it.q]; });
        } else if (pid === "t2_part4") {
          P4_ITEMS.forEach(function (it) { if (a["Q" + it.q]) document.getElementById("lt2-qinp-" + it.q).value = a["Q" + it.q]; });
        }
      }
      if (saved && saved.objectiveResult) gradePart(pid, true);
    });

    document.getElementById("lt2-grade-all").addEventListener("click", gradeAllExam2);
    var finBtn = document.getElementById("lt2-finish-all");
    if (finBtn) finBtn.addEventListener("click", gradeAllExam2);

    function buildExam2Export() {
      var items = [];
      var totalCorrect = 0;
      var graded = 0;
      partOrder.forEach(function (pid) {
        var ts = IELTSCore.getTaskState(MOD, pid);
        var res = ts && ts.objectiveResult;
        if (res) { graded += 1; totalCorrect += res.correct; }
        items.push({
          id: pid,
          title: "Exam 2 — " + PART_META[pid].title,
          taskType: PART_META[pid].taskType,
          objectiveSummary: res
            ? ("Part Score: **" + res.correct + "/10** | Scaled Band: **Band " + Number(res.band).toFixed(1) + "**")
            : "Not graded yet.",
          missedItems: res ? res.missedItems : []
        });
      });
      var scope = graded === 4
        ? ("Full Listening Exam 2 (40 Qs) — " + totalCorrect + "/40 (Band " + IELTSCore.rawToBand(totalCorrect, 40).toFixed(1) + ")")
        : ("Full Listening Exam 2 (" + graded + "/4 Parts Graded)");
      return IELTSCore.buildExportMarkdown({
        module: "Listening",
        scopeLabel: scope,
        targetMinutes: 40,
        elapsedSeconds: examTimer ? examTimer.getElapsed() : 0,
        items: items
      });
    }

    document.getElementById("lt2-copy-all").addEventListener("click", function () {
      IELTSCore.copyToClipboard(buildExam2Export(), this);
    });
    document.getElementById("lt2-dl-all").addEventListener("click", function () {
      IELTSCore.downloadMarkdown("ielts_listening_full_exam_2_40q.md", buildExam2Export());
    });

    refreshSummary();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountListeningTest2);
  } else {
    mountListeningTest2();
  }
})();
