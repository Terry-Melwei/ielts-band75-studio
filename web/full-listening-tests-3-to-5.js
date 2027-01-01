/* ==========================================================================
   IELTS Listening — Full Exams 3, 4 & 5 (Complete Linked 4-Part Mocks)
   120 Consecutive Questions (40 per Exam) · 12 Offline Multi-Accent .m4a Tracks
   Mounted via window.mountListeningFullExam (listening-exam-engine.js)
   ========================================================================== */
(function () {
  "use strict";

  function makeStandardMapSVG(prefix, title, landmarks, boxStates) {
    var states = boxStates || {};
    var boxes = [
      { id: "A", x: 64,  y: 224 }, // West middle
      { id: "B", x: 98,  y: 66  }, // North-West corner
      { id: "C", x: 478, y: 66  }, // North-East corner
      { id: "D", x: 266, y: 66  }, // North center
      { id: "E", x: 162, y: 214 }, // Inner west
      { id: "F", x: 382, y: 214 }, // East of center / south of NE landmark
      { id: "G", x: 178, y: 318 }, // South-West inside entrance
      { id: "H", x: 478, y: 318 }  // South-East corner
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

  /* ========================================================================
     FULL EXAM 3 (Q1–40)
     ======================================================================== */
  var EXAM_3 = {
    examNum: 3,
    mountId: "pane-listening-t3",
    prefix: "lt3",
    clockTaskId: "t3_clock",
    partIds: ["t3_part1", "t3_part2", "t3_part3", "t3_part4"],
    partMeta: {
      t3_part1: { num: 1, shortTab: "Part 1 (Q1–10): Cycling Workshop", title: "Part 1: Oakridge Community Cycling Workshop", taskType: "Form Completion", audio: "audio/practice_t3_part1_cycling_workshop.m4a", voices: "AU + UK" },
      t3_part2: { num: 2, shortTab: "Part 2 (Q11–20): Maritime Museum", title: "Part 2: Westgate Maritime Heritage Museum", taskType: "Map Labeling + Multi-Select", audio: "audio/practice_t3_part2_maritime_museum.m4a", voices: "IE" },
      t3_part3: { num: 3, shortTab: "Part 3 (Q21–30): Microplastics", title: "Part 3: Urban Microplastic Filtration", taskType: "Academic MCQ + Matching", audio: "audio/practice_t3_part3_microplastics.m4a", voices: "ZA + UK" },
      t3_part4: { num: 4, shortTab: "Part 4 (Q31–40): Coral Acoustics", title: "Part 4: Bio-Acoustic Coral Reef Monitoring", taskType: "Lecture Notes (ONE WORD)", audio: "audio/practice_t3_part4_coral_acoustics.m4a", voices: "US" }
    },
    p1Title: "Oakridge Community Cycling Workshop — Course Booking",
    p1Items: [
      { q: 1, label: "Participant surname", key: "Callaghan", accept: ["callaghan"], trap: "Dictated spelling: C-A-L-L-A-G-H-A-N." },
      { q: 2, label: "Postcode", key: "BR4 9TK", accept: ["br4 9tk", "br49tk"], trap: "Alphanumeric dictation: B R 4, 9 T K." },
      { q: 3, label: "Evening session booked", key: "Thursday", accept: ["thursday"], trap: "Tuesday is full; Thursday is the only remaining slot." },
      { q: 4, label: "Discounted library-cardholder fee: £ ____", key: "52", accept: ["52", "52.00"], trap: "Standard £65 vs. library cardholder rate £52." },
      { q: 5, label: "Personal safety item to bring for week-two outdoor test", key: "helmet", accept: ["helmet"], trap: "Bring your own 'helmet' for the outdoor brake test." },
      { q: 6, label: "Week 3 repair topic", key: "gears", accept: ["gears"], trap: "Plural '-s': week 1 punctures, week 2 brakes, week 3 'gears'." },
      { q: 7, label: "Workshop location: behind the bakery on ____ Street", key: "Elm", accept: ["elm"], trap: "Distractor: moved away from Station Road -> Elm Street." },
      { q: 8, label: "Time teaching begins promptly", key: "6:30", accept: ["6:30", "06:30", "6.30", "18:30", "6:30 pm"], trap: "Doors open 6:15, teaching starts at 6:30." },
      { q: 9, label: "Protective garment lent out to prevent oil stains", key: "aprons", accept: ["aprons"], trap: "Plural '-s': 'lend out heavy aprons'." },
      { q: 10, label: "Required footwear: closed ____", key: "shoes", accept: ["shoes"], trap: "Plural '-s': 'wear closed shoes'." }
    ],
    p2MapTitle: "Westgate Maritime Heritage Museum",
    p2MapHint: "Start at Ticket Hall (South) facing North toward Central Courtyard. Choose A–H.",
    renderMapSVG: function (pf, st) {
      return makeStandardMapSVG(pf, "Westgate Maritime Heritage Museum", {
        westPath: "West Corridor", seEdge: "Harbour Quay", nwRef: "Historic Maps",
        neRef: "Timber Hull Hall", center1: "Central", center2: "Courtyard", entrance: "Ticket Hall"
      }, st);
    },
    p2MapItems: [
      { q: 11, label: "Navigation Room", key: "B", trap: "North-west corner beside Historic Maps -> Box B." },
      { q: 12, label: "Shipwreck Vault", key: "C", trap: "Moved from basement to north-east corner behind Timber Hull Hall -> Box C." },
      { q: 13, label: "Lighthouse Optics", key: "A", trap: "Directly west of Central Courtyard along West Corridor -> Box A." },
      { q: 14, label: "Children's Dockyard", key: "H", trap: "Right from Ticket Hall, south-east corner overlooking Harbour Quay -> Box H." },
      { q: 15, label: "Restoration Workshop", key: "F", trap: "East side, south of Timber Hull Hall and east of Central Courtyard -> Box F." },
      { q: 16, label: "Maritime Bookshop", key: "G", trap: "Immediately inside Ticket Hall on south-west side, left of doors -> Box G." }
    ],
    p2PairGroups: [
      {
        id: "q17_18", qs: [17, 18], stem: "Which TWO statements are true about the 1890 steam tug Endeavour?",
        keys: ["A", "D"],
        options: [
          { l: "A", text: "Entry to the lower deck is included free with museum admission." },
          { l: "B", text: "It still offers weekend cruises out into the bay." },
          { l: "C", text: "Its brass funnel was repainted last month." },
          { l: "D", text: "Children under eight are not allowed inside the engine room." },
          { l: "E", text: "Visitors must pay an extra five-pound boarding surcharge." }
        ],
        trap: "Lower deck is now free (A) and under-8s cannot enter the slippery engine room (D)."
      },
      {
        id: "q19_20", qs: [19, 20], stem: "Which TWO new visitor services have been introduced this season?",
        keys: ["B", "E"],
        options: [
          { l: "A", text: "Free storage lockers in the basement" },
          { l: "B", text: "A weekly quiet sensory hour on Wednesday mornings" },
          { l: "C", text: "Brand-new free guided tours at eleven and two" },
          { l: "D", text: "Evening lantern walks along the quay" },
          { l: "E", text: "Hot coastal chowder lunches at the rooftop café" }
        ],
        trap: "Tours and £1 lockers are unchanged; NEW services are Wednesday sensory hour (B) and hot chowder at rooftop café (E)."
      }
    ],
    p3Title: "Environmental Engineering: Urban Microplastic Filtration",
    p3McqItems: [
      { q: 21, stem: "What surprised BOTH Zara and Ben about the sand filter trial?", key: "C", options: [{ l: "A", text: "The pump clogged within sixty minutes." }, { l: "B", text: "The fluorescent dye failed to stain tyre dust." }, { l: "C", text: "Almost all synthetic clothing fibres passed through the coarse gravel." }], trap: "Pump and dye worked fine; both were shocked fibres slipped straight through coarse gravel -> C." },
      { q: 22, stem: "What flaw does Zara identify in the 2021 German river study?", key: "A", options: [{ l: "A", text: "It only collected samples during dry summer periods." }, { l: "B", text: "Its automated sampler malfunctioned repeatedly." }, { l: "C", text: "It ignored tyre particles completely." }], trap: "Sampler was brilliant, but dry-summer sampling missed storm runoff spikes -> A." },
      { q: 23, stem: "Which filter medium do the students agree to test on Monday?", key: "B", options: [{ l: "A", text: "Activated charcoal" }, { l: "B", text: "Crushed biochar" }, { l: "C", text: "Fine quartz glass" }], trap: "Activated charcoal is too expensive; both agree on crushed biochar -> B." },
      { q: 24, stem: "How do they decide to showcase their experiment at the poster fair?", key: "C", options: [{ l: "A", text: "By running a live tabletop water filter" }, { l: "B", text: "By printing oversized microscope posters" }, { l: "C", text: "By looping a split-screen microscope video on a tablet" }], trap: "Tabletop rig risks leaks; both agree on a looping microscope video on a tablet -> C." }
    ],
    p3MatchPrompt: "What do Zara and Ben decide to do with each section of their lab report? Choose A, B, C, or D.",
    p3Actions: [{ k: "A", text: "Expand" }, { k: "B", text: "Cut out" }, { k: "C", text: "Re-test in lab" }, { k: "D", text: "Keep as drafted" }],
    p3MatchItems: [
      { q: 25, label: "Abstract", key: "D", trap: "Dr. Lin confirmed it hits every metric -> Keep as drafted (D)." },
      { q: 26, label: "Chemical composition table of tyres", key: "B", trap: "Three pages repeating textbook basics -> Cut out (B)." },
      { q: 27, label: "Heavy-rain flow-rate drop", key: "C", trap: "Sensor flickered mid-run -> Re-test in lab (C)." },
      { q: 28, label: "Municipal maintenance costs", key: "A", trap: "Only two sentences -> Expand with council budgets (A)." },
      { q: 29, label: "Biochar particle-size data", key: "C", trap: "Two sieves were mislabelled -> Re-test in lab (C)." },
      { q: 30, label: "List of laboratory safety rules", key: "B", trap: "Every student knows them -> Cut out (B)." }
    ],
    p4Title: "Marine Biology Lecture: Bio-Acoustic Coral Reef Restoration",
    p4Items: [
      { q: 31, group: "Reef Soundscapes", label: "A healthy reef crackles with sounds from damselfish, sea urchins, and snapping ____ .", key: "shrimp", trap: "Exact noun 'shrimp' (uncountable/zero plural)." },
      { q: 32, group: "Reef Soundscapes", label: "Because underwater visibility is low, drifting coral ____ follow sound cues to find shelter.", key: "larvae", trap: "Exact plural noun 'larvae'." },
      { q: 33, group: "Acoustic Monitoring", label: "Scientists anchor waterproof seabed microphones called ____ to record reefs continuously.", key: "hydrophones", trap: "Plural '-s' mandatory: 'hydrophones'." },
      { q: 34, group: "Acoustic Monitoring", label: "Machine-learning software analyses recordings to measure overall ____ without disturbing wildlife.", key: "biodiversity", trap: "Exact noun 'biodiversity'." },
      { q: 35, group: "Acoustic Enrichment", label: "In Australia, biologists broadcast healthy reef sounds through underwater ____ on dead patches.", key: "loudspeakers", trap: "Plural '-s' mandatory: 'loudspeakers'." },
      { q: 36, group: "Acoustic Enrichment", label: "Sound-enriched reefs attracted double the number of algae-eating ____ .", key: "herbivores", trap: "Plural '-s' mandatory: 'herbivores'." },
      { q: 37, group: "Acoustic Enrichment", label: "Grazing fish clear away suffocating ____ so young corals can reattach.", key: "seaweed", trap: "Exact single word 'seaweed'." },
      { q: 38, group: "Human Noise & Limits", label: "Low-frequency engine noise from coastal ____ masks fish calls and stresses nesting parents.", key: "motorboats", trap: "Plural '-s' mandatory: 'motorboats'." },
      { q: 39, group: "Human Noise & Limits", label: "Sanctuaries using slow speed zones and electric ____ see fast acoustic recovery.", key: "ferry", trap: "Wait—transcript says 'electric ferry engines'; accept 'ferry' or check transcript!" },
      { q: 40, group: "Human Noise & Limits", label: "Acoustic playback cannot save reefs if warming and agricultural ____ continue unchecked.", key: "pollution", trap: "Exact noun 'pollution'." }
    ],
    transcripts: {
      t3_part1: "Maya (AU) & Caller (UK): Surname Callaghan (C-A-L-L-A-G-H-A-N, Q1). Postcode BR4 9TK (Q2). Tuesday full -> Thursday booked (Q3). Standard £65, library cardholder fee £52 (Q4). Bring own helmet for week-two test (Q5). Week 3 topic: gears (Q6). Moved from Station Road to behind bakery on Elm Street (Q7). Doors 6:15, teaching starts 6:30 (Q8). Lend heavy aprons (Q9); wear closed shoes (Q10).",
      t3_part2: "Guide (IE): Ticket Hall south facing Central Courtyard. Navigation Room = NW corner beside Historic Maps (B, Q11). Shipwreck Vault = NE corner behind Timber Hull Hall (C, Q12). Lighthouse Optics = West Corridor (A, Q13). Children's Dockyard = SE corner by Harbour Quay (H, Q14). Restoration Workshop = east of Courtyard, south of Timber Hull Hall (F, Q15). Maritime Bookshop = SW inside Ticket Hall (G, Q16). Steam tug: free lower deck (A) & no under-8s in engine room (D) (Q17–18). New services: Wednesday sensory hour (B) & rooftop chowder lunch (E) (Q19–20).",
      t3_part3: "Zara (ZA) & Ben (UK): Both shocked synthetic fibres passed through coarse gravel (Q21: C). German study missed storm runoff by sampling only in dry summer (Q22: A). Switch to crushed biochar (Q23: B). Present looping split-screen microscope video on tablet (Q24: C). Report edits: Abstract -> Keep (Q25: D); Tyre table -> Cut (Q26: B); Heavy-rain flow -> Re-test (Q27: C); Maintenance costs -> Expand (Q28: A); Biochar sieves -> Re-test (Q29: C); Safety rules -> Cut (Q30: B).",
      t3_part4: "Professor (US): Healthy reefs crackle with snapping shrimp (Q31). Drifting coral larvae (Q32) use sound to navigate. Scientists anchor seabed hydrophones (Q33) and use AI to measure biodiversity (Q34). Underwater loudspeakers (Q35) attract twice as many herbivores (Q36) that clear seaweed (Q37). Coastal motorboats (Q38) mask calls, while slow zones and electric ferry engines (Q39) aid recovery. Cannot overcome warming or agricultural pollution (Q40)."
    }
  };
  /* Clean Q39 label to match exact noun 'engines' from 'electric ferry engines' */
  EXAM_3.p4Items[8] = {
    q: 39,
    group: "Human Noise & Limits",
    label: "Sanctuaries adopting slow zones and electric ferry ____ record rapid acoustic recovery.",
    key: "engines",
    trap: "Plural '-s' mandatory: 'electric ferry engines'."
  };

  /* ========================================================================
     FULL EXAM 4 (Q1–40)
     ======================================================================== */
  var EXAM_4 = {
    examNum: 4,
    mountId: "pane-listening-t4",
    prefix: "lt4",
    clockTaskId: "t4_clock",
    partIds: ["t4_part1", "t4_part2", "t4_part3", "t4_part4"],
    partMeta: {
      t4_part1: { num: 1, shortTab: "Part 1 (Q1–10): Student Housing", title: "Part 1: Riverbend Student Housing", taskType: "Form Completion", audio: "audio/practice_t4_part1_student_housing.m4a", voices: "UK + US" },
      t4_part2: { num: 2, shortTab: "Part 2 (Q11–20): Eco-Adventure Park", title: "Part 2: Northshore Eco-Adventure Park", taskType: "Map Labeling + Multi-Select", audio: "audio/practice_t4_part2_eco_park.m4a", voices: "AU" },
      t4_part3: { num: 3, shortTab: "Part 3 (Q21–30): Bilingual Study", title: "Part 3: Bilingual Decision-Making Pilot", taskType: "Academic MCQ + Matching", audio: "audio/practice_t4_part3_bilingual_study.m4a", voices: "IE + ZA" },
      t4_part4: { num: 4, shortTab: "Part 4 (Q31–40): Monsoon Trade", title: "Part 4: Indian Ocean Monsoon Trade Routes", taskType: "Lecture Notes (ONE WORD)", audio: "audio/practice_t4_part4_monsoon_trade.m4a", voices: "UK" }
    },
    p1Title: "Riverbend Student Housing — Semester Studio Inquiry",
    p1Items: [
      { q: 1, label: "Student surname", key: "Lindstrom", accept: ["lindstrom"], trap: "Spelt L-I-N-D-S-T-R-O-M." },
      { q: 2, label: "Postgraduate faculty", key: "Architecture", accept: ["architecture"], trap: "Exact faculty name: 'Architecture'." },
      { q: 3, label: "Building with available studios: ____ House", key: "Cedar", accept: ["cedar"], trap: "Distractor: Oak Block is full -> Cedar House." },
      { q: 4, label: "Weekly rent for corner studio: £ ____", key: "210", accept: ["210", "210.00"], trap: "Standard £195 vs. corner studio with desk space £210." },
      { q: 5, label: "Facility residents pay for separately in basement", key: "laundry", accept: ["laundry"], trap: "Heating & fibre included; pay separately for 'laundry'." },
      { q: 6, label: "Updated refundable security deposit: £ ____", key: "350", accept: ["350", "350.00"], trap: "Used to be £400, lowered this year to £350." },
      { q: 7, label: "Key collection date: Saturday ____ September", key: "12", accept: ["12", "12th", "twelfth"], trap: "Term starts Monday 14th; keys open Saturday 12th." },
      { q: 8, label: "Campus shuttle #18 stops opposite gate outside the ____", key: "supermarket", accept: ["supermarket"], trap: "Exact landmark: 'supermarket'." },
      { q: 9, label: "Item students must bring themselves", key: "towels", accept: ["towels"], trap: "Plural '-s': bedding is supplied, bring own 'towels'." },
      { q: 10, label: "Free off-site municipal facility included: swimming ____", key: "pool", accept: ["pool"], trap: "Exact word: 'pool' (5 minutes down river path)." }
    ],
    p2MapTitle: "Northshore Eco-Adventure Park",
    p2MapHint: "Start at Visitor Gate (South) facing North toward Pine Clearing. Choose A–H.",
    renderMapSVG: function (pf, st) {
      return makeStandardMapSVG(pf, "Northshore Eco-Adventure Park", {
        westPath: "West Trail", seEdge: "Lagoon Shore Boardwalk", nwRef: "Cliff Lookout",
        neRef: "Eucalyptus Grove", center1: "Pine", center2: "Clearing", entrance: "Visitor Gate"
      }, st);
    },
    p2MapItems: [
      { q: 11, label: "Canopy Zipline Tower", key: "B", trap: "North-west corner beside Cliff Lookout -> Box B." },
      { q: 12, label: "Koala Sanctuary", key: "C", trap: "North-east corner behind Eucalyptus Grove -> Box C." },
      { q: 13, label: "First Aid Station", key: "A", trap: "Western edge along West Trail before bend -> Box A." },
      { q: 14, label: "Kayaking Jetty", key: "H", trap: "South-east corner along Lagoon Shore -> Box H." },
      { q: 15, label: "Picnic Shelters", key: "F", trap: "East of Pine Clearing and south of Eucalyptus Grove -> Box F." },
      { q: 16, label: "Bike Hire", key: "G", trap: "South-west immediately inside Visitor Gate, left of track -> Box G." }
    ],
    p2PairGroups: [
      {
        id: "q17_18", qs: [17, 18], stem: "Which TWO safety rules are mandatory on the treetop ropes course?",
        keys: ["B", "D"],
        options: [
          { l: "A", text: "Climbers must wear thick leather gloves." },
          { l: "B", text: "Lace-up trainers or hiking boots are required." },
          { l: "C", text: "Prior indoor climbing experience is required." },
          { l: "D", text: "Phones and cameras must be zipped inside supplied waist pouches." },
          { l: "E", text: "Participants must bring their own helmets." }
        ],
        trap: "Gloves are optional (A) and no prior experience needed (C). Mandatory: closed lace-up shoes (B) + zipped pouches (D)."
      },
      {
        id: "q19_20", qs: [19, 20], stem: "Which TWO updates apply to the park this month?",
        keys: ["A", "C"],
        options: [
          { l: "A", text: "The upper Cliff Trail is temporarily closed for nesting sea eagles." },
          { l: "B", text: "Guided night walks now run every weekday evening." },
          { l: "C", text: "Free solar-powered drinking-water refill stations are now open." },
          { l: "D", text: "Barbecue pits have reopened for summer visitors." },
          { l: "E", text: "Single-use plastic bottles are sold at half price." }
        ],
        trap: "Night walks are Saturdays only (B) and BBQs closed (D). Active updates: Cliff Trail closed (A) + free solar water stations (C)."
      }
    ],
    p3Title: "Psychology Dissertation: Bilingual Decision-Making Pilot",
    p3McqItems: [
      { q: 21, stem: "What unexpectedly surprised BOTH Aoife and Devon in the pilot results?", key: "B", options: [{ l: "A", text: "Half the bilingual volunteers dropped out mid-survey." }, { l: "B", text: "Participants took nearly twice as long on financial choices in their second language." }, { l: "C", text: "Second-language answers were far less logical." }], trap: "Recruiting went smoothly and answers were MORE logical; both were surprised by the double response time -> B." },
      { q: 22, stem: "What limitation does Aoife point out in the 2012 Chicago paper?", key: "C", options: [{ l: "A", text: "Its dilemmas were poorly translated." }, { l: "B", text: "It tested only European languages." }, { l: "C", text: "Almost all participants were young undergraduates under twenty-two." }], trap: "Limits generalisability to older adults -> C." },
      { q: 23, stem: "Which fluency measure do they agree to add before the full run?", key: "A", options: [{ l: "A", text: "A five-minute objective vocabulary test" }, { l: "B", text: "A self-rated fluency questionnaire" }, { l: "C", text: "A twenty-minute oral interview" }], trap: "Self-ratings are unreliable; both agree on the 5-min objective vocabulary test -> A." },
      { q: 24, stem: "How do they decide to brief participants?", key: "C", options: [{ l: "A", text: "Mail a printed instruction booklet" }, { l: "B", text: "Read a live script at each table" }, { l: "C", text: "Play a standardised recorded audio briefing" }], trap: "Ensures every participant hears identical instructions -> C." }
    ],
    p3MatchPrompt: "What do Aoife and Devon decide to do with each dissertation section? Choose A, B, C, or D.",
    p3Actions: [{ k: "A", text: "Add more examples" }, { k: "B", text: "Shorten" }, { k: "C", text: "Check statistics" }, { k: "D", text: "Leave as is" }],
    p3MatchItems: [
      { q: 25, label: "Ethics approval appendix", key: "D", trap: "Committee already signed off word for word -> Leave as is (D)." },
      { q: 26, label: "Early 20th-century linguistics overview", key: "B", trap: "12 pages is way too long -> Shorten (B)." },
      { q: 27, label: "Reaction-time correlation table", key: "C", trap: "Two p-values look off after removing outliers -> Check statistics (C)." },
      { q: 28, label: "Real-world medical consent forms", key: "A", trap: "Only one hospital case -> Add more examples (A)." },
      { q: 29, label: "Demographic age breakdown chart", key: "C", trap: "Two age brackets overlapped -> Check statistics (C)." },
      { q: 30, label: "Childhood phonics tangent", key: "B", trap: "Cut down to a single sentence -> Shorten (B)." }
    ],
    p4Title: "History Lecture: Ancient Indian Ocean Monsoon Trade",
    p4Items: [
      { q: 31, group: "Monsoon Wind System", label: "Indian Ocean shipping relied on a predictable seasonal wind reversal called the ____ .", key: "monsoon", trap: "Exact noun 'monsoon'." },
      { q: 32, group: "Monsoon Wind System", label: "Waiting months for winds to flip fostered multicultural trading ____ along every coast.", key: "ports", trap: "Plural '-s' mandatory: 'vibrant multicultural trading ports'." },
      { q: 33, group: "Shipbuilding Technology", label: "Shipwrights stitched teak planks using flexible coconut fibre called ____ .", key: "coir", trap: "Exact noun 'coir'." },
      { q: 34, group: "Shipbuilding Technology", label: "Stitched hulls could absorb sudden impacts against hidden coral ____ without shattering.", key: "reefs", trap: "Plural '-s' mandatory: 'hidden coral reefs'." },
      { q: 35, group: "Traded Commodities", label: "Indian merchants exported black ____ and fine cotton textiles.", key: "pepper", trap: "Exact noun 'pepper'." },
      { q: 36, group: "Traded Commodities", label: "Ships returned carrying glazed Chinese ____ via Southeast Asian straits.", key: "porcelain", trap: "Exact noun 'porcelain'." },
      { q: 37, group: "Trade Finance & Law", label: "Written credit notes meant merchants avoided carrying heavy silver coins past coastal ____ .", key: "pirates", trap: "Plural '-s' mandatory: 'coastal pirates'." },
      { q: 38, group: "Trade Finance & Law", label: "Commercial courts in ports such as Calicut protected foreign traders from arbitrary ____ .", key: "confiscation", trap: "Exact noun 'confiscation'." },
      { q: 39, group: "Cultural Exchange", label: "Monsoon voyages spread mathematical ____ and navigation charts across the rim.", key: "numerals", trap: "Plural '-s' mandatory: 'mathematical numerals'." },
      { q: 40, group: "Cultural Exchange", label: "Shared architectural ____ appeared in coastal towns from Gujarat to Zanzibar.", key: "arches", trap: "Plural '-s' mandatory: 'architectural arches'." }
    ],
    transcripts: {
      t4_part1: "Hannah (US) & Caller (UK): Surname Lindstrom (Q1). Architecture faculty (Q2). Oak Block full -> Cedar House (Q3). Corner studio £210/wk (Q4). Pay separately for laundry (Q5). Deposit lowered from £400 to £350 (Q6). Keys open Saturday 12th Sept (Q7). Bus #18 stops outside supermarket (Q8). Bring own towels (Q9). Free municipal swimming pool (Q10).",
      t4_part2: "Ranger (AU): Visitor Gate south facing Pine Clearing. Canopy Zipline = NW by Cliff Lookout (B, Q11). Koala Sanctuary = NE behind Eucalyptus Grove (C, Q12). First Aid = West Trail (A, Q13). Kayaking Jetty = SE Lagoon Shore (H, Q14). Picnic Shelters = east of Clearing, south of Grove (F, Q15). Bike Hire = SW inside Gate (G, Q16). Safety: lace-up shoes (B) & zipped waist pouches (D) (Q17–18). Updates: Cliff Trail closed for sea eagles (A) & solar water refill stations (C) (Q19–20).",
      t4_part3: "Aoife (IE) & Devon (ZA): Both surprised by double response time in L2 (Q21: B). 2012 Chicago paper mostly tested undergrads under 22 (Q22: C). Add 5-min objective vocabulary test (Q23: A). Use standardised audio briefing (Q24: C). Edits: Ethics appendix -> Leave (Q25: D); Linguistics overview -> Shorten (Q26: B); Correlation table -> Check stats (Q27: C); Medical consent -> Add examples (Q28: A); Age chart -> Check stats (Q29: C); Phonics tangent -> Shorten (Q30: B).",
      t4_part4: "Lecturer (UK): Seasonal wind reversal called monsoon (Q31) created multicultural ports (Q32). Teak planks stitched with coir (Q33) survived hidden coral reefs (Q34). Exports included black pepper (Q35) and Chinese porcelain (Q36). Credit notes avoided hauling silver past pirates (Q37); courts prevented confiscation (Q38). Voyages spread mathematical numerals (Q39) and architectural arches (Q40)."
    }
  };

  /* ========================================================================
     FULL EXAM 5 (Q1–40)
     ======================================================================== */
  var EXAM_5 = {
    examNum: 5,
    mountId: "pane-listening-t5",
    prefix: "lt5",
    clockTaskId: "t5_clock",
    partIds: ["t5_part1", "t5_part2", "t5_part3", "t5_part4"],
    partMeta: {
      t5_part1: { num: 1, shortTab: "Part 1 (Q1–10): Language Exchange", title: "Part 1: Greenfield Language Exchange", taskType: "Form Completion", audio: "audio/practice_t5_part1_language_exchange.m4a", voices: "ZA + AU" },
      t5_part2: { num: 2, shortTab: "Part 2 (Q11–20): Innovation Library", title: "Part 2: Civic Innovation Library", taskType: "Map Labeling + Multi-Select", audio: "audio/practice_t5_part2_innovation_library.m4a", voices: "US" },
      t5_part3: { num: 3, shortTab: "Part 3 (Q21–30): Mycelium Packaging", title: "Part 3: Mycelium Packaging Prototype", taskType: "Academic MCQ + Matching", audio: "audio/practice_t5_part3_mycelium_packaging.m4a", voices: "UK + IE" },
      t5_part4: { num: 4, shortTab: "Part 4 (Q31–40): Geothermal Cities", title: "Part 4: Sub-Arctic Geothermal Heating", taskType: "Lecture Notes (ONE WORD)", audio: "audio/practice_t5_part4_geothermal_cities.m4a", voices: "AU" }
    },
    p1Title: "Greenfield Language Exchange — Volunteer Placement",
    p1Items: [
      { q: 1, label: "Volunteer surname", key: "Whitaker", accept: ["whitaker"], trap: "Spelt W-H-I-T-A-K-E-R (single 't')." },
      { q: 2, label: "Student ID number", key: "842910", accept: ["842910", "842 910"], trap: "Dictated 6 digits: 8-4-2-9-1-0." },
      { q: 3, label: "Afternoon assigned for tutoring", key: "Wednesday", accept: ["wednesday"], trap: "Monday staffed -> Wednesday afternoon." },
      { q: 4, label: "Learner group assigned: newly arrived ____", key: "nurses", accept: ["nurses"], trap: "Plural '-s': teenagers, seniors, or newly arrived 'nurses'." },
      { q: 5, label: "Temporary venue this term: Civic ____", key: "Library", accept: ["library"], trap: "Town Hall being rewired -> Civic Library." },
      { q: 6, label: "Tutor check-in time", key: "2:15", accept: ["2:15", "14:15", "2.15", "2:15 pm"], trap: "Learners arrive 2:30; tutors check in at 2:15." },
      { q: 7, label: "Personal item tutors should bring for vocabulary tracking", key: "notebook", accept: ["notebook"], trap: "Worksheets/flashcards provided; bring a 'notebook'." },
      { q: 8, label: "Length of orientation training: ____ minutes", key: "90", accept: ["90", "ninety"], trap: "Ninety-minute orientation." },
      { q: 9, label: "Maximum weekly bus-fare reimbursement: £ ____", key: "6.50", accept: ["6.50", "6.5", "6,50"], trap: "Up to £6.50 per week with receipts." },
      { q: 10, label: "Award after completing ten sessions: official ____", key: "certificate", accept: ["certificate"], trap: "Exact noun 'certificate'." }
    ],
    p2MapTitle: "Civic Innovation Library",
    p2MapHint: "Start at South Atrium (South) facing North toward Reading Rotunda. Choose A–H.",
    renderMapSVG: function (pf, st) {
      return makeStandardMapSVG(pf, "Civic Innovation Library", {
        westPath: "West Gallery", seEdge: "Courtyard Walk", nwRef: "Design Archive",
        neRef: "Rare Books Vault", center1: "Reading", center2: "Rotunda", entrance: "South Atrium"
      }, st);
    },
    p2MapItems: [
      { q: 11, label: "3D Printing Lab", key: "B", trap: "North-west corner beside Design Archive -> Box B." },
      { q: 12, label: "Silent Study Wing", key: "C", trap: "North-east corner behind Rare Books Vault -> Box C." },
      { q: 13, label: "Podcast Recording Booths", key: "A", trap: "Directly west of Reading Rotunda along West Gallery -> Box A." },
      { q: 14, label: "Group Seminar Rooms", key: "H", trap: "South-east corner along Courtyard Walk -> Box H." },
      { q: 15, label: "Data Visualisation Wall", key: "F", trap: "East of Reading Rotunda, south of Rare Books Vault -> Box F." },
      { q: 16, label: "Self-Checkout Kiosks", key: "G", trap: "South-west immediately inside South Atrium, left of welcome desk -> Box G." }
    ],
    p2PairGroups: [
      {
        id: "q17_18", qs: [17, 18], stem: "Which TWO services are completely free with a standard library card?",
        keys: ["A", "D"],
        options: [
          { l: "A", text: "Borrowing high-resolution digital cameras for 48 hours" },
          { l: "B", text: "Acrylic sheets for the laser cutter" },
          { l: "C", text: "Overnight laptop loans" },
          { l: "D", text: "Afternoon one-on-one citation coaching" },
          { l: "E", text: "Unlimited colour poster printing" }
        ],
        trap: "Acrylic has a fee (B) and overnight laptops discontinued (C). Free: digital cameras (A) + citation coaching (D)."
      },
      {
        id: "q19_20", qs: [19, 20], stem: "Which TWO building policies take effect this month?",
        keys: ["B", "E"],
        options: [
          { l: "A", text: "Covered water bottles are banned upstairs." },
          { l: "B", text: "Hot meals are restricted to the ground-floor café only." },
          { l: "C", text: "Printing prices have increased by twenty per cent." },
          { l: "D", text: "Group rooms can now be booked without advance notice." },
          { l: "E", text: "The Silent Study Wing stays open until midnight during exam weeks." }
        ],
        trap: "Water bottles are allowed (A), printing/group booking unchanged (C, D). New policies: hot meals ground-floor café only (B) + midnight exam-week hours (E)."
      }
    ],
    p3Title: "Materials Engineering: Mycelium Packaging Prototype",
    p3McqItems: [
      { q: 21, stem: "What surprised BOTH Owen and Ciara about the dried mycelium trays?", key: "C", options: [{ l: "A", text: "Hemp fibres failed to bind evenly." }, { l: "B", text: "The trays shrank severely during baking." }, { l: "C", text: "They absorbed ambient moisture overnight and softened." }], trap: "Binding and shape held well; both were surprised the trays absorbed humidity overnight -> C." },
      { q: 22, stem: "What criticism does Owen make of the Dutch packaging white paper?", key: "B", options: [{ l: "A", text: "Its drop-test scores were fabricated." }, { l: "B", text: "It omitted kiln electricity consumption from its carbon claim." }, { l: "C", text: "It used plastic glue inside the corners." }], trap: "Missing sterilisation/drying kiln energy data -> B." },
      { q: 23, stem: "Which waterproofing treatment do they agree to test before Friday?", key: "A", options: [{ l: "A", text: "Natural beeswax emulsion" }, { l: "B", text: "Synthetic acrylic resin" }, { l: "C", text: "Silicone lacquer" }], trap: "Synthetic resin ruins compostability; both pick natural beeswax -> A." },
      { q: 24, stem: "How do they decide to open their investor pitch?", key: "B", options: [{ l: "A", text: "Hand out dense technical specification sheets" }, { l: "B", text: "Perform a live two-metre drop test with a glass jar" }, { l: "C", text: "Display ten identical empty boxes" }], trap: "Both agree on the dramatic live drop test with a glass jar -> B." }
    ],
    p3MatchPrompt: "What do Owen and Ciara decide to do with each report section? Choose A, B, C, or D.",
    p3Actions: [{ k: "A", text: "Expand" }, { k: "B", text: "Delete" }, { k: "C", text: "Re-measure" }, { k: "D", text: "Keep unchanged" }],
    p3MatchItems: [
      { q: 25, label: "Executive summary", key: "D", trap: "Supervisor loved it -> Keep unchanged (D)." },
      { q: 26, label: "Thermal-shock chart", key: "C", trap: "Oven thermometer drifted by 8 degrees -> Re-measure (C)." },
      { q: 27, label: "1940s polystyrene history", key: "B", trap: "Four pages off-topic -> Delete (B)." },
      { q: 28, label: "Farm-waste supply chain", key: "A", trap: "Add regional sawdust and rice-husk suppliers -> Expand (A)." },
      { q: 29, label: "Batch 3 compression strength", key: "C", trap: "Scale may not have been zeroed -> Re-measure (C)." },
      { q: 30, label: "Duplicate glassware list", key: "B", trap: "Already in appendix -> Delete (B)." }
    ],
    p4Title: "Urban Energy Lecture: Sub-Arctic Geothermal Heating",
    p4Items: [
      { q: 31, group: "Geothermal Basics", label: "Geothermal heating taps constant natural heat stored beneath the Earth's ____ .", key: "crust", trap: "Exact noun 'crust'." },
      { q: 32, group: "Reykjavik Model", label: "Nearly 90% of Reykjavik homes receive hot water through insulated municipal ____ .", key: "pipelines", trap: "Plural '-s' mandatory: 'municipal pipelines'." },
      { q: 33, group: "Reykjavik Model", label: "Engineers drill boreholes deep into fractured volcanic ____ .", key: "bedrock", trap: "Exact single word 'bedrock'." },
      { q: 34, group: "Reykjavik Model", label: "Leftover warm water runs beneath downtown ____ to melt snow automatically.", key: "pavements", trap: "Plural '-s' mandatory: 'downtown pavements'." },
      { q: 35, group: "Non-Volcanic Cities", label: "Paris draws 70-degree water from deep sedimentary ____ beneath its suburbs.", key: "aquifers", trap: "Plural '-s' mandatory: 'sedimentary aquifers'." },
      { q: 36, group: "Non-Volcanic Cities", label: "Steady underground heat shields cities against winter fuel ____ .", key: "shortages", trap: "Plural '-s' mandatory: 'winter fuel shortages'." },
      { q: 37, group: "Engineering Hurdles", label: "Deep exploratory wells carry high financial risk if they strike impermeable ____ .", key: "rock", trap: "Exact noun 'rock'." },
      { q: 38, group: "Engineering Hurdles", label: "Mineral-rich brine causes gradual ____ inside metal heat exchangers.", key: "corrosion", trap: "Exact noun 'corrosion'." },
      { q: 39, group: "Innovations & Policy", label: "Closed-loop designs extract underground heat purely by ____ without pumping brine.", key: "conduction", trap: "Exact noun 'conduction'." },
      { q: 40, group: "Innovations & Policy", label: "Public ____ funds in the Netherlands protect cities if an initial test well fails.", key: "insurance", trap: "Exact noun 'insurance'." }
    ],
    transcripts: {
      t5_part1: "Priya (AU) & Volunteer (ZA): Surname Whitaker (Q1). Student ID 842910 (Q2). Monday full -> Wednesday afternoon (Q3). Group: newly arrived nurses (Q4). Town Hall rewired -> Civic Library (Q5). Learners 2:30, tutors 2:15 (Q6). Bring a notebook (Q7). Orientation 90 minutes (Q8). Bus fare reimbursement up to £6.50 (Q9). Official certificate after 10 sessions (Q10).",
      t5_part2: "Librarian (US): South Atrium facing Reading Rotunda. 3D Printing Lab = NW by Design Archive (B, Q11). Silent Study Wing = NE behind Rare Books Vault (C, Q12). Podcast Booths = West Gallery (A, Q13). Group Seminar Rooms = SE Courtyard Walk (H, Q14). Data Visualisation Wall = east of Rotunda, south of Vault (F, Q15). Self-Checkout Kiosks = SW inside Atrium (G, Q16). Free: digital cameras (A) & citation coaching (D) (Q17–18). Policies: hot meals café only (B) & midnight exam hours in Silent Study Wing (E) (Q19–20).",
      t5_part3: "Owen (UK) & Ciara (IE): Both surprised trays absorbed humidity overnight (Q21: C). Dutch white paper omitted kiln electricity (Q22: B). Coat with natural beeswax (Q23: A). Pitch with live 2m glass-jar drop test (Q24: B). Report edits: Executive summary -> Keep (Q25: D); Thermal-shock chart -> Re-measure (Q26: C); Polystyrene history -> Delete (Q27: B); Farm-waste supply -> Expand (Q28: A); Batch 3 compression -> Re-measure (Q29: C); Duplicate glassware list -> Delete (Q30: B).",
      t5_part4: "Lecturer (AU): Taps heat beneath Earth's crust (Q31). Reykjavik uses insulated pipelines (Q32) drilled into volcanic bedrock (Q33); warm return water melts snow under pavements (Q34). Paris taps sedimentary aquifers (Q35), preventing winter fuel shortages (Q36). Risks include impermeable rock (Q37) and brine corrosion (Q38). Closed loops use conduction (Q39); Dutch public insurance (Q40) funds cover failed test wells."
    }
  };

  function bootListening3to5() {
    if (typeof window.mountListeningFullExam !== "function") return;
    window.mountListeningFullExam(EXAM_3);
    window.mountListeningFullExam(EXAM_4);
    window.mountListeningFullExam(EXAM_5);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootListening3to5);
  } else {
    bootListening3to5();
  }
})();
