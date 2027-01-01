/* ==========================================================================
   Band 7.5+ IELTS Studio — Listening Full Exam 1 (Original Mock 1)
   40 Consecutive Questions (Q1–40) · 4 Offline Multi-Accent .m4a Tracks
   Mounted via window.mountListeningFullExam (listening-exam-engine.js)
   ========================================================================== */
(function () {
  "use strict";

  function makeTest1MapSVG(prefix, title, landmarks, boxStates) {
    var states = boxStates || {};
    var boxes = [
      { id: "A", x: 64,  y: 224 },
      { id: "B", x: 98,  y: 66  },
      { id: "C", x: 478, y: 66  },
      { id: "D", x: 266, y: 66  },
      { id: "E", x: 162, y: 214 },
      { id: "F", x: 382, y: 214 },
      { id: "G", x: 178, y: 318 },
      { id: "H", x: 478, y: 318 }
    ];

    var boxesMarkup = boxes.map(function (b) {
      var st = states[b.id] || {};
      var fill = st.fill || "#FFFFFF";
      var stroke = st.stroke || "#13293D";
      var badge = st.badge
        ? '<text x="' + (b.x + 16) + '" y="' + (b.y + 41) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="' + (st.badgeColor || "#146C4E") + '">' + st.badge + '</text>'
        : "";
      return (
        '<g data-box="' + b.id + '">' +
          '<rect x="' + b.x + '" y="' + b.y + '" width="32" height="28" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
          '<text x="' + (b.x + 16) + '" y="' + (b.y + 19) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#13293D" font-family="ui-monospace, monospace">' + b.id + '</text>' +
          badge +
        '</g>'
      );
    }).join("");

    return (
      '<svg id="' + prefix + '-svg" viewBox="0 0 660 410" role="img" aria-label="' + title + ' Map">' +
        '<rect x="0" y="0" width="660" height="410" fill="#FFFFFF"/>' +
        '<text x="295" y="24" text-anchor="middle" font-family="Georgia, serif" font-size="16.5" font-weight="700" fill="#13293D">' + title + '</text>' +
        '<rect x="36" y="44" width="516" height="326" fill="#FAF9F6" stroke="#13293D" stroke-width="2.2" rx="4"/>' +
        '<g fill="none" stroke="#CBD5E1" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M 282 370 L 282 228"/><path d="M 282 228 L 412 228"/>' +
          '<path d="M 282 346 L 80 346 L 80 120 L 146 120"/>' +
          '<path d="M 282 346 L 494 346"/><path d="M 282 228 L 282 146 L 440 146"/>' +
        '</g>' +
        '<g fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M 282 370 L 282 228"/><path d="M 282 228 L 412 228"/>' +
          '<path d="M 282 346 L 80 346 L 80 120 L 146 120"/>' +
          '<path d="M 282 346 L 494 346"/><path d="M 282 228 L 282 146 L 440 146"/>' +
        '</g>' +
        '<text x="58" y="295" font-size="10.5" font-weight="700" fill="#52606D" transform="rotate(-90 58 295)">' + landmarks.westPath + '</text>' +
        '<text x="456" y="388" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">' + landmarks.seEdge + '</text>' +
        '<rect x="148" y="114" width="112" height="44" rx="4" fill="#E6F4EE" stroke="#146C4E" stroke-width="1.6"/>' +
        '<text x="204" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#13293D">' + landmarks.nwRef + '</text>' +
        '<rect x="354" y="114" width="154" height="54" rx="4" fill="#FFFFFF" stroke="#13293D" stroke-width="1.8"/>' +
        '<text x="431" y="145" text-anchor="middle" font-size="12.5" font-weight="700" fill="#13293D">' + landmarks.neRef + '</text>' +
        '<circle cx="282" cy="228" r="30" fill="#E6F4EE" stroke="#146C4E" stroke-width="1.8"/>' +
        '<text x="282" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="#13293D">' + landmarks.center1 + '</text>' +
        '<text x="282" y="238" text-anchor="middle" font-size="10" font-weight="700" fill="#13293D">' + landmarks.center2 + '</text>' +
        '<rect x="220" y="358" width="124" height="24" rx="3" fill="#13293D"/>' +
        '<text x="282" y="374" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">' + landmarks.entrance + '</text>' +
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

  var EXAM_1 = {
    examNum: 1,
    mountId: "pane-listening-t1",
    prefix: "lt1",
    clockTaskId: "t1_clock",
    partIds: ["t1_part1", "t1_part2", "t1_part3", "t1_part4"],
    partMeta: {
      t1_part1: { num: 1, shortTab: "Part 1 (Q1–10): Campus Clinic", title: "Part 1: Northbridge Campus Health & Dental Clinic", taskType: "Form Completion", audio: "audio/practice_t1_part1_campus_clinic.m4a", voices: "UK + AU" },
      t1_part2: { num: 2, shortTab: "Part 2 (Q11–20): Botanical Arboretum", title: "Part 2: Harbourview Botanical Arboretum", taskType: "Map Labeling + Multi-Select", audio: "audio/practice_t1_part2_harbour_arboretum.m4a", voices: "IE" },
      t1_part3: { num: 3, shortTab: "Part 3 (Q21–30): Tidal Turbines", title: "Part 3: Estuarine Tidal Turbines Seminar", taskType: "Academic MCQ + Matching", audio: "audio/practice_t1_part3_tidal_turbines.m4a", voices: "UK + US" },
      t1_part4: { num: 4, shortTab: "Part 4 (Q31–40): Urban Microclimates", title: "Part 4: Urban Microclimates & Passive Cooling", taskType: "Lecture Notes (ONE WORD)", audio: "audio/practice_t1_part4_urban_microclimates.m4a", voices: "AU" }
    },
    p1Title: "Northbridge Campus Health & Dental Clinic — New Patient Form",
    p1Items: [
      { q: 1, label: "Patient surname", key: "Gallagher", accept: ["gallagher"], trap: "Dictated spelling: G-A-L-L-A-G-H-E-R." },
      { q: 2, label: "Current postcode", key: "WC4 8MP", accept: ["wc4 8mp", "wc48mp"], trap: "Distractor NW2 was old address; new postcode is WC4 8MP." },
      { q: 3, label: "Day reserved for initial dental check-up", key: "Friday", accept: ["friday"], trap: "Tuesday is booked out and Wednesday has labs -> Friday." },
      { q: 4, label: "Subsidised full-time student check-up fee: £ ____", key: "38", accept: ["38", "38.00"], trap: "Standard resident rate £60 vs. student fee £38." },
      { q: 5, label: "Additional medical document requested: ____ record", key: "vaccination", accept: ["vaccination"], trap: "Passport not needed; bring student card plus 'vaccination' record." },
      { q: 6, label: "Material allergy flagged on file", key: "latex", accept: ["latex"], trap: "Fine with penicillin; mild allergy to 'latex'." },
      { q: 7, label: "New clinic location: opposite sports centre on ____ Avenue", key: "Maple", accept: ["maple"], trap: "Moved out of Main Library -> Maple Avenue." },
      { q: 8, label: "Arrival time requested for digital questionnaire", key: "10:00", accept: ["10:00", "10", "10.00", "10 am", "10:00 am", "ten", "ten o'clock"], trap: "Appointment is 10:15, arrival requested at 10:00 sharp." },
      { q: 9, label: "Weekly student wellness workshop topic: managing ____", key: "sleep", accept: ["sleep"], trap: "Also lends blood-pressure monitors; weekly workshop is on 'sleep'." },
      { q: 10, label: "Minimum cancellation notice required: ____ hours", key: "24", accept: ["24", "twenty-four", "twenty four"], trap: "Exact number: 24 hours notice to avoid charge." }
    ],
    p2MapTitle: "Harbourview Botanical Arboretum",
    p2MapHint: "Start at South Gate (bottom) facing North toward Central Pond. Choose A–H.",
    renderMapSVG: function (pf, st) {
      return makeTest1MapSVG(pf, "Harbourview Botanical Arboretum", {
        westPath: "West Walk", seEdge: "Coastal Promenade", nwRef: "Alpine Rockery",
        neRef: "Timber Pavilion", center1: "Central", center2: "Pond", entrance: "South Gate"
      }, st);
    },
    p2MapItems: [
      { q: 11, label: "Orchid Conservatory", key: "B", trap: "North-west corner beside Alpine Rockery -> Box B." },
      { q: 12, label: "Seed Vault", key: "C", trap: "Relocated from entrance to far north-east corner behind Timber Pavilion -> Box C." },
      { q: 13, label: "Bamboo Grove", key: "A", trap: "Directly west of Central Pond along West Walk -> Box A." },
      { q: 14, label: "Sensory Garden", key: "H", trap: "Right from South Gate, south-east corner overlooking Coastal Promenade -> Box H." },
      { q: 15, label: "Botanist Studio", key: "F", trap: "East side, south of Timber Pavilion and east of Central Pond -> Box F." },
      { q: 16, label: "Plant Nursery", key: "G", trap: "Immediately on left inside South Gate on south-west side -> Box G." }
    ],
    p2PairGroups: [
      {
        id: "q17_18", qs: [17, 18], stem: "Which TWO statements are true about the Canopy Walkway?",
        keys: ["A", "D"],
        options: [
          { l: "A", text: "Access is now included in standard admission at no extra cost." },
          { l: "B", text: "It closes immediately whenever light rain begins." },
          { l: "C", text: "Visitors can walk across it after dusk with lanterns." },
          { l: "D", text: "Pushchairs and strollers are not permitted on the timber deck." },
          { l: "E", text: "A separate five-pound ticket is required at the entrance." }
        ],
        trap: "Included in standard admission (A) and no pushchairs/strollers on deck (D)."
      },
      {
        id: "q19_20", qs: [19, 20], stem: "Which TWO visitor offerings are genuinely NEW this season?",
        keys: ["B", "E"],
        options: [
          { l: "A", text: "Free guided walks at eleven and two" },
          { l: "B", text: "A quiet photography hour on Tuesday mornings" },
          { l: "C", text: "One-pound storage lockers near the South Gate" },
          { l: "D", text: "Evening jazz concerts on the lawn" },
          { l: "E", text: "Freshly baked herbal flatbreads at the Terrace Kiosk" }
        ],
        trap: "Walks and lockers are unchanged; jazz starts next summer. NEW: Tuesday photography hour (B) and herbal flatbreads (E)."
      }
    ],
    p3Title: "Marine Engineering Dissertation: Estuarine Tidal Turbines",
    p3McqItems: [
      { q: 21, stem: "What surprised BOTH Priya and Liam during the flume-tank test?", key: "C", options: [{ l: "A", text: "The gearbox bearings overheated after two hours." }, { l: "B", text: "The laser velocimeter lost calibration." }, { l: "C", text: "Fine estuary silt accumulated on blade tips and sharply reduced torque." }], trap: "Bearings and velocimeter held up; both were stunned by silt buildup cutting torque -> C." },
      { q: 22, stem: "What methodological flaw does Liam identify in the 2022 Scottish estuary paper?", key: "A", options: [{ l: "A", text: "It only recorded measurements during calm neap tides." }, { l: "B", text: "Its acoustic fish-tracking hardware failed repeatedly." }, { l: "C", text: "Its power-output equations contained calculation errors." }], trap: "Hardware and equations were strong, but calm neap-tide sampling missed spring-tide turbulence -> A." },
      { q: 23, stem: "Which blade coating do the students agree to test on Thursday?", key: "B", options: [{ l: "A", text: "Ceramic spray" }, { l: "B", text: "Textured polyurethane film" }, { l: "C", text: "Silicone gel" }], trap: "Ceramic is over budget; silicone peeled off -> textured polyurethane film (B)." },
      { q: 24, stem: "How do they decide to showcase their work at Friday's engineering fair?", key: "C", options: [{ l: "A", text: "By running the wet mini-turbine on a table" }, { l: "B", text: "By printing a static diagram poster" }, { l: "C", text: "By mounting an interactive 3D flow simulation on a large monitor" }], trap: "Wet rig risks dripping near sockets; static poster misses vortex shedding -> interactive 3D simulation (C)." }
    ],
    p3MatchPrompt: "What do Priya and Liam decide to do with each section of their dissertation? Choose A, B, C, or D.",
    p3Actions: [{ k: "A", text: "Expand" }, { k: "B", text: "Cut out" }, { k: "C", text: "Re-run in lab" }, { k: "D", text: "Keep as drafted" }],
    p3MatchItems: [
      { q: 25, label: "Executive summary", key: "D", trap: "Dr. Alvarez confirmed it hits every marking criterion -> Keep as drafted (D)." },
      { q: 26, label: "Four-page history of medieval watermills", key: "B", trap: "Too tangential -> Cut out (B)." },
      { q: 27, label: "High-salinity corrosion chart", key: "C", trap: "Conductivity probe glitched on run 3 -> Re-run in lab (C)." },
      { q: 28, label: "Grid-connection cost breakdown", key: "A", trap: "Only one thin paragraph -> Expand with council cable estimates (A)." },
      { q: 29, label: "Blade-pitch angle calibration table", key: "C", trap: "Two transducers swapped on channel B -> Re-run in lab (C)." },
      { q: 30, label: "Appendix listing standard workshop safety rules", key: "B", trap: "Redundant for final-year dissertation -> Cut out (B)." }
    ],
    p4Title: "Urban Climatology Lecture: Urban Microclimates & Passive Cooling",
    p4Items: [
      { q: 31, group: "Heat Storage Physics", label: "Paved roads made of concrete and ____ absorb daytime solar radiation and release heat overnight.", key: "asphalt", trap: "Exact single noun 'asphalt'." },
      { q: 32, group: "Heat Storage Physics", label: "Tall glass towers lining narrow avenues form a street ____ that traps heat and blocks breezes.", key: "canyon", trap: "Exact singular noun 'canyon' ('street canyon')." },
      { q: 33, group: "Surface Reflectivity", label: "Planners measure how much sunlight a surface reflects using a metric called ____ .", key: "albedo", trap: "Exact technical term 'albedo'." },
      { q: 34, group: "Surface Reflectivity", label: "Overly glossy street pavements can create uncomfortable ____ for pedestrians.", key: "glare", trap: "Exact noun 'glare'." },
      { q: 35, group: "Biological Cooling", label: "Broad-canopy trees cool streets through shade and water-vapour release known as ____ .", key: "transpiration", trap: "Exact noun 'transpiration'." },
      { q: 36, group: "Biological Cooling", label: "Dry cities irrigate drought-tolerant native shrubs with captured rainwater stored in underground ____ .", key: "cisterns", trap: "Plural '-s' mandatory: 'cisterns'." },
      { q: 37, group: "Aerodynamic Ventilation", label: "Historic coastal towns aligned alleys to channel cool afternoon sea ____ inland.", key: "breezes", trap: "Plural '-s' mandatory: 'breezes'." },
      { q: 38, group: "Aerodynamic Ventilation", label: "Some cities now protect statutory ventilation ____ along rivers and hillsides.", key: "corridors", trap: "Plural '-s' mandatory: 'corridors'." },
      { q: 39, group: "Measurement & Equity", label: "To track street-level heat, municipal teams mount mobile sensors on delivery vans and public ____ .", key: "bicycles", trap: "Plural '-s' mandatory: 'bicycles'." },
      { q: 40, group: "Measurement & Equity", label: "Older low-income districts suffer more during heatwaves due to fewer parks and poorer building ____ .", key: "insulation", trap: "Exact noun 'insulation'." }
    ],
    transcripts: {
      t1_part1: "Owen (UK) & Student (AU): Surname Gallagher (G-A-L-L-A-G-H-E-R, Q1). Moved from NW2 -> new postcode WC4 8MP (Q2). Tuesday booked out, Wednesday labs -> Friday booked (Q3). Standard £60, student fee £38 (Q4). Bring student card + vaccination record (Q5). Fine with penicillin, mild allergy to latex (Q6). Moved from Main Library -> Maple Avenue (Q7). Arrive 10:00 sharp before 10:15 slot (Q8). Weekly workshop on managing sleep (Q9). 24 hours notice to cancel (Q10).",
      t1_part2: "Guide (IE): South Gate facing North toward Central Pond. Orchid Conservatory = NW corner beside Alpine Rockery (B, Q11). Seed Vault = NE corner behind Timber Pavilion (C, Q12). Bamboo Grove = West Walk west of Pond (A, Q13). Sensory Garden = SE corner by Coastal Promenade (H, Q14). Botanist Studio = east of Pond, south of Timber Pavilion (F, Q15). Plant Nursery = SW left inside South Gate (G, Q16). Canopy Walkway: included free (A) & no pushchairs/strollers (D) (Q17–18). New this season: Tuesday quiet photography hour (B) & herbal flatbreads at Terrace Kiosk (E) (Q19–20).",
      t1_part3: "Priya (UK) & Liam (US): Both stunned fine estuary silt built up on blade tips and cut torque (Q21: C). Scottish 2022 paper only sampled calm neap tides (Q22: A). Agree on textured polyurethane film (Q23: B). Present interactive 3D flow simulation on large monitor (Q24: C). Dissertation edits: Executive summary -> Keep (Q25: D); Medieval watermills -> Cut (Q26: B); High-salinity corrosion chart -> Re-run (Q27: C); Grid-connection costs -> Expand (Q28: A); Blade-pitch calibration -> Re-run (Q29: C); Safety rules appendix -> Cut (Q30: B).",
      t1_part4: "Lecturer (AU): Concrete and asphalt (Q31) store daytime heat; tall towers form a street canyon (Q32). Reflectivity metric is albedo (Q33); glossy pavements cause glare (Q34). Street trees cool via shade and transpiration (Q35); shrubs use rainwater from underground cisterns (Q36). Coastal alleys funnel sea breezes (Q37); planners protect ventilation corridors (Q38). Mobile sensors ride delivery vans and public bicycles (Q39); older districts suffer from poorer building insulation (Q40)."
    }
  };

  if (typeof window.mountListeningFullExam === "function") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        window.mountListeningFullExam(EXAM_1);
      });
    } else {
      window.mountListeningFullExam(EXAM_1);
    }
  }
})();
