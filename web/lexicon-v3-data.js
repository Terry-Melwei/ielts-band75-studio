/* ==========================================================================
   Band 7.5+ IELTS Studio — Lexicon V3 Data Module
   1. Utility Tier Curation (Core Transfer vs. Topic Specific across 216 terms)
   2. Curated Valid Alternatives for Smart Offline & Hybrid Cloze Grading
   3. Advanced Grammar Studio: 28 Complex-Clause Interference Lab Drills
      - 8 Long-Distance Anchor & Interference Chains
      - 8 Colliding Verb-Frame Switchboards
      - 6 Run-On Decompression (Clause Surgery)
      - 6 Dual-Constraint Live Synthesis Prompts
   100% Pure English · Zero CJK · Offline file:// Ready
   ========================================================================== */
(function (global) {
  "use strict";

  /* ========================================================================
     1. Utility Tier Curation (~54 Topic Specific; ~162 Core Transfer)
     ======================================================================== */
  var TOPIC_SPECIFIC_IDS = [
    "lex_ancillary", "lex_occupancy", "lex_churn", "lex_cannibalise",
    "lex_fallibility", "lex_postulate", "lex_offset", "lex_convergence",
    "lex_discontinuity", "lex_pipeline", "lex_pricing_power", "lex_spin_off",
    "lex_aluminium", "lex_closed_loop", "lex_corrode", "lex_retrofit",
    "lex_decarbonise", "lex_unobstructed", "lex_auxiliary", "lex_spoilage",
    "lex_replenishment", "lex_predisposition", "lex_confound",
    "lex_curriculum", "lex_straitjacket", "lex_utilitarian", "lex_biodiversity",
    "lex_pollinator", "lex_intermittent", "lex_dispatchable", "lex_curtailment",
    "lex_indictment", "lex_benevolence", "lex_dissension",
    "lex_adverse_selection", "lex_overhead", "lex_payback", "lex_ramp_up",
    "lex_accretive", "lex_dilute", "lex_subsidiary", "lex_repatriate",
    "lex_capex", "lex_amortise", "lex_covenant", "lex_solvency",
    "lex_cyclical", "lex_secular", "lex_reductionist", "lex_irreducible",
    "lex_remittance", "lex_circadian", "lex_diagnose", "lex_efficacy"
  ];

  /* ========================================================================
     2. Curated Valid Alternatives for Cloze Grading (Nuance-Aware)
     ======================================================================== */
  var CLOZE_ALTERNATIVES = {
    s1e1_c2: [
      { word: "interruptions", nuance: "Valid! 'interruptions' captures the break in flow; 'distractions' highlights the cognitive pull away from study." },
      { word: "disturbances", nuance: "Valid, though 'disturbances' usually refers to noise or disorder rather than digital alerts." }
    ],
    s1e1_c3: [
      { word: "erode", nuance: "Valid high-register alternative! Note that 'erode' is even more natural with an external subject ('habits erode stamina'), whereas 'lose' fits learners as the subject." },
      { word: "forfeit", nuance: "Valid formal alternative; 'forfeit' carries a stronger sense of giving something up through neglect or penalty." },
      { word: "lack", nuance: "Grammatically valid, though 'lack' describes a static shortage rather than the gradual decline conveyed by 'lose'." }
    ],
    s1e1_c5: [
      { word: "allow", nuance: "Valid! 'allow' is natural and accurate; 'enable' adds a slightly stronger Band 8 sense of structured empowerment." },
      { word: "help", nuance: "Valid in everyday English; 'enable' elevates formal IELTS Writing register." },
      { word: "empower", nuance: "Valid Band 8 alternative; slightly more emphatic than 'enable'." },
      { word: "force", nuance: "Grammatically fits the 'verb + sb + to V' frame, though 'force' implies coercion whereas 'enable' implies supportive capacity." }
    ],
    s1e1_c6: [
      { word: "permanent", nuance: "Valid! 'permanent' fits smoothly; 'irreversible' specifically stresses that the harm cannot be undone." },
      { word: "lasting", nuance: "Valid, though milder than 'irreversible'." }
    ],
    s1e2_c1: [
      { word: "strengthen", nuance: "Valid! 'strengthen' is clear and accurate; 'reinforce' is the sharper collocation with biases and feedback loops." },
      { word: "amplify", nuance: "Valid high-register alternative emphasising increased intensity." }
    ],
    s1e2_c2: [
      { word: "teenagers", nuance: "Valid! 'adolescents' is slightly more formal and academic in IELTS Writing." },
      { word: "youths", nuance: "Acceptable, though 'adolescents' sounds more natural in educational psychology." }
    ],
    s1e2_c4: [
      { word: "decline", nuance: "Valid! 'decline' is accurate; 'erosion' vividly conveys gradual wearing away." },
      { word: "loss", nuance: "Valid and concise; 'erosion' adds stronger Band 8 lexical precision." }
    ],
    s1e2_c5: [
      { word: "demands", nuance: "Valid! 'demands' is slightly stronger than 'requires' and preserves singular S–V agreement." },
      { word: "needs", nuance: "Valid, though less formal than 'requires'." }
    ],
    s1e3_c1: [
      { word: "supplementary", nuance: "Valid! 'supplementary' fits well; 'ancillary' is the standard commercial real-estate term." },
      { word: "secondary", nuance: "Valid, though 'ancillary' is sharper in consulting and finance." }
    ],
    s1e3_c4: [
      { word: "erode", nuance: "Valid! 'erode' captures revenue loss well; 'cannibalise' specifically means your own new product steals from your existing line." },
      { word: "undermine", nuance: "Valid broader verb; 'cannibalise' pinpoints internal self-substitution." }
    ],
    s1e3_c6: [
      { word: "additional", nuance: "Valid! 'additional' is clear; 'incremental' is the tighter finance term for net lift above baseline." },
      { word: "net", nuance: "Valid in finance; 'incremental' explicitly contrasts new profit against shifted existing spending." }
    ],
    s2e1_c2: [
      { word: "means", nuance: "Valid and preserves singular S–V agreement; 'ensures' is slightly more formal." },
      { word: "guarantees", nuance: "Valid strong alternative with correct singular agreement." }
    ],
    s2e1_c3: [
      { word: "dominant", nuance: "Valid! 'dominant' is very close; 'prevailing' is Soros's exact collocation with 'paradigm'." },
      { word: "mainstream", nuance: "Valid, slightly less academic than 'prevailing'." }
    ],
    s2e1_c5: [
      { word: "unviable", nuance: "Valid! 'unviable' stresses economic failure; 'unsustainable' stresses inability to continue over time." },
      { word: "unstable", nuance: "Valid, though 'unsustainable' captures the inevitable collapse of credit booms better." }
    ],
    s2e2_c3: [
      { word: "break", nuance: "Valid informally; 'invalidate' is the precise academic verb for models and assumptions." },
      { word: "disrupt", nuance: "Valid, though 'invalidate' specifically means the model is no longer logically valid." },
      { word: "undermine", nuance: "Valid! Softer than 'invalidate' (weakens rather than completely cancels)." }
    ],
    s2e2_c6: [
      { word: "viable", nuance: "Valid! 'viable' focuses on long-term economic survival; 'feasible' focuses on practical executability." },
      { word: "profitable", nuance: "Valid in finance; 'feasible' is broader and covers execution constraints." }
    ],
    s2e3_c2: [
      { word: "curb", nuance: "Valid! 'curb' implies deliberate restraint; 'dampen' captures natural cooling of market enthusiasm." },
      { word: "cool", nuance: "Valid idiomatically; 'dampen' is more formal." },
      { word: "reduce", nuance: "Valid, though 'dampen' carries richer Band 8 collocation with 'enthusiasm'." }
    ],
    s2e3_c4: [
      { word: "allows", nuance: "Valid and keeps singular S–V agreement; 'enables' is slightly more formal." },
      { word: "helps", nuance: "Valid, though 'enables' is sharper in business and IELTS prose." }
    ],
    s2e3_c6: [
      { word: "pressures", nuance: "Valid! 'headwinds' is the crisper institutional finance metaphor." },
      { word: "challenges", nuance: "Valid, though more generic than 'headwinds'." }
    ],
    s3e1_c1: [
      { word: "enables", nuance: "Valid and preserves singular S–V agreement with uncountable 'equipment'!" },
      { word: "allows", nuance: "Valid singular verb; 'facilitates' is slightly stronger for industrial processes." }
    ],
    s3e1_c4: [
      { word: "reduce", nuance: "Valid! 'mitigate' is the higher-band academic verb for lessening a heavy burden or risk." },
      { word: "alleviate", nuance: "Valid Band 8 synonym! 'alleviate' pairs especially well with burdens and pressure." },
      { word: "offset", nuance: "Valid! 'offset' implies balancing the burden with a counter-gain rather than directly reducing it." }
    ],
    s3e1_c6: [
      { word: "feasible", nuance: "Valid! 'feasible' focuses on practical execution; 'viable' specifically fits 'commercially viable'." },
      { word: "competitive", nuance: "Valid in context, though 'viable' captures long-term survival." }
    ],
    s3e2_c1: [
      { word: "degrade", nuance: "Valid! 'degrade' works well for materials; 'deteriorate' is the classic IELTS intransitive verb." },
      { word: "crumble", nuance: "Valid vivid verb; 'deteriorate' is broader and more formal." }
    ],
    s3e2_c6: [
      { word: "transform", nuance: "Broadly valid, though 'decarbonise' specifically targets carbon emissions." }
    ],
    s3e3_c1: [
      { word: "sharp", nuance: "Valid, though 'disproportionate' specifically expresses the leverage ratio (small volume dip -> large profit squeeze)." },
      { word: "steep", nuance: "Valid for magnitude; 'disproportionate' captures the exact analytical ratio." }
    ],
    s3e3_c4: [
      { word: "rigid", nuance: "Valid! 'rigid' captures inflexibility; 'sticky' is the standard economics term for costs slow to fall." },
      { word: "fixed", nuance: "Valid in accounting; 'sticky' captures downward resistance even in semi-variable wages." }
    ],
    s4e1_c2: [
      { word: "disproved", nuance: "Valid! Very close in meaning; 'refuted' is the formal academic standard." },
      { word: "overturned", nuance: "Valid strong verb; 'refuted' specifically targets a claim or argument." }
    ],
    s4e1_c3: [
      { word: "consequences", nuance: "Valid! 'repercussions' adds a stronger sense of indirect, unwelcome ripple effects." },
      { word: "implications", nuance: "Valid, though more neutral than 'repercussions'." }
    ],
    s4e1_c5: [
      { word: "defensible", nuance: "Valid Band 8 synonym! Virtually interchangeable with 'tenable' here." },
      { word: "viable", nuance: "Valid, though 'tenable' fits arguments and forecasts more tightly than 'viable'." }
    ],
    s4e1_c6: [
      { word: "fair", nuance: "Valid! 'equitable' is the sharper Band 8 policy term for fair distribution." },
      { word: "equal", nuance: "Grammatically valid, though 'equitable' (fair) is more nuanced than 'equal' (identical)." }
    ],
    s4e2_c4: [
      { word: "demonstrates", nuance: "Valid singular verb matching uncountable 'evidence'!" },
      { word: "indicates", nuance: "Valid singular academic verb; slightly more cautious than 'shows'." }
    ],
    s4e2_c6: [
      { word: "distort", nuance: "Valid! 'distort' fits well; 'confound' is the exact statistical term for third-variable interference." },
      { word: "skew", nuance: "Valid statistical alternative; 'confound' specifically refers to mixed causal variables." }
    ],
    s4e3_c1: [
      { word: "hamper", nuance: "Valid! Slightly milder than 'stifle'." },
      { word: "suppress", nuance: "Valid; 'stifle innovation' is the classic IELTS collocation." },
      { word: "curb", nuance: "Valid, though 'stifle' captures choking off growth more vividly." }
    ],
    s4e3_c2: [
      { word: "encourage", nuance: "Valid! 'incentivise' specifically implies structured economic or policy rewards." },
      { word: "motivate", nuance: "Valid, though less institutional than 'incentivise'." }
    ],
    s4e3_c6: [
      { word: "practical", nuance: "Valid! 'pragmatic' is the higher-band academic upgrade." },
      { word: "balanced", nuance: "Valid, though 'pragmatic' emphasises real-world outcomes over ideology." }
    ],
    s1e4_c2: [
      { word: "redundant", nuance: "Valid! 'redundant' stresses being no longer needed; 'obsolete' stresses being outdated by newer tech." }
    ],
    s1e4_c4: [
      { word: "essential", nuance: "Valid! 'indispensable' is slightly stronger and higher-band." },
      { word: "vital", nuance: "Valid, though 'indispensable' directly tests the '-able' suffix." }
    ],
    s2e4_c5: [
      { word: "paradoxical", nuance: "Valid high-band alternative! Very close to 'counterintuitive'." },
      { word: "unintended", nuance: "Valid, though 'counterintuitive' stresses the clash with common sense." }
    ],
    s3e4_c5: [
      { word: "rejuvenate", nuance: "Valid Band 8 synonym! Very close to 'revitalise'." },
      { word: "transform", nuance: "Valid, though more general than 'revitalise'." }
    ],
    s4e4_c5: [
      { word: "rigid", nuance: "Valid! 'dogmatic' specifically adds the nuance of unquestioning ideological certainty." }
    ],
    s5e1_c4: [
      { word: "erode", nuance: "Valid! 'erode' describes gradual decline; 'dilute' specifically describes lowering a blended percentage." },
      { word: "compress", nuance: "Valid finance verb; 'dilute' fits blended margin math especially well." }
    ],
    s5e2_c6: [
      { word: "reinforce", nuance: "Valid! 'entrench' is even stronger for locking in long-term structural advantage." }
    ],
    s6e2_c4: [
      { word: "mitigate", nuance: "Valid! 'alleviate' collocates slightly more naturally with 'pressure' and 'crowding'." },
      { word: "ease", nuance: "Valid and natural; 'alleviate' is more formal." }
    ],
    s6e3_c5: [
      { word: "minimal", nuance: "Valid! 'negligible' is stronger (so small it can be ignored)." },
      { word: "tiny", nuance: "Valid informally; 'negligible' is the Band 8 academic upgrade." }
    ],
    s6e4_c2: [
      { word: "acknowledge", nuance: "Valid Band 8 alternative! 'concede' carries a slightly stronger sense of yielding a point to an opponent." },
      { word: "admit", nuance: "Valid, though less formal than 'concede'." }
    ],
    s6e4_c4: [
      { word: "justify", nuance: "Valid! 'warrant' is a crisp Band 8.5 formal synonym of 'justify'." }
    ],
    s6e4_c5: [
      { word: "exaggerate", nuance: "Valid! 'overstate' is slightly more measured and academic." }
    ],
    s6e4_c6: [
      { word: "concrete", nuance: "Valid! 'tangible' pairs effortlessly with 'benefits' and 'gains'." },
      { word: "measurable", nuance: "Valid; 'tangible' highlights real-world visibility." }
    ]
  };

  /* ========================================================================
     3. Advanced Grammar Studio: Complex-Clause Interference Lab (28 Drills)
     Grounded in high-frequency IELTS academic writing error patterns:
     - equipment that facilitate / aluminium are / families ... is
     - spend time on V-ing colliding with let sb bare-V / enable sb to V / capable of V-ing
     - verb-as-noun (distract / monitor) & 50-60w overloaded run-ons
     ======================================================================== */
  var ADVANCED_GRAMMAR = {
    /* ---- Format 1: Long-Distance Anchor & Interference Chains (8 items) ---- */
    anchors: [
      {
        id: "adv_anc_1",
        title: "Uncountable Head Separated by Plural Relative Clause",
        trapTag: "GRA-ERR · Uncountable S–V",
        beforeAnchor: "Modern optical sorting ",
        anchor: "equipment",
        midBeforeDistractor: " calibrated across dozens of municipal ",
        distractor: "recycling facilities",
        midAfterDistractor: " ",
        cue: "facilitate → verb",
        afterSlot: " high-speed separation of beverage cans without manual intervention.",
        accepted: ["facilitates"],
        validAlternatives: [
          { word: "enables", nuance: "Valid singular verb matching uncountable 'equipment'!" },
          { word: "allows", nuance: "Valid singular verb; 'facilitates' fits industrial processes most sharply." }
        ],
        anchorNote: "'equipment' is strictly uncountable singular — it governs the main verb 7 words later.",
        distractorNote: "'recycling facilities' sits inside a modifying participial phrase and CANNOT control the main verb.",
        explanation: "Never let a plural noun inside a middle prepositional/participial phrase hijack subject-verb agreement."
      },
      {
        id: "adv_anc_2",
        title: "Plural Subject Separated by Singular Device Phrase",
        trapTag: "GRA-ERR · Long-Distance Plural S–V",
        beforeAnchor: "Low-income ",
        anchor: "families",
        midBeforeDistractor: " relying on a single shared household ",
        distractor: "tablet",
        midAfterDistractor: " for homework ",
        cue: "be → present verb",
        afterSlot: " often unable to enforce separate study screens.",
        accepted: ["are"],
        validAlternatives: [],
        anchorNote: "Plural head subject 'families' requires plural 'are' (directly fixing the 'families ... is' slip).",
        distractorNote: "'a single shared household tablet' is the object of 'relying on', not the clause subject.",
        explanation: "Strip out the intervening participial modifier ('relying on ... for homework') to test agreement: 'Families are...'."
      },
      {
        id: "adv_anc_3",
        title: "Uncountable Material Noun + Embedded Plural Sources",
        trapTag: "GRA-ERR · Material Noun S–V",
        beforeAnchor: "Scrap ",
        anchor: "aluminium",
        midBeforeDistractor: " collected from millions of discarded ",
        distractor: "beverage cans",
        midAfterDistractor: " every year ",
        cue: "be → present passive",
        afterSlot: " shredded, melted, and rolled into uniform industrial sheets.",
        accepted: ["is"],
        validAlternatives: [],
        anchorNote: "Uncountable material noun 'aluminium' takes singular 'is' (fixing 'aluminium are').",
        distractorNote: "'millions of discarded beverage cans' is inside a prepositional phrase ('from ...').",
        explanation: "Material nouns (aluminium, concrete, water, glass) stay singular regardless of plural containers mentioned after 'from'."
      },
      {
        id: "adv_anc_4",
        title: "Singular 'The Proportion Of' + Long Plural Modifier",
        trapTag: "GRA-ERR · Quantifier Head S–V",
        beforeAnchor: "The ",
        anchor: "proportion",
        midBeforeDistractor: " of university ",
        distractor: "graduates",
        midAfterDistractor: " pursuing interdisciplinary data degrees ",
        cue: "have → present perfect",
        afterSlot: " climbed steadily over the past five years.",
        accepted: ["has"],
        validAlternatives: [],
        anchorNote: "Singular head noun 'The proportion' governs 'has climbed'.",
        distractorNote: "Plural 'graduates' and 'degrees' are nested distractors inside 'of ...' and 'pursuing ...'.",
        explanation: "'The proportion / percentage / number of + plural noun' takes a SINGULAR verb ('has')."
      },
      {
        id: "adv_anc_5",
        title: "Uncountable 'Evidence' + Plural Studies Distractor",
        trapTag: "GRA-ERR · Uncountable S–V",
        beforeAnchor: "Empirical ",
        anchor: "evidence",
        midBeforeDistractor: " gathered across twelve longitudinal ",
        distractor: "twin studies",
        midAfterDistractor: " ",
        cue: "suggest → verb",
        afterSlot: " that sedentary urban environments amplify genetic obesity risk.",
        accepted: ["suggests"],
        validAlternatives: [
          { word: "shows", nuance: "Valid singular verb matching uncountable 'evidence'!" },
          { word: "indicates", nuance: "Valid singular academic verb; nicely hedged." },
          { word: "demonstrates", nuance: "Valid singular verb; slightly stronger than 'suggests'." }
        ],
        anchorNote: "Uncountable 'evidence' governs singular 'suggests'.",
        distractorNote: "'twelve longitudinal twin studies' is trapped inside the 'gathered across ...' modifier.",
        explanation: "Evidence, research, equipment, and infrastructure are all uncountable singular anchors."
      },
      {
        id: "adv_anc_6",
        title: "Abstract Singular Head + Stacked Plural Objects",
        trapTag: "GRA-ERR · Abstract Head S–V",
        beforeAnchor: "Chronic ",
        anchor: "exposure",
        midBeforeDistractor: " to algorithmic feeds, pop-up alerts, and short-form ",
        distractor: "videos",
        midAfterDistractor: " ",
        cue: "erode → verb",
        afterSlot: " sustained concentration among school-age children.",
        accepted: ["erodes"],
        validAlternatives: [
          { word: "undermines", nuance: "Valid singular verb matching 'exposure'!" },
          { word: "weakens", nuance: "Valid singular verb; 'erodes' is higher-band." },
          { word: "impairs", nuance: "Valid Band 8 academic alternative with correct singular agreement." }
        ],
        anchorNote: "Singular head noun 'Chronic exposure' controls 'erodes'.",
        distractorNote: "The three plural nouns ('feeds, pop-up alerts, videos') all sit after the preposition 'to'.",
        explanation: "A list of plural nouns following a preposition ('to X, Y, and Z') never makes a singular head subject plural."
      },
      {
        id: "adv_anc_7",
        title: "Uncountable 'Infrastructure' + Plural Turbines & Substations",
        trapTag: "GRA-ERR · Uncountable S–V",
        beforeAnchor: "Ageing transmission ",
        anchor: "infrastructure",
        midBeforeDistractor: " linking offshore wind ",
        distractor: "turbines and substations",
        midAfterDistractor: " ",
        cue: "require → verb",
        afterSlot: " massive upfront capital expenditure before grid curtailment falls.",
        accepted: ["requires"],
        validAlternatives: [
          { word: "needs", nuance: "Valid singular verb; 'requires' is more formal." },
          { word: "demands", nuance: "Valid strong singular verb matching 'infrastructure'." }
        ],
        anchorNote: "Uncountable 'infrastructure' requires singular 'requires'.",
        distractorNote: "'offshore wind turbines and substations' are objects of the participle 'linking'.",
        explanation: "Watch out for '-ing' participles ('linking', 'connecting', 'involving') followed by plural nouns right before the main verb."
      },
      {
        id: "adv_anc_8",
        title: "Long-Distance Governing Preposition ('Capable Of' Across Adverbs)",
        trapTag: "GRA-ERR · Valency Distance",
        beforeAnchor: "Few early-stage borrowers remain ",
        anchor: "capable",
        midBeforeDistractor: ", even after emergency refinancing ",
        distractor: "rounds",
        midAfterDistractor: ", ",
        cue: "preposition (+ sustaining)",
        afterSlot: " sustaining debt service when benchmark rates double.",
        accepted: ["of"],
        validAlternatives: [],
        anchorNote: "Adjective 'capable' still governs 'of + V-ing' even when interrupted by a parenthetical clause.",
        distractorNote: "Parenthetical commas (', even after ... rounds,') cause writers to forget 'capable' and slip into 'to'.",
        explanation: "When a parenthetical phrase separates an adjective/verb from its complement, re-read without the commas: 'capable of sustaining'."
      }
    ],

    /* ---- Format 2: Colliding Verb-Frame Switchboard (8 items) ---- */
    switchboard: [
      {
        id: "adv_sw_1",
        title: "spend time on + V-ing  ×  let sb + bare V",
        framePair: "spend time on [V-ing]  vs.  let [sb] [bare V]",
        part1: "When adolescents spend excessive time on ",
        slot1: {
          cue: "scroll → form",
          accepted: ["scrolling"],
          validAlternatives: [{ word: "browsing", nuance: "Valid gerund fitting 'spend time on + V-ing'!" }]
        },
        part2: " short-form feeds, tired parents often let them ",
        slot2: {
          cue: "navigate → bare V (no 'to'!)",
          accepted: ["navigate"],
          validAlternatives: [{ word: "use", nuance: "Valid bare infinitive after 'let them'!" }]
        },
        part3: " online platforms without clear evening boundaries.",
        explanation: "'spend time on' requires a gerund ('scrolling'), whereas 'let + object' requires a BARE infinitive ('navigate', never 'to navigate')."
      },
      {
        id: "adv_sw_2",
        title: "capable of + V-ing  ×  enable sb + to V",
        framePair: "capable of [V-ing]  vs.  enable [sb] to [V]",
        part1: "Regular retrieval drills make students more capable ",
        slot1: {
          cue: "preposition",
          accepted: ["of"],
          validAlternatives: []
        },
        part2: " spotting agreement slips and enable them ",
        slot2: {
          cue: "infinitive marker + edit",
          accepted: ["to edit", "to proofread", "to revise"],
          validAlternatives: [{ word: "to check", nuance: "Valid! Preserves the 'enable sb to + V' infinitive frame." }]
        },
        part3: " complex essays calmly under exam pressure.",
        explanation: "Never blend 'capable of' with 'able to / enable to': Slot 1 locks 'capable OF + -ing'; Slot 2 locks 'enable sb TO + V'."
      },
      {
        id: "adv_sw_3",
        title: "prevent sb from + V-ing  ×  result in + N/V-ing",
        framePair: "prevent [sb] from [V-ing]  vs.  result in [N/V-ing]",
        part1: "Device-free study blocks prevent young learners ",
        slot1: {
          cue: "preposition",
          accepted: ["from"],
          validAlternatives: []
        },
        part2: " losing focus and consistently result ",
        slot2: {
          cue: "preposition",
          accepted: ["in"],
          validAlternatives: []
        },
        part3: " stronger reading stamina across the semester.",
        explanation: "'prevent + object + from + V-ing' pairs with 'result in + outcome' (do not confuse with 'result from + cause')."
      },
      {
        id: "adv_sw_4",
        title: "attribute X to Y  ×  conflate A with B",
        framePair: "attribute [effect] to [cause]  vs.  conflate [A] with [B]",
        part1: "Soros attributes severe credit bubbles ",
        slot1: {
          cue: "preposition",
          accepted: ["to"],
          validAlternatives: []
        },
        part2: " reflexive feedback loops, warning analysts never to conflate temporary calm ",
        slot2: {
          cue: "preposition",
          accepted: ["with"],
          validAlternatives: []
        },
        part3: " lasting market equilibrium.",
        explanation: "Keep the two analytical frames distinct: 'attribute [effect] TO [cause]' and 'conflate [A] WITH [B]'."
      },
      {
        id: "adv_sw_5",
        title: "make sb + bare V  ×  force sb + to V",
        framePair: "make [sb] [bare V]  vs.  force [sb] to [V]",
        part1: "Persistent macro headwinds made several issuers ",
        slot1: {
          cue: "defer → bare V (no 'to'!)",
          accepted: ["defer"],
          validAlternatives: [
            { word: "delay", nuance: "Valid bare infinitive after 'made several issuers'!" },
            { word: "postpone", nuance: "Valid bare infinitive; 'defer' is crisp finance diction." }
          ]
        },
        part2: " their public debuts and forced underwriters ",
        slot2: {
          cue: "to + trim / narrow",
          accepted: ["to narrow", "to trim", "to cut", "to lower"],
          validAlternatives: [{ word: "to reduce", nuance: "Valid 'force sb to + V' infinitive frame!" }]
        },
        part3: " initial valuation ranges.",
        explanation: "Active 'make + object' takes a BARE infinitive ('made issuers defer'), whereas 'force + object' requires 'to + V' ('forced underwriters to narrow')."
      },
      {
        id: "adv_sw_6",
        title: "incentivise sb to + V  ×  prohibit sb from + V-ing",
        framePair: "incentivise [sb] to [V]  vs.  prohibit [sb] from [V-ing]",
        part1: "Phased tax credits incentivise shipping firms ",
        slot1: {
          cue: "to + retrofit",
          accepted: ["to retrofit"],
          validAlternatives: [{ word: "to upgrade", nuance: "Valid 'incentivise sb to + V' frame!" }]
        },
        part2: " bulk carriers with wind rotors while international rules prohibit crews ",
        slot2: {
          cue: "from + burn → form",
          accepted: ["from burning"],
          validAlternatives: [{ word: "from using", nuance: "Valid 'prohibit sb from + V-ing' frame!" }]
        },
        part3: " high-sulphur bunker fuel near coastal ports.",
        explanation: "'incentivise' takes 'to + V' ('to retrofit'), while 'prohibit' switches immediately to 'from + V-ing' ('from burning')."
      },
      {
        id: "adv_sw_7",
        title: "susceptible to + N/V-ing  ×  refrain from + V-ing",
        framePair: "susceptible to [N]  vs.  refrain from [V-ing]",
        part1: "Because retail investors remain susceptible ",
        slot1: {
          cue: "preposition",
          accepted: ["to"],
          validAlternatives: []
        },
        part2: " headline hype, disciplined research desks refrain ",
        slot2: {
          cue: "from + overstate → form",
          accepted: ["from overstating"],
          validAlternatives: [{ word: "from exaggerating", nuance: "Valid 'refrain from + V-ing' frame!" }]
        },
        part3: " short-term earnings momentum.",
        explanation: "'susceptible' locks 'to', whereas 'refrain' locks 'from + V-ing'."
      },
      {
        id: "adv_sw_8",
        title: "Verb-as-Noun Trap (distraction / monitoring) + Infinitive Control",
        framePair: "Noun Form (distraction / monitoring)  vs.  allow [sb] to [V]",
        part1: "Reducing digital ",
        slot1: {
          cue: "distract → noun",
          accepted: ["distraction", "distractions"],
          validAlternatives: []
        },
        part2: " through calm parental ",
        slot2: {
          cue: "monitor → noun",
          accepted: ["monitoring", "supervision"],
          validAlternatives: [{ word: "oversight", nuance: "Valid formal noun replacing verb-as-noun 'monitor'!" }]
        },
        part3: " allows children to rebuild deep reading habits.",
        explanation: "Fixes a classic IELTS LR-COLL slip: never use bare verbs ('distract', 'monitor') in noun slots."
      }
    ],

    /* ---- Format 3: Run-On Decompression / Clause Surgery (6 items) ---- */
    surgery: [
      {
        id: "adv_surg_1",
        title: "WT2-2 Children's Attention (61-Word Overloaded Run-On)",
        sourceNote: "Academic Task 2 Run-On & Word-Form Drill (CC-MECH + GRA-ERR)",
        runOnSentence: "On the premise of this situation, kids spend too much time on electronic devices at earlier age, which creates constant distract and makes them loss concentration, so parents should monitor their kids' screen time and let them to navigate educational apps that facilitates cognitive activities instead of games.",
        plantedTraps: [
          { badPattern: "kids", rule: "Replace informal 'kids' with 'children' or 'adolescents'." },
          { badPattern: "at earlier age", rule: "Add indefinite article: 'at an earlier age'." },
          { badPattern: "constant distract", rule: "Use noun form: 'constant distractions'." },
          { badPattern: "loss concentration", rule: "Use verb form: 'lose concentration'." },
          { badPattern: "let them to navigate", rule: "Use 'enable them to navigate' or bare infinitive 'let them navigate'." },
          { badPattern: "apps that facilitates", rule: "Fix plural relative S–V: 'apps that facilitate'." }
        ],
        checklist: [
          "Split into 2 crisp sentences (each roughly 18–26 words)",
          "Fixed 'at an earlier age', 'distractions' (n.), and 'lose' (v.)",
          "Fixed 'let them navigate' (bare V) or upgraded to 'enable them to navigate'",
          "Replaced 'kids' and fixed plural agreement 'apps that facilitate'"
        ],
        band8Model: "Because children now spend excessive time on screens at an earlier age, relentless digital distractions gradually cause them to lose sustained concentration. Parents should therefore establish structured supervision that enables young learners to navigate educational applications rather than passive entertainment."
      },
      {
        id: "adv_surg_2",
        title: "Industrial Recycling Process (Stacked Clauses + Uncountable S–V)",
        sourceNote: "Academic Task 1 Process Drill (GRA-ERR + CC-MECH)",
        runOnSentence: "After the used aluminium are collected from bins and sent to a factory, the sorting equipments that facilitate cleaning removes dirt and compress the metal into blocks before it is heated in a furnace and rolled into thin sheets of 2.5 to 6 mm which is finally used to make new cans.",
        plantedTraps: [
          { badPattern: "aluminium are", rule: "Uncountable material noun: 'aluminium is'." },
          { badPattern: "equipments", rule: "Strictly uncountable: 'equipment' (no -s)." },
          { badPattern: "equipment that facilitate", rule: "Singular relative S–V: 'equipment that facilitates'." },
          { badPattern: "sheets of 2.5 to 6 mm which is", rule: "Plural antecedent 'sheets' requires 'which are'." }
        ],
        checklist: [
          "Split into 2 clean process sentences (collection/sorting vs. smelting/rolling)",
          "Fixed uncountable S–V: 'aluminium is' and 'sorting equipment ... facilitates'",
          "Preserved exact technical data specification ('2.5–6 mm')",
          "Fixed plural relative agreement ('sheets ... which are')"
        ],
        band8Model: "Once discarded aluminium is collected and transported to a plant, specialised sorting equipment cleans the scrap and compresses it into dense blocks. The metal is then melted in a furnace and rolled into 2.5–6 mm sheets, which are subsequently shaped into new beverage cans."
      },
      {
        id: "adv_surg_3",
        title: "Digital Platform Monetisation (Stacked Revenue + Countability Run-On)",
        sourceNote: "Business Strategy & Economics Clause-Surgery Drill",
        runOnSentence: "Although launching a mall app could bring extra ancillary incomes and make shoppers to visit more often, clunky sign-ups create many frictions which increases customer churns and dilute profit if management do not test incremental lift before scaling across all ten malls.",
        plantedTraps: [
          { badPattern: "make shoppers to visit", rule: "Bare infinitive after 'make': 'make shoppers visit' or 'encourage shoppers to visit'." },
          { badPattern: "many frictions", rule: "Uncountable in product English: 'unnecessary friction'." },
          { badPattern: "churns", rule: "Uncountable: 'customer churn'." },
          { badPattern: "management do not", rule: "Singular collective verb in formal business English: 'management does not'." }
        ],
        checklist: [
          "Split into 2 crisp sentences (upside vs. execution risk)",
          "Fixed 'make shoppers visit' (no 'to') or 'encourage shoppers to visit'",
          "Fixed uncountable nouns: 'friction' and 'customer churn'",
          "Maintained clean S–V agreement across both clauses"
        ],
        band8Model: "Although a shopper app can unlock ancillary revenue and encourage more frequent mall visits, clunky onboarding introduces friction that accelerates customer churn. Management should therefore run controlled pilots to verify incremental profit before rolling the platform out across all ten properties."
      },
      {
        id: "adv_surg_4",
        title: "Soros Reflexivity & Markets (Cause-Effect Reversal + Run-On)",
        sourceNote: "Financial Markets & Reflexivity Clause-Surgery Drill",
        runOnSentence: "Because the prevailing paradigm assume that financial markets always reach an equilibrium, regulators often attribute rising credit expansion to asset bubbles and fail to see that self-reinforcing optimism are unsustainable, meaning systemic stability must take a precedence on short-term gains.",
        plantedTraps: [
          { badPattern: "paradigm assume", rule: "Singular subject: 'paradigm assumes'." },
          { badPattern: "attribute rising credit expansion to asset bubbles", rule: "Reverse cause/effect: 'attribute asset bubbles to credit expansion'." },
          { badPattern: "optimism are", rule: "Uncountable singular: 'optimism is'." },
          { badPattern: "take a precedence on", rule: "Fixed zero-article chunk: 'take precedence over'." }
        ],
        checklist: [
          "Split into 2 focused analytical sentences",
          "Fixed 'paradigm assumes' and 'optimism is'",
          "Corrected cause-effect direction in 'attribute [effect] to [cause]'",
          "Fixed 'take precedence over' (no 'a', preposition 'over')"
        ],
        band8Model: "Because the prevailing paradigm assumes that financial markets naturally reach equilibrium, regulators often underestimate how self-reinforcing optimism fuels unsustainable credit booms. Consequently, safeguarding systemic stability must take precedence over short-term speculative gains."
      },
      {
        id: "adv_surg_5",
        title: "Urban Rewilding & Grid Storage (Uncountable + Spelling Overload)",
        sourceNote: "Modeled on Reading Exam 2 P2 & Writing Task 1-7",
        runOnSentence: "While ageing grid infrastructures limits green power because intermitent wind surges causes costly curtailments, cities also face fragmented habitats where urban biodiversities is declining unless councils reclaim disused sites and invest on dispatchable battery storage.",
        plantedTraps: [
          { badPattern: "infrastructures limits", rule: "Uncountable singular: 'infrastructure limits'." },
          { badPattern: "intermitent", rule: "Double 't': 'intermittent'." },
          { badPattern: "surges causes", rule: "Plural subject 'surges' takes 'cause'." },
          { badPattern: "biodiversities is", rule: "Uncountable singular: 'biodiversity is'." },
          { badPattern: "invest on", rule: "Preposition frame: 'invest in'." }
        ],
        checklist: [
          "Split cleanly into 2 sentences (grid constraint vs. urban ecology / solution)",
          "Fixed 'infrastructure' and 'biodiversity' (uncountable singular)",
          "Fixed spelling 'intermittent' and plural verb 'surges cause'",
          "Fixed preposition 'invest in'"
        ],
        band8Model: "Ageing grid infrastructure currently limits renewable expansion because intermittent wind surges cause costly curtailment. To address both energy and ecological pressures, municipalities must invest in dispatchable battery storage while reclaiming disused urban land to restore biodiversity."
      },
      {
        id: "adv_surg_6",
        title: "Public Health & Preventive Spending (Stacked Frames + Register)",
        sourceNote: "Modeled on Reading Exam 1 P2 & Speaking Set 8",
        runOnSentence: "Empirical evidences show that abundance of ultra-processed snacks and sedentary habits makes families is more susceptible for chronic illness, so public expenditure for preventive clinics should be raised because early check-ups are capable to alleviate hospital crowding.",
        plantedTraps: [
          { badPattern: "evidences show", rule: "Uncountable singular: 'evidence shows'." },
          { badPattern: "abundance of", rule: "Missing article: 'an abundance of'." },
          { badPattern: "makes families is", rule: "Clashing finite verbs: 'leave families more susceptible'." },
          { badPattern: "susceptible for", rule: "Preposition frame: 'susceptible to'." },
          { badPattern: "expenditure for", rule: "Preposition frame: 'expenditure on'." },
          { badPattern: "capable to alleviate", rule: "Preposition + gerund: 'capable of alleviating'." }
        ],
        checklist: [
          "Split into 2 balanced sentences (diagnosis vs. policy solution)",
          "Fixed 'Empirical evidence shows' and 'an abundance of'",
          "Fixed 'susceptible to' and 'expenditure on'",
          "Fixed 'capable of alleviating' (no 'to')"
        ],
        band8Model: "Empirical evidence shows that an abundance of ultra-processed food and sedentary routines leave households far more susceptible to chronic illness. Governments should therefore expand public expenditure on preventive clinics, which are capable of alleviating severe pressure on hospital wards."
      }
    ],

    /* ---- Format 4: Dual-Constraint Live Synthesis (6 items) ---- */
    synthesis: [
      {
        id: "adv_syn_1",
        title: "Uncountable Head + Relative Clause  +  enable sb to V",
        constraint1: "Uncountable subject ('equipment' or 'infrastructure') + relative clause ('that + singular verb')",
        constraint2: "Valency frame: 'enable + object + to + verb'",
        targetLexId: "lex_mitigate",
        targetPatternHint: "Include: equipment/infrastructure + that + [3sg verb] + enable ... to ... + mitigate",
        offlineChecks: [
          { label: "Uses uncountable anchor (equipment / infrastructure)", regex: "\\b(equipment|infrastructure)\\b" },
          { label: "Uses 'enable(s) ... to' infinitive frame", regex: "\\benables?\\s+\\S+(?:\\s+\\S+){0,3}\\s+to\\s+[a-z]+" },
          { label: "Incorporates target lexeme 'mitigate'", regex: "\\bmitigat(e|es|ed|ing)\\b" }
        ],
        checklist: [
          "Relative clause verb after 'equipment/infrastructure that' is singular (-s)",
          "'enable + object + to + V' includes 'to' (never bare verb)",
          "'mitigate' takes its direct object without 'against'"
        ],
        band8Model: "Modern heat-recovery equipment that recycles waste warmth enables indoor vertical farms to mitigate their heavy electricity burden."
      },
      {
        id: "adv_syn_2",
        title: "spend time on V-ing  +  capable of V-ing",
        constraint1: "Frame 1: 'spend time on + V-ing / noun'",
        constraint2: "Frame 2: 'capable of + V-ing' (no 'capable to'!)",
        targetLexId: "lex_erode",
        targetPatternHint: "Include: spend(ing) time on ... + capable of [V-ing] + erode",
        offlineChecks: [
          { label: "Uses 'spend ... time on' frame", regex: "\\bspend(s|ing)?\\b[^.]{0,25}\\btime\\s+on\\b" },
          { label: "Uses 'capable of + V-ing'", regex: "\\bcapable\\s+of\\s+[a-z]+ing\\b" },
          { label: "Incorporates target lexeme 'erode'", regex: "\\berod(e|es|ed|ing)\\b" }
        ],
        checklist: [
          "Zero 'capable to' interference slip",
          "Clean subject-verb agreement across both clauses",
          "Sentence length stays under ~32 words without run-on commas"
        ],
        band8Model: "Spending excessive time on scrolling short clips can erode concentration, leaving adolescents less capable of sustaining deep academic reading."
      },
      {
        id: "adv_syn_3",
        title: "Long-Distance Singular Head ('The proportion of')  +  attribute X to Y",
        constraint1: "Subject: 'The proportion of + plural noun + singular verb'",
        constraint2: "Frame: 'attribute [effect] to [cause]' (correct direction!)",
        targetLexId: "lex_disproportionate",
        targetPatternHint: "Include: The proportion of [plural] + [singular verb] + attribute ... to ... + disproportionate",
        offlineChecks: [
          { label: "Uses 'the proportion of'", regex: "\\bthe\\s+proportion\\s+of\\b" },
          { label: "Uses 'attribute ... to'", regex: "\\battribut(e|es|ed|ing)\\b[^.]{2,45}\\bto\\b" },
          { label: "Incorporates 'disproportionate(ly)'", regex: "\\bdisproportionate(ly)?\\b" }
        ],
        checklist: [
          "'The proportion of [plural]' takes a singular verb ('has / is / rises')",
          "'attribute' places the EFFECT before 'to' and the CAUSE after 'to'",
          "'disproportionate(ly)' modifies the right noun/verb cleanly"
        ],
        band8Model: "The proportion of small firms facing distress has risen sharply, and economists attribute this disproportionate squeeze to sticky borrowing costs."
      },
      {
        id: "adv_syn_4",
        title: "prevent sb from V-ing  +  take precedence over",
        constraint1: "Frame 1: 'prevent + object + from + V-ing'",
        constraint2: "Frame 2: 'take precedence over' (zero article, 'over')",
        targetLexId: "lex_unsustainable",
        targetPatternHint: "Include: prevent ... from [V-ing] + take precedence over + unsustainable",
        offlineChecks: [
          { label: "Uses 'prevent ... from + V-ing'", regex: "\\bprevents?\\s+[^.]{1,30}\\s+from\\s+[a-z]+ing\\b" },
          { label: "Uses 'take(s) precedence over'", regex: "\\btakes?\\s+precedence\\s+over\\b" },
          { label: "Incorporates 'unsustainable'", regex: "\\bunsustainable\\b" }
        ],
        checklist: [
          "No article 'a' before 'precedence' and preposition is 'over'",
          "'prevent' takes 'from + V-ing'",
          "Both clauses connect logically without comma-splice"
        ],
        band8Model: "Strict leverage caps prevent banks from fuelling unsustainable bubbles, proving that systemic stability must take precedence over short-term fees."
      },
      {
        id: "adv_syn_5",
        title: "Irregular Plural ('phenomena')  +  conflate A with B",
        constraint1: "Accurate 'phenomenon' (singular) or 'phenomena' (plural) with matching verb",
        constraint2: "Frame: 'conflate A with B' (preposition 'with')",
        targetLexId: "lex_empirical",
        targetPatternHint: "Include: phenomenon/phenomena + conflate ... with ... + empirical",
        offlineChecks: [
          { label: "Uses 'phenomenon' or 'phenomena'", regex: "\\bphenomen(on|a)\\b" },
          { label: "Uses 'conflate ... with'", regex: "\\bconflat(e|es|ed|ing)\\b[^.]{2,45}\\bwith\\b" },
          { label: "Incorporates 'empirical'", regex: "\\bempirical(ly)?\\b" }
        ],
        checklist: [
          "'a phenomenon + singular verb' OR 'phenomena + plural verb' (never 'a phenomena')",
          "'conflate' strictly uses 'with'",
          "Evidence/data nouns remain uncountable singular if used"
        ],
        band8Model: "Financial panics are complex social phenomena, so empirical research warns analysts never to conflate temporary price calm with lasting safety."
      },
      {
        id: "adv_syn_6",
        title: "Concessive 'While I concede that'  +  by no means",
        constraint1: "Concession opener: 'While ... concede(s) that ...'",
        constraint2: "Hedging chunk: 'by no means' (plural 'means')",
        targetLexId: "lex_calibrate",
        targetPatternHint: "Include: concede that ... + by no means + calibrate ... to",
        offlineChecks: [
          { label: "Uses 'concede(s) that'", regex: "\\bconcedes?\\s+that\\b" },
          { label: "Uses 'by no means'", regex: "\\bby\\s+no\\s+means\\b" },
          { label: "Incorporates 'calibrate'", regex: "\\bcalibrat(e|es|ed|ing)\\b" }
        ],
        checklist: [
          "'by no means' retains plural '-s'",
          "Concessive clause has one clear main clause (no 'Although ... but ...' clash)",
          "'calibrate' pairs naturally with 'to' if a target scale is named"
        ],
        band8Model: "While I concede that strict rules carry compliance costs, oversight is by no means harmful when regulators calibrate standards to systemic risk."
      }
    ]
  };

  /* ========================================================================
     4. Human-Logic Grammar Sub-Clusters (17 Teachable Diagnostic Branches)
     ======================================================================== */
  var GRAMMAR_SUBCLUSTERS = {
    "prep-frame": [
      { id: "prep_infinitive", parentTag: "prep-frame", title: "Causatives & Infinitive Frames", shortRule: "Track 'to + V' vs. bare infinitive ('enable sb to V' vs. 'let sb V', 'incentivise sb to V')." },
      { id: "prep_adj", parentTag: "prep-frame", title: "Adjective + Mandatory Preposition", shortRule: "Lock the exact preposition after evaluative adjectives ('capable of', 'susceptible to', 'proficient in')." },
      { id: "prep_verb", parentTag: "prep-frame", title: "Verb–Preposition Locks", shortRule: "Keep verb + preposition pairs intact ('attribute X to Y', 'diverge from', 'conflate X with Y')." }
    ],
    "uncountable-sv": [
      { id: "unc_mass", parentTag: "uncountable-sv", title: "Concrete Mass, Material & Ops Nouns", shortRule: "Never pluralise physical/operational mass nouns ('equipment', 'infrastructure', 'aluminium', 'friction')." },
      { id: "unc_abstract", parentTag: "uncountable-sv", title: "Abstract Academic Uncountables", shortRule: "Abstract concepts take singular verbs and zero plural '-s' ('autonomy', 'consensus', 'efficacy')." },
      { id: "unc_irregular", parentTag: "uncountable-sv", title: "Irregular Plurals & Compound Singulars", shortRule: "Watch Greek/Latin plurals ('phenomenon/phenomena', 'curriculum/curricula') and compound singular heads." }
    ],
    "word-form": [
      { id: "wf_vn", parentTag: "word-form", title: "Verb vs. Noun Boundary Traps", shortRule: "Never drop a bare verb into a noun slot or vice versa ('lose/loss', 'distract/distractions', 'convert/conversion')." },
      { id: "wf_adj_adv", parentTag: "word-form", title: "Adjective, Adverb & Participle Shifts", shortRule: "Match modifier morphology to its target ('rising steadily', 'regulatory oversight', 'unsustainable')." },
      { id: "wf_spell", parentTag: "word-form", title: "Spelling, Doubling & Homophone Traps", shortRule: "Watch double consonants, '-able/-ible' suffixes, and academic homophones ('deferred', 'elicit', 'plausible')." }
    ],
    "article-chunk": [
      { id: "art_fixed", parentTag: "article-chunk", title: "Article-Locked Academic Chunks", shortRule: "Retain mandatory 'a/an/the' inside fixed academic frames ('at an earlier age', 'an abundance of')." },
      { id: "art_zero", parentTag: "article-chunk", title: "Zero-Article & Idiomatic Frames", shortRule: "Omit stray articles in zero-article chunks ('take precedence over', 'by no means', 'suffice it to say')." }
    ],
    "register": [
      { id: "reg_verbs", parentTag: "register", title: "High-Precision Academic Verbs", shortRule: "Replace vague verbs ('make/get/hurt') with transitive Band 8 verbs ('mitigate', 'erode', 'curate', 'safeguard')." },
      { id: "reg_adjs", parentTag: "register", title: "Band 8 Evaluative Adjectives", shortRule: "Upgrade flat modifiers ('everywhere/good/fair') to precise academic adjectives ('ubiquitous', 'viable', 'equitable')." },
      { id: "reg_nouns", parentTag: "register", title: "Formal Academic & Policy Nouns", shortRule: "Use exact academic nouns instead of casual labels ('adolescents', 'repercussions', 'intervention')." }
    ],
    "precision": [
      { id: "prec_causal", parentTag: "precision", title: "Causal, Risk & System Verbs", shortRule: "Express exact economic and causal mechanisms ('reinforce', 'cannibalise', 'displace', 'offset', 'surpass')." },
      { id: "prec_mod", parentTag: "precision", title: "Analytical Modifiers & Contrasts", shortRule: "Qualify claims with precision ('irreversible', 'incremental', 'self-reinforcing', 'interchangeable')." },
      { id: "prec_nouns", parentTag: "precision", title: "Analytical Concepts & Trade-Off Nouns", shortRule: "Anchor abstract arguments with crisp analytical nouns ('spillovers', 'paradigm', 'reflexivity', 'disparity')." }
    ]
  };

  var SUBCLUSTER_OVERRIDES = {
    lex_enable: "prep_infinitive",
    lex_incentivise: "prep_infinitive",
    lex_warrant: "prep_infinitive",
    lex_equipment: "unc_mass",
    lex_infrastructure: "unc_mass",
    lex_aluminium: "unc_mass",
    lex_spoilage: "unc_mass",
    lex_congestion: "unc_mass",
    lex_friction: "unc_mass",
    lex_capex: "unc_mass",
    lex_liquidity: "unc_mass",
    lex_solvency: "unc_mass",
    lex_occupancy: "unc_mass",
    lex_churn: "unc_mass",
    lex_retention: "unc_mass",
    lex_substitution: "unc_mass",
    lex_curriculum: "unc_irregular",
    lex_phenomenon: "unc_irregular",
    lex_pricing_power: "unc_irregular",
    lex_adverse_selection: "unc_irregular",
    lex_equilibrium: "unc_irregular",
    lex_leverage: "unc_irregular",
    lex_overhead: "unc_irregular"
  };

  function classifySubCluster(lx) {
    if (!lx) return "reg_nouns";
    if (SUBCLUSTER_OVERRIDES[lx.id]) return SUBCLUSTER_OVERRIDES[lx.id];
    var tag = lx.grammarTag || "register";
    var pos = String(lx.pos || "").toLowerCase();
    var hook = String(lx.grammarHook || "").toLowerCase();

    if (tag === "prep-frame") {
      if (pos.indexOf("adj") !== -1) return "prep_adj";
      if (/\binfinitive\b|\bto \+ v\b|\bbare infinitive\b|\bverb \+ obj \+ to\b|\bwarrant\b/.test(hook)) return "prep_infinitive";
      return "prep_verb";
    }
    if (tag === "uncountable-sv") {
      if (/\birregular\b|\blatin\b|\bgreek\b|\bcompound\b|\bplural\b/.test(hook)) return "unc_irregular";
      if (/\bmaterial\b|\bphysical\b|\btraffic\b|\bfood\b|\bfinance\b|\bleasing\b/.test(hook)) return "unc_mass";
      return "unc_abstract";
    }
    if (tag === "word-form") {
      if (/\bdouble\b|\bspelling\b|\bspelled\b|\bhomophone\b|-able|-ible|-ence|-ance/.test(hook)) return "wf_spell";
      if (pos.indexOf("adj") !== -1 || pos.indexOf("adv") !== -1 || pos.indexOf("participle") !== -1) return "wf_adj_adv";
      return "wf_vn";
    }
    if (tag === "article-chunk") {
      if (/\bzero article\b|\bno 'a\/an'\b|\bby no means\b|\bsuffice\b|\btake precedence\b/.test(hook)) return "art_zero";
      return "art_fixed";
    }
    if (tag === "register") {
      if (pos.indexOf("verb") !== -1 && pos.indexOf("noun") === -1) return "reg_verbs";
      if (pos.indexOf("adj") !== -1 || pos.indexOf("adv") !== -1) return "reg_adjs";
      if (pos.indexOf("verb") === 0) return "reg_verbs";
      return "reg_nouns";
    }
    if (tag === "precision") {
      if (pos.indexOf("verb") !== -1 && pos.indexOf("noun") === -1) return "prec_causal";
      if (pos.indexOf("adj") !== -1 || pos.indexOf("adv") !== -1) return "prec_mod";
      if (pos.indexOf("verb") === 0) return "prec_causal";
      return "prec_nouns";
    }
    return "reg_nouns";
  }

  /* ========================================================================
     5. 100% Lexeme-to-Drill Mapping (144 Cloze + 24 Stage 3 spotSlip)
     ======================================================================== */
  var CLOZE_LEX_OVERRIDES = {
    s1e3_c5: "lex_conversion",
    s5e4_c2: "lex_phenomenon"
  };

  var SPOT_SLIP_LEX_MAP = {
    s1e1: ["lex_earlier_age", "lex_distraction", "lex_lose", "lex_capable_of"],
    s1e2: ["lex_adolescents", "lex_susceptible_to", "lex_erosion", "lex_autonomy"],
    s1e3: ["lex_friction", "lex_churn", "lex_conversion"],
    s1e4: ["lex_proficient", "lex_indispensable", "lex_adaptability", "lex_automate"],
    s2e1: ["lex_attribute", "lex_precedence"],
    s2e2: ["lex_offset", "lex_diverge", "lex_interchangeable"],
    s2e3: ["lex_deferred", "lex_appetite", "lex_pricing_power"],
    s2e4: ["lex_conflate", "lex_elicit", "lex_robustness"],
    s3e1: ["lex_aluminium", "lex_equipment", "lex_mitigate"],
    s3e2: ["lex_deteriorate", "lex_volatility", "lex_retrofit"],
    s3e3: ["lex_spoilage", "lex_penetration", "lex_defensible"],
    s3e4: ["lex_infrastructure", "lex_intermittent", "lex_biodiversity"],
    s4e1: ["lex_prerequisite", "lex_repercussions", "lex_equitable"],
    s4e2: ["lex_empirical", "lex_abundance", "lex_interplay"],
    s4e3: ["lex_consensus", "lex_accountability", "lex_incentivise"],
    s4e4: ["lex_analogous", "lex_dissension", "lex_testify_to"],
    s5e1: ["lex_complementary", "lex_accretive", "lex_adverse_selection", "lex_overhead"],
    s5e2: ["lex_outsource", "lex_regulatory", "lex_exploitation"],
    s5e3: ["lex_intrinsic", "lex_liquidity", "lex_capex", "lex_solvency"],
    s5e4: ["lex_phenomenon", "lex_extrapolate", "lex_irreducible"],
    s6e1: ["lex_emigrate", "lex_congestion", "lex_incentive"],
    s6e2: ["lex_expenditure", "lex_diagnose", "lex_efficacy"],
    s6e3: ["lex_proportion", "lex_steadily", "lex_surpass"],
    s6e4: ["lex_by_no_means", "lex_plausible", "lex_warrant"]
  };

  function normLexKey(s) {
    return String(s || "").toLowerCase().trim();
  }

  function buildLexCandidates(lx) {
    var hw = normLexKey(lx.headword);
    var sf = normLexKey(lx.surface);
    var list = [hw, sf];
    var firstWord = hw.split(/\s+/)[0];
    if (firstWord.length >= 5) list.push(firstWord);
    if (hw.indexOf(" ") === -1 && hw.length >= 6) list.push(hw.slice(0, -1));
    var seen = {};
    return list.filter(function (x) {
      if (x.length < 4 || seen[x]) return false;
      seen[x] = true;
      return true;
    });
  }

  function resolveClozeLexId(clozeItem, ep) {
    if (!clozeItem || !ep || !Array.isArray(ep.lexemes)) return null;
    if (CLOZE_LEX_OVERRIDES[clozeItem.id]) return CLOZE_LEX_OVERRIDES[clozeItem.id];

    var acc = (clozeItem.accepted || []).map(normLexKey);
    var i, j, lx, cands;

    // Pass 1: exact accepted match against headword/surface
    for (i = 0; i < ep.lexemes.length; i++) {
      lx = ep.lexemes[i];
      if (acc.indexOf(normLexKey(lx.headword)) !== -1 || acc.indexOf(normLexKey(lx.surface)) !== -1) {
        return lx.id;
      }
    }

    // Pass 2: earliest mention in explanation
    var exp = normLexKey(clozeItem.explanation || "");
    var bestExp = null;
    var bestPos = 1e9;
    for (i = 0; i < ep.lexemes.length; i++) {
      lx = ep.lexemes[i];
      cands = buildLexCandidates(lx);
      for (j = 0; j < cands.length; j++) {
        var idx = exp.indexOf(cands[j]);
        if (idx !== -1 && idx < bestPos) {
          bestPos = idx;
          bestExp = lx.id;
        }
      }
    }
    if (bestExp) return bestExp;

    // Pass 3: accepted stem match
    for (i = 0; i < ep.lexemes.length; i++) {
      lx = ep.lexemes[i];
      cands = buildLexCandidates(lx);
      for (j = 0; j < cands.length; j++) {
        var cand = cands[j];
        if (acc.some(function (a) { return a.length >= 4 && (cand.indexOf(a) !== -1 || a.indexOf(cand) !== -1); })) {
          return lx.id;
        }
      }
    }

    // Pass 4: proximity window around blank
    var near = normLexKey((clozeItem.before || "").slice(-36) + " " + ((clozeItem.accepted && clozeItem.accepted[0]) || "") + " " + (clozeItem.after || "").slice(0, 36));
    for (i = 0; i < ep.lexemes.length; i++) {
      lx = ep.lexemes[i];
      cands = buildLexCandidates(lx);
      for (j = 0; j < cands.length; j++) {
        if (near.indexOf(cands[j]) !== -1) return lx.id;
      }
    }
    return null;
  }

  global.IELTS_LEXICON_V3 = {
    version: 4.2,
    topicSpecificIds: TOPIC_SPECIFIC_IDS,
    clozeAlternatives: CLOZE_ALTERNATIVES,
    advancedGrammar: ADVANCED_GRAMMAR,
    grammarSubClusters: GRAMMAR_SUBCLUSTERS,
    classifySubCluster: classifySubCluster,
    clozeLexOverrides: CLOZE_LEX_OVERRIDES,
    spotSlipLexMap: SPOT_SLIP_LEX_MAP,
    resolveClozeLexId: resolveClozeLexId
  };
})(window);
