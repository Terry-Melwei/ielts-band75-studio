/* ==========================================================================
   Band 7.5+ IELTS Studio — Learning Studio & Practice UX Engine
   Zero external dependencies | 100% static & offline compatible
   ========================================================================== */
(function (global) {
  "use strict";

  const NAV_KEY = "ielts_academic_nav_v1";
  const MICRO_KEY = "ielts_academic_micro_v1";
  const WEAKSPOT_KEY = "ielts_academic_weakspots_v1";

  const CHEVRON_SVG =
    '<svg class="ref-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';

  const FOCUS_ICON_SVG =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>';

  /* ========================================================================
     1. Storage Helpers & Clean Weak-Spots Ledger (Starts Empty for New Users)
     ======================================================================== */
  function readJSON(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      global.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function detectPage() {
    const file = String(global.location.pathname || "index.html").split("/").pop().toLowerCase();
    if (file.indexOf("writing") !== -1) return "writing";
    if (file.indexOf("reading") !== -1) return "reading";
    if (file.indexOf("listening") !== -1) return "listening";
    if (file.indexOf("speaking") !== -1) return "speaking";
    return "index";
  }

  function commonWatchouts() {
    return [
      {
        id: "ws_gra_err",
        code: "GRA-ERR",
        module: "writing",
        status: "Open",
        count: 1,
        rule: "Audit uncountable subject-verb agreement (equipment/evidence is), articles, and possessives during a dedicated 4-minute proofread.",
        lessonHref: "writing.html#lesson-6"
      },
      {
        id: "ws_lr_coll",
        code: "LR-COLL",
        module: "writing",
        status: "Open",
        count: 1,
        rule: "Check word-form boundaries (lose vs. loss, distract vs. distraction) and maintain formal academic register throughout.",
        lessonHref: "writing.html#lesson-1"
      },
      {
        id: "ws_wt2_ext",
        code: "WT2-EXT",
        module: "writing",
        status: "Open",
        count: 1,
        rule: "Extend every Task 2 main idea with a clear Why/How causal mechanism plus one concrete real-world example.",
        lessonHref: "writing.html#lesson-4"
      },
      {
        id: "ws_cc_mech",
        code: "CC-MECH",
        module: "writing",
        status: "Open",
        count: 1,
        rule: "Keep sentences around 20-30 words (avoid overloaded run-ons) and vary subjects using clean referencing and substitution.",
        lessonHref: "writing.html#lesson-5"
      },
      {
        id: "ws_rdg_fng",
        code: "RDG-FNG",
        module: "reading",
        status: "Open",
        count: 1,
        rule: "Separate FALSE (direct contradiction or quantifier flip) from NOT GIVEN (unstated assumption) before locking an answer.",
        lessonHref: "reading.html#lesson-4"
      },
      {
        id: "ws_lis_dist",
        code: "LIS-DIST",
        module: "listening",
        status: "Open",
        count: 1,
        rule: "Wait for speaker confirmation or self-correction before finalizing Part 1/Part 3 answers, and verify plural '-s' endings.",
        lessonHref: "listening.html#lesson-4"
      }
    ];
  }

  function loadWeakSpots() {
    const saved = readJSON(WEAKSPOT_KEY, null);
    if (Array.isArray(saved)) return saved;
    return [];
  }

  function saveWeakSpots(list) {
    writeJSON(WEAKSPOT_KEY, list);
  }

  /* ========================================================================
     2. Lesson Metadata & Active 60-Second Micro-Checks (21 Lessons x 2 Qs)
     ======================================================================== */
  const MODULE_META = {
    writing: {
      label: "Writing",
      lessons: [
        { id: "lesson-1", short: "Task 1 Playbook", mins: 5, practiceTarget: { type: "writing-task", id: "WT1-1" } },
        { id: "lesson-2", short: "Scale-Shift & Autopsy", mins: 5, practiceTarget: { type: "writing-task", id: "WT1-4" } },
        { id: "lesson-3", short: "Grouping & Static Data", mins: 6, practiceTarget: { type: "writing-task", id: "WT1-2" } },
        { id: "lesson-4", short: "Task 2 Deconstruction", mins: 5, practiceTarget: { type: "writing-task", id: "WT2-2" } },
        { id: "lesson-5", short: "Band 8.5 Cohesion Model", mins: 6, practiceTarget: { type: "writing-task", id: "WT2-1" } },
        { id: "lesson-6", short: "Rubric & 4-Criteria Lab", mins: 5, practiceTarget: { type: "writing-task", id: "WT1-3" } }
      ]
    },
    reading: {
      label: "Reading",
      lessons: [
        { id: "lesson-1", short: "Architecture & Pacing", mins: 4, practiceTarget: { type: "reading-passage", exam: "t1", passage: "p1" } },
        { id: "lesson-2", short: "15 Question-Type Matrix", mins: 6, practiceTarget: { type: "reading-passage", exam: "t2" } },
        { id: "lesson-3", short: "Band 9 Reading Workflow", mins: 5, practiceTarget: { type: "reading-passage", exam: "t1", passage: "p2" } },
        { id: "lesson-4", short: "Trap Dissection Gallery", mins: 6, practiceTarget: { type: "reading-passage", exam: "t1", passage: "p3" } },
        { id: "lesson-5", short: "Academic Vocab Studio", mins: 5, practiceTarget: { type: "reading-passage", exam: "t2" } }
      ]
    },
    listening: {
      label: "Listening",
      lessons: [
        { id: "lesson-1", short: "Format & 4-Part Escalation", mins: 4, practiceTarget: { type: "listening-part", exam: "t1", part: "part1" } },
        { id: "lesson-2", short: "Band 9 Time-Slicing", mins: 5, practiceTarget: { type: "listening-part", exam: "t1", part: "part1" } },
        { id: "lesson-3", short: "Part 2 Map Strategy", mins: 5, practiceTarget: { type: "listening-part", exam: "t1", part: "part2" } },
        { id: "lesson-4", short: "Part 3 & 4 Distractors", mins: 6, practiceTarget: { type: "listening-part", exam: "t1", part: "part3" } },
        { id: "lesson-5", short: "Accent & Audio Directory", mins: 4, practiceTarget: { type: "listening-part", exam: "t2", part: "part1" } }
      ]
    },
    speaking: {
      label: "Speaking",
      lessons: [
        { id: "lesson-1", short: "Examiner First Impressions", mins: 4, practiceTarget: { type: "speaking-part", setIdx: 0, stage: 1 } },
        { id: "lesson-2", short: "Part 1 Band Ladder", mins: 5, practiceTarget: { type: "speaking-part", setIdx: 0, stage: 1 } },
        { id: "lesson-3", short: "Fatal Traps Gallery", mins: 5, practiceTarget: { type: "speaking-part", setIdx: 1, stage: 1 } },
        { id: "lesson-4", short: "Part 2 Clock & Part 3 Depth", mins: 6, practiceTarget: { type: "speaking-part", setIdx: 0, stage: 2 } },
        { id: "lesson-5", short: "Band 7 vs. Band 8 Rubric", mins: 5, practiceTarget: { type: "speaking-part", setIdx: 0, stage: 3 } }
      ]
    }
  };

  const MICRO_CHECKS = {
    writing: {
      "lesson-1": [
        {
          q: "You are describing two static single-year pie charts (Municipal Water Use, 2025). Which phrasing avoids a fatal Task Achievement trap?",
          opts: [
            "Agricultural irrigation rose sharply to 38% of total water demand in 2025.",
            "Agricultural irrigation accounted for 38% of total municipal water demand in 2025, compared with just 9% for commercial facilities.",
            "I believe residents should save more water at home."
          ],
          ans: 1,
          why: "Never use trend verbs ('rose sharply') on single-year static charts, and never inject personal opinions ('I believe') into Academic Task 1."
        },
        {
          q: "Which sentence fixes BOTH register and word-form precision (LR-COLL)?",
          opts: [
            "A lot of people face concentration losing because of digital stuff.",
            "Many adolescents experience a marked decline in sustained focus due to frequent digital distractions.",
            "Many students loss their attention when they check notifications constantly."
          ],
          ans: 1,
          why: "Maintain formal academic register and audit word forms: 'lose' is the verb, 'loss' is the noun, and 'distraction' is the noun."
        }
      ],
      "lesson-2": [
        {
          q: "Why did the flawed dual-panel EV vs. Hybrid Task 1 sample get capped at Band 4.5 for Task Achievement?",
          opts: [
            "It used too many complex passive sentences.",
            "Its overview only restated the chart purpose without key trends, it missed the axis scale shift, and it omitted major countries.",
            "It was 20 words longer than the 150-word minimum."
          ],
          ans: 1,
          why: "A purpose-only statement is NOT an overview, and misreading axis scales or omitting major categories triggers a severe Band 4-5 Task Achievement ceiling."
        },
        {
          q: "Spot the grammatical agreement fix highlighted in the dual-panel chart autopsy:",
          opts: [
            "The number of vehicles sold in 2024 is much higher than that in 2019.",
            "Battery-electric sales in Norway are far higher than those in Italy, with Italy recording fewer total registrations than France.",
            "There is much less hybrid vehicles in Norway than in Germany."
          ],
          ans: 1,
          why: "Plural countable nouns require plural verb agreement ('are'), plural demonstrative ('those'), and 'fewer' rather than 'less'."
        }
      ],
      "lesson-3": [
        {
          q: "In a 7-stage closed-loop recycling process diagram (Glass Bottle Recycling), what belongs in the Overview paragraph?",
          opts: [
            "Listing every single furnace temperature and sorting stage verbatim.",
            "Summarizing the total number of stages, where the closed loop begins and returns to retail, and the main thermal transformation phase.",
            "Explaining why glass recycling is morally important for society."
          ],
          ans: 1,
          why: "Keep the overview high-level (loop structure + headline phases); save granular specs and temperatures for the body paragraphs."
        },
        {
          q: "How does a Band 8 writer avoid repeating 'broadband adoption' six times across a Task 1 line graph?",
          opts: [
            "By swapping in varied noun phrases: 'fiber connectivity', 'the share of wired households', 'the figure for South Korea', and 'it'.",
            "By starting every sentence with 'Furthermore' or 'Moreover'.",
            "By dropping the subject completely and writing sentence fragments."
          ],
          ans: 0,
          why: "Subject-chain variation and clean referencing elevate both Coherence & Cohesion (CC) and Lexical Resource (LR) naturally."
        }
      ],
      "lesson-4": [
        {
          q: "For a Cause & Solution Task 2 prompt, which Introduction thesis avoids the mechanical Band 6 trap (WT2-POS)?",
          opts: [
            "The reasons for this phenomenon and several possible solutions will be discussed in the following paragraphs.",
            "This decline stems largely from fragmented digital media habits and academic overload, and can be addressed through structured screen limits and active classroom methods.",
            "In this essay I will give my own view on both sides of the issue."
          ],
          ans: 1,
          why: "State your actual causes and solutions directly in the thesis so your position is clear from paragraph 1 (Band 7+ Task Response)."
        },
        {
          q: "How do you upgrade a bare 20-word claim ('Smartphones distract students') into Band 8 Task Response (WT2-EXT)?",
          opts: [
            "Add three more unrelated causes to the same paragraph.",
            "Run a Wh-causal chain (how rapid notifications shorten attention span) + 1 concrete classroom/study example.",
            "Repeat the same claim in longer synonyms at the end of the paragraph."
          ],
          ans: 1,
          why: "Band 7-8 rewards depth over breadth: 1-2 well-extended ideas with explicit cause-effect mechanisms and a concrete example beat a shallow list."
        }
      ],
      "lesson-5": [
        {
          q: "In the Band 8.5 Remote Work & Regional Cities model essay, what makes Cohesion feel Band 8 rather than mechanical (CC-MECH)?",
          opts: [
            "Opening every single sentence with 'Firstly', 'Secondly', 'Moreover', and 'In summaries'.",
            "Linking ideas via pronouns ('this shift'), lexical substitution ('distributed teams' -> 'location-independent workers'), and concise 20-30 word sentences.",
            "Combining four clauses into one 65-word sentence."
          ],
          ans: 1,
          why: "Invisible cohesion (referencing + substitution + controlled sentence length) is the hallmark of Band 8 CC; mechanical front-loaded linkers cap CC at 6."
        },
        {
          q: "Which sentence best replaces a 60-word overloaded run-on in Body Paragraph 2?",
          opts: [
            "Split it into two crisp sentences: one stating the policy mechanism (22w) and one giving the concrete outcome (20w).",
            "Replace all periods with commas so the paragraph flows continuously.",
            "Insert 'On the premise of this' before every clause."
          ],
          ans: 0,
          why: "Capping sentences around 20-30 words prevents syntax collapse and dramatically boosts your error-free sentence ratio for GRA."
        }
      ],
      "lesson-6": [
        {
          q: "Spot the recurring uncountable Subject-Verb error (GRA-ERR) that caps GRA at Band 5-6:",
          opts: [
            "Modern equipment facilitates faster sorting, and recycled cullet is melted in high-efficiency furnaces.",
            "Modern equipment that facilitate faster sorting are expensive, and scientific evidence are ignored.",
            "Once the bottles reach the plant, they are sorted by colour, crushed, and reheated."
          ],
          ans: 1,
          why: "'Equipment' and 'evidence' are uncountable singular nouns — both require singular verbs ('facilitates', 'is')."
        },
        {
          q: "What is the single highest-ROI habit to break through a GRA Band 5-6 ceiling during a 40-min Task 2?",
          opts: [
            "Write 450 words until the timer hits 00:00 with zero review.",
            "Stop writing at minute 36 and run a dedicated 4-minute 9-point proofread (S-V agreement, articles, word forms, possessives).",
            "Memorize five rare idioms and force them into the conclusion."
          ],
          ans: 1,
          why: "Moving error-free sentences from ~20% to >65% via a disciplined 4-minute proofread is the fastest path from GRA 5.5 to 7.0+."
        }
      ]
    },
    reading: {
      "lesson-1": [
        {
          q: "Why does the Band 8+ pacing strategy use a 15 / 20 / 25 minute split across Passages 1, 2, and 3?",
          opts: [
            "Passage 1 has fewer questions than Passage 3.",
            "Passages escalate in abstraction; banking 5 minutes on factual Passage 1 protects analytical depth on Passage 3.",
            "IELTS gives 10 extra transfer minutes at the end of Reading."
          ],
          ans: 1,
          why: "Academic Reading has ZERO extra transfer time. Banking time on factual Passage 1 prevents panicking on Passage 3's Y/N/NG and MCQs."
        },
        {
          q: "How many correct answers out of 40 secure your Band 8.0 Academic Reading cushion?",
          opts: ["30 / 40", "35 / 40", "39 / 40"],
          ans: 1,
          why: "30/40 is Band 7.0; 35/40 locks in Band 8.0, creating a strong buffer for your 7.5+ overall target."
        }
      ],
      "lesson-2": [
        {
          q: "Which question type does NOT follow passage order (so you must scan flexibly rather than linearly)?",
          opts: [
            "True / False / Not Given",
            "Matching Information (Which paragraph contains the following information?)",
            "Sentence Completion"
          ],
          ans: 1,
          why: "Matching Information, Matching Headings, and Matching Features are out-of-order; T/F/NG and Completion questions almost always follow passage order."
        },
        {
          q: "When a Completion prompt says 'NO MORE THAN TWO WORDS AND/OR A NUMBER', which answer is valid?",
          opts: [
            "three hundred thousand",
            "19th century (or '250 metres')",
            "changing a verb into a different grammatical form not in the text"
          ],
          ans: 1,
          why: "Copy exact words from the passage within the strict word/number limit — never exceed the cap or distort spelling."
        }
      ],
      "lesson-3": [
        {
          q: "In Matching Headings, why do Band 6 readers frequently pick the wrong heading?",
          opts: [
            "They read the whole paragraph and summarize its central purpose.",
            "They match one surface keyword from the first sentence instead of the paragraph's main idea.",
            "They cross out already-used headings."
          ],
          ans: 1,
          why: "Examiners plant surface keywords in distractor headings. Always read the whole paragraph (especially contrast pivots like 'However') before picking."
        },
        {
          q: "When you hit a stubborn question that takes more than 90 seconds, what is the Band 9 rule?",
          opts: [
            "Keep rereading the paragraph until you are 100% certain.",
            "Mark a best educated guess, flag it, and move on so you protect easier marks ahead.",
            "Leave it blank because wrong guesses deduct marks."
          ],
          ans: 1,
          why: "Every question carries 1 equal mark with zero penalty for wrong answers. Never sacrifice 5 easy questions for 1 trap."
        }
      ],
      "lesson-4": [
        {
          q: "Passage: 'Most urban vertical farms focus on leafy greens.' Statement: 'All urban vertical farms grow only leafy greens.' Verdict?",
          opts: ["TRUE", "FALSE", "NOT GIVEN"],
          ans: 1,
          why: "Quantifier contradiction ('Most' vs. 'All ... only') directly contradicts the passage -> FALSE, not NOT GIVEN."
        },
        {
          q: "Passage: 'The research team received funding from two European universities.' Statement: 'The funding was sufficient to complete the 10-year study.' Verdict?",
          opts: ["TRUE", "FALSE", "NOT GIVEN"],
          ans: 2,
          why: "The passage mentions the source of funding, never whether it was sufficient — bringing outside assumptions creates a classic NOT GIVEN error."
        }
      ],
      "lesson-5": [
        {
          q: "When you meet an unfamiliar academic word in Passage 3, what should you do first?",
          opts: [
            "Stop reading and try to translate it word-for-word.",
            "Use surrounding contrast/definition clues and word roots to infer polarity/role, then verify if it even affects a question.",
            "Skip the entire paragraph."
          ],
          ans: 1,
          why: "Most unfamiliar technical nouns are defined inline or irrelevant to the exact answer slot; infer polarity and grammatical role from context."
        },
        {
          q: "How do IELTS Reading passages typically test academic vocabulary?",
          opts: [
            "By repeating exact identical phrases from the question stem.",
            "By paraphrasing question concepts with synonyms, antonyms, or word-family shifts (verb <-> noun).",
            "By asking dictionary definitions directly."
          ],
          ans: 1,
          why: "Expect meaning-level paraphrase rather than literal word matching; train word families so you recognize noun/verb/adjective shifts instantly."
        }
      ]
    },
    listening: {
      "lesson-1": [
        {
          q: "In Computer-Based IELTS Listening, how much review time do you get after Part 4 audio ends?",
          opts: ["10 minutes", "2 minutes", "0 minutes"],
          ans: 1,
          why: "Paper-based gives 10 minutes to copy answers; Computer-based gives only 2 minutes to review spelling, plurals, and word limits."
        },
        {
          q: "What happens if you miss Q14 while the recording is still playing?",
          opts: [
            "Replay the track for 10 seconds.",
            "Immediately track Q15 and Q16 simultaneously so a 1-mark miss never cascades into a 3-mark collapse.",
            "Stop listening to reconstruct Q14 from memory."
          ],
          ans: 1,
          why: "Recordings play ONCE only. Letting go of 1 missed item immediately protects the rest of the section."
        }
      ],
      "lesson-2": [
        {
          q: "During the 30 seconds of 'check your answers' after Part 1, what is the Band 9 time-slicing move?",
          opts: [
            "Stare at Part 1 answers you already heard.",
            "Spend 5 seconds checking Part 1 plurals/spelling, then immediately flip ahead to underline keywords in Part 2 or Part 3.",
            "Close the booklet and rest."
          ],
          ans: 1,
          why: "Never hear a Part 3 MCQ cold. Borrowing Part 1/2 check time gives you a massive head start on reading dense Part 3 options."
        },
        {
          q: "Before audio starts on a Form Completion gap ('Cost: £___ per ___'), what should you predict?",
          opts: [
            "Only the general topic of the conversation.",
            "Exact word class + unit/format (a number + a singular time noun like 'month' or 'week').",
            "The speaker's accent."
          ],
          ans: 1,
          why: "Predicting part of speech and singular/plural grammar cues lets your ear lock onto the exact answer word the millisecond it is spoken."
        }
      ],
      "lesson-3": [
        {
          q: "Before Part 2 Map Labeling audio begins, what are the first two things to orient on the map?",
          opts: [
            "The compass (N/S/E/W) and the 'You are here' / Entrance starting point plus named fixed landmarks.",
            "Only the blank letters A-H.",
            "The title font size."
          ],
          ans: 0,
          why: "Every directional phrase ('just past the bridge on your left', 'north-east corner') anchors to the starting point and fixed landmarks."
        },
        {
          q: "You hear: 'If you cross the river and take the path to the right, just before the lake on the far side...' Which cue prevents spatial drift?",
          opts: [
            "Wait until the end of the talk to guess.",
            "Physically trace the path step-by-step with your cursor/pencil as each landmark is named.",
            "Ignore prepositions like 'opposite' and 'adjacent to'."
          ],
          ans: 1,
          why: "Active path-tracing keeps your spatial position synced with the speaker so you never lose your bearings mid-monologue."
        }
      ],
      "lesson-4": [
        {
          q: "Part 3: 'Jack: I thought we'd start with the 19th-century patents. Annie: Actually, Dr. Patel said that's too broad — let's open with domestic fridges instead. Jack: Good point.' What is the trap?",
          opts: [
            "19th-century patents is the correct answer because it was mentioned first.",
            "First-mention distractor + speaker correction ('Actually... Good point') — the agreed answer is 'domestic fridges'.",
            "Neither speaker agrees so the answer is blank."
          ],
          ans: 1,
          why: "Part 3 heavily tests self-correction and consensus. Never lock in the first option mentioned until you hear agreement or rejection."
        },
        {
          q: "In Part 4 (University Lecture), what tells you the speaker has moved from Q34 to Q35?",
          opts: [
            "A 30-second silent pause between every single question.",
            "Verbal signposts ('Turning now to...', 'Another major factor was...') matching the bold subheadings on your note sheet.",
            "The speaker reads the question number aloud."
          ],
          ans: 1,
          why: "Part 4 runs continuously without breaks. Track the bold note subheadings and lecture signposts to stay locked to the right blank."
        }
      ],
      "lesson-5": [
        {
          q: "Which combination of accents appears across official IELTS Listening tests?",
          opts: [
            "British English only.",
            "A mix of British, Australian, New Zealand, North American, and Irish/regional speakers.",
            "American English only."
          ],
          ans: 1,
          why: "IELTS is an international test; short daily exposure to AU/UK/IE/US voices eliminates accent shock on test day."
        },
        {
          q: "What is the single most common reason Band 7.5 listeners lose 2-3 preventable marks on Form/Note Completion?",
          opts: [
            "Missing a final plural '-s', misspelled double letters, or exceeding the word limit.",
            "Writing answers in ALL CAPS (which is actually allowed).",
            "Using British instead of American spelling (both are accepted)."
          ],
          ans: 0,
          why: "ALL CAPS and both UK/US spellings are accepted, but a missing plural '-s' or typo costs the entire mark."
        }
      ]
    },
    speaking: {
      "lesson-1": [
        {
          q: "Why does Part 1 (the first 4 minutes) matter far more than most candidates realize?",
          opts: [
            "Part 1 counts for 70% of the Speaking score.",
            "Examiners form their initial approximate Band range during Part 1; robotic or 5-word answers anchor a low ceiling early.",
            "Examiners only grade Pronunciation in Part 1."
          ],
          ans: 1,
          why: "Part 1 sets your baseline impression. Natural, concise 20-30 word answers immediately signal Band 7-8 fluency."
        },
        {
          q: "Which of the four Speaking criteria is assessed continuously across Parts 1, 2, and 3?",
          opts: [
            "Only Fluency & Coherence.",
            "All four equally (25% each): Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation.",
            "Vocabulary in Part 2 and Grammar in Part 3 only."
          ],
          ans: 1,
          why: "Every criterion carries equal 25% weight across the entire 11-14 minute interview."
        }
      ],
      "lesson-2": [
        {
          q: "Examiner: 'Do you like watching TV?' Which response hits the Band 7-8 Part 1 sweet spot?",
          opts: [
            "Yes, I like it very much.",
            "I don't watch traditional broadcast TV much anymore, to be honest, though I unwind with short documentaries or a series online a couple of evenings a week.",
            "A 120-word memorized monologue listing every TV genre since childhood."
          ],
          ans: 1,
          why: "Direct answer + natural nuance + brief reason (~25-30 words) hits Band 8 naturalness without sounding rehearsed or abrupt."
        },
        {
          q: "How long should a typical Part 1 answer be?",
          opts: [
            "3-5 words (one short clause).",
            "2-3 natural sentences (~20-35 words).",
            "Over 1 minute per question."
          ],
          ans: 1,
          why: "Too short starves the examiner of evidence; too long sounds memorized and forces the examiner to interrupt."
        }
      ],
      "lesson-3": [
        {
          q: "Why do memorized idioms ('every coin has two sides', 'it is raining cats and dogs') often HURT your Lexical Resource score?",
          opts: [
            "Examiners ban all idiomatic language.",
            "Forced or contextually awkward idioms sound unnatural and reveal rehearsal, capping LR at Band 6 instead of Band 7-8.",
            "Idioms only count in Writing Task 1."
          ],
          ans: 1,
          why: "Band 7-8 rewards natural, precise collocations ('unwind after work', 'tight-knit community') rather than forced textbook idioms."
        },
        {
          q: "What should you do if you genuinely need 2 seconds to think in Part 3?",
          opts: [
            "Freeze silently for 8 seconds or say 'uh, uh, uh' repeatedly.",
            "Use a brief natural bridge ('That's an interesting angle — I suppose...') to show content-related reflection rather than language-searching.",
            "Change the topic to a memorized script."
          ],
          ans: 1,
          why: "Band 8 explicitly distinguishes content-related thinking pauses from language-related hesitation."
        }
      ],
      "lesson-4": [
        {
          q: "During the 1-minute Part 2 prep window, what should you write on your notepad?",
          opts: [
            "Full word-for-word sentences for the introduction.",
            "A compact keyword-only grid (Setting, Sequence, Vivid Detail, Reflection) + a circled tense reminder (e.g., PAST).",
            "Nothing at all."
          ],
          ans: 1,
          why: "Full sentences cause reading-off-the-page monotony; keywords + a tense anchor keep you speaking smoothly for the full 2 minutes."
        },
        {
          q: "What is the 4-step Band 8 architecture for a Part 3 abstract question?",
          opts: [
            "Direct Position -> Mechanism/Why -> Concrete Societal Example -> Nuance or Counter-perspective.",
            "Personal story about your cousin -> stop after 15 seconds.",
            "Repeat the examiner's question three times."
          ],
          ans: 0,
          why: "Part 3 tests abstract societal reasoning. Extending with a mechanism, broader example, and nuance unlocks Band 7.5-8.5."
        }
      ],
      "lesson-5": [
        {
          q: "What is the sharpest official rubric jump from Band 7 to Band 8 in Grammatical Range & Accuracy (GRA)?",
          opts: [
            "Using zero contractions when speaking.",
            "Moving from 'some complex structures with some errors' to 'a wide range of structures flexibly, with the majority of sentences error-free'.",
            "Speaking faster than 200 words per minute."
          ],
          ans: 1,
          why: "Band 8 GRA demands BOTH structural variety and majority error-free accuracy (especially keeping past/present tenses consistent)."
        },
        {
          q: "If a Part 2 cue card asks 'Describe a time when you helped someone', which tense trap must you guard?",
          opts: [
            "Drifting accidentally from past tense ('helped', 'was') into present simple ('then he says', 'I go') halfway through the story.",
            "Using past continuous for background context.",
            "Using present simple for your closing reflection ('Looking back, I still feel...')."
          ],
          ans: 0,
          why: "Past-tense drift mid-narrative is one of the most frequent reasons fluent speakers drop from GRA 7 to 6."
        }
      ]
    }
  };

  /* ========================================================================
     3. Helper: Switch Mode & Jump to Exact Practice Target
     ======================================================================== */
  function switchToMode(mode) {
    const tab =
      document.querySelector('.mode-tab[data-mode="' + mode + '"]') ||
      document.getElementById("tab-" + mode);
    if (tab) tab.click();
  }

  function jumpToPracticeTarget(target) {
    switchToMode("practice");
    if (!target) {
      global.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    global.setTimeout(function () {
      if (target.type === "writing-task") {
        // Ensure the matching task group is active so the pill is visible
        const group = target.id.indexOf("WT1") === 0 ? "wt1" : "wt2";
        const gBtn = document.querySelector('.practice-group-bar .group-tab[data-group="' + group + '"]');
        if (gBtn) gBtn.click();
        const pill = document.querySelector('#taskSelector .task-pill[data-task="' + target.id + '"]');
        if (pill) pill.click();
      } else if (target.type === "reading-passage") {
        const examPill = document.querySelector('#readingExamSwitcher .task-pill[data-reading-exam="' + target.exam + '"]');
        if (examPill) examPill.click();
        if (target.passage) {
          const pPill =
            document.getElementById("rt1-pill-rt1" + target.passage) ||
            document.getElementById("pill-" + target.passage);
          if (pPill) pPill.click();
        }
      } else if (target.type === "listening-part") {
        const examPill = document.querySelector('#listeningExamSwitcher .task-pill[data-lis-exam="' + target.exam + '"]');
        if (examPill) examPill.click();
        if (target.part) {
          const pPill =
            document.getElementById("lt1-pill-t1_" + target.part) ||
            document.querySelector('[data-part="' + target.part + '"]');
          if (pPill) pPill.click();
        }
      } else if (target.type === "speaking-part") {
        const pills = document.querySelectorAll("#setSelector .task-pill");
        if (pills[target.setIdx]) pills[target.setIdx].click();
        if (target.stage) {
          const stBtn = document.querySelector('.sp-stage-btn[data-sp-stage="' + target.stage + '"]');
          if (stBtn) stBtn.click();
        }
      }
      global.scrollTo({ top: 0, behavior: "smooth" });
    }, 40);
  }

  /* ========================================================================
     4. Helper: Wrap Secondary Reference Blocks into Collapsible Drawers
     ======================================================================== */
  function wrapInDrawer(nodes, title, badgeText, openByDefault) {
    if (!nodes || !nodes.length || !nodes[0] || !nodes[0].parentNode) return null;
    const parent = nodes[0].parentNode;
    const details = document.createElement("details");
    details.className = "ref-drawer";
    if (openByDefault) details.open = true;

    const summary = document.createElement("summary");
    summary.innerHTML =
      '<span class="ref-drawer-left">' +
        (badgeText ? '<span class="ref-drawer-pill">' + badgeText + "</span>" : "") +
        "<span>" + title + "</span>" +
      "</span>" +
      CHEVRON_SVG;

    const body = document.createElement("div");
    body.className = "ref-drawer-body";

    parent.insertBefore(details, nodes[0]);
    details.appendChild(summary);
    details.appendChild(body);
    nodes.forEach(function (n) {
      if (n && n.parentNode) body.appendChild(n);
    });
    return details;
  }

  function applyReferenceDrawers(modId, lessonNodes) {
    // Helper: wrap an h3 heading + consecutive sibling nodes matching stop condition
    function foldByHeadingText(lessonEl, matchSubstr, badge, titleOverride) {
      if (!lessonEl) return;
      const headings = lessonEl.querySelectorAll("h3");
      for (let i = 0; i < headings.length; i++) {
        const h = headings[i];
        if (h.closest("details.ref-drawer")) continue;
        const txt = (h.textContent || "").trim();
        if (txt.toLowerCase().indexOf(matchSubstr.toLowerCase()) !== -1) {
          const group = [h];
          let sib = h.nextElementSibling;
          while (sib && sib.tagName !== "H3" && sib.tagName !== "H2" && !sib.classList.contains("micro-check-card") && !sib.classList.contains("lesson-footer")) {
            group.push(sib);
            sib = sib.nextElementSibling;
          }
          // If the heading was inside a dedicated card/worked-card wrapper with just this block, wrap that wrapper instead
          wrapInDrawer(group, titleOverride || txt, badge, false);
          return;
        }
      }
    }

    if (modId === "writing") {
      foldByHeadingText(lessonNodes[0], "Proportion & Fraction Vocabulary", "Reference + Lab", "Proportion & Fraction Phrase Bank + Live Slider");
      foldByHeadingText(lessonNodes[0], "Tone & Register Transformer", "10 Drills", "Tone & Register Transformer (Informal -> Academic)");
      foldByHeadingText(lessonNodes[5], "Searchable Band 7 vs. Band 8", "Official Rubric", "Searchable Band 7 vs. Band 8 Descriptor Matrix");
      foldByHeadingText(lessonNodes[5], "Master Pre-Submission Checklists", "Checklists", "14-Point Task 1 & 9-Point Task 2 Master Checklists");
    } else if (modId === "reading") {
      foldByHeadingText(lessonNodes[0], "Raw-Score to Band Conversion", "Score Table", "Academic Reading Raw-Score to Band Conversion (40 Qs)");
      foldByHeadingText(lessonNodes[0], "Band 7 vs. Band 8 Reader Profile", "Diagnostic", "Searchable Band 7 vs. Band 8 Reader Profile");
      foldByHeadingText(lessonNodes[2], "All 13 Band 9 Tips", "13 Tips", "All 13 Band 9 Reading Tips (Workshop Slides)");
      foldByHeadingText(lessonNodes[4], "Official & Vetted Reading Portals", "Resources", "Official & Vetted Reading Resource Portals");
    } else if (modId === "listening") {
      if (lessonNodes[0]) {
        const g2 = lessonNodes[0].querySelector(".grid-2");
        if (g2 && !g2.closest("details.ref-drawer")) {
          wrapInDrawer([g2], "4-Part Escalation & Official Raw-Score Band Benchmarks", "Tables", false);
        }
      }
      foldByHeadingText(lessonNodes[0], "Searchable Band 7", "Diagnostic", "Searchable Band 7 (30/40) vs. Band 8+ (35+/40) Matrix");
      foldByHeadingText(lessonNodes[1], "Asiya Miart Band 9 Checklist", "Checklist", "Asiya Miart Band 9 Checklist & High-Risk Letter Pairs");
      foldByHeadingText(lessonNodes[2], "Part 2 Directional Language Bank", "Phrase Bank", "Part 2 Directional Language Bank");
      foldByHeadingText(lessonNodes[3], "Attitude Cues", "Signpost Bank", "Part 3 Attitude Cues & Part 4 Lecture Signposts");
    } else if (modId === "speaking") {
      // Fold L1 timing/clarification table cleanly
      if (lessonNodes[0]) {
        const tbl = lessonNodes[0].querySelector("table.data-table");
        if (tbl && !tbl.closest("details.ref-drawer")) {
          wrapInDrawer([tbl], "Detailed Part 1-3 Timing, Script & Clarification Rules", "Reference Table", false);
        }
      }
    }
  }

  /* ========================================================================
     5. Build Active 60-Second Micro-Check Card for a Lesson
     ======================================================================== */
  function buildMicroCheck(modId, lessonId, onPassChange) {
    const questions = (MICRO_CHECKS[modId] && MICRO_CHECKS[modId][lessonId]) || [];
    if (!questions.length) return null;

    const allSaved = readJSON(MICRO_KEY, {});
    const modSaved = allSaved[modId] || {};
    const savedLesson = modSaved[lessonId] || {};

    const card = document.createElement("section");
    card.className = "micro-check-card";
    card.setAttribute("aria-label", "Active Recall Check");

    const head = document.createElement("div");
    head.className = "micro-check-head";
    head.innerHTML =
      '<div>' +
        '<div class="micro-check-kicker">Active Recall Check &bull; 60 Seconds</div>' +
        '<div class="micro-check-title">Lock In This Lesson Before Moving On</div>' +
      "</div>" +
      '<span class="micro-score-pill">0 / ' + questions.length + " Verified</span>";

    const scorePill = head.querySelector(".micro-score-pill");
    card.appendChild(head);

    function syncScore() {
      let correctCount = 0;
      questions.forEach(function (item, idx) {
        if (savedLesson[idx] === item.ans) correctCount += 1;
      });
      const passed = correctCount === questions.length;
      scorePill.textContent = passed ? "Verified (" + correctCount + "/" + questions.length + ")" : correctCount + " / " + questions.length + " Verified";
      scorePill.classList.toggle("passed", passed);
      if (typeof onPassChange === "function") onPassChange(passed);
    }

    questions.forEach(function (item, qIdx) {
      const wrap = document.createElement("div");
      wrap.className = "mc-item";

      const prompt = document.createElement("div");
      prompt.className = "mc-prompt";
      prompt.textContent = (qIdx + 1) + ". " + item.q;
      wrap.appendChild(prompt);

      const optsWrap = document.createElement("div");
      optsWrap.className = "mc-options";

      const fb = document.createElement("div");
      fb.className = "mc-feedback";

      const optBtns = [];

      function applyChoice(chosenIdx, persist) {
        optBtns.forEach(function (b, bi) {
          b.classList.remove("is-correct", "is-wrong");
          if (bi === item.ans && (chosenIdx === item.ans || chosenIdx !== undefined)) {
            if (bi === chosenIdx) b.classList.add("is-correct");
          }
          if (bi === chosenIdx && chosenIdx !== item.ans) {
            b.classList.add("is-wrong");
          }
        });
        const isOk = chosenIdx === item.ans;
        fb.classList.add("show");
        fb.classList.toggle("ok", isOk);
        fb.innerHTML = (isOk ? "<strong>Exact match.</strong> " : "<strong>Not quite &mdash; try again or check rationale:</strong> ") + item.why;

        if (persist) {
          savedLesson[qIdx] = chosenIdx;
          const fresh = readJSON(MICRO_KEY, {});
          if (!fresh[modId]) fresh[modId] = {};
          fresh[modId][lessonId] = savedLesson;
          writeJSON(MICRO_KEY, fresh);
          syncScore();
        }
      }

      item.opts.forEach(function (optText, oIdx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mc-opt";
        btn.innerHTML = '<span class="mc-opt-key">' + String.fromCharCode(65 + oIdx) + '</span><span>' + optText + "</span>";
        btn.addEventListener("click", function () {
          applyChoice(oIdx, true);
        });
        optBtns.push(btn);
        optsWrap.appendChild(btn);
      });

      wrap.appendChild(optsWrap);
      wrap.appendChild(fb);
      card.appendChild(wrap);

      if (typeof savedLesson[qIdx] === "number") {
        applyChoice(savedLesson[qIdx], false);
      }
    });

    syncScore();
    return card;
  }

  /* ========================================================================
     6. Focused Lesson Studio Builder (All 4 Module Pages)
     ======================================================================== */
  function initLessonStudio(modId) {
    const mcPanel = document.getElementById("panel-masterclass");
    const meta = MODULE_META[modId];
    if (!mcPanel || !meta) return;

    // Collect existing direct children safely into lesson groups
    const rawChildren = Array.prototype.slice.call(mcPanel.children);
    const lessonBuckets = [];

    if (modId === "writing") {
      let criteriaCard = null;
      rawChildren.forEach(function (el) {
        if (el.classList.contains("lesson-nav-strip")) {
          el.style.display = "none";
          return;
        }
        if (el.id && el.id.indexOf("lesson-") === 0) {
          lessonBuckets.push({ id: el.id, nodes: [el] });
          return;
        }
        if (el.classList.contains("card") && !el.id && !criteriaCard) {
          criteriaCard = el;
          return;
        }
        // Hide trailing old jump button wrapper
        if (el.tagName === "DIV" && !el.id && !el.className) {
          el.style.display = "none";
        }
      });
      if (criteriaCard && lessonBuckets[0]) {
        lessonBuckets[0].extraCriteriaCard = criteriaCard;
      }
    } else if (modId === "reading") {
      let current = null;
      rawChildren.forEach(function (el) {
        if (!current && el.tagName === "DIV" && el.classList.contains("card")) {
          // Old top jump bar
          el.style.display = "none";
          return;
        }
        if (el.tagName === "H2" && el.id && el.id.indexOf("lesson-") === 0) {
          current = { id: el.id, nodes: [el] };
          lessonBuckets.push(current);
        } else if (current) {
          current.nodes.push(el);
        }
      });
    } else if (modId === "listening") {
      let current = null;
      rawChildren.forEach(function (el) {
        if (el.tagName === "H2" && el.id && el.id.indexOf("lesson-") === 0) {
          current = { id: el.id, nodes: [el] };
          lessonBuckets.push(current);
        } else if (el.tagName === "DIV" && !el.id && !el.className && el.querySelector("#jumpToPracticeBtn")) {
          el.style.display = "none";
        } else if (current) {
          current.nodes.push(el);
        }
      });
    } else if (modId === "speaking") {
      let current = null;
      let idx = 0;
      rawChildren.forEach(function (el) {
        if (el.tagName === "H2" && el.classList.contains("section-title")) {
          idx += 1;
          const lid = el.id || "lesson-" + idx;
          el.id = lid;
          current = { id: lid, nodes: [el] };
          lessonBuckets.push(current);
        } else if (current) {
          current.nodes.push(el);
        }
      });
    }

    if (!lessonBuckets.length) return;

    // Build Studio Shell (Left Rail + Right Stage)
    const shell = document.createElement("div");
    shell.className = "studio-shell";
    shell.id = "lessonStudioShell";

    const rail = document.createElement("aside");
    rail.className = "lesson-rail";
    rail.setAttribute("aria-label", "Lesson navigation");

    const railHead = document.createElement("div");
    railHead.className = "rail-head";
    railHead.innerHTML =
      '<div class="rail-kicker"><span>Lesson Studio</span><strong id="railProgText">0 / ' + lessonBuckets.length + '</strong></div>' +
      '<div class="prog-track"><div class="prog-fill" id="railProgBar"></div></div>';
    rail.appendChild(railHead);

    const railList = document.createElement("div");
    railList.className = "rail-list";
    rail.appendChild(railList);

    const railTools = document.createElement("div");
    railTools.className = "rail-tools";

    const quizBtn = document.createElement("button");
    quizBtn.type = "button";
    quizBtn.id = "globalQuizBtn";
    quizBtn.className = "btn btn-outline btn-sm rail-tool-btn";
    quizBtn.textContent = "Quiz Mode: Hide Solutions";
    if (global.IELTSCore && typeof global.IELTSCore.initQuizToggle === "function") {
      global.IELTSCore.initQuizToggle(quizBtn);
    }

    const viewAllBtn = document.createElement("button");
    viewAllBtn.type = "button";
    viewAllBtn.className = "btn btn-outline btn-sm rail-tool-btn";
    viewAllBtn.id = "studioViewAllBtn";
    viewAllBtn.textContent = "View All Lessons";

    const toggleRefBtn = document.createElement("button");
    toggleRefBtn.type = "button";
    toggleRefBtn.className = "btn btn-outline btn-sm rail-tool-btn";
    toggleRefBtn.textContent = "Expand Reference Drawers";

    const goPracticeBtn = document.createElement("button");
    goPracticeBtn.type = "button";
    goPracticeBtn.className = "btn btn-emerald btn-sm rail-tool-btn";
    goPracticeBtn.textContent = "Open Practice Desk \u2192";

    railTools.appendChild(quizBtn);
    railTools.appendChild(viewAllBtn);
    railTools.appendChild(toggleRefBtn);
    railTools.appendChild(goPracticeBtn);
    rail.appendChild(railTools);

    const stage = document.createElement("div");
    stage.className = "lesson-stage";

    shell.appendChild(rail);
    shell.appendChild(stage);
    mcPanel.appendChild(shell);

    const lessonEls = [];
    const railBtns = [];
    const microBadges = [];
    let activeIdx = 0;

    function findCheckbox(lessonEl) {
      return lessonEl.querySelector('input[type="checkbox"][data-lesson], input[type="checkbox"][data-lesson-id]');
    }

    function syncRailProgress() {
      let doneCount = 0;
      lessonEls.forEach(function (le, i) {
        const cb = findCheckbox(le);
        const isDone = !!(cb && cb.checked);
        if (isDone) doneCount += 1;
        if (railBtns[i]) railBtns[i].classList.toggle("done", isDone);
      });
      const pct = Math.round((doneCount / lessonEls.length) * 100);
      const txtEl = document.getElementById("railProgText");
      const barEl = document.getElementById("railProgBar");
      if (txtEl) txtEl.textContent = doneCount + " / " + lessonEls.length + " Done";
      if (barEl) barEl.style.width = pct + "%";
    }

    function selectLesson(idx, scrollTop) {
      if (idx < 0 || idx >= lessonEls.length) return;
      activeIdx = idx;
      lessonEls.forEach(function (le, i) {
        le.classList.toggle("active", i === idx);
      });
      railBtns.forEach(function (rb, i) {
        rb.classList.toggle("active", i === idx);
        rb.setAttribute("aria-current", i === idx ? "step" : "false");
      });

      const lm = meta.lessons[idx] || { id: "lesson-" + (idx + 1), short: "Lesson " + (idx + 1) };
      writeJSON(NAV_KEY, {
        module: modId,
        moduleLabel: meta.label,
        lessonId: lm.id,
        lessonTitle: lm.short,
        href: modId + ".html#" + lm.id,
        updatedAt: new Date().toISOString()
      });

      if (scrollTop) {
        const topOffset = Math.max(0, shell.getBoundingClientRect().top + global.scrollY - 118);
        global.scrollTo({ top: topOffset, behavior: "smooth" });
      }
    }

    lessonBuckets.forEach(function (bucket, idx) {
      const lm = meta.lessons[idx] || { id: bucket.id, short: "Lesson " + (idx + 1), mins: 5 };
      const slide = document.createElement("div");
      slide.className = "studio-lesson";
      slide.setAttribute("data-studio-lesson", lm.id);

      // Move live DOM nodes intact into the slide
      bucket.nodes.forEach(function (n) {
        slide.appendChild(n);
      });

      // If Writing L1 has the criteria overview card, place it as a clean collapsed drawer inside L1
      if (bucket.extraCriteriaCard) {
        const firstCard = slide.querySelector("section.card") || slide;
        const anchor = firstCard.querySelector(".anchor-card");
        if (anchor && anchor.nextSibling) {
          firstCard.insertBefore(bucket.extraCriteriaCard, anchor.nextSibling);
        } else {
          firstCard.appendChild(bucket.extraCriteriaCard);
        }
        wrapInDrawer([bucket.extraCriteriaCard], "Exam Assessment Criteria at a Glance (TA/TR, CC, LR, GRA — 25% Each)", "Overview", false);
      }

      stage.appendChild(slide);
      lessonEls.push(slide);

      // Build Rail Button
      const rBtn = document.createElement("button");
      rBtn.type = "button";
      rBtn.className = "rail-item";
      rBtn.innerHTML =
        '<span class="rail-num">' + String(idx + 1).padStart(2, "0") + "</span>" +
        '<span class="rail-body">' +
          '<span class="rail-title">' + lm.short + "</span>" +
          '<span class="rail-meta"><span class="rail-time">~' + lm.mins + ' min</span><span class="rail-badge-ok" style="display:none;">&bull; Check Passed</span></span>' +
        "</span>";
      rBtn.addEventListener("click", function () {
        if (shell.classList.contains("view-all")) {
          const targetEl = lessonEls[idx];
          if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          railBtns.forEach(function (b, bi) { b.classList.toggle("active", bi === idx); });
        } else {
          selectLesson(idx, true);
        }
      });
      railList.appendChild(rBtn);
      railBtns.push(rBtn);
      microBadges.push(rBtn.querySelector(".rail-badge-ok"));

      // Sync with existing checkbox
      const cb = findCheckbox(slide);
      if (cb) {
        cb.addEventListener("change", syncRailProgress);
      }
    });

    // Apply clean collapsible reference drawers inside lessons
    applyReferenceDrawers(modId, lessonEls);

    // Append Active 60-Second Micro-Check + Lesson Footer to each lesson
    lessonEls.forEach(function (slide, idx) {
      const lm = meta.lessons[idx] || { id: "lesson-" + (idx + 1) };
      const mcCard = buildMicroCheck(modId, lm.id, function (passed) {
        if (microBadges[idx]) {
          microBadges[idx].style.display = passed ? "inline" : "none";
        }
      });
      if (mcCard) slide.appendChild(mcCard);

      const footer = document.createElement("div");
      footer.className = "lesson-footer";

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "btn btn-outline btn-sm";
      prevBtn.textContent = "\u2190 Previous Lesson";
      prevBtn.disabled = idx === 0;
      prevBtn.addEventListener("click", function () { selectLesson(idx - 1, true); });

      const pracBtn = document.createElement("button");
      pracBtn.type = "button";
      pracBtn.className = "btn btn-outline btn-sm";
      pracBtn.textContent = "Practice This Skill \u2192";
      pracBtn.addEventListener("click", function () {
        jumpToPracticeTarget(lm.practiceTarget);
      });

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "btn btn-emerald btn-sm";
      nextBtn.textContent = idx < lessonEls.length - 1 ? "Mark Complete & Next \u2192" : "Mark Complete & Go to Practice \u2192";
      nextBtn.addEventListener("click", function () {
        const cb = findCheckbox(slide);
        if (cb && !cb.checked) {
          cb.checked = true;
          cb.dispatchEvent(new Event("change", { bubbles: true }));
        }
        syncRailProgress();
        if (idx < lessonEls.length - 1) {
          selectLesson(idx + 1, true);
        } else {
          jumpToPracticeTarget(lm.practiceTarget);
        }
      });

      footer.appendChild(prevBtn);
      footer.appendChild(pracBtn);
      footer.appendChild(nextBtn);
      slide.appendChild(footer);
    });

    // View All Toggle
    let viewAll = false;
    viewAllBtn.addEventListener("click", function () {
      viewAll = !viewAll;
      shell.classList.toggle("view-all", viewAll);
      viewAllBtn.textContent = viewAll ? "Focused Mode (1 Lesson)" : "View All Lessons";
      if (!viewAll) selectLesson(activeIdx, true);
    });

    // Expand / Collapse Reference Drawers Toggle
    let refsOpen = false;
    toggleRefBtn.addEventListener("click", function () {
      refsOpen = !refsOpen;
      stage.querySelectorAll("details.ref-drawer").forEach(function (d) {
        d.open = refsOpen;
      });
      toggleRefBtn.textContent = refsOpen ? "Collapse Reference Drawers" : "Expand Reference Drawers";
    });

    goPracticeBtn.addEventListener("click", function () {
      switchToMode("practice");
      global.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Initial selection (respect URL hash #lesson-N or #practice)
    const hash = String(global.location.hash || "").replace("#", "");
    let startIdx = 0;
    if (hash.indexOf("lesson-") === 0) {
      const found = meta.lessons.findIndex(function (l) { return l.id === hash; });
      if (found >= 0) startIdx = found;
    }
    selectLesson(startIdx, false);
    syncRailProgress();

    if (hash === "practice" || hash.indexOf("practice:") === 0) {
      switchToMode("practice");
    }
  }

  /* ========================================================================
     7. Focus Mode + Pre-Flight Weak-Spots + Practice Desk Grouping
     ======================================================================== */
  function initFocusMode(modId) {
    const modeMeta = document.querySelector(".mode-bar-inner .mode-meta");
    if (!modeMeta) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "focusModeToggle";
    btn.className = "focus-toggle-btn";
    btn.innerHTML = FOCUS_ICON_SVG + "<span>Focus Mode</span>";
    modeMeta.appendChild(btn);

    // Floating minimal bar when Focus Mode is active
    const floatBar = document.createElement("div");
    floatBar.id = "focusFloatBar";
    floatBar.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;font-size:0.82rem;font-weight:600;color:var(--ink);">' +
        '<span class="brand-pill">Focus Mode</span>' +
        '<span id="focusBarTitle">' + (MODULE_META[modId] ? MODULE_META[modId].label : "IELTS") + " Timed Workspace</span>" +
      "</div>" +
      '<div id="focusFloatActions" style="display:flex;align-items:center;gap:8px;">' +
        '<button type="button" class="btn btn-outline btn-sm" id="focusExitBtn">Exit Focus (Esc)</button>' +
      "</div>";
    document.body.insertBefore(floatBar, document.body.firstChild);

    const retCtx = global.IELTSCore && typeof global.IELTSCore.getReturnContext === "function"
      ? global.IELTSCore.getReturnContext()
      : null;
    if (retCtx) {
      const actionsBox = document.getElementById("focusFloatActions");
      const exitBtn = document.getElementById("focusExitBtn");
      if (actionsBox) {
        const backLink = document.createElement("a");
        backLink.id = "focusReturnBackBtn";
        backLink.className = "return-origin-btn";
        backLink.style.order = "0";
        backLink.href = retCtx.href;
        backLink.innerHTML =
          '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<line x1="19" y1="12" x2="5" y2="12"></line>' +
            '<polyline points="12 19 5 12 12 5"></polyline>' +
          '</svg>';
        const lbl = document.createElement("span");
        lbl.textContent = "Back to " + retCtx.label;
        backLink.appendChild(lbl);
        actionsBox.insertBefore(backLink, exitBtn || null);
      }
    }

    function setFocus(on) {
      document.body.classList.toggle("focus-mode", on);
      btn.classList.toggle("active", on);
      btn.innerHTML = FOCUS_ICON_SVG + "<span>" + (on ? "Exit Focus" : "Focus Mode") + "</span>";
      if (on && global.IELTSCore && global.IELTSCore.toast) {
        global.IELTSCore.toast("Focus Mode On — press Esc anytime to return.");
      }
    }

    btn.addEventListener("click", function () {
      setFocus(!document.body.classList.contains("focus-mode"));
    });

    document.getElementById("focusExitBtn").addEventListener("click", function () {
      setFocus(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("focus-mode")) {
        const modal = document.getElementById("ieltsZoomModal");
        if (modal && modal.classList.contains("open")) return;
        setFocus(false);
      }
    });
  }

  function initPreFlightGuardrail(modId) {
    const panel = document.getElementById("panel-practice");
    if (!panel) return;
    const activeSpots = loadWeakSpots().filter(function (w) {
      return w.module === modId && w.status !== "Mastered";
    });
    if (!activeSpots.length) return;

    const strip = document.createElement("details");
    strip.className = "preflight-strip";
    strip.open = true;

    const summary = document.createElement("summary");
    summary.innerHTML =
      '<span class="ref-drawer-left">' +
        '<span class="preflight-tag">Pre-Flight Guardrail</span>' +
        "<span>" + activeSpots.length + " Active Focus " + (activeSpots.length === 1 ? "Rule" : "Rules") + " Before Starting Timer</span>" +
      "</span>" +
      CHEVRON_SVG;

    const body = document.createElement("div");
    body.className = "preflight-items";
    activeSpots.forEach(function (w) {
      const pill = document.createElement("div");
      pill.className = "preflight-pill";
      pill.innerHTML =
        '<span class="preflight-tag">' + w.code + "</span>" +
        "<span>" + w.rule + "</span>";
      body.appendChild(pill);
    });

    strip.appendChild(summary);
    strip.appendChild(body);
    panel.insertBefore(strip, panel.firstChild);
  }

  function initPracticeGrouping(modId) {
    if (modId === "writing") {
      const taskSel = document.getElementById("taskSelector");
      const fullBar = document.getElementById("writingFullExamBar");
      if (!taskSel) return;

      const pills = Array.prototype.slice.call(taskSel.querySelectorAll(".task-pill[data-task]"));
      const wt1Count = pills.filter(function (p) { return (p.getAttribute("data-task") || "").indexOf("WT1-") === 0; }).length;
      const wt2Count = pills.filter(function (p) { return (p.getAttribute("data-task") || "").indexOf("WT2-") === 0; }).length;
      const bar = document.createElement("div");
      bar.className = "practice-group-bar";
      bar.innerHTML =
        '<div class="group-tabs" role="tablist" aria-label="Filter Writing practice sets">' +
          '<button type="button" class="group-tab active" data-group="all">All Tasks (' + pills.length + ')</button>' +
          '<button type="button" class="group-tab" data-group="exam">Linked 60-Min Full Exams (6)</button>' +
          '<button type="button" class="group-tab" data-group="wt1">Task 1 Visuals (' + wt1Count + ')</button>' +
          '<button type="button" class="group-tab" data-group="wt2">Task 2 Essays (' + wt2Count + ')</button>' +
        "</div>";

      const anchorBefore = fullBar || taskSel;
      anchorBefore.parentNode.insertBefore(bar, anchorBefore);
      const groupBtns = bar.querySelectorAll(".group-tab");

      function applyGroup(group) {
        groupBtns.forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-group") === group); });
        if (fullBar) {
          fullBar.style.display = (group === "exam" || group === "all") ? "" : "none";
        }
        let firstVisible = null;
        let activeStillVisible = false;
        pills.forEach(function (p) {
          const tid = p.getAttribute("data-task") || "";
          let show = true;
          if (group === "wt1") show = tid.indexOf("WT1-") === 0;
          else if (group === "wt2") show = tid.indexOf("WT2-") === 0;
          p.classList.toggle("studio-hidden", !show);
          if (show && !firstVisible) firstVisible = p;
          if (show && p.classList.contains("active")) activeStillVisible = true;
        });
        if (!activeStillVisible && firstVisible) {
          firstVisible.click();
        }
      }

      groupBtns.forEach(function (b) {
        b.addEventListener("click", function () {
          applyGroup(b.getAttribute("data-group"));
        });
      });

      // Respect deep-link ?task= parameter; otherwise default to high-weight Task 2 Essays
      var urlTask = "";
      try {
        urlTask = String(new URLSearchParams(global.location.search || "").get("task") || "").trim().toUpperCase();
      } catch (e) {}
      if (urlTask.indexOf("WT1-") === 0) applyGroup("wt1");
      else if (urlTask.indexOf("WT2-") === 0) applyGroup("wt2");
      else applyGroup("wt2");
      if (urlTask) {
        var matchedPill = taskSel.querySelector('.task-pill[data-task="' + urlTask + '"]');
        if (matchedPill) matchedPill.click();
      }
    } else if (modId === "reading") {
      const sw = document.getElementById("readingExamSwitcher");
      if (sw) sw.classList.add("exam-segmented-bar");
    } else if (modId === "listening") {
      const sw = document.getElementById("listeningExamSwitcher");
      if (sw) sw.classList.add("exam-segmented-bar");
    } else if (modId === "speaking") {
      const setSel = document.getElementById("setSelector");
      if (!setSel) return;
      const pills = Array.prototype.slice.call(setSel.querySelectorAll(".task-pill"));
      if (pills.length <= 3) return;

      const bar = document.createElement("div");
      bar.className = "practice-group-bar";
      bar.innerHTML =
        '<div class="group-tabs" role="tablist" aria-label="Filter Speaking mock sets">' +
          '<button type="button" class="group-tab active" data-group="all">All ' + pills.length + ' Full Mocks</button>' +
          '<button type="button" class="group-tab" data-group="core">Core Sets (Sets 1&ndash;3)</button>' +
          '<button type="button" class="group-tab" data-group="ext">Extended Linked Mocks (Sets 4&ndash;' + pills.length + ")</button>" +
        "</div>";
      setSel.parentNode.insertBefore(bar, setSel);

      const groupBtns = bar.querySelectorAll(".group-tab");
      groupBtns.forEach(function (b) {
        b.addEventListener("click", function () {
          const g = b.getAttribute("data-group");
          groupBtns.forEach(function (x) { x.classList.toggle("active", x === b); });
          let firstVis = null;
          let activeVis = false;
          pills.forEach(function (p, i) {
            const show = g === "all" || (g === "core" && i < 3) || (g === "ext" && i >= 3);
            p.classList.toggle("studio-hidden", !show);
            if (show && !firstVis) firstVis = p;
            if (show && p.classList.contains("active")) activeVis = true;
          });
          if (!activeVis && firstVis) firstVis.click();
        });
      });
    }
  }

  /* ========================================================================
     8. Hub Enhancements (Resume Banner + Active Weak-Spots Error Ledger)
     ======================================================================== */
  function initHub() {
    // 8a. Resume Banner
    const resumeMount = document.getElementById("hubResumeMount");
    if (resumeMount) {
      const last = readJSON(NAV_KEY, null);
      if (last && last.href && last.moduleLabel) {
        resumeMount.innerHTML =
          '<div class="resume-banner">' +
            '<div>' +
              '<div class="resume-label">Continue Where You Left Off</div>' +
              '<div class="resume-title">' + last.moduleLabel + " &mdash; " + (last.lessonTitle || "Lesson Studio") + "</div>" +
            "</div>" +
            '<div class="hub-card-actions">' +
              '<a class="btn btn-emerald btn-sm" href="' + last.href + '">Resume Lesson &rarr;</a>' +
              '<a class="btn btn-outline btn-sm" href="' + last.module + '.html#practice">Jump to Practice</a>' +
            "</div>" +
          "</div>";
      }
    }

    // 8b. Active Weak-Spots & Error Ledger
    const wsMount = document.getElementById("hubWeakSpotsMount");
    if (!wsMount) return;

    let filterMod = "all";

    function renderWeakSpots() {
      const list = loadWeakSpots();
      const filtered = list.filter(function (w) {
        return filterMod === "all" || w.module === filterMod;
      });
      const openCount = list.filter(function (w) { return w.status !== "Mastered"; }).length;

      let rowsHtml = "";
      if (!filtered.length) {
        rowsHtml = '<div style="padding:12px 0;font-size:0.84rem;color:var(--ink-muted);">Auto-populated after your first graded Reading, Listening, Writing, or Speaking task. Click <strong>Load Common Band 6.5&rarr;7.5 Watch-Outs</strong> to preload 6 high-impact checklist rules.</div>';
      } else {
        filtered.forEach(function (w) {
          const modName = (MODULE_META[w.module] && MODULE_META[w.module].label) || w.module;
          rowsHtml +=
            '<div class="ws-row">' +
              '<div class="ws-tag-col">' +
                '<span class="ws-code">' + w.code + "</span>" +
                '<span class="ws-mod">' + modName + (w.count ? " &bull; " + w.count + "x" : "") + "</span>" +
              "</div>" +
              '<div class="ws-rule">' + w.rule + "</div>" +
              '<div class="ws-actions">' +
                '<button type="button" class="ws-status-btn" data-ws-toggle="' + w.id + '" data-status="' + w.status + '" title="Click to cycle status">' + w.status + "</button>" +
                '<a class="btn btn-outline btn-sm" href="' + (w.lessonHref || (w.module + ".html")) + '">Review &rarr;</a>' +
              "</div>" +
            "</div>";
        });
      }

      wsMount.innerHTML =
        '<div class="weakspot-board">' +
          '<div class="ws-toolbar">' +
            '<div class="group-tabs" role="tablist" aria-label="Filter weak spots">' +
              '<button type="button" class="group-tab' + (filterMod === "all" ? " active" : "") + '" data-ws-mod="all">All (' + openCount + ' Active)</button>' +
              '<button type="button" class="group-tab' + (filterMod === "writing" ? " active" : "") + '" data-ws-mod="writing">Writing</button>' +
              '<button type="button" class="group-tab' + (filterMod === "speaking" ? " active" : "") + '" data-ws-mod="speaking">Speaking</button>' +
              '<button type="button" class="group-tab' + (filterMod === "reading" ? " active" : "") + '" data-ws-mod="reading">Reading</button>' +
              '<button type="button" class="group-tab' + (filterMod === "listening" ? " active" : "") + '" data-ws-mod="listening">Listening</button>' +
            "</div>" +
            '<button type="button" class="btn btn-outline btn-sm" id="wsResetBtn">Load Common Band 6.5&rarr;7.5 Watch-Outs</button>' +
          "</div>" +
          '<div id="wsListWrap">' + rowsHtml + "</div>" +
          '<details class="ws-add-drawer">' +
            '<summary>+ Add custom weak-spot rule</summary>' +
            '<form class="ws-add-form" id="wsAddForm">' +
              '<select id="wsNewMod" aria-label="Module">' +
                '<option value="writing">Writing</option>' +
                '<option value="speaking">Speaking</option>' +
                '<option value="reading">Reading</option>' +
                '<option value="listening">Listening</option>' +
              "</select>" +
              '<input type="text" id="wsNewCode" placeholder="Tag (e.g. RDG-FNG)" maxlength="18" required />' +
              '<input type="text" id="wsNewRule" placeholder="Exact fix rule to remember before practice..." required />' +
              '<button type="submit" class="btn btn-emerald btn-sm">Add Rule</button>' +
            "</form>" +
          "</details>" +
        "</div>";

      wsMount.querySelectorAll("[data-ws-mod]").forEach(function (b) {
        b.addEventListener("click", function () {
          filterMod = b.getAttribute("data-ws-mod");
          renderWeakSpots();
        });
      });

      wsMount.querySelectorAll("[data-ws-toggle]").forEach(function (b) {
        b.addEventListener("click", function () {
          const id = b.getAttribute("data-ws-toggle");
          const cycle = { Open: "Monitoring", Monitoring: "Mastered", Mastered: "Open" };
          const updated = loadWeakSpots().map(function (item) {
            if (item.id === id) {
              return Object.assign({}, item, { status: cycle[item.status] || "Open" });
            }
            return item;
          });
          saveWeakSpots(updated);
          renderWeakSpots();
        });
      });

      const resetBtn = document.getElementById("wsResetBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          saveWeakSpots(commonWatchouts());
          filterMod = "all";
          renderWeakSpots();
          if (global.IELTSCore && global.IELTSCore.toast) {
            global.IELTSCore.toast("Loaded 6 common Band 6.5→7.5 watch-outs.");
          }
        });
      }

      const addForm = document.getElementById("wsAddForm");
      if (addForm) {
        addForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const mod = document.getElementById("wsNewMod").value;
          const code = document.getElementById("wsNewCode").value.trim().toUpperCase();
          const rule = document.getElementById("wsNewRule").value.trim();
          if (!code || !rule) return;
          const cur = loadWeakSpots();
          cur.unshift({
            id: "ws_" + Date.now(),
            code: code,
            module: mod,
            status: "Open",
            count: 1,
            rule: rule,
            lessonHref: mod + ".html#lesson-1"
          });
          saveWeakSpots(cur);
          renderWeakSpots();
        });
      }
    }

    renderWeakSpots();
    global.addEventListener("ielts-weakspots-updated", renderWeakSpots);
  }

  /* ========================================================================
     9. Bootstrap
     ======================================================================== */
  function boot() {
    const page = detectPage();
    if (page === "index") {
      initHub();
    } else {
      initLessonStudio(page);
      initFocusMode(page);
      initPreFlightGuardrail(page);
      initPracticeGrouping(page);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  global.IELTSStudio = {
    detectPage: detectPage,
    loadWeakSpots: loadWeakSpots,
    saveWeakSpots: saveWeakSpots,
    switchToMode: switchToMode,
    jumpToPracticeTarget: jumpToPracticeTarget
  };
})(window);
