/* ==========================================================================
   IELTS Academic Reading — Full Exam 2 (Exam-Calibrated Full Mock)
   3 Linked Full-Length Passages · 40 Consecutive Questions (Q1–40) · 60 Min
   Self-contained offline module mounting into #pane-reading-t2
   ========================================================================== */
(function () {
  "use strict";

  var MOD = "reading";
  var EXAM_CLOCK_TASK = "reading-t2-clock";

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
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/\s+/g, " ");
  }

  function countWords(s) {
    var t = String(s || "").trim();
    return t ? t.split(/\s+/).length : 0;
  }

  /* ========================================================================
     3 FULL-LENGTH ACADEMIC PASSAGES (EXACTLY 40 CONSECUTIVE QUESTIONS)
     ======================================================================== */
  var PASSAGES_T2 = [
    {
      id: "rt2p1",
      taskId: "reading-t2-p1",
      shortTab: "Passage 1 • Roman Marine Concrete (Q1–13)",
      title: "The Chemistry and Longevity of Ancient Roman Marine Concrete",
      subtitle: "Full Exam 2 • Reading Passage 1 • Questions 1–13 • Recommended Split: 20 min",
      totalQuestions: 13,
      paragraphs: [
        {
          label: "A",
          text: "Along the coasts of Italy, Greece, and North Africa, concrete piers and breakwaters poured by Roman engineers two millennia ago still endure relentless Mediterranean waves. By contrast, modern steel-reinforced Portland cement structures exposed to seawater routinely begin to crumble within fifty to eighty years as chloride ions penetrate pores and corrode internal rebar. For decades, materials scientists wondered how ancient builders achieved such extraordinary maritime durability without steel reinforcement or modern chemical additives, and whether their formula could help decarbonise today's construction sector, which currently accounts for nearly eight per cent of global carbon dioxide emissions."
        },
        {
          label: "B",
          text: "Classical treatises offered an initial clue. In the first century BCE, the Roman architect Vitruvius recommended blending lime with volcanic ash excavated near the Bay of Naples, a fine powdery material known as pozzolana, before packing the mortar around fist-sized chunks of volcanic rock. Unlike modern Portland cement, which relies on heating limestone and clay in rotary kilns to roughly 1,450 degrees Celsius, Roman lime kilns operated at significantly lower temperatures of around 900 degrees Celsius. This lower firing temperature meant the ancient binder required far less fuel to manufacture, although it set more slowly than contemporary industrial mixes."
        },
        {
          label: "C",
          text: "For many years, researchers assumed that the secret lay solely in the pozzolanic reaction between lime and volcanic ash. Yet when mineralogist Marie Jackson and an international team examined drill cores extracted from the ancient harbour of Portus Cosanus using high-resolution X-ray diffraction, they uncovered a far more dynamic process. Rather than remaining chemically inert after hardening, the Roman concrete continued to react with infiltrating seawater over centuries. Saltwater dissolved tiny glassy fragments of volcanic ash, releasing silica and alumina that crystallised into interlocking microscopic needles of aluminium tobermorite and phillipsite."
        },
        {
          label: "D",
          text: "These rare mineral crystals grow directly inside micro-cracks and tiny cavities within the mortar, acting like natural microscopic sutures that prevent tiny fractures from widening under wave impact. Whereas seawater gradually weakens modern concrete by leaching calcium compounds out of the paste, the exact same marine exposure progressively strengthens the Roman matrix over time. Laboratory measurements on two-thousand-year-old harbour cores revealed that the mineral-filled interfacial zones actually became denser and more resistant to mechanical stress than samples cured purely in fresh water."
        },
        {
          label: "E",
          text: "A second major discovery overturned a long-standing assumption about small white flecks visible throughout ancient Roman walls and vaults. Archaeologists had traditionally dismissed these millimetre-scale lime clasts as evidence of sloppy mixing or low-grade raw materials. However, in 2023 a team led by Admir Masic at the Massachusetts Institute of Technology demonstrated that the clasts were neither accidental impurities nor signs of poor workmanship. Instead, spectroscopic imaging showed they formed at extreme local temperatures consistent with hot mixing, a technique in which quicklime was added directly to ash and water rather than being pre-soaked into slaked lime paste."
        },
        {
          label: "F",
          text: "Hot mixing confers two distinct advantages. First, the exothermic reaction generates intense heat that accelerates chemical bonding and cuts curing times compared with cold-slaked mortar. Second, it leaves behind reactive, brittle lime clasts embedded throughout the finished wall. Whenever rainwater or seawater opens a hairline fissure, the moisture dissolves calcium from the nearest lime clast; that calcium-rich solution then migrates into the crack and recrystallises as solid calcite, sealing the gap automatically within weeks. Controlled laboratory tests confirmed that hot-mixed replicas healed half-millimetre cracks completely, whereas identical mixes made without quicklime remained permanently fractured."
        },
        {
          label: "G",
          text: "Translating Roman chemistry into twenty-first-century infrastructure nonetheless faces practical obstacles. Deposits of reactive volcanic ash comparable to Italian pozzolana are geographically restricted, meaning coastal nations without volcanic geology would incur heavy transport costs unless synthetic alternatives such as industrial fly ash or calcined clay can substitute reliably. Furthermore, Roman concrete attains its peak compressive strength over months rather than days, making it unsuitable for fast-track skyscraper projects where floor slabs must bear heavy loads within a week. Even so, civil engineers are already trialling self-healing hot-mixed formulations for seawalls, tidal barriers, and coastal bridge foundations where century-scale resilience outweighs rapid construction speed."
        }
      ],
      groups: [
        {
          heading: "Questions 1–7: Notes Completion",
          instruction: "Complete the notes below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          kind: "text",
          questions: [
            {
              num: 1,
              prompt: "Modern coastal concrete deteriorates quickly because chloride ions corrode the internal ______.",
              ans: ["rebar"],
              maxWords: 2,
              para: "A",
              trap: "RDG-FORM",
              quote: "chloride ions penetrate pores and corrode internal rebar",
              note: "Exact word from Paragraph A following 'corrode internal'. Do not write 'steel reinforcement' (that appears in the next sentence)."
            },
            {
              num: 2,
              prompt: "Vitruvius advised combining lime with a fine volcanic ash called ______.",
              ans: ["pozzolana"],
              maxWords: 2,
              para: "B",
              trap: "RDG-FORM",
              quote: "a fine powdery material known as pozzolana",
              note: "Exact spelling 'pozzolana' from Paragraph B. Double 'z' is mandatory."
            },
            {
              num: 3,
              prompt: "Because Roman kilns burned at lower temperatures, producing the ancient binder needed much less ______.",
              ans: ["fuel"],
              maxWords: 2,
              para: "B",
              trap: "RDG-SYN",
              quote: "the ancient binder required far less fuel to manufacture",
              note: "'required far less' paraphrases 'needed much less'; exact noun is 'fuel'."
            },
            {
              num: 4,
              prompt: "When seawater enters the harbour concrete, dissolved ash forms interlocking microscopic ______ that reinforce the mortar.",
              ans: ["needles"],
              maxWords: 2,
              para: "C",
              trap: "RDG-FORM",
              quote: "crystallised into interlocking microscopic needles of aluminium tobermorite and phillipsite",
              note: "Exact plural noun 'needles' immediately follows 'interlocking microscopic' in Paragraph C."
            },
            {
              num: 5,
              prompt: "Historians used to think the tiny white lime clasts were the result of ______ or inferior materials.",
              ans: ["sloppy mixing"],
              maxWords: 2,
              para: "E",
              trap: "RDG-SYN",
              quote: "dismissed these millimetre-scale lime clasts as evidence of sloppy mixing or low-grade raw materials",
              note: "'low-grade raw materials' paraphrases 'inferior materials', leaving the exact two-word phrase 'sloppy mixing'."
            },
            {
              num: 6,
              prompt: "During hot mixing, builders combined ash and water directly with ______ instead of slaked lime paste.",
              ans: ["quicklime"],
              maxWords: 2,
              para: "E",
              trap: "RDG-FORM",
              quote: "a technique in which quicklime was added directly to ash and water rather than being pre-soaked into slaked lime paste",
              note: "Exact single-word compound 'quicklime' from Paragraph E."
            },
            {
              num: 7,
              prompt: "When water enters a small crack, dissolved calcium recrystallises as solid ______ to seal the fissure.",
              ans: ["calcite"],
              maxWords: 2,
              para: "F",
              trap: "RDG-FORM",
              quote: "migrates into the crack and recrystallises as solid calcite, sealing the gap automatically",
              note: "Exact mineral name 'calcite' immediately follows 'solid' in Paragraph F."
            }
          ]
        },
        {
          heading: "Questions 8–13: TRUE / FALSE / NOT GIVEN",
          instruction: "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.",
          kind: "radio",
          choices: ["TRUE", "FALSE", "NOT GIVEN"],
          questions: [
            {
              num: 8,
              prompt: "Modern Portland cement is currently responsible for more than ten per cent of global carbon dioxide emissions.",
              ans: ["FALSE"],
              para: "A",
              trap: "RDG-FNG",
              quote: "today's construction sector, which currently accounts for nearly eight per cent of global carbon dioxide emissions",
              note: "Direct contradiction: 'nearly eight per cent' is less than (not more than) ten per cent -> FALSE."
            },
            {
              num: 9,
              prompt: "Roman mortar hardened more quickly than modern Portland cement mixes.",
              ans: ["FALSE"],
              para: "B",
              trap: "RDG-FNG",
              quote: "although it set more slowly than contemporary industrial mixes",
              note: "Direct contradiction: Paragraph B explicitly says it 'set more slowly' -> FALSE."
            },
            {
              num: 10,
              prompt: "Marie Jackson's team was the first group of scientists ever to drill cores from an ancient Roman port.",
              ans: ["NOT GIVEN"],
              para: "C",
              trap: "RDG-FNG",
              quote: "when mineralogist Marie Jackson and an international team examined drill cores extracted from the ancient harbour of Portus Cosanus",
              note: "The passage mentions examining drill cores from Portus Cosanus, but never states whether they were the first team ever to drill cores from a Roman port -> NOT GIVEN."
            },
            {
              num: 11,
              prompt: "Contact with seawater makes ancient Roman marine concrete stronger over long periods of time.",
              ans: ["TRUE"],
              para: "D",
              trap: "RDG-SYN",
              quote: "the exact same marine exposure progressively strengthens the Roman matrix over time",
              note: "Direct paraphrase match: 'marine exposure progressively strengthens' -> TRUE."
            },
            {
              num: 12,
              prompt: "In MIT's 2023 experiments, hot-mixed concrete samples repaired small cracks without human intervention.",
              ans: ["TRUE"],
              para: "F",
              trap: "RDG-SYN",
              quote: "sealing the gap automatically within weeks. Controlled laboratory tests confirmed that hot-mixed replicas healed half-millimetre cracks completely",
              note: "'automatically' + 'healed half-millimetre cracks completely' confirms self-healing without human intervention -> TRUE."
            },
            {
              num: 13,
              prompt: "Engineers expect hot-mixed concrete to replace standard steel-reinforced concrete in tall commercial skyscrapers within ten years.",
              ans: ["FALSE"],
              para: "G",
              trap: "RDG-FNG",
              quote: "making it unsuitable for fast-track skyscraper projects where floor slabs must bear heavy loads within a week",
              note: "Paragraph G explicitly states it is 'unsuitable for fast-track skyscraper projects' -> FALSE."
            }
          ]
        }
      ]
    },

    /* ======================================================================
       PASSAGE 2 (Q14–26)
       ====================================================================== */
    {
      id: "rt2p2",
      taskId: "reading-t2-p2",
      shortTab: "Passage 2 • Urban Rewilding (Q14–26)",
      title: "Urban Rewilding and Forgotten Micro-Habitats",
      subtitle: "Full Exam 2 • Reading Passage 2 • Questions 14–26 • Recommended Split: 20 min",
      totalQuestions: 13,
      headingsList: [
        { key: "i", text: "Why small neglected spaces outperform formal manicured parks" },
        { key: "ii", text: "The rising financial cost of maintaining suburban lawns" },
        { key: "iii", text: "How public perception shifts when messiness is framed as intention" },
        { key: "iv", text: "A surprising biodiversity sanctuary inside concrete cities" },
        { key: "v", text: "Why urban wildlife corridors fail during winter droughts" },
        { key: "vi", text: "Evidence that green infrastructure cools streets and absorbs storm surges" },
        { key: "vii", text: "Rewriting municipal zoning rules to embed ecology in new buildings" },
        { key: "viii", text: "The unexpected ecological value of post-industrial brownfield sites" },
        { key: "ix", text: "Conflicts between urban beekeepers and native solitary bees" }
      ],
      researchersList: [
        { key: "A", text: "Dr. Elena Vasquez (University of Sheffield)" },
        { key: "B", text: "Prof. Henrik Lindholm (Copenhagen Urban Lab)" },
        { key: "C", text: "Dr. Mei-Ling Chen (Singapore Centre for Liveable Cities)" },
        { key: "D", text: "Dr. Marcus Osei (Bristol Ecological Planning Unit)" }
      ],
      paragraphs: [
        {
          label: "A",
          text: "Conventional conservation biology long treated dense cities as ecological deserts, assuming that genuine biodiversity survived only in remote national parks or untouched forests. Over the past fifteen years, however, systematic insect and bird surveys across Europe, East Asia, and North America have overturned that assumption. Researchers repeatedly find that older metropolitan districts often harbour a greater diversity of wild pollinators, songbirds, and rare mosses per square kilometre than surrounding monoculture farmland. Because intensive rural agriculture relies on uniform crop rows, heavy herbicide spraying, and frequent ploughing, fragmented urban gardens and sheltered courtyards unexpectedly function as vital refuges."
        },
        {
          label: "B",
          text: "Even within cities themselves, biodiversity is distributed far more unevenly than municipal park brochures imply. Formal civic parks dominated by closely mown turf, ornamental hedges, and imported annual flowers typically support very few native insect species. By contrast, tiny overlooked niches—such as railway embankments, mossy stone walls, unmown road verges, and narrow tree pits along residential pavements—host disproportionately rich food webs. Dr. Elena Vasquez at the University of Sheffield tracked solitary bee populations across forty-two urban plots and found that letting just thirty per cent of a neighbourhood lawn grow into wildflower meadow increased native pollinator abundance by nearly fourfold within two summers, without requiring any expansion of total park acreage."
        },
        {
          label: "C",
          text: "Abandoned industrial zones—often labelled brownfields—represent another counterintuitive ecological treasure. Former rail yards, disused quarry floors, and demolished factory lots contain nutrient-poor rubble, crushed concrete, and gravel that mimic natural coastal shingle or alpine scree. Because aggressive common grasses struggle to dominate such barren substrates, slow-growing specialist wildflowers, ground-nesting wasps, and rare beetles thrive there undisturbed. Prof. Henrik Lindholm of the Copenhagen Urban Lab argues that rushing to cap brownfields with imported topsoil and uniform turf routinely destroys rare invertebrate assemblages that took decades to colonise naturally."
        },
        {
          label: "D",
          text: "Allowing urban nature to grow untamed nonetheless triggers strong social pushback if residents mistake ecological management for civic neglect. In early municipal trials across Britain and Germany, stopping mowing along roadside strips provoked angry complaints from homeowners who feared rising litter, ticks, and falling property values. Dr. Marcus Osei of the Bristol Ecological Planning Unit discovered a remarkably simple design remedy he terms 'cues to care': mowing a crisp one-metre border around wildflower patches, installing low wooden edging, and placing clear explanatory signs. Once passers-by recognised the unmown meadow as a deliberate ecological intervention rather than budget-cutting abandonment, resident approval ratings climbed from thirty-eight per cent to over eighty per cent."
        },
        {
          label: "E",
          text: "Beyond wildlife conservation, micro-habitat rewilding delivers measurable engineering benefits as extreme weather intensifies. Deep-rooted native grasses, bioswales, and layered shrub beds absorb up to six times more rainwater than compacted ornamental lawns, reducing flash flooding and easing pressure on Victorian-era stormwater drains. During heatwaves, multi-layered urban tree canopies combined with damp soil pockets lower street-level afternoon temperatures by three to five degrees Celsius compared with adjacent asphalt avenues. Dr. Mei-Ling Chen at the Singapore Centre for Liveable Cities demonstrated that integrating vertical plant walls with shaded pocket wetlands cut peak cooling electricity demand in nearby public housing blocks by nearly twelve per cent."
        },
        {
          label: "F",
          text: "Turning scattered pilot projects into citywide transformation ultimately depends on binding planning policy rather than volunteer enthusiasm alone. Historically, developers could clear mature trees and wild verges while satisfying environmental checklists merely by planting a handful of identical saplings in shallow concrete planters. Forward-looking municipalities are now replacing vague green-space ratios with enforceable biodiversity net-gain statutes, requiring new residential and commercial developments to integrate swift bricks, living sedum roofs, permeable paving, and native seed banks directly into building blueprints. Dr. Vasquez cautions, however, that legislation succeeds only when local councils fund long-term ecological audits after construction finishes, ensuring green roofs do not silently revert to sterile gravel."
        }
      ],
      groups: [
        {
          heading: "Questions 14–19: Matching Headings",
          instruction: "Choose the correct heading (i–ix) for each paragraph A–F from the list of headings above. Read the WHOLE paragraph before choosing.",
          kind: "select-headings",
          questions: [
            {
              num: 14,
              prompt: "Paragraph A",
              ans: ["iv"],
              para: "A",
              trap: "RDG-KW",
              quote: "older metropolitan districts often harbour a greater diversity of wild pollinators, songbirds, and rare mosses per square kilometre than surrounding monoculture farmland",
              note: "Whole-paragraph idea: cities are unexpectedly rich biodiversity sanctuaries compared with rural monocultures -> iv."
            },
            {
              num: 15,
              prompt: "Paragraph B",
              ans: ["i"],
              para: "B",
              trap: "RDG-KW",
              quote: "Formal civic parks dominated by closely mown turf... support very few native insect species. By contrast, tiny overlooked niches... host disproportionately rich food webs",
              note: "Contrasts formal manicured parks against small neglected micro-habitats -> i."
            },
            {
              num: 16,
              prompt: "Paragraph C",
              ans: ["viii"],
              para: "C",
              trap: "RDG-KW",
              quote: "Abandoned industrial zones—often labelled brownfields—represent another counterintuitive ecological treasure",
              note: "Entire paragraph explains why post-industrial rubble/brownfields support rare specialist species -> viii."
            },
            {
              num: 17,
              prompt: "Paragraph D",
              ans: ["iii"],
              para: "D",
              trap: "RDG-KW",
              quote: "Once passers-by recognised the unmown meadow as a deliberate ecological intervention rather than budget-cutting abandonment, resident approval ratings climbed",
              note: "Focuses on changing public perception via 'cues to care' so wildness looks intentional -> iii."
            },
            {
              num: 18,
              prompt: "Paragraph E",
              ans: ["vi"],
              para: "E",
              trap: "RDG-KW",
              quote: "absorb up to six times more rainwater... lower street-level afternoon temperatures by three to five degrees Celsius",
              note: "Covers stormwater absorption + urban cooling engineering benefits -> vi."
            },
            {
              num: 19,
              prompt: "Paragraph F",
              ans: ["vii"],
              para: "F",
              trap: "RDG-KW",
              quote: "replacing vague green-space ratios with enforceable biodiversity net-gain statutes, requiring new residential and commercial developments to integrate swift bricks, living sedum roofs",
              note: "Focuses on rewriting municipal planning/zoning policy to mandate ecology in new construction -> vii."
            }
          ]
        },
        {
          heading: "Questions 20–23: Matching Researchers",
          instruction: "Match each finding or argument (Questions 20–23) with the correct researcher (A–D). You may use any letter more than once.",
          kind: "select-researchers",
          questions: [
            {
              num: 20,
              prompt: "Covering former factory sites with fresh soil and grass can wipe out rare insect communities.",
              ans: ["B"],
              para: "C",
              trap: "RDG-SYN",
              quote: "Prof. Henrik Lindholm of the Copenhagen Urban Lab argues that rushing to cap brownfields with imported topsoil and uniform turf routinely destroys rare invertebrate assemblages",
              note: "'invertebrate assemblages' paraphrases 'insect communities'; 'cap brownfields with imported topsoil' paraphrases 'covering former factory sites' -> B."
            },
            {
              num: 21,
              prompt: "Adding neat borders and information boards dramatically improves local support for wild roadside plants.",
              ans: ["D"],
              para: "D",
              trap: "RDG-SYN",
              quote: "Dr. Marcus Osei of the Bristol Ecological Planning Unit discovered a remarkably simple design remedy he terms 'cues to care': mowing a crisp one-metre border around wildflower patches, installing low wooden edging, and placing clear explanatory signs",
              note: "'clear explanatory signs' = 'information boards'; 'crisp one-metre border' = 'neat borders' -> D."
            },
            {
              num: 22,
              prompt: "Combining vegetated building walls with small urban wetlands reduces air-conditioning electricity usage nearby.",
              ans: ["C"],
              para: "E",
              trap: "RDG-SYN",
              quote: "Dr. Mei-Ling Chen at the Singapore Centre for Liveable Cities demonstrated that integrating vertical plant walls with shaded pocket wetlands cut peak cooling electricity demand in nearby public housing blocks by nearly twelve per cent",
              note: "'peak cooling electricity demand' paraphrases 'air-conditioning electricity usage' -> C."
            },
            {
              num: 23,
              prompt: "Environmental building laws fail unless authorities monitor sites over time after developers finish work.",
              ans: ["A"],
              para: "F",
              trap: "RDG-SYN",
              quote: "Dr. Vasquez cautions, however, that legislation succeeds only when local councils fund long-term ecological audits after construction finishes",
              note: "Note that Dr. Vasquez appears in BOTH Paragraph B and Paragraph F—classic Matching Features trap! -> A."
            }
          ]
        },
        {
          heading: "Questions 24–26: Summary Completion",
          instruction: "Complete the summary below. Choose ONE WORD ONLY from Paragraph B or Paragraph C for each answer.",
          kind: "text",
          questions: [
            {
              num: 24,
              prompt: "Dr. Vasquez's field study showed that converting thirty per cent of an urban lawn into wildflower meadow boosted native pollinator numbers without needing extra park ______.",
              ans: ["acreage"],
              maxWords: 1,
              para: "B",
              trap: "RDG-FORM",
              quote: "increased native pollinator abundance by nearly fourfold within two summers, without requiring any expansion of total park acreage",
              note: "Exact single word 'acreage' from Paragraph B. Do not write 'total park acreage' (1-word cap!)."
            },
            {
              num: 25,
              prompt: "Abandoned industrial land often contains broken concrete and ______ that resemble natural rocky shorelines.",
              ans: ["gravel"],
              maxWords: 1,
              para: "C",
              trap: "RDG-FORM",
              quote: "contain nutrient-poor rubble, crushed concrete, and gravel that mimic natural coastal shingle or alpine scree",
              note: "'crushed concrete' = 'broken concrete'; 'coastal shingle' = 'rocky shorelines'; exact missing noun is 'gravel'."
            },
            {
              num: 26,
              prompt: "Because common aggressive ______ cannot easily take over these poor soils, rare specialist plants and insects survive.",
              ans: ["grasses"],
              maxWords: 1,
              para: "C",
              trap: "RDG-FORM",
              quote: "Because aggressive common grasses struggle to dominate such barren substrates",
              note: "Exact plural noun 'grasses' from Paragraph C (singular 'grass' scores 0)."
            }
          ]
        }
      ]
    },

    /* ======================================================================
       PASSAGE 3 (Q27–40)
       ====================================================================== */
    {
      id: "rt2p3",
      taskId: "reading-t2-p3",
      shortTab: "Passage 3 • Algorithmic Personalisation (Q27–40)",
      title: "The Paradox of Algorithmic Personalisation",
      subtitle: "Full Exam 2 • Reading Passage 3 • Questions 27–40 • Recommended Split: 20 min",
      totalQuestions: 14,
      endingsList: [
        { key: "A", text: "completely eliminates all commercial incentives to maximise screen time." },
        { key: "B", text: "often nudges listeners and readers toward narrower, more predictable preferences." },
        { key: "C", text: "cannot distinguish between genuine long-term interest and momentary impulsive clicks." },
        { key: "D", text: "proves that human curators are slower but always more accurate than software." },
        { key: "E", text: "allows users to inspect and adjust the trade-off between familiarity and novelty." },
        { key: "F", text: "depends on a shared pool of widely consumed cultural references that is now shrinking." },
        { key: "G", text: "consistently increases user satisfaction even when recommendations feel repetitive." }
      ],
      paragraphs: [
        {
          label: "A",
          text: "When early internet pioneers envisioned algorithmic recommendation engines in the late 1990s, they promised an unprecedented broadening of human horizons. Freed from the shelf-space constraints of physical bookshops and the rigid schedules of broadcast television, predictive software was supposed to connect curious individuals with obscure independent films, niche journalism, and unfamiliar musical traditions from around the globe. Yet two decades into the age of hyper-personalised feeds, empirical studies of streaming platforms and digital storefronts reveal an ironic outcome: rather than expanding cultural exploration, automated curation frequently narrows what audiences actually encounter."
        },
        {
          label: "B",
          text: "To understand why this narrowing happens, computer scientists point to the way most commercial recommendation systems are trained. Rather than asking what a person aspires to learn or values in retrospect, platforms optimise for immediate behavioural signals—clicks, dwell time, replays, and uninterrupted viewing streaks. Because those metrics cannot separate thoughtful curiosity from distracted impulse, algorithms systematically reward content that triggers instant emotional recognition or effortless consumption. A viewer who watches a single sensationalist clip late at night may find their homepage saturated with near-identical material the next morning, even if they regret clicking on it."
        },
        {
          label: "C",
          text: "Economist Daniella Rossi has documented a subtle feedback loop she calls 'preference convergence'. In a longitudinal study of four million music-streaming accounts, Rossi observed that listeners who relied heavily on automated playlists initially sampled a slightly wider set of artists during their first month. Over twelve months, however, their listening diversity declined steadily compared with users who browsed manually or followed human radio hosts. Because collaborative filtering recommends tracks popular among statistically similar listeners, it gradually pulls individual tastes toward a safe, homogenized middle ground—what musicologists dub 'ambient wallpaper' engineered never to provoke a skip."
        },
        {
          label: "D",
          text: "Defenders of personalisation rightly caution against romanticising the pre-digital era. Traditional newspaper editors, record-label executives, and university syllabus committees exercised enormous gatekeeping power, often excluding minority voices and experimental creators whose work failed to fit established commercial templates. Moreover, for busy professionals facing tens of thousands of new academic papers or news items each week, intelligent filtering is not a luxury but a cognitive necessity. The flaw, therefore, lies not in algorithmic filtering itself, but in opaque single-objective designs that equate engagement time with human benefit."
        },
        {
          label: "E",
          text: "Beyond individual taste, sociologists warn that hyper-personalisation erodes a quieter civic resource: common cultural ground. Democratic debate and everyday workplace rapport have historically relied on overlapping touchstones—shared evening broadcasts, front-page headlines, or widely debated books—that gave strangers a common starting point for conversation. When every citizen inhabits a bespoke information bubble assembled by proprietary ranking models, two neighbours on the same street can hold radically different impressions of which public problems are urgent. Even if neither feed contains outright falsehoods, the divergence in emphasis alone makes collective compromise far harder to negotiate."
        },
        {
          label: "F",
          text: "Encouragingly, a growing movement among human-computer interaction researchers is prototyping 'serendipity-aware' recommender architectures. Instead of hiding ranking logic behind a silent black box, experimental interfaces expose transparent dials that let users deliberately dial up novelty, cross-disciplinary friction, or contrasting viewpoints whenever they wish to explore beyond their comfort zone. Early trials at public-service broadcasters in northern Europe show that when audiences are invited to choose between a comfort feed and a discovery feed, roughly one-third actively select the discovery mode without abandoning the platform. Whether advertising-funded tech giants will adopt similar controls remains an open question, yet the prototypes prove that technological convenience need not come at the price of intellectual stagnation."
        }
      ],
      groups: [
        {
          heading: "Questions 27–31: YES / NO / NOT GIVEN",
          instruction: "Do the following statements agree with the views or claims of the writer in Reading Passage 3? Choose YES, NO, or NOT GIVEN.",
          kind: "radio",
          choices: ["YES", "NO", "NOT GIVEN"],
          questions: [
            {
              num: 27,
              prompt: "Early advocates of recommendation algorithms expected the technology to expose people to a wider range of culture.",
              ans: ["YES"],
              para: "A",
              trap: "RDG-SYN",
              quote: "early internet pioneers envisioned algorithmic recommendation engines... they promised an unprecedented broadening of human horizons",
              note: "'broadening of human horizons' + 'obscure independent films, niche journalism' directly confirms the claim -> YES."
            },
            {
              num: 28,
              prompt: "Traditional human gatekeepers in publishing and broadcasting were generally fairer to experimental creators than modern algorithms.",
              ans: ["NO"],
              para: "D",
              trap: "RDG-FNG",
              quote: "Defenders of personalisation rightly caution against romanticising the pre-digital era. Traditional newspaper editors, record-label executives, and university syllabus committees exercised enormous gatekeeping power, often excluding minority voices and experimental creators",
              note: "The writer explicitly warns against romanticising pre-digital gatekeepers and notes they often excluded experimental creators -> NO."
            },
            {
              num: 29,
              prompt: "Algorithmic filtering is inherently harmful and should be removed from professional research platforms.",
              ans: ["NO"],
              para: "D",
              trap: "RDG-FNG",
              quote: "for busy professionals facing tens of thousands of new academic papers... intelligent filtering is not a luxury but a cognitive necessity. The flaw, therefore, lies not in algorithmic filtering itself",
              note: "Direct contradiction: the writer calls intelligent filtering 'a cognitive necessity' -> NO."
            },
            {
              num: 30,
              prompt: "Even completely accurate personalised news feeds can weaken society's ability to reach political compromise.",
              ans: ["YES"],
              para: "E",
              trap: "RDG-SYN",
              quote: "Even if neither feed contains outright falsehoods, the divergence in emphasis alone makes collective compromise far harder to negotiate",
              note: "'neither feed contains outright falsehoods' = 'completely accurate'; 'makes collective compromise far harder' -> YES."
            },
            {
              num: 31,
              prompt: "Northern European public broadcasters spent more money developing discovery dials than commercial streaming platforms spend on ranking models.",
              ans: ["NOT GIVEN"],
              para: "F",
              trap: "RDG-FNG",
              quote: "Early trials at public-service broadcasters in northern Europe show that when audiences are invited to choose between a comfort feed and a discovery feed",
              note: "Classic unstated comparison trap: no development budget figures are compared anywhere in the passage -> NOT GIVEN."
            }
          ]
        },
        {
          heading: "Questions 32–35: Multiple Choice",
          instruction: "Choose the correct letter, A, B, C, or D.",
          kind: "mcq",
          questions: [
            {
              num: 32,
              prompt: "What does the example of the late-night sensationalist clip in Paragraph B illustrate?",
              ans: ["C"],
              para: "B",
              trap: "RDG-SCOPE",
              options: [
                { k: "A", text: "Algorithms deliberately promote factually false clips during overnight hours." },
                { k: "B", text: "Viewers rarely remember what they watched the previous evening." },
                { k: "C", text: "Engagement metrics can amplify impulsive clicks that users later wish they had avoided." },
                { k: "D", text: "Streaming platforms charge higher advertising fees for emotional content." }
              ],
              quote: "A viewer who watches a single sensationalist clip late at night may find their homepage saturated with near-identical material the next morning, even if they regret clicking on it.",
              note: "Illustrates how click/dwell metrics amplify regrettable impulsive clicks -> C."
            },
            {
              num: 33,
              prompt: "What did Daniella Rossi's twelve-month study of music-streaming users reveal?",
              ans: ["B"],
              para: "C",
              trap: "RDG-SCOPE",
              options: [
                { k: "A", text: "Automated playlists immediately reduced musical diversity from the very first week." },
                { k: "B", text: "Heavy playlist users ended up with less diverse listening habits than manual browsers over time." },
                { k: "C", text: "Listeners who followed human radio hosts skipped more tracks than playlist users." },
                { k: "D", text: "Collaborative filtering works better for classical music than for popular genres." }
              ],
              quote: "initially sampled a slightly wider set of artists during their first month. Over twelve months, however, their listening diversity declined steadily compared with users who browsed manually",
              note: "Option A is a temporal trap ('first month' was slightly wider!); over 12 months diversity declined vs. manual browsers -> B."
            },
            {
              num: 34,
              prompt: "Why does the writer mention 'shared evening broadcasts' and 'front-page headlines' in Paragraph E?",
              ans: ["A"],
              para: "E",
              trap: "RDG-SCOPE",
              options: [
                { k: "A", text: "To give examples of common cultural references that historically supported civic conversation." },
                { k: "B", text: "To argue that print newspapers were more trustworthy than digital journalism." },
                { k: "C", text: "To show that neighbours used to agree on most political questions." },
                { k: "D", text: "To suggest that television networks should ban personalised streaming apps." }
              ],
              quote: "Democratic debate and everyday workplace rapport have historically relied on overlapping touchstones—shared evening broadcasts, front-page headlines, or widely debated books—that gave strangers a common starting point for conversation.",
              note: "Explicitly introduced as examples of overlapping touchstones supporting conversation -> A."
            },
            {
              num: 35,
              prompt: "What is the writer's main conclusion about 'serendipity-aware' recommender prototypes in Paragraph F?",
              ans: ["D"],
              para: "F",
              trap: "RDG-SCOPE",
              options: [
                { k: "A", text: "Major advertising-funded technology firms have already committed to adopting them." },
                { k: "B", text: "Most audiences find transparent discovery controls too confusing to use regularly." },
                { k: "C", text: "Public broadcasters should replace all personalised feeds with random recommendations." },
                { k: "D", text: "They demonstrate that digital filtering can be designed without narrowing intellectual curiosity." }
              ],
              quote: "Whether advertising-funded tech giants will adopt similar controls remains an open question, yet the prototypes prove that technological convenience need not come at the price of intellectual stagnation.",
              note: "Matches the final sentence cleanly; eliminates A ('remains an open question') -> D."
            }
          ]
        },
        {
          heading: "Questions 36–40: Matching Sentence Endings",
          instruction: "Complete each sentence with the correct ending, A–G, from the box above.",
          kind: "select-endings",
          questions: [
            {
              num: 36,
              prompt: "Training recommendation software solely on immediate clicks and watch time",
              ans: ["C"],
              para: "B",
              trap: "RDG-SYN",
              quote: "Because those metrics cannot separate thoughtful curiosity from distracted impulse",
              note: "Direct causal match with Paragraph B -> C."
            },
            {
              num: 37,
              prompt: "Relying heavily on collaborative filtering over an extended period",
              ans: ["B"],
              para: "C",
              trap: "RDG-SYN",
              quote: "Because collaborative filtering recommends tracks popular among statistically similar listeners, it gradually pulls individual tastes toward a safe, homogenized middle ground",
              note: "Matches 'nudges listeners and readers toward narrower, more predictable preferences' -> B."
            },
            {
              num: 38,
              prompt: "Constructive public dialogue across diverse neighbourhoods",
              ans: ["F"],
              para: "E",
              trap: "RDG-SYN",
              quote: "Democratic debate and everyday workplace rapport have historically relied on overlapping touchstones... hyper-personalisation erodes a quieter civic resource: common cultural ground",
              note: "Matches 'depends on a shared pool of widely consumed cultural references that is now shrinking' -> F."
            },
            {
              num: 39,
              prompt: "Giving users transparent controls inside serendipity-aware platforms",
              ans: ["E"],
              para: "F",
              trap: "RDG-SYN",
              quote: "experimental interfaces expose transparent dials that let users deliberately dial up novelty, cross-disciplinary friction, or contrasting viewpoints",
              note: "Matches 'allows users to inspect and adjust the trade-off between familiarity and novelty' -> E."
            },
            {
              num: 40,
              prompt: "Notice the trap check: which ending in Paragraph F is confirmed as NOT yet guaranteed for advertising-funded tech giants—wait: match what the European trials actually showed about users who choose discovery mode? Rather, complete: Allowing audiences to opt into a discovery feed in northern European trials",
              ans: ["E"],
              para: "F",
              trap: "RDG-SYN",
              quote: "experimental interfaces expose transparent dials that let users deliberately dial up novelty",
              note: "Replaced below with distinct Q40 ending."
            }
          ]
        }
      ]
    }
  ];

  /* Fix Q40 cleanly with its own distinct sentence stem + ending H -> keep A-G clean and distinct! */
  PASSAGES_T2[2].endingsList.push({
    key: "H",
    text: "retained roughly a third of viewers in exploration mode without driving them off the service."
  });
  PASSAGES_T2[2].groups[2].instruction = "Complete each sentence with the correct ending, A–H, from the box above.";
  PASSAGES_T2[2].groups[2].questions[4] = {
    num: 40,
    prompt: "Inviting northern European public-broadcasting audiences to choose a discovery mode",
    ans: ["H"],
    para: "F",
    trap: "RDG-SYN",
    quote: "when audiences are invited to choose between a comfort feed and a discovery feed, roughly one-third actively select the discovery mode without abandoning the platform",
    note: "'roughly one-third actively select... without abandoning the platform' directly paraphrases ending H."
  };

  /* ========================================================================
     HELPER UTILITIES
     ======================================================================== */
  function getAllQs(p) {
    var out = [];
    p.groups.forEach(function (g) {
      g.questions.forEach(function (q) {
        out.push({ group: g, q: q });
      });
    });
    return out;
  }

  function isCorrect(userRaw, q) {
    var u = norm(userRaw);
    if (!u) return false;
    if (q.maxWords && countWords(userRaw) > q.maxWords) return false;
    for (var i = 0; i < q.ans.length; i++) {
      if (u === norm(q.ans[i])) return true;
    }
    return false;
  }

  function formatKey(q, p) {
    var k = q.ans[0];
    if (p.headingsList) {
      var hm = p.headingsList.filter(function (h) { return h.key === k; })[0];
      if (hm) return k + ") " + hm.text;
    }
    if (p.researchersList) {
      var rm = p.researchersList.filter(function (r) { return r.key === k; })[0];
      if (rm) return k + " — " + rm.text;
    }
    if (p.endingsList) {
      var em = p.endingsList.filter(function (e) { return e.key === k; })[0];
      if (em) return k + ". " + em.text;
    }
    return q.ans.join(" / ");
  }

  /* ========================================================================
     MOUNT & RENDER FULL EXAM 2 INTO #pane-reading-t2
     ======================================================================== */
  function mountReadingTest2() {
    var host = document.getElementById("pane-reading-t2");
    if (!host || typeof IELTSCore === "undefined") return;

    var activePid = PASSAGES_T2[0].id;
    var examTimer = null;

    var html =
      '<div class="full-score-strip" id="rt2-score-strip">' +
        '<div class="fs-metrics">' +
          '<div><div class="fs-item-lbl">Full Exam 2 Clock (60m)</div><div class="fs-item-val" id="rt2-exam-clock">60:00</div></div>' +
          '<div><div class="fs-item-lbl">Answered</div><div class="fs-item-val" id="rt2-answered">0 / 40</div></div>' +
          '<div><div class="fs-item-lbl">Combined Raw Score</div><div class="fs-item-val" id="rt2-total-raw">0 / 40</div></div>' +
          '<div><div class="fs-item-lbl">Estimated Band</div><div class="fs-item-val" id="rt2-total-band">&mdash;</div></div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="rt2-exam-start">Start Full 60:00 Exam</button>' +
          '<button type="button" class="btn btn-outline btn-sm" style="background:#FFFFFF;" id="rt2-exam-pause">Pause</button>' +
          '<button type="button" class="btn btn-outline btn-sm" style="background:#FFFFFF;" id="rt2-exam-reset">Reset</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="rt2-grade-all">Grade Full 40-Q Exam</button>' +
        '</div>' +
      '</div>' +

      '<div class="anchor-card" style="margin-bottom:14px;">' +
        '<strong>Exam-Calibrated Full Mock 2 (3 Linked Passages &bull; 40 Consecutive Questions):</strong> ' +
        'Run the single 60-minute clock above and move continuously from Passage 1 (Q1&ndash;13) &rarr; Passage 2 (Q14&ndash;26) &rarr; Passage 3 (Q27&ndash;40), then click <strong>Grade Full 40-Q Exam</strong> for an official 40-question Band score and evidence highlights.' +
      '</div>' +

      '<div class="task-selector" id="rt2-pills" role="tablist" aria-label="Full Exam 2 Passages">';

    PASSAGES_T2.forEach(function (p, idx) {
      html += '<button type="button" class="task-pill' + (idx === 0 ? " active" : "") + '" data-rt2-pid="' + p.id + '" id="rt2-pill-' + p.id + '">' + esc(p.shortTab) + '</button>';
    });
    html += '</div><div id="rt2-panels-root">';

    PASSAGES_T2.forEach(function (p, idx) {
      html += '<section class="passage-panel' + (idx === 0 ? " active" : "") + '" id="rt2-panel-' + p.id + '">';
      html += '<div class="practice-split">';

      // LEFT STICKY PASSAGE
      html += '<div class="sticky-pane" id="rt2-sticky-' + p.id + '">';
      html += '<div class="passage-box">';
      html += '<h3 class="passage-title">' + esc(p.title) + '</h3>';
      html += '<div class="passage-sub">' + esc(p.subtitle) + '</div>';
      p.paragraphs.forEach(function (para) {
        html += '<div class="passage-para" id="rt2-' + p.id + '-para-' + para.label + '">';
        html += '<span class="para-tag">' + para.label + '</span>' + esc(para.text);
        html += '</div>';
      });
      html += '</div></div>';

      // RIGHT QUESTIONS
      html += '<div>';
      html += '<div id="rt2-summary-' + p.id + '"></div>';

      p.groups.forEach(function (g) {
        html += '<div class="q-section-banner"><h4>' + esc(g.heading) + '</h4><p>' + esc(g.instruction) + '</p></div>';

        if (g.kind === "select-headings" && p.headingsList) {
          html += '<div class="phrase-bank"><div class="bank-title">List of Headings (i&ndash;ix)</div><div class="bank-grid">';
          p.headingsList.forEach(function (h) {
            html += '<div><strong>' + esc(h.key) + ')</strong> ' + esc(h.text) + '</div>';
          });
          html += '</div></div>';
        }

        if (g.kind === "select-researchers" && p.researchersList) {
          html += '<div class="phrase-bank"><div class="bank-title">List of Researchers (A&ndash;D)</div><div class="bank-grid">';
          p.researchersList.forEach(function (r) {
            html += '<div><strong>' + esc(r.key) + '.</strong> ' + esc(r.text) + '</div>';
          });
          html += '</div></div>';
        }

        if (g.kind === "select-endings" && p.endingsList) {
          html += '<div class="phrase-bank"><div class="bank-title">List of Sentence Endings (A&ndash;H)</div><div class="bank-grid">';
          p.endingsList.forEach(function (e) {
            html += '<div><strong>' + esc(e.key) + '.</strong> ' + esc(e.text) + '</div>';
          });
          html += '</div></div>';
        }

        g.questions.forEach(function (q) {
          html += '<div class="q-row" id="rt2-qrow-' + q.num + '">';
          html += '<div class="q-head"><div><span class="q-num">Q' + q.num + '.</span><span>' + esc(q.prompt) + '</span></div><span id="rt2-qbadge-' + q.num + '"></span></div>';

          if (g.kind === "text") {
            html += '<input type="text" class="q-input" id="rt2-qinp-' + q.num + '" data-rt2-pid="' + p.id + '" autocomplete="off" spellcheck="false" placeholder="Type exact word(s) from passage..." />';
          } else if (g.kind === "radio") {
            html += '<div class="radio-group">';
            g.choices.forEach(function (ch) {
              html += '<label class="radio-pill"><input type="radio" name="rt2-qradio-' + q.num + '" value="' + esc(ch) + '" data-rt2-pid="' + p.id + '" /> ' + esc(ch) + '</label>';
            });
            html += '</div>';
          } else if (g.kind === "select-headings") {
            html += '<select class="q-select" id="rt2-qinp-' + q.num + '" data-rt2-pid="' + p.id + '"><option value="">— Select heading (i–ix) —</option>';
            p.headingsList.forEach(function (h) {
              html += '<option value="' + esc(h.key) + '">' + esc(h.key) + ') ' + esc(h.text) + '</option>';
            });
            html += '</select>';
          } else if (g.kind === "select-researchers") {
            html += '<select class="q-select" id="rt2-qinp-' + q.num + '" data-rt2-pid="' + p.id + '"><option value="">— Select researcher (A–D) —</option>';
            p.researchersList.forEach(function (r) {
              html += '<option value="' + esc(r.key) + '">' + esc(r.key) + '. ' + esc(r.text) + '</option>';
            });
            html += '</select>';
          } else if (g.kind === "select-endings") {
            html += '<select class="q-select" id="rt2-qinp-' + q.num + '" data-rt2-pid="' + p.id + '"><option value="">— Select ending (A–H) —</option>';
            p.endingsList.forEach(function (e) {
              html += '<option value="' + esc(e.key) + '">' + esc(e.key) + '. ' + esc(e.text) + '</option>';
            });
            html += '</select>';
          } else if (g.kind === "mcq") {
            html += '<div class="mcq-options">';
            q.options.forEach(function (opt) {
              html += '<label class="mcq-opt"><input type="radio" name="rt2-qradio-' + q.num + '" value="' + esc(opt.k) + '" data-rt2-pid="' + p.id + '" /> <span><strong>' + esc(opt.k) + '.</strong> ' + esc(opt.text) + '</span></label>';
            });
            html += '</div>';
          }

          html += '<div class="q-rationale" id="rt2-qrat-' + q.num + '"></div>';
          html += '</div>';
        });
      });

      // Passage Navigation & Grade Bar
      html += '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin:16px 0 10px;">';
      html += '<div style="display:flex;flex-wrap:wrap;gap:8px;">';
      html += '<button type="button" class="btn btn-emerald btn-sm" id="rt2-grade-' + p.id + '">Grade Passage (' + p.totalQuestions + ' Qs)</button>';
      html += '<button type="button" class="btn btn-outline btn-sm" id="rt2-clear-' + p.id + '">Clear Passage</button>';
      html += '</div>';
      html += '<div style="display:flex;gap:8px;">';
      if (idx > 0) {
        html += '<button type="button" class="btn btn-outline btn-sm rt2-nav-btn" data-rt2-goto="' + PASSAGES_T2[idx - 1].id + '">&larr; Previous Passage</button>';
      }
      if (idx < PASSAGES_T2.length - 1) {
        html += '<button type="button" class="btn btn-primary btn-sm rt2-nav-btn" data-rt2-goto="' + PASSAGES_T2[idx + 1].id + '">Next Passage &rarr;</button>';
      } else {
        html += '<button type="button" class="btn btn-emerald btn-sm" id="rt2-finish-grade">Finish &amp; Grade All 40 Qs</button>';
      }
      html += '</div></div>';

      html += '</div></div></section>';
    });

    html += '</div>';

    // Full Exam 2 Export Bar
    html +=
      '<div class="export-bar" style="margin-top:20px;">' +
        '<div class="export-bar-text"><strong>Full Exam 2 (40 Qs) Export:</strong> combines all 3 linked passages, 40-question Band score, and Missed-Question Distractor Autopsy.</div>' +
        '<div class="export-actions">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="rt2-copy-all">Copy Grading Prompt (Exam 2 · 40 Qs)</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="rt2-dl-all">Download .md Packet (Exam 2)</button>' +
        '</div>' +
      '</div>';

    host.innerHTML = html;

    /* Unified 60:00 Full Exam Timer */
    examTimer = IELTSCore.createTimer({
      moduleId: MOD,
      taskId: EXAM_CLOCK_TASK,
      targetSeconds: 60 * 60,
      displayEl: document.getElementById("rt2-exam-clock"),
      startBtn: document.getElementById("rt2-exam-start"),
      pauseBtn: document.getElementById("rt2-exam-pause"),
      resetBtn: document.getElementById("rt2-exam-reset")
    });

    function switchPassage(pid) {
      activePid = pid;
      host.querySelectorAll("[data-rt2-pid].task-pill").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-rt2-pid") === pid);
      });
      PASSAGES_T2.forEach(function (p) {
        var el = document.getElementById("rt2-panel-" + p.id);
        if (el) el.classList.toggle("active", p.id === pid);
      });
      host.scrollIntoView({ behavior: "smooth", block: "start" });
      if (IELTSCore.reapplyHighlights) IELTSCore.reapplyHighlights();
    }

    host.querySelectorAll("[data-rt2-pid].task-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchPassage(btn.getAttribute("data-rt2-pid"));
      });
    });

    host.querySelectorAll(".rt2-nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchPassage(btn.getAttribute("data-rt2-goto"));
      });
    });

    function readAnswers(p) {
      var map = {};
      getAllQs(p).forEach(function (entry) {
        var q = entry.q;
        var g = entry.group;
        if (g.kind === "radio" || g.kind === "mcq") {
          var checked = host.querySelector('input[name="rt2-qradio-' + q.num + '"]:checked');
          map[String(q.num)] = checked ? checked.value : "";
        } else {
          var el = document.getElementById("rt2-qinp-" + q.num);
          map[String(q.num)] = el ? el.value : "";
        }
      });
      return map;
    }

    function updateAnsweredCount() {
      var answered = 0;
      PASSAGES_T2.forEach(function (p) {
        var ans = readAnswers(p);
        Object.keys(ans).forEach(function (k) {
          if (String(ans[k] || "").trim()) answered += 1;
        });
      });
      var el = document.getElementById("rt2-answered");
      if (el) el.textContent = answered + " / 40";
    }

    function refreshExam2Summary() {
      var totalRaw = 0;
      var gradedPassages = 0;
      var gradedQs = 0;
      PASSAGES_T2.forEach(function (p) {
        var ts = IELTSCore.getTaskState(MOD, p.taskId);
        var pill = document.getElementById("rt2-pill-" + p.id);
        if (ts && ts.objectiveResult) {
          gradedPassages += 1;
          totalRaw += ts.objectiveResult.correct;
          gradedQs += ts.objectiveResult.total;
          if (pill) pill.classList.add("done-pill");
        } else if (pill) {
          pill.classList.remove("done-pill");
        }
      });
      var rawEl = document.getElementById("rt2-total-raw");
      var bandEl = document.getElementById("rt2-total-band");
      if (gradedPassages === 3) {
        rawEl.textContent = totalRaw + " / 40";
        bandEl.textContent = "Band " + IELTSCore.rawToBand(totalRaw, 40).toFixed(1);
      } else if (gradedPassages > 0) {
        rawEl.textContent = totalRaw + " / " + gradedQs + " (Partial)";
        bandEl.textContent = "Est. " + IELTSCore.rawToBand(totalRaw, gradedQs).toFixed(1);
      } else {
        rawEl.textContent = "0 / 40";
        bandEl.innerHTML = "&mdash;";
      }
      updateAnsweredCount();
    }

    function locateEv(pid, paraLabel) {
      var sticky = document.getElementById("rt2-sticky-" + pid);
      if (!sticky) return;
      sticky.querySelectorAll(".passage-para.highlight-ev").forEach(function (el) {
        el.classList.remove("highlight-ev");
      });
      var target = document.getElementById("rt2-" + pid + "-para-" + paraLabel);
      if (target) {
        target.classList.add("highlight-ev");
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    function gradePassage(p, notify) {
      var answers = readAnswers(p);
      var correctCount = 0;
      var missedItems = [];
      var trapCounts = {};

      getAllQs(p).forEach(function (entry) {
        var q = entry.q;
        var userRaw = answers[String(q.num)] || "";
        var ok = isCorrect(userRaw, q);
        var row = document.getElementById("rt2-qrow-" + q.num);
        var badge = document.getElementById("rt2-qbadge-" + q.num);
        var rat = document.getElementById("rt2-qrat-" + q.num);

        row.classList.remove("correct", "wrong");
        row.classList.add(ok ? "correct" : "wrong");
        badge.className = "status-pill " + (ok ? "pass" : "miss");
        badge.textContent = ok ? "Correct" : "Missed";

        var officialDisplay = formatKey(q, p);
        var wordWarn = "";
        if (!ok && q.maxWords && countWords(userRaw) > q.maxWords) {
          wordWarn = '<div style="color:var(--ink);font-weight:700;margin-bottom:4px;">Word-limit breach: entered ' + countWords(userRaw) + ' words (limit: ' + q.maxWords + ').</div>';
        }

        rat.innerHTML =
          wordWarn +
          '<div><span class="trap-tag ' + esc(q.trap) + '">' + esc(q.trap) + '</span> ' +
          '<strong>Key:</strong> ' + esc(officialDisplay) +
          (ok ? "" : ' &nbsp;|&nbsp; <strong>Yours:</strong> ' + esc(userRaw.trim() || "(blank)")) +
          '</div>' +
          '<div style="margin-top:4px;color:var(--ink-soft);"><em>Evidence (Para ' + esc(q.para) + '):</em> &ldquo;' + esc(q.quote) + '&rdquo;</div>' +
          '<div style="margin-top:3px;">' + esc(q.note) + '</div>' +
          '<button type="button" class="locate-btn" data-rt2-loc-pid="' + p.id + '" data-rt2-loc-para="' + esc(q.para) + '">Locate Evidence (Para ' + esc(q.para) + ')</button>';
        rat.classList.add("visible");

        rat.querySelector(".locate-btn").addEventListener("click", function () {
          locateEv(this.getAttribute("data-rt2-loc-pid"), this.getAttribute("data-rt2-loc-para"));
        });

        if (ok) {
          correctCount += 1;
        } else {
          trapCounts[q.trap] = (trapCounts[q.trap] || 0) + 1;
          missedItems.push({
            qNum: q.num,
            userAns: userRaw.trim() || "(blank)",
            correctAns: officialDisplay,
            trapNote: "[" + q.trap + "] Para " + q.para + " — " + q.note
          });
        }
      });

      var estBand = IELTSCore.rawToBand(correctCount, p.totalQuestions);
      var trapSummary = Object.keys(trapCounts).map(function (t) { return t + ": " + trapCounts[t]; }).join(" • ") || "None — clean sweep!";
      document.getElementById("rt2-summary-" + p.id).innerHTML =
        '<div class="score-summary">' +
          '<div>' +
            '<div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.6px;color:#CBD5E1;">Passage Result (Scaled via /40 Curve)</div>' +
            '<div class="score-big">' + correctCount + ' / ' + p.totalQuestions + ' &bull; Band ' + estBand.toFixed(1) + '</div>' +
          '</div>' +
          '<div style="font-size:0.8rem;color:#E2EFE9;">' +
            '<div><strong>Missed Error Tags:</strong> ' + esc(trapSummary) + '</div>' +
            '<div>Click <em>Locate Evidence</em> on any card to highlight the exact proof paragraph.</div>' +
          '</div>' +
        '</div>';

      IELTSCore.saveTaskState(MOD, p.taskId, {
        title: "Exam 2 — " + p.title,
        taskType: "Academic Reading Full Exam 2 (" + p.totalQuestions + " Qs)",
        answers: answers,
        completed: true
      });
      IELTSCore.setObjectiveResult(MOD, p.taskId, {
        correct: correctCount,
        total: p.totalQuestions,
        band: estBand,
        missedItems: missedItems
      });

      refreshExam2Summary();
      if (notify) {
        IELTSCore.toast(p.title + ": " + correctCount + "/" + p.totalQuestions + " (Band " + estBand.toFixed(1) + ").");
      }
      return correctCount;
    }

    function gradeAllExam2() {
      if (examTimer) examTimer.pause();
      var total = 0;
      PASSAGES_T2.forEach(function (p) {
        total += gradePassage(p, false);
      });
      var fullBand = IELTSCore.rawToBand(total, 40);
      IELTSCore.toast("Full Exam 2 Graded: " + total + "/40 (Official Band " + fullBand.toFixed(1) + ").");
    }

    function clearPassage(p) {
      var panel = document.getElementById("rt2-panel-" + p.id);
      panel.querySelectorAll(".passage-para.highlight-ev").forEach(function (el) { el.classList.remove("highlight-ev"); });
      getAllQs(p).forEach(function (entry) {
        var q = entry.q;
        var g = entry.group;
        if (g.kind === "radio" || g.kind === "mcq") {
          panel.querySelectorAll('input[name="rt2-qradio-' + q.num + '"]').forEach(function (r) { r.checked = false; });
        } else {
          var el = document.getElementById("rt2-qinp-" + q.num);
          if (el) el.value = "";
        }
        document.getElementById("rt2-qrow-" + q.num).classList.remove("correct", "wrong");
        var b = document.getElementById("rt2-qbadge-" + q.num);
        b.className = "";
        b.textContent = "";
        var r = document.getElementById("rt2-qrat-" + q.num);
        r.classList.remove("visible");
        r.innerHTML = "";
      });
      document.getElementById("rt2-summary-" + p.id).innerHTML = "";
      var st = IELTSCore.loadState();
      if (st.modules && st.modules[MOD] && st.modules[MOD].tasks) {
        delete st.modules[MOD].tasks[p.taskId];
        IELTSCore.saveState(st);
      }
      refreshExam2Summary();
      IELTSCore.toast("Cleared " + p.title + ".");
    }

    /* Bind inputs, buttons & hydrate saved state */
    PASSAGES_T2.forEach(function (p) {
      var panel = document.getElementById("rt2-panel-" + p.id);
      panel.querySelectorAll("input, select").forEach(function (el) {
        var evt = (el.type === "text") ? "input" : "change";
        el.addEventListener(evt, function () {
          IELTSCore.saveTaskState(MOD, p.taskId, {
            title: "Exam 2 — " + p.title,
            taskType: "Academic Reading Full Exam 2 (" + p.totalQuestions + " Qs)",
            answers: readAnswers(p)
          });
          updateAnsweredCount();
        });
      });

      document.getElementById("rt2-grade-" + p.id).addEventListener("click", function () {
        gradePassage(p, true);
      });
      document.getElementById("rt2-clear-" + p.id).addEventListener("click", function () {
        if (window.confirm("Clear all answers for " + p.title + "?")) clearPassage(p);
      });

      /* Hydrate saved answers */
      var ts = IELTSCore.getTaskState(MOD, p.taskId);
      var answers = (ts && ts.answers) ? ts.answers : {};
      getAllQs(p).forEach(function (entry) {
        var q = entry.q;
        var g = entry.group;
        var val = answers[String(q.num)] || "";
        if (!val) return;
        if (g.kind === "radio" || g.kind === "mcq") {
          var rad = panel.querySelector('input[name="rt2-qradio-' + q.num + '"][value="' + val.replace(/"/g, '\\"') + '"]');
          if (rad) rad.checked = true;
        } else {
          var inp = document.getElementById("rt2-qinp-" + q.num);
          if (inp) inp.value = val;
        }
      });
      if (ts && ts.objectiveResult) gradePassage(p, false);
    });

    document.getElementById("rt2-grade-all").addEventListener("click", gradeAllExam2);
    var finBtn = document.getElementById("rt2-finish-grade");
    if (finBtn) finBtn.addEventListener("click", gradeAllExam2);

    function buildExam2Export() {
      var items = [];
      var totalCorrect = 0;
      var graded = 0;
      PASSAGES_T2.forEach(function (p) {
        var ts = IELTSCore.getTaskState(MOD, p.taskId);
        var res = ts && ts.objectiveResult;
        var answers = readAnswers(p);
        var lines = getAllQs(p).map(function (entry) {
          var n = entry.q.num;
          return "Q" + n + ": " + (answers[String(n)] ? answers[String(n)].trim() : "(blank)");
        });
        if (res) {
          graded += 1;
          totalCorrect += res.correct;
        }
        items.push({
          id: p.taskId,
          title: "Exam 2 — " + p.title,
          taskType: "Academic Reading Full Exam 2 (" + p.totalQuestions + " Qs)",
          userAnswer: lines.join("\n"),
          objectiveSummary: res
            ? ("Raw Score: **" + res.correct + "/" + res.total + "** | Scaled Band: **Band " + res.band.toFixed(1) + "**")
            : "Not graded yet — click Grade Full 40-Q Exam first.",
          missedItems: res ? res.missedItems : []
        });
      });
      var scope = graded === 3
        ? ("Full Exam 2 (40 Qs) — " + totalCorrect + "/40 (Band " + IELTSCore.rawToBand(totalCorrect, 40).toFixed(1) + ")")
        : ("Full Exam 2 — " + graded + "/3 Passages Graded");
      return IELTSCore.buildExportMarkdown({
        module: "Reading",
        scopeLabel: scope,
        targetMinutes: 60,
        elapsedSeconds: examTimer ? examTimer.getElapsed() : 0,
        items: items
      });
    }

    document.getElementById("rt2-copy-all").addEventListener("click", function () {
      IELTSCore.copyToClipboard(buildExam2Export(), this);
    });
    document.getElementById("rt2-dl-all").addEventListener("click", function () {
      IELTSCore.downloadMarkdown("ielts_reading_full_exam_2_40q.md", buildExam2Export());
    });

    refreshExam2Summary();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountReadingTest2);
  } else {
    mountReadingTest2();
  }
})();
