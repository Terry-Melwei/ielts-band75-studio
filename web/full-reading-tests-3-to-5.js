/* ==========================================================================
   IELTS Academic Reading — Full Exams 3, 4 & 5 (Exam-Calibrated Full Mocks)
   9 Full-Length Academic Passages · 120 Consecutive Questions (40 per Exam)
   Mounted via window.mountReadingFullExam (reading-exam-engine.js)
   ========================================================================== */
(function () {
  "use strict";

  /* ========================================================================
     FULL EXAM 3 (Q1–40)
     ======================================================================== */
  var EXAM_3 = {
    examNum: 3,
    mountId: "pane-reading-t3",
    prefix: "rt3",
    clockTaskId: "reading-t3-clock",
    bannerTitle: "Exam-Calibrated Full Mock 3",
    passages: [
      /* EXAM 3 — PASSAGE 1 (Q1–13) */
      {
        id: "rt3p1",
        taskId: "reading-t3-p1",
        shortTab: "Passage 1 • Wind-Assisted Shipping (Q1–13)",
        title: "The Revival of Wind-Assisted Commercial Shipping",
        subtitle: "Full Exam 3 • Reading Passage 1 • Questions 1–13 • Recommended Split: 20 min",
        totalQuestions: 13,
        paragraphs: [
          {
            label: "A",
            text: "Modern global trade depends heavily on merchant vessels that burn thick bunker oil across ocean corridors, accounting for roughly three per cent of worldwide greenhouse gas emissions. As international maritime regulators tighten carbon-intensity targets for 2030 and 2050, naval architects have turned back to the oldest propulsion source in maritime history: the wind. Unlike nineteenth-century clipper ships that required dozens of deckhands to climb icy rigging, contemporary wind-assisted cargo carriers deploy automated, computer-guided wings and rotating cylinders that supplement diesel engines without slowing commercial schedules."
          },
          {
            label: "B",
            text: "One of the most widely adopted technologies is the Flettner rotor, named after German engineer Anton Flettner, who first tested spinning vertical cylinders on a schooner in 1924. When an electric motor spins a tall composite cylinder on a ship's deck, crosswinds passing across the rotating surface create a pressure differential known as the Magnus effect, generating forward thrust perpendicular to the airflow. Although Flettner's original vessels crossed the Atlantic reliably, cheap petroleum during the mid-twentieth century made wind rotors commercially unattractive for decades."
          },
          {
            label: "C",
            text: "Recent fuel-price volatility and carbon levies in European ports have completely altered that economic equation. Retrofitting four collapsible rotor sails onto a bulk grain carrier typically trims annual fuel consumption by between eight and fifteen per cent on windy North Atlantic and North Pacific routes. Because the cylinders fold flat onto the deck when approaching low bridges or container cranes, port stevedores can load and unload cargo holds without modifying existing harbour infrastructure."
          },
          {
            label: "D",
            text: "Alongside spinning rotors, several European and Japanese shipbuilders are testing rigid wing sails fabricated from lightweight fibreglass and carbon composite. Shaped like upright aircraft wings, these tall panels swivel automatically to capture optimal wind angles as the ship changes course. On a trial voyage between Brazil and Singapore in 2023, the cargo vessel Pyxis Ocean demonstrated that two thirty-seven-metre wing sails saved an average of three tonnes of marine fuel every single day, cutting carbon output substantially across open water."
          },
          {
            label: "E",
            text: "Operating wind-assisted ships efficiently also demands a subtle shift in maritime navigation. Traditional captains plot the shortest geometric line between departure and destination ports, adjusting only to dodge severe storms. By contrast, weather-routing software developed by marine meteorologists calculates curved trajectories that intentionally steer into steady trade winds, adding a few hours of distance while reducing engine power requirements by up to twenty per cent. Masters must therefore balance arrival deadlines against fluctuating wind forecasts."
          },
          {
            label: "F",
            text: "Despite encouraging sea trials, industry analysts caution that wind propulsion cannot decarbonise deep-sea shipping single-handedly. Container vessels stacked high with metal boxes leave very little unobstructed deck space for tall sails, making retrofits far easier on oil tankers and dry bulk carriers than on mega-container ships. Moreover, calm equatorial belts such as the doldrums still force crews to rely completely on auxiliary engines. Consequently, maritime economists view wind assistance not as a standalone replacement for zero-carbon fuels like green methanol or ammonia, but as an immediate efficiency multiplier that lowers the volume of expensive alternative fuel a fleet must purchase."
          }
        ],
        groups: [
          {
            heading: "Questions 1–7: Notes Completion",
            instruction: "Complete the notes below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            kind: "text",
            questions: [
              { num: 1, prompt: "Commercial cargo ships currently burn heavy ______ across global sea routes.", ans: ["bunker oil"], maxWords: 2, para: "A", trap: "RDG-FORM", quote: "merchant vessels that burn thick bunker oil across ocean corridors", note: "Exact two-word noun phrase 'bunker oil' from Paragraph A." },
              { num: 2, prompt: "Spinning cylinders on Flettner rotor vessels harness a pressure difference called the ______.", ans: ["Magnus effect"], maxWords: 2, para: "B", trap: "RDG-FORM", quote: "create a pressure differential known as the Magnus effect", note: "Exact phrase 'Magnus effect' from Paragraph B." },
              { num: 3, prompt: "In the mid-twentieth century, widespread access to cheap ______ discouraged investment in wind rotors.", ans: ["petroleum"], maxWords: 2, para: "B", trap: "RDG-FORM", quote: "cheap petroleum during the mid-twentieth century made wind rotors commercially unattractive", note: "Exact word 'petroleum' follows 'cheap' in Paragraph B." },
              { num: 4, prompt: "Collapsible rotor sails fold flat so dock workers do not need to alter existing ______.", ans: ["harbour infrastructure", "infrastructure"], maxWords: 2, para: "C", trap: "RDG-FORM", quote: "load and unload cargo holds without modifying existing harbour infrastructure", note: "Exact two-word phrase 'harbour infrastructure' from Paragraph C." },
              { num: 5, prompt: "Rigid wing sails are built from carbon composite and lightweight ______.", ans: ["fibreglass"], maxWords: 2, para: "D", trap: "RDG-FORM", quote: "rigid wing sails fabricated from lightweight fibreglass and carbon composite", note: "Exact single word 'fibreglass' from Paragraph D." },
              { num: 6, prompt: "Modern navigation software plans curved routes that deliberately seek out steady ______.", ans: ["trade winds"], maxWords: 2, para: "E", trap: "RDG-FORM", quote: "calculates curved trajectories that intentionally steer into steady trade winds", note: "Exact plural phrase 'trade winds' from Paragraph E." },
              { num: 7, prompt: "In calm equatorial zones known as the ______, vessels must run solely on auxiliary engines.", ans: ["doldrums"], maxWords: 2, para: "F", trap: "RDG-FORM", quote: "calm equatorial belts such as the doldrums still force crews to rely completely on auxiliary engines", note: "Exact plural noun 'doldrums' from Paragraph F." }
            ]
          },
          {
            heading: "Questions 8–13: TRUE / FALSE / NOT GIVEN",
            instruction: "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.",
            kind: "radio",
            choices: ["TRUE", "FALSE", "NOT GIVEN"],
            questions: [
              { num: 8, prompt: "Modern wind-assisted merchant vessels require large deck crews to climb rigging manually.", ans: ["FALSE"], para: "A", trap: "RDG-FNG", quote: "Unlike nineteenth-century clipper ships that required dozens of deckhands to climb icy rigging, contemporary wind-assisted cargo carriers deploy automated, computer-guided wings", note: "Direct contrast with 19th-century clippers -> FALSE." },
              { num: 9, prompt: "Anton Flettner's 1924 rotor ship failed to complete an Atlantic crossing.", ans: ["FALSE"], para: "B", trap: "RDG-FNG", quote: "Although Flettner's original vessels crossed the Atlantic reliably", note: "Explicitly contradicts 'failed to complete' -> FALSE." },
              { num: 10, prompt: "Pyxis Ocean was the first Japanese-built vessel to sail between Brazil and Singapore.", ans: ["NOT GIVEN"], para: "D", trap: "RDG-FNG", quote: "On a trial voyage between Brazil and Singapore in 2023, the cargo vessel Pyxis Ocean demonstrated that two thirty-seven-metre wing sails saved an average of three tonnes", note: "Passage never states Pyxis Ocean was Japanese-built or the first on that route -> NOT GIVEN." },
              { num: 11, prompt: "Weather-routing software sometimes chooses a slightly longer path in order to save fuel.", ans: ["TRUE"], para: "E", trap: "RDG-SYN", quote: "calculates curved trajectories that intentionally steer into steady trade winds, adding a few hours of distance while reducing engine power requirements", note: "Matches 'curved trajectories... adding a few hours of distance' -> TRUE." },
              { num: 12, prompt: "Installing tall wind sails is easier on dry bulk carriers than on mega-container ships.", ans: ["TRUE"], para: "F", trap: "RDG-SYN", quote: "making retrofits far easier on oil tankers and dry bulk carriers than on mega-container ships", note: "Direct match with Paragraph F -> TRUE." },
              { num: 13, prompt: "Maritime economists expect wind power to remove the need for green methanol and ammonia completely.", ans: ["FALSE"], para: "F", trap: "RDG-FNG", quote: "maritime economists view wind assistance not as a standalone replacement for zero-carbon fuels like green methanol or ammonia", note: "Direct contradiction ('not as a standalone replacement') -> FALSE." }
            ]
          }
        ]
      },

      /* EXAM 3 — PASSAGE 2 (Q14–26) */
      {
        id: "rt3p2",
        taskId: "reading-t3-p2",
        shortTab: "Passage 2 • Mycorrhizal Networks (Q14–26)",
        title: "Mycorrhizal Networks and Underground Forest Trade",
        subtitle: "Full Exam 3 • Reading Passage 2 • Questions 14–26 • Recommended Split: 20 min",
        totalQuestions: 13,
        headingsList: [
          { key: "i", text: "How fungi and tree roots exchange vital chemical resources" },
          { key: "ii", text: "Why clear-cutting practices are being redesigned around veteran trees" },
          { key: "iii", text: "Early isotope experiments proving carbon moves between neighbouring trees" },
          { key: "iv", text: "Scientific pushback against overly sentimental forest metaphors" },
          { key: "v", text: "Why tropical rainforests lack underground fungal partnerships" },
          { key: "vi", text: "The biological bargaining tactics fungi use to maximise their carbon income" },
          { key: "vii", text: "Using soil DNA sequencing to map hidden subterranean webs" },
          { key: "viii", text: "How drought destroys surface moss before affecting deep roots" }
        ],
        featuresTitle: "List of Researchers (A–D)",
        featuresList: [
          { key: "A", text: "Prof. Suzanne Simard (University of British Columbia)" },
          { key: "B", text: "Prof. Toby Kiers (Vrije Universiteit Amsterdam)" },
          { key: "C", text: "Dr. Justine Karst (University of Alberta)" },
          { key: "D", text: "Dr. Henrik Lindberg (Swedish Forest Research Institute)" }
        ],
        paragraphs: [
          {
            label: "A",
            text: "Beneath the leaf litter of almost every temperate and boreal forest lies a dense microscopic labyrinth of fungal filaments known as hyphae. Rather than merely decomposing dead wood, mycorrhizal fungi wrap tightly around—or penetrate directly into—the fine root tips of living trees, forming an ancient symbiotic partnership dating back over four hundred million years. Because trees can synthesise sugars through photosynthesis but struggle to mine immobile phosphorus and nitrogen from rocky soil, they channel up to thirty per cent of their fixed carbon downward to their fungal partners. In return, hair-thin fungal threads explore soil pores far too narrow for tree roots, pumping mineral nutrients and water back upward into the canopy."
          },
          {
            label: "B",
            text: "For most of the twentieth century, foresters assumed each tree competed strictly as a solitary organism against its neighbours. That view began to shift in 1997 when Prof. Suzanne Simard at the University of British Columbia conducted field experiments using harmless radioactive carbon isotopes inside mixed stands of paper birch and Douglas fir. By sealing individual saplings in plastic bags filled with tagged carbon dioxide, Prof. Simard tracked labelled sugars travelling down birch roots, through shared mycorrhizal fungi, and into shaded Douglas fir seedlings nearby—especially during summer months when the firs lacked sufficient sunlight."
          },
          {
            label: "C",
            text: "Popular media quickly dubbed these subterranean links the 'Wood Wide Web', portraying forests as altruistic communities where wise mother trees deliberately nurture struggling offspring. Evolutionary biologists, however, urge far greater caution about attributing human motives to fungal threads. Prof. Toby Kiers at Vrije Universiteit Amsterdam uses fluorescent quantum dots to watch nutrient flows inside living fungal networks in real time. Her laboratory measurements show that fungi behave less like charitable postal workers and more like shrewd market brokers: they hoard phosphorus in regions of scarcity and preferentially deliver minerals to whichever host root offers the highest carbon payout in return."
          },
          {
            label: "D",
            text: "Even the scale of tree-to-tree resource sharing in natural forests has recently come under rigorous scrutiny. Dr. Justine Karst at the University of Alberta led a meta-analysis reviewing twenty-six field studies of common mycorrhizal networks. Dr. Karst and her co-authors concluded that while carbon clearly crosses between roots via fungi, hard field evidence showing that such transfers actually improve seedling survival rates in wild forests remains surprisingly sparse. In many cases, fungal connections can even harm young saplings by transmitting growth-inhibiting chemicals or pathogens from older neighbouring trees."
          },
          {
            label: "E",
            text: "Settling these debates now relies on rapid advances in environmental DNA metabarcoding. Rather than digging up entire root systems, soil ecologists extract trace genetic fragments from teaspoon-sized soil cores to identify hundreds of coexisting fungal species in a single afternoon. Such genetic mapping reveals that a single mature pine tree can simultaneously partner with dozens of distinct fungal lineages, each specialised for different seasonal temperatures, soil acidity levels, or mineral depths."
          },
          {
            label: "F",
            text: "Whatever the exact balance between cooperation and self-interest underground, the ecological findings are already reshaping commercial forestry. Traditional clear-cutting strips every tree from a slope and churns the forest floor with heavy machinery, severing mycorrhizal webs and slowing regrowth for decades. Dr. Henrik Lindberg at the Swedish Forest Research Institute demonstrated that retaining clusters of mature seed trees—known as retention forestry—preserves living fungal reservoirs in the soil, allowing newly planted conifer saplings to establish deeper root systems and resist summer drought far more effectively."
          }
        ],
        groups: [
          {
            heading: "Questions 14–19: Matching Headings",
            instruction: "Choose the correct heading (i–viii) for each paragraph A–F.",
            kind: "select-headings",
            questions: [
              { num: 14, prompt: "Paragraph A", ans: ["i"], para: "A", trap: "RDG-KW", quote: "channel up to thirty per cent of their fixed carbon downward to their fungal partners. In return, hair-thin fungal threads explore soil pores... pumping mineral nutrients and water back upward", note: "Explains the core mutual exchange of carbon vs. minerals/water -> i." },
              { num: 15, prompt: "Paragraph B", ans: ["iii"], para: "B", trap: "RDG-KW", quote: "conducted field experiments using harmless radioactive carbon isotopes... tracked labelled sugars travelling down birch roots, through shared mycorrhizal fungi, and into shaded Douglas fir seedlings", note: "Describes the 1997 isotope experiment proving carbon moves between trees -> iii." },
              { num: 16, prompt: "Paragraph C", ans: ["vi"], para: "C", trap: "RDG-KW", quote: "fungi behave less like charitable postal workers and more like shrewd market brokers: they hoard phosphorus in regions of scarcity and preferentially deliver minerals to whichever host root offers the highest carbon payout", note: "Focuses on fungi's market-broker bargaining tactics for carbon -> vi." },
              { num: 17, prompt: "Paragraph D", ans: ["iv"], para: "D", trap: "RDG-KW", quote: "Even the scale of tree-to-tree resource sharing in natural forests has recently come under rigorous scrutiny... hard field evidence showing that such transfers actually improve seedling survival rates in wild forests remains surprisingly sparse", note: "Scientific pushback scrutinising overly optimistic sharing claims -> iv." },
              { num: 18, prompt: "Paragraph E", ans: ["vii"], para: "E", trap: "RDG-KW", quote: "relies on rapid advances in environmental DNA metabarcoding... extract trace genetic fragments from teaspoon-sized soil cores to identify hundreds of coexisting fungal species", note: "Describes using soil DNA sequencing to map subterranean webs -> vii." },
              { num: 19, prompt: "Paragraph F", ans: ["ii"], para: "F", trap: "RDG-KW", quote: "Traditional clear-cutting strips every tree... retaining clusters of mature seed trees—known as retention forestry—preserves living fungal reservoirs", note: "Shows how clear-cutting is being redesigned around veteran retention trees -> ii." }
            ]
          },
          {
            heading: "Questions 20–23: Matching Researchers",
            instruction: "Match each finding (Questions 20–23) with the correct researcher (A–D).",
            kind: "select-features",
            questions: [
              { num: 20, prompt: "Fungi strategically withhold scarce minerals until host roots supply better sugar returns.", ans: ["B"], para: "C", trap: "RDG-SYN", quote: "Prof. Toby Kiers at Vrije Universiteit Amsterdam... hoard phosphorus in regions of scarcity and preferentially deliver minerals to whichever host root offers the highest carbon payout", note: "Matches Prof. Toby Kiers -> B." },
              { num: 21, prompt: "Leaving groups of older trees standing during logging helps young conifers survive dry summers.", ans: ["D"], para: "F", trap: "RDG-SYN", quote: "Dr. Henrik Lindberg at the Swedish Forest Research Institute demonstrated that retaining clusters of mature seed trees... resist summer drought far more effectively", note: "Matches Dr. Henrik Lindberg -> D." },
              { num: 22, prompt: "Labelled carbon moved from birch trees into shaded fir saplings through shared fungi.", ans: ["A"], para: "B", trap: "RDG-SYN", quote: "Prof. Simard tracked labelled sugars travelling down birch roots, through shared mycorrhizal fungi, and into shaded Douglas fir seedlings", note: "Matches Prof. Suzanne Simard -> A." },
              { num: 23, prompt: "Published wild-forest proof that fungal transfers actually boost sapling survival is still limited.", ans: ["C"], para: "D", trap: "RDG-SYN", quote: "Dr. Karst and her co-authors concluded that while carbon clearly crosses between roots via fungi, hard field evidence showing that such transfers actually improve seedling survival rates in wild forests remains surprisingly sparse", note: "Matches Dr. Justine Karst -> C." }
            ]
          },
          {
            heading: "Questions 24–26: Summary Completion",
            instruction: "Complete the summary below. Choose ONE WORD ONLY from Paragraph A, D, or E for each answer.",
            kind: "text",
            questions: [
              { num: 24, prompt: "Forest floors contain dense underground webs of microscopic fungal filaments called ______.", ans: ["hyphae"], maxWords: 1, para: "A", trap: "RDG-FORM", quote: "a dense microscopic labyrinth of fungal filaments known as hyphae", note: "Exact single word 'hyphae' from Paragraph A." },
              { num: 25, prompt: "Shared fungal links can sometimes hurt young trees by passing along harmful chemicals or ______ from older trees.", ans: ["pathogens"], maxWords: 1, para: "D", trap: "RDG-FORM", quote: "transmitting growth-inhibiting chemicals or pathogens from older neighbouring trees", note: "Exact plural noun 'pathogens' from Paragraph D." },
              { num: 26, prompt: "DNA sampling shows one mature pine can partner with dozens of fungal lineages adapted to different soil ______ levels.", ans: ["acidity"], maxWords: 1, para: "E", trap: "RDG-FORM", quote: "specialised for different seasonal temperatures, soil acidity levels, or mineral depths", note: "Exact single word 'acidity' from Paragraph E." }
            ]
          }
        ]
      },

      /* EXAM 3 — PASSAGE 3 (Q27–40) */
      {
        id: "rt3p3",
        taskId: "reading-t3-p3",
        shortTab: "Passage 3 • Architectural Acoustics (Q27–40)",
        title: "How Architectural Acoustics Shapes Collective Memory",
        subtitle: "Full Exam 3 • Reading Passage 3 • Questions 27–40 • Recommended Split: 20 min",
        totalQuestions: 14,
        endingsList: [
          { key: "A", text: "eliminated the need for stone masonry in twentieth-century concert halls." },
          { key: "B", text: "could project unamplified speech clearly to thousands of open-air spectators." },
          { key: "C", text: "turns rapid speech into an unintelligible blur while amplifying sustained choral notes." },
          { key: "D", text: "proves that medieval builders ignored visual proportion completely." },
          { key: "E", text: "enables historians to hear extinct acoustic spaces through virtual sound modelling." },
          { key: "F", text: "often causes fatigue and lowers comprehension when hard surfaces dominate classrooms." },
          { key: "G", text: "demonstrates that sound is usually treated as an afterthought compared with visual form." }
        ],
        paragraphs: [
          {
            label: "A",
            text: "When architectural historians photograph a Gothic cathedral, a Roman amphitheatre, or a minimalist glass atrium, they naturally preserve its visual geometry while leaving its most intimate sensory dimension completely silent. Yet human beings experience buildings with their ears just as continuously as with their eyes. Long before microphones and digital speakers existed, the height of a vault, the curvature of stone seating, and the porosity of plaster dictated what communities could hear, sing, or debate together—quietly shaping ritual, politics, and collective memory."
          },
          {
            label: "B",
            text: "Nowhere is this acoustic engineering more astonishing than in the ancient Greek theatre of Epidaurus, constructed in the fourth century BCE. Even today, an actor speaking in a conversational voice at the centre of its circular orchestra can be heard distinctly in the highest stone row, sixty metres away and fourteen thousand seats up the hillside. Physicists at Eindhoven University of Technology discovered that the stepped limestone benches act as a natural acoustic filter: their corrugated rows suppress low-frequency background murmur—such as rustling wind and crowd chatter—while reflecting high-frequency vocal consonants cleanly toward distant listeners."
          },
          {
            label: "C",
            text: "Medieval European cathedrals achieved the opposite acoustic effect, whether through deliberate craft or structural necessity. Soaring stone vaults and vast uncurtained interiors produce reverberation times lasting six to ten seconds, meaning every spoken syllable lingers long after the next one begins. While prolonged reverberation muddles fast-paced political debate, it blends slow, resonant Gregorian chant into a seamless, enveloping shimmer that seems to emanate from the walls themselves. Composers of sacred polyphony actually adjusted their tempos and chord spacings to match the exact decay time of their home nave."
          },
          {
            label: "D",
            text: "With the arrival of industrial steel, plate glass, and exposed concrete in twentieth-century modernism, visual transparency triumphed over acoustic comfort. Open-plan offices, bustling hospital wards, and sleek university lecture halls frequently suffer from harsh echo and overlapping chatter because smooth hard surfaces bounce sound waves endlessly without absorbing them. Cognitive psychologists studying school classrooms report that excessive background reverberation forces pupils to expend extra working memory merely decoding consonants, disproportionately disadvantaging younger children and second-language learners."
          },
          {
            label: "E",
            text: "Because demolished or altered monuments can never be visited physically, a new discipline called archaeoacoustics uses laser scanning and impulse-response computer modelling to reconstruct vanished soundscapes. By feeding exact room dimensions and historical material absorption coefficients—such as woven tapestries, timber pews, and packed human crowds—into digital acoustic engines, researchers at the University of York can play modern recordings through a virtual simulation of sixteenth-century St Paul's Cathedral. Listeners suddenly grasp why Renaissance sermons were delivered slowly and dramatically rather than in conversational cadences."
          },
          {
            label: "F",
            text: "Despite these insights, acoustic design still receives a fraction of the prestige and budget devoted to striking architectural silhouettes. Contemporary cities spend billions celebrating signature glass facades while routinely neglecting the everyday sonic environment inside public transit hubs, libraries, and civic squares. Integrating perforated timber baffles, acoustic plaster, and sound-softening courtyards early in the blueprint phase costs far less than retrofitting noisy halls afterwards. Designing buildings that respect the human ear, acoustic architects argue, is not a niche luxury reserved for symphony halls, but a cornerstone of dignified public life."
          }
        ],
        groups: [
          {
            heading: "Questions 27–31: YES / NO / NOT GIVEN",
            instruction: "Do the following statements agree with the views or claims of the writer in Reading Passage 3? Choose YES, NO, or NOT GIVEN.",
            kind: "radio",
            choices: ["YES", "NO", "NOT GIVEN"],
            questions: [
              { num: 27, prompt: "Traditional architectural photography tends to overlook how a building sounds.", ans: ["YES"], para: "A", trap: "RDG-SYN", quote: "preserve its visual geometry while leaving its most intimate sensory dimension completely silent", note: "Matches Paragraph A cleanly -> YES." },
              { num: 28, prompt: "Ancient Greek builders at Epidaurus left detailed written textbooks explaining how limestone steps filter low frequencies.", ans: ["NOT GIVEN"], para: "B", trap: "RDG-FNG", quote: "Physicists at Eindhoven University of Technology discovered that the stepped limestone benches act as a natural acoustic filter", note: "Passage never mentions whether ancient Greek builders wrote textbooks explaining this -> NOT GIVEN." },
              { num: 29, prompt: "Long reverberation times in medieval cathedrals made rapid spoken debate easier to follow.", ans: ["NO"], para: "C", trap: "RDG-FNG", quote: "While prolonged reverberation muddles fast-paced political debate", note: "Direct contradiction ('muddles' vs. 'easier to follow') -> NO." },
              { num: 30, prompt: "Adding sound-absorbing features during initial design is cheaper than fixing noisy buildings after completion.", ans: ["YES"], para: "F", trap: "RDG-SYN", quote: "Integrating perforated timber baffles, acoustic plaster, and sound-softening courtyards early in the blueprint phase costs far less than retrofitting noisy halls afterwards", note: "Direct agreement -> YES." },
              { num: 31, prompt: "Careful acoustic planning should be reserved mainly for major symphony concert halls.", ans: ["NO"], para: "F", trap: "RDG-FNG", quote: "is not a niche luxury reserved for symphony halls, but a cornerstone of dignified public life", note: "Direct contradiction -> NO." }
            ]
          },
          {
            heading: "Questions 32–35: Multiple Choice",
            instruction: "Choose the correct letter, A, B, C, or D.",
            kind: "mcq",
            questions: [
              {
                num: 32,
                prompt: "How do the stone seating rows at Epidaurus help distant audiences hear actors clearly?",
                ans: ["B"],
                para: "B",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "They amplify wind and crowd noise to balance the stage volume." },
                  { k: "B", text: "They dampen low-frequency background noise while reflecting clear speech frequencies." },
                  { k: "C", text: "They funnel sound through hidden bronze pipes beneath the orchestra." },
                  { k: "D", text: "They absorb high-frequency vocal consonants before they can echo." }
                ],
                quote: "suppress low-frequency background murmur—such as rustling wind and crowd chatter—while reflecting high-frequency vocal consonants cleanly toward distant listeners",
                note: "Matches Option B directly."
              },
              {
                num: 33,
                prompt: "What does Paragraph C note about composers of medieval sacred music?",
                ans: ["C"],
                para: "C",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "They tried to hang heavy curtains to eliminate cathedral echo." },
                  { k: "B", text: "They preferred small wooden chapels over stone vaults." },
                  { k: "C", text: "They tailored musical speed and harmonies to fit the acoustics of their specific church." },
                  { k: "D", text: "They abandoned choral singing whenever reverberation exceeded six seconds." }
                ],
                quote: "Composers of sacred polyphony actually adjusted their tempos and chord spacings to match the exact decay time of their home nave",
                note: "Matches Option C directly."
              },
              {
                num: 34,
                prompt: "According to Paragraph D, who is especially harmed by echoing modern classrooms?",
                ans: ["D"],
                para: "D",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "Experienced university lecturers speaking through microphones" },
                  { k: "B", text: "Architects working in open-plan design studios" },
                  { k: "C", text: "Older teenagers studying silent mathematics" },
                  { k: "D", text: "Younger pupils and students learning in a second language" }
                ],
                quote: "disproportionately disadvantaging younger children and second-language learners",
                note: "Matches Option D verbatim."
              },
              {
                num: 35,
                prompt: "Why do University of York researchers include tapestries and packed crowds in their virtual cathedral model?",
                ans: ["A"],
                para: "E",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "Because historical materials and people affected how sound was absorbed in the space." },
                  { k: "B", text: "Because laser scanners cannot measure bare stone walls accurately." },
                  { k: "C", text: "Because Renaissance choirs only sang when churches were completely empty." },
                  { k: "D", text: "Because modern recordings contain too much artificial reverb." }
                ],
                quote: "feeding exact room dimensions and historical material absorption coefficients—such as woven tapestries, timber pews, and packed human crowds—into digital acoustic engines",
                note: "Matches Option A cleanly."
              }
            ]
          },
          {
            heading: "Questions 36–40: Matching Sentence Endings",
            instruction: "Complete each sentence with the correct ending, A–G, from the box above.",
            kind: "select-endings",
            questions: [
              { num: 36, prompt: "The stepped limestone geometry of Epidaurus", ans: ["B"], para: "B", trap: "RDG-SYN", quote: "an actor speaking in a conversational voice... can be heard distinctly in the highest stone row, sixty metres away and fourteen thousand seats up", note: "Matches ending B." },
              { num: 37, prompt: "A six-to-ten-second stone cathedral reverberation time", ans: ["C"], para: "C", trap: "RDG-SYN", quote: "muddles fast-paced political debate, it blends slow, resonant Gregorian chant into a seamless, enveloping shimmer", note: "Matches ending C." },
              { num: 38, prompt: "Excessive echo caused by bare glass and concrete interiors", ans: ["F"], para: "D", trap: "RDG-SYN", quote: "excessive background reverberation forces pupils to expend extra working memory merely decoding consonants", note: "Matches ending F." },
              { num: 39, prompt: "Combining laser scanning with historical absorption data", ans: ["E"], para: "E", trap: "RDG-SYN", quote: "uses laser scanning and impulse-response computer modelling to reconstruct vanished soundscapes", note: "Matches ending E." },
              { num: 40, prompt: "The heavy public funding poured into eye-catching glass facades", ans: ["G"], para: "F", trap: "RDG-SYN", quote: "acoustic design still receives a fraction of the prestige and budget devoted to striking architectural silhouettes", note: "Matches ending G." }
            ]
          }
        ]
      }
    ]
  };

  /* ========================================================================
     FULL EXAM 4 (Q1–40)
     ======================================================================== */
  var EXAM_4 = {
    examNum: 4,
    mountId: "pane-reading-t4",
    prefix: "rt4",
    clockTaskId: "reading-t4-clock",
    bannerTitle: "Exam-Calibrated Full Mock 4",
    passages: [
      /* EXAM 4 — PASSAGE 1 (Q1–13) */
      {
        id: "rt4p1",
        taskId: "reading-t4-p1",
        shortTab: "Passage 1 • Hydrothermal Vents (Q1–13)",
        title: "Deep-Sea Hydrothermal Vents and Chemosynthetic Ecosystems",
        subtitle: "Full Exam 4 • Reading Passage 1 • Questions 1–13 • Recommended Split: 20 min",
        totalQuestions: 13,
        paragraphs: [
          {
            label: "A",
            text: "Until the late 1970s, marine biologists assumed that all complex life on Earth ultimately depended on sunlight and photosynthesis. Deep beneath the sunlit surface layer, the abyssal ocean floor was pictured as a sparse desert sustained solely by organic debris drifting slowly downward from above. That assumption shattered in 1977 when oceanographers aboard the research submersible Alvin descended two and a half kilometres along the Galapagos Rift and discovered thriving colonies of giant tube worms, blind shrimp, and white clams clustered around superheated mineral chimneys."
          },
          {
            label: "B",
            text: "These underwater chimneys, known as hydrothermal vents, form along tectonic spreading ridges where cold seawater seeps through cracks in the oceanic crust toward underlying magma chambers. Heated to temperatures exceeding three hundred and fifty degrees Celsius, the superheated fluid leaches dissolved metals and hydrogen sulphide from basalt rock before erupting back into near-freezing ocean water. Because crushing deep-sea pressure prevents the water from boiling, dissolved iron and copper sulphides precipitate instantly upon contact with cold water, building dark, smoke-like towers nicknamed black smokers."
          },
          {
            label: "C",
            text: "Without a single photon of sunlight reaching the rift floor, the entire food web relies on chemosynthesis rather than photosynthesis. Specialised bacteria living inside vent plumes and symbiotic animal tissues oxidise hydrogen sulphide to convert dissolved carbon dioxide into organic sugars. Giant tube worms, which lack both a mouth and a digestive tract, house billions of these microbes inside a dedicated organ called the trophosome, feeding them dissolved gases absorbed through bright crimson plumes."
          },
          {
            label: "D",
            text: "Remarkably, vent organisms tolerate environmental extremes that would instantly kill surface fauna. Vent shrimp navigate across pitch-black chimneys using a light-sensitive dorsal organ capable of detecting faint thermal radiation emitted by glowing hot water, preventing them from swimming fatally close to scorching jets. Meanwhile, scaly-foot gastropods discovered in the Indian Ocean incorporate iron sulphide directly into their shells and foot scales, forming the only known natural metallic armour in the animal kingdom."
          },
          {
            label: "E",
            text: "Beyond rewriting marine ecology, hydrothermal vents have transformed theories about the origin of life on Earth and across the solar system. In 2000, oceanographers discovered cooler alkaline vents—dubbed the Lost City field—in the mid-Atlantic, whose porous limestone chimneys generate natural proton gradients strikingly similar to the energy pathways inside living cells. Astrobiologists now speculate that comparable warm vents on the ocean floors of Jupiter's icy moon Europa or Saturn's moon Enceladus could harbour microbial life completely independent of solar warmth."
          },
          {
            label: "F",
            text: "Today, these fragile oases face a controversial new threat: deep-sea mining. Because inactive vent chimneys accumulate rich concentrations of copper, zinc, cobalt, and gold, commercial consortia have applied for exploration licences to harvest seafloor mineral crusts for electric-vehicle batteries. Deep-sea ecologists warn that dredging inactive vents could stir toxic sediment plumes across neighbouring active colonies, wiping out endemic species that exist nowhere else on the planet before scientists have even catalogued them."
          }
        ],
        groups: [
          {
            heading: "Questions 1–7: Notes Completion",
            instruction: "Complete the notes below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            kind: "text",
            questions: [
              { num: 1, prompt: "In 1977, scientists inside the submersible ______ discovered dense animal colonies on the Galapagos Rift.", ans: ["Alvin"], maxWords: 2, para: "A", trap: "RDG-FORM", quote: "oceanographers aboard the research submersible Alvin descended two and a half kilometres", note: "Exact proper name 'Alvin' from Paragraph A." },
              { num: 2, prompt: "Towering mineral chimneys that emit dark clouds of precipitated metals are nicknamed ______.", ans: ["black smokers"], maxWords: 2, para: "B", trap: "RDG-FORM", quote: "building dark, smoke-like towers nicknamed black smokers", note: "Exact two-word phrase 'black smokers' from Paragraph B." },
              { num: 3, prompt: "Giant tube worms house symbiotic bacteria inside a specialised organ named the ______.", ans: ["trophosome"], maxWords: 2, para: "C", trap: "RDG-FORM", quote: "house billions of these microbes inside a dedicated organ called the trophosome", note: "Exact noun 'trophosome' from Paragraph C." },
              { num: 4, prompt: "Vent shrimp avoid scalding water by sensing faint ______ emitted by the chimneys.", ans: ["thermal radiation"], maxWords: 2, para: "D", trap: "RDG-FORM", quote: "capable of detecting faint thermal radiation emitted by glowing hot water", note: "Exact two-word phrase 'thermal radiation' from Paragraph D." },
              { num: 5, prompt: "Indian Ocean scaly-foot snails weave iron sulphide into their shells to create natural ______.", ans: ["metallic armour", "metallic armor"], maxWords: 2, para: "D", trap: "RDG-FORM", quote: "forming the only known natural metallic armour in the animal kingdom", note: "Exact phrase 'metallic armour' (US 'metallic armor' also accepted)." },
              { num: 6, prompt: "Porous limestone structures in the Lost City field produce natural ______ resembling cellular energy pathways.", ans: ["proton gradients"], maxWords: 2, para: "E", trap: "RDG-FORM", quote: "porous limestone chimneys generate natural proton gradients strikingly similar to the energy pathways inside living cells", note: "Exact plural phrase 'proton gradients' from Paragraph E." },
              { num: 7, prompt: "Ecologists fear deep-sea mining could spread toxic ______ into nearby active vent habitats.", ans: ["sediment plumes"], maxWords: 2, para: "F", trap: "RDG-FORM", quote: "dredging inactive vents could stir toxic sediment plumes across neighbouring active colonies", note: "Exact phrase 'sediment plumes' from Paragraph F." }
            ]
          },
          {
            heading: "Questions 8–13: TRUE / FALSE / NOT GIVEN",
            instruction: "Choose TRUE, FALSE, or NOT GIVEN.",
            kind: "radio",
            choices: ["TRUE", "FALSE", "NOT GIVEN"],
            questions: [
              { num: 8, prompt: "Before 1977, biologists believed deep ocean ecosystems relied entirely on organic material sinking from sunlit waters.", ans: ["TRUE"], para: "A", trap: "RDG-SYN", quote: "pictured as a sparse desert sustained solely by organic debris drifting slowly downward from above", note: "Direct paraphrase agreement -> TRUE." },
              { num: 9, prompt: "Water erupting from black smokers boils immediately because it exceeds 350 degrees Celsius.", ans: ["FALSE"], para: "B", trap: "RDG-FNG", quote: "Because crushing deep-sea pressure prevents the water from boiling", note: "Direct contradiction -> FALSE." },
              { num: 10, prompt: "Adult giant tube worms swallow mineral-rich bacteria through a small mouth.", ans: ["FALSE"], para: "C", trap: "RDG-FNG", quote: "Giant tube worms, which lack both a mouth and a digestive tract", note: "Direct contradiction -> FALSE." },
              { num: 11, prompt: "The Lost City alkaline vents are cooler than typical black smoker chimneys.", ans: ["TRUE"], para: "E", trap: "RDG-SYN", quote: "oceanographers discovered cooler alkaline vents—dubbed the Lost City field", note: "Directly stated -> TRUE." },
              { num: 12, prompt: "Space probes have already confirmed microbial life inside the oceans of Enceladus.", ans: ["FALSE"], para: "E", trap: "RDG-FNG", quote: "Astrobiologists now speculate that comparable warm vents on the ocean floors of Jupiter's icy moon Europa or Saturn's moon Enceladus could harbour microbial life", note: "Only speculation ('speculate... could harbour'), not confirmed -> FALSE." },
              { num: 13, prompt: "International maritime authorities have already banned commercial mining near inactive vents.", ans: ["NOT GIVEN"], para: "F", trap: "RDG-FNG", quote: "commercial consortia have applied for exploration licences to harvest seafloor mineral crusts", note: "Applications and warnings are mentioned, but no ban status is given -> NOT GIVEN." }
            ]
          }
        ]
      },

      /* EXAM 4 — PASSAGE 2 (Q14–26) */
      {
        id: "rt4p2",
        taskId: "reading-t4-p2",
        shortTab: "Passage 2 • Polychrome Sculpture (Q14–26)",
        title: "The Forgotten Colour of Classical Marble Sculpture",
        subtitle: "Full Exam 4 • Reading Passage 2 • Questions 14–26 • Recommended Split: 20 min",
        totalQuestions: 13,
        headingsList: [
          { key: "i", text: "How Renaissance tastes created the myth of pure white antiquity" },
          { key: "ii", text: "Optical imaging tools that reveal invisible ancient pigments" },
          { key: "iii", text: "Why ancient sculptors abandoned marble in favour of painted wood" },
          { key: "iv", text: "Why museums face mixed reactions when displaying bright reconstructions" },
          { key: "v", text: "Literary clues proving Greek and Roman statues were vividly painted" },
          { key: "vi", text: "How harsh nineteenth-century cleaning erased surviving paint traces" },
          { key: "vii", text: "The chemistry of synthetic Egyptian blue and mineral dyes" },
          { key: "viii", text: "Illegal antiquities trafficking in Mediterranean marble quarries" }
        ],
        featuresTitle: "List of Scholars (A–D)",
        featuresList: [
          { key: "A", text: "Johann Joachim Winckelmann (18th-century historian)" },
          { key: "B", text: "Prof. Vinzenz Brinkmann (Liebieghaus Museum, Frankfurt)" },
          { key: "C", text: "Dr. Giovanni Verri (Art Institute of Chicago)" },
          { key: "D", text: "Prof. Sarah Bond (University of Iowa)" }
        ],
        paragraphs: [
          {
            label: "A",
            text: "Walk through any major museum gallery of Greek and Roman antiquities and an unmistakable aesthetic dominates: rows of luminous, bare white marble gods, emperors, and athletes. Yet this monochrome vision of antiquity is largely a historical accident. When Renaissance sculptors unearthed buried Roman statues in the fifteenth and sixteenth centuries, centuries of acidic soil and rain had stripped away almost all surface paint. Eighteenth-century art historian Johann Joachim Winckelmann went further, praising bare white marble as the pinnacle of noble simplicity and quiet grandeur—an ideal that cemented monochrome classicism across Western academies for two centuries."
          },
          {
            label: "B",
            text: "Ironically, ancient writers themselves left abundant testimony that bare stone looked unfinished to classical eyes. In Euripides' tragedy Helen, the heroine wishes her beauty could be wiped away like colour from a statue; similarly, the Roman naturalist Pliny the Elder noted that the renowned sculptor Praxiteles valued most highly those marble works painted by the master colourist Nicias. Far from being a minor cosmetic touch, applying mineral pigments, gold leaf, and inlaid glass eyes was considered essential to breathing lifelike presence into cold stone."
          },
          {
            label: "C",
            text: "Even where faint flecks of ochre, vermilion, or malachite survived burial, nineteenth-century museum curators frequently scrubbed statues aggressively with wire brushes and mild acid baths to restore the spotless whiteness demanded by Victorian collectors. Conservators examining archive logs at the British Museum and the Louvre have uncovered numerous records of well-meaning restoration teams accidentally stripping away microscopic paint layers that had endured for two thousand years underground."
          },
          {
            label: "D",
            text: "Over the past three decades, non-invasive scientific imaging has transformed what conservators can detect on seemingly bare stone. Using ultraviolet fluorescence, raking light, and X-ray spectroscopy, Prof. Vinzenz Brinkmann of the Liebieghaus Museum in Frankfurt mapped ghost patterns left where painted clothing once shielded marble from weathering. Even more dramatically, Dr. Giovanni Verri at the Art Institute of Chicago pioneered visible-induced luminescence imaging, a technique that causes even single microscopic grains of ancient Egyptian blue pigment to glow brightly in infrared photographs."
          },
          {
            label: "E",
            text: "Egyptian blue—the world's first synthetic pigment, manufactured by heating silica sand, copper alloy, and lime—proved especially revealing because it persisted long after organic reds and yellows faded. Chemical analyses show that ancient painters layered pigments delicately with beeswax or egg tempera, shading drapery folds and rendering lifelike skin tones rather than slapping flat cartoon blocks onto marble. In many temples, painted statues were designed to shimmer under flickering oil lamps rather than harsh modern fluorescent gallery spotlights."
          },
          {
            label: "F",
            text: "When Prof. Brinkmann's travelling exhibition 'Gods in Color' placed full-scale painted plaster reconstructions alongside pale originals, public reactions split sharply. Many visitors found the crimson cloaks, gilded hair, and patterned tunics startling or even garish after a lifetime of admiring white stone. Prof. Sarah Bond at the University of Iowa argues that overcoming this aesthetic shock matters for more than art history: confronting the vibrant diversity of ancient polychromy dismantles modern cultural myths that falsely equated pure whiteness with classical civilisation."
          }
        ],
        groups: [
          {
            heading: "Questions 14–19: Matching Headings",
            instruction: "Choose the correct heading (i–viii) for each paragraph A–F.",
            kind: "select-headings",
            questions: [
              { num: 14, prompt: "Paragraph A", ans: ["i"], para: "A", trap: "RDG-KW", quote: "When Renaissance sculptors unearthed buried Roman statues... Johann Joachim Winckelmann went further, praising bare white marble... cemented monochrome classicism", note: "Explains how Renaissance finds + Winckelmann forged the white-marble myth -> i." },
              { num: 15, prompt: "Paragraph B", ans: ["v"], para: "B", trap: "RDG-KW", quote: "ancient writers themselves left abundant testimony that bare stone looked unfinished to classical eyes. In Euripides' tragedy Helen... Pliny the Elder noted", note: "Ancient literary clues proving statues were painted -> v." },
              { num: 16, prompt: "Paragraph C", ans: ["vi"], para: "C", trap: "RDG-KW", quote: "nineteenth-century museum curators frequently scrubbed statues aggressively with wire brushes and mild acid baths", note: "Harsh 19th-century cleaning erased surviving paint -> vi." },
              { num: 17, prompt: "Paragraph D", ans: ["ii"], para: "D", trap: "RDG-KW", quote: "non-invasive scientific imaging has transformed what conservators can detect... ultraviolet fluorescence, raking light, and X-ray spectroscopy", note: "Optical imaging tools revealing invisible pigments -> ii." },
              { num: 18, prompt: "Paragraph E", ans: ["vii"], para: "E", trap: "RDG-KW", quote: "Egyptian blue—the world's first synthetic pigment, manufactured by heating silica sand, copper alloy, and lime", note: "Chemistry & layering of synthetic Egyptian blue and mineral dyes -> vii." },
              { num: 19, prompt: "Paragraph F", ans: ["iv"], para: "F", trap: "RDG-KW", quote: "public reactions split sharply. Many visitors found the crimson cloaks, gilded hair, and patterned tunics startling or even garish", note: "Mixed museum reactions to bright reconstructions -> iv." }
            ]
          },
          {
            heading: "Questions 20–23: Matching Scholars",
            instruction: "Match each contribution or view (Questions 20–23) with the correct scholar (A–D).",
            kind: "select-features",
            questions: [
              { num: 20, prompt: "Developed an infrared luminescence method that detects tiny leftover grains of Egyptian blue.", ans: ["C"], para: "D", trap: "RDG-SYN", quote: "Dr. Giovanni Verri at the Art Institute of Chicago pioneered visible-induced luminescence imaging, a technique that causes even single microscopic grains of ancient Egyptian blue pigment to glow", note: "Matches Dr. Giovanni Verri -> C." },
              { num: 21, prompt: "Argued that recognising ancient colour helps overturn modern misconceptions linking whiteness with classical ideals.", ans: ["D"], para: "F", trap: "RDG-SYN", quote: "Prof. Sarah Bond at the University of Iowa argues that... confronting the vibrant diversity of ancient polychromy dismantles modern cultural myths that falsely equated pure whiteness", note: "Matches Prof. Sarah Bond -> D." },
              { num: 22, prompt: "Promoted unpainted marble as the highest standard of noble simplicity.", ans: ["A"], para: "A", trap: "RDG-SYN", quote: "Johann Joachim Winckelmann went further, praising bare white marble as the pinnacle of noble simplicity", note: "Matches Winckelmann -> A." },
              { num: 23, prompt: "Curated a touring show displaying brightly painted plaster copies beside ancient white originals.", ans: ["B"], para: "F", trap: "RDG-SYN", quote: "When Prof. Brinkmann's travelling exhibition 'Gods in Color' placed full-scale painted plaster reconstructions alongside pale originals", note: "Matches Prof. Vinzenz Brinkmann -> B." }
            ]
          },
          {
            heading: "Questions 24–26: Summary Completion",
            instruction: "Complete the summary below. Choose ONE WORD ONLY from Paragraph B, C, or E for each answer.",
            kind: "text",
            questions: [
              { num: 24, prompt: "Classical sculptors added pigments, inlaid glass eyes, and gold ______ to make marble statues appear lifelike.", ans: ["leaf"], maxWords: 1, para: "B", trap: "RDG-FORM", quote: "applying mineral pigments, gold leaf, and inlaid glass eyes", note: "Exact single word 'leaf' from Paragraph B." },
              { num: 25, prompt: "Victorian museum teams accidentally erased ancient colour by cleaning marble with acid baths and wire ______.", ans: ["brushes"], maxWords: 1, para: "C", trap: "RDG-FORM", quote: "scrubbed statues aggressively with wire brushes and mild acid baths", note: "Exact plural noun 'brushes' from Paragraph C." },
              { num: 26, prompt: "Ancient painters mixed mineral pigments with egg tempera or ______ to achieve subtle shading.", ans: ["beeswax"], maxWords: 1, para: "E", trap: "RDG-FORM", quote: "layered pigments delicately with beeswax or egg tempera", note: "Exact single word 'beeswax' from Paragraph E." }
            ]
          }
        ]
      },

      /* EXAM 4 — PASSAGE 3 (Q27–40) */
      {
        id: "rt4p3",
        taskId: "reading-t4-p3",
        shortTab: "Passage 3 • Cognitive Offloading (Q27–40)",
        title: "Cognitive Offloading and the Architecture of External Memory",
        subtitle: "Full Exam 4 • Reading Passage 3 • Questions 27–40 • Recommended Split: 20 min",
        totalQuestions: 14,
        endingsList: [
          { key: "A", text: "was originally criticised by Plato for encouraging superficial recall over deep understanding." },
          { key: "B", text: "frees up mental bandwidth for higher-level synthesis and creative problem-solving." },
          { key: "C", text: "confirms that smartphones permanently shrink total brain volume within six months." },
          { key: "D", text: "can inflate people's confidence in their own unaided knowledge when search engines are handy." },
          { key: "E", text: "leads couples and teams to divide specialist recall duties naturally across members." },
          { key: "F", text: "works best when learners still internalise core conceptual frameworks themselves." },
          { key: "G", text: "guarantees higher spatial navigation accuracy than studying paper maps." }
        ],
        paragraphs: [
          {
            label: "A",
            text: "Whenever you jot a grocery list on a scrap of paper, tilt your head to read a sideways diagram, or set a calendar alert on your phone, you are practising what cognitive scientists call cognitive offloading: using physical tools or the surrounding environment to reduce internal mental demand. Contrary to anxious headlines treating digital tools as an unprecedented rupture in human thought, offloading is as old as civilisation itself. Over two millennia ago, the philosopher Plato famously recorded Socrates warning that the invention of writing would breed forgetfulness and give students merely the appearance of wisdom rather than genuine internalised understanding."
          },
          {
            label: "B",
            text: "Experimental psychology confirms that offloading carries genuine cognitive advantages. Human working memory is notoriously narrow, capable of juggling only a handful of active items simultaneously. In laboratory studies led by Dr. Sam Gilbert at University College London, participants allowed to set digital reminders for upcoming tasks not only remembered those intentions far more reliably, but also performed significantly better on concurrent reasoning puzzles. By parking low-level reminders outside the skull, individuals freed scarce attentional capacity for complex analysis."
          },
          {
            label: "C",
            text: "Before smartphones existed, humans routinely offloaded memory onto other people through what psychologist Daniel Wegner termed transactive memory systems. Long-married couples, surgical teams, and aircraft crews rarely memorise every shared fact individually; instead, each partner remembers who knows what—one tracks household finances while the other remembers family birthdays and medical histories. Search engines simply extended this ancient social habit to a silicon partner, prompting users to remember where to retrieve an answer rather than storing the raw fact itself."
          },
          {
            label: "D",
            text: "Yet relying seamlessly on instant search creates subtle metacognitive illusions. In a series of studies at Yale University, researcher Matthew Fisher asked volunteers to answer general-knowledge questions, allowing half to search online while keeping the rest offline. When later asked to rate how well they could explain completely unrelated scientific phenomena without internet access, the online-search group rated their own internal knowledge dramatically higher than the offline group. Having rapid external retrieval at one's fingertips blurs the mental boundary between information stored in the cloud and knowledge genuinely mastered inside the mind."
          },
          {
            label: "E",
            text: "Spatial navigation illustrates a parallel trade-off. Turn-by-turn satellite guidance reliably prevents drivers from getting lost in unfamiliar districts, yet neuroimaging studies of London taxi trainees and commuters show that passively following voice commands engages the hippocampus—the brain region responsible for constructing flexible mental maps—far less actively than planning routes independently. If the GPS battery dies mid-journey, passive followers often struggle to reorient themselves using landmarks."
          },
          {
            label: "F",
            text: "Educational theorists therefore reject both naive techno-panic and uncritical outsourcing. Memorising telephone numbers or raw conversion tables offers little intellectual payoff in the twenty-first century, so offloading routine lookup tasks is entirely rational. Nevertheless, creative insight and critical scepticism still require a rich network of well-connected background concepts held directly in long-term memory; without that internal scaffold, a reader cannot even recognise when an automated search summary or AI answer is subtly wrong. The art of modern thinking lies not in refusing external memory, but in knowing which foundational ideas are too vital to outsource."
          }
        ],
        groups: [
          {
            heading: "Questions 27–31: YES / NO / NOT GIVEN",
            instruction: "Do the following statements agree with the views or claims of the writer in Reading Passage 3? Choose YES, NO, or NOT GIVEN.",
            kind: "radio",
            choices: ["YES", "NO", "NOT GIVEN"],
            questions: [
              { num: 27, prompt: "Using external aids to support human memory is a recent phenomenon caused by smartphones.", ans: ["NO"], para: "A", trap: "RDG-FNG", quote: "Contrary to anxious headlines treating digital tools as an unprecedented rupture in human thought, offloading is as old as civilisation itself", note: "Direct contradiction -> NO." },
              { num: 28, prompt: "Because working memory has a small capacity, external reminders can improve performance on other complex tasks.", ans: ["YES"], para: "B", trap: "RDG-SYN", quote: "Human working memory is notoriously narrow... performed significantly better on concurrent reasoning puzzles. By parking low-level reminders outside the skull, individuals freed scarce attentional capacity", note: "Direct agreement -> YES." },
              { num: 29, prompt: "Transactive memory systems are more accurate in surgical teams than in aircraft crews.", ans: ["NOT GIVEN"], para: "C", trap: "RDG-FNG", quote: "Long-married couples, surgical teams, and aircraft crews rarely memorise every shared fact individually", note: "Unstated comparison trap -> NOT GIVEN." },
              { num: 30, prompt: "In the modern era, students should still memorise telephone numbers and raw conversion tables.", ans: ["NO"], para: "F", trap: "RDG-FNG", quote: "Memorising telephone numbers or raw conversion tables offers little intellectual payoff in the twenty-first century, so offloading routine lookup tasks is entirely rational", note: "Direct contradiction -> NO." },
              { num: 31, prompt: "Without internal background knowledge, people struggle to spot subtle errors in automated answers.", ans: ["YES"], para: "F", trap: "RDG-SYN", quote: "without that internal scaffold, a reader cannot even recognise when an automated search summary or AI answer is subtly wrong", note: "Direct agreement -> YES." }
            ]
          },
          {
            heading: "Questions 32–35: Multiple Choice",
            instruction: "Choose the correct letter, A, B, C, or D.",
            kind: "mcq",
            questions: [
              {
                num: 32,
                prompt: "What did Dr. Sam Gilbert's laboratory experiments at University College London demonstrate?",
                ans: ["C"],
                para: "B",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "Digital reminders reduced accuracy on simultaneous reasoning puzzles." },
                  { k: "B", text: "Paper notes were twice as effective as smartphone calendar alerts." },
                  { k: "C", text: "External reminders improved both task recall and concurrent problem-solving." },
                  { k: "D", text: "Human working memory expands rapidly when reminders are banned." }
                ],
                quote: "not only remembered those intentions far more reliably, but also performed significantly better on concurrent reasoning puzzles",
                note: "Matches Option C cleanly."
              },
              {
                num: 33,
                prompt: "What surprising result emerged from Matthew Fisher's Yale University studies?",
                ans: ["B"],
                para: "D",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "Offline participants answered more scientific questions correctly than online users." },
                  { k: "B", text: "Searching online led volunteers to overestimate their own unaided knowledge on unrelated topics." },
                  { k: "C", text: "Online searchers became less confident about using search engines in the future." },
                  { k: "D", text: "Volunteers preferred asking friends rather than searching online for science facts." }
                ],
                quote: "When later asked to rate how well they could explain completely unrelated scientific phenomena without internet access, the online-search group rated their own internal knowledge dramatically higher",
                note: "Matches Option B directly."
              },
              {
                num: 34,
                prompt: "Why does the writer mention London taxi trainees in Paragraph E?",
                ans: ["A"],
                para: "E",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "To contrast active mental map-building with passive reliance on turn-by-turn GPS." },
                  { k: "B", text: "To argue that taxi drivers should be banned from using satellite navigation." },
                  { k: "C", text: "To show that smartphones drain batteries faster in dense cities." },
                  { k: "D", text: "To prove that hippocampus activity declines with age." }
                ],
                quote: "passively following voice commands engages the hippocampus—the brain region responsible for constructing flexible mental maps—far less actively than planning routes independently",
                note: "Matches Option A cleanly."
              },
              {
                num: 35,
                prompt: "What is the writer's overall conclusion in Paragraph F?",
                ans: ["D"],
                para: "F",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "Schools should forbid digital tools to protect long-term memory." },
                  { k: "B", text: "Human memory is now obsolete because search engines are always accurate." },
                  { k: "C", text: "Cognitive offloading benefits only scientists and engineers." },
                  { k: "D", text: "Effective thinking combines sensible offloading with solid internalised core concepts." }
                ],
                quote: "The art of modern thinking lies not in refusing external memory, but in knowing which foundational ideas are too vital to outsource",
                note: "Matches Option D directly."
              }
            ]
          },
          {
            heading: "Questions 36–40: Matching Sentence Endings",
            instruction: "Complete each sentence with the correct ending, A–G, from the box above.",
            kind: "select-endings",
            questions: [
              { num: 36, prompt: "The early adoption of written language", ans: ["A"], para: "A", trap: "RDG-SYN", quote: "Plato famously recorded Socrates warning that the invention of writing would breed forgetfulness and give students merely the appearance of wisdom", note: "Matches ending A." },
              { num: 37, prompt: "Storing routine reminders outside the mind", ans: ["B"], para: "B", trap: "RDG-SYN", quote: "By parking low-level reminders outside the skull, individuals freed scarce attentional capacity for complex analysis", note: "Matches ending B." },
              { num: 38, prompt: "A transactive memory system within close groups", ans: ["E"], para: "C", trap: "RDG-SYN", quote: "each partner remembers who knows what—one tracks household finances while the other remembers family birthdays", note: "Matches ending E." },
              { num: 39, prompt: "Instant access to online information", ans: ["D"], para: "D", trap: "RDG-SYN", quote: "blurs the mental boundary between information stored in the cloud and knowledge genuinely mastered inside the mind", note: "Matches ending D." },
              { num: 40, prompt: "Selective cognitive offloading in modern education", ans: ["F"], para: "F", trap: "RDG-SYN", quote: "creative insight and critical scepticism still require a rich network of well-connected background concepts held directly in long-term memory", note: "Matches ending F." }
            ]
          }
        ]
      }
    ]
  };

  /* ========================================================================
     FULL EXAM 5 (Q1–40)
     ======================================================================== */
  var EXAM_5 = {
    examNum: 5,
    mountId: "pane-reading-t5",
    prefix: "rt5",
    clockTaskId: "reading-t5-clock",
    bannerTitle: "Exam-Calibrated Full Mock 5",
    passages: [
      /* EXAM 5 — PASSAGE 1 (Q1–13) */
      {
        id: "rt5p1",
        taskId: "reading-t5-p1",
        shortTab: "Passage 1 • Glacial Water Towers (Q1–13)",
        title: "High-Altitude Glacial Water Towers of Central Asia",
        subtitle: "Full Exam 5 • Reading Passage 1 • Questions 1–13 • Recommended Split: 20 min",
        totalQuestions: 13,
        paragraphs: [
          {
            label: "A",
            text: "Towering across Tajikistan, Kyrgyzstan, and western China, the Pamir and Tien Shan mountain ranges lock vast volumes of frozen freshwater inside thousands of high-altitude glaciers. Hydrologists refer to these ranges as natural water towers because they capture winter snowfall and release meltwater steadily throughout dry summer months. Downstream, more than sixty million people across arid plains rely on two mighty snow-fed rivers—the Amu Darya and the Syr Darya—to irrigate cotton orchards, wheat fields, and hydroelectric turbines."
          },
          {
            label: "B",
            text: "Over the past half-century, rising mountain temperatures have accelerated glacial retreat across the region, yet the hydrological impact follows a counterintuitive curve known as peak water. During the initial decades of warming, faster melting actually increases summer river flow, creating a temporary illusion of abundance. Once a glacier shrinks past a critical volume threshold, however, annual meltwater supply drops sharply and permanently, leaving downstream irrigation canals vulnerable during late-summer heatwaves."
          },
          {
            label: "C",
            text: "Accelerated melting also heightens a sudden geological hazard: glacial lake outburst floods. As retreating ice exposes bowl-shaped depressions, meltwater pools behind unstable dams of loose rock and gravel called moraines. If a landslide or heavy rainstorm breaches one of these natural walls, millions of cubic metres of muddy water and boulders can surge down narrow valleys with little warning, sweeping away bridges, roads, and mountain villages."
          },
          {
            label: "D",
            text: "Surprisingly, field glaciologists noticed a striking local anomaly inside the central Pamir and neighbouring Karakoram peaks: several glaciers there remained stable or even thickened slightly during the early 2000s. Satellite climate models suggest that intensified irrigation across surrounding lowland plains evaporated huge quantities of moisture, which drifted upward and fell as extra winter snow on the highest ridges. Recent measurements, however, indicate that continued atmospheric warming is now beginning to erode even this protective snowfall buffer."
          },
          {
            label: "E",
            text: "Managing shared rivers across five Central Asian republics adds complex political friction to physical scarcity. Upstream mountainous nations depend on winter hydropower generation, releasing reservoir water during freezing months when electricity demand peaks, whereas downstream agricultural nations need maximum river discharge in summer to water thirsty crops. Negotiating seasonal water-for-energy swaps—trading summer irrigation releases for winter coal or electricity—has become essential to preventing regional disputes."
          },
          {
            label: "F",
            text: "Alongside diplomacy, local communities are experimenting with ingenious grassroots adaptation. In high-altitude Ladakh and neighbouring valleys, engineers build conical artificial glaciers called ice stupas by piping winter stream water through buried conduits so it sprays upward and freezes into tall towers. Because a cone exposes minimal surface area to spring sunlight, the frozen tower melts slowly well into May and June, supplying vital early-season irrigation right when mountain farmers plant their barley and apricot saplings."
          }
        ],
        groups: [
          {
            heading: "Questions 1–7: Sentence Completion",
            instruction: "Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            kind: "text",
            questions: [
              { num: 1, prompt: "Hydrologists nickname the Pamir and Tien Shan ranges natural ______ because they store snow and release summer meltwater.", ans: ["water towers"], maxWords: 2, para: "A", trap: "RDG-FORM", quote: "Hydrologists refer to these ranges as natural water towers", note: "Exact plural phrase 'water towers' from Paragraph A." },
              { num: 2, prompt: "The turning point after which shrinking glaciers deliver permanently less summer river flow is known as ______.", ans: ["peak water"], maxWords: 2, para: "B", trap: "RDG-FORM", quote: "follows a counterintuitive curve known as peak water", note: "Exact two-word term 'peak water' from Paragraph B." },
              { num: 3, prompt: "Glacial lakes often form behind unstable natural barriers of gravel and loose rock called ______.", ans: ["moraines"], maxWords: 2, para: "C", trap: "RDG-FORM", quote: "unstable dams of loose rock and gravel called moraines", note: "Exact plural noun 'moraines' from Paragraph C." },
              { num: 4, prompt: "Evaporation from intensive lowland ______ temporarily increased winter snowfall over parts of the central Pamir.", ans: ["irrigation"], maxWords: 2, para: "D", trap: "RDG-FORM", quote: "intensified irrigation across surrounding lowland plains evaporated huge quantities of moisture", note: "Exact noun 'irrigation' from Paragraph D." },
              { num: 5, prompt: "Upstream mountain states release reservoir water in winter to produce ______ when demand is highest.", ans: ["hydropower", "electricity"], maxWords: 2, para: "E", trap: "RDG-FORM", quote: "Upstream mountainous nations depend on winter hydropower generation, releasing reservoir water during freezing months when electricity demand peaks", note: "Accepts 'hydropower' or 'electricity' from Paragraph E." },
              { num: 6, prompt: "Engineered conical ice towers built to store winter stream water are known as ______.", ans: ["ice stupas"], maxWords: 2, para: "F", trap: "RDG-FORM", quote: "build conical artificial glaciers called ice stupas", note: "Exact plural phrase 'ice stupas' from Paragraph F." },
              { num: 7, prompt: "Slow spring meltwater from these cones irrigates newly planted barley and ______.", ans: ["apricot saplings"], maxWords: 2, para: "F", trap: "RDG-FORM", quote: "when mountain farmers plant their barley and apricot saplings", note: "Exact two-word phrase 'apricot saplings' from Paragraph F." }
            ]
          },
          {
            heading: "Questions 8–13: TRUE / FALSE / NOT GIVEN",
            instruction: "Choose TRUE, FALSE, or NOT GIVEN.",
            kind: "radio",
            choices: ["TRUE", "FALSE", "NOT GIVEN"],
            questions: [
              { num: 8, prompt: "Faster glacial melting immediately causes summer river flows to drop from the very first decade of warming.", ans: ["FALSE"], para: "B", trap: "RDG-FNG", quote: "During the initial decades of warming, faster melting actually increases summer river flow", note: "Direct contradiction -> FALSE." },
              { num: 9, prompt: "Glacial lake outburst floods usually give valley residents several days of reliable advance warning.", ans: ["FALSE"], para: "C", trap: "RDG-FNG", quote: "surge down narrow valleys with little warning", note: "Direct contradiction ('little warning') -> FALSE." },
              { num: 10, prompt: "Scientists expect the central Pamir snowfall anomaly to protect those glaciers indefinitely.", ans: ["FALSE"], para: "D", trap: "RDG-FNG", quote: "continued atmospheric warming is now beginning to erode even this protective snowfall buffer", note: "Explicitly being eroded -> FALSE." },
              { num: 11, prompt: "Upstream and downstream Central Asian states prefer releasing reservoir water in different seasons.", ans: ["TRUE"], para: "E", trap: "RDG-SYN", quote: "Upstream mountainous nations depend on winter hydropower generation... whereas downstream agricultural nations need maximum river discharge in summer", note: "Direct match -> TRUE." },
              { num: 12, prompt: "Ice stupas require diesel-powered snow cannons to spray water into the air.", ans: ["NOT GIVEN"], para: "F", trap: "RDG-FNG", quote: "piping winter stream water through buried conduits so it sprays upward and freezes into tall towers", note: "No mention of diesel-powered snow cannons (gravity vs. pumps unstated) -> NOT GIVEN." },
              { num: 13, prompt: "The conical shape of an ice stupa slows melting by limiting the surface area exposed to spring sun.", ans: ["TRUE"], para: "F", trap: "RDG-SYN", quote: "Because a cone exposes minimal surface area to spring sunlight, the frozen tower melts slowly", note: "Direct match -> TRUE." }
            ]
          }
        ]
      },

      /* EXAM 5 — PASSAGE 2 (Q14–26) */
      {
        id: "rt5p2",
        taskId: "reading-t5-p2",
        shortTab: "Passage 2 • Migratory Sleep (Q14–26)",
        title: "Unihemispheric Sleep Across Migratory Species",
        subtitle: "Full Exam 5 • Reading Passage 2 • Questions 14–26 • Recommended Split: 20 min",
        totalQuestions: 13,
        headingsList: [
          { key: "i", text: "Why marine mammals cannot afford to lose full consciousness underwater" },
          { key: "ii", text: "Tiny flight-mounted brain recorders confirm mid-air sleep in seabirds" },
          { key: "iii", text: "How flock positioning alters which side of a duck's brain stays awake" },
          { key: "iv", text: "The surprising resilience of migrating birds to extreme sleep deprivation" },
          { key: "v", text: "Why human travellers cannot easily switch off one hemisphere at will" },
          { key: "vi", text: "How winter hibernation replaces unihemispheric sleep in whales" },
          { key: "vii", text: "Evolutionary puzzle: why sleep persists despite predator risks" },
          { key: "viii", text: "Why nocturnal owls never migrate across open oceans" }
        ],
        featuresTitle: "List of Species (A–D)",
        featuresList: [
          { key: "A", text: "Bottlenose dolphins" },
          { key: "B", text: "Great frigatebirds" },
          { key: "C", text: "Mallard ducks" },
          { key: "D", text: "White-crowned sparrows" }
        ],
        paragraphs: [
          {
            label: "A",
            text: "From a strictly evolutionary perspective, sleep looks dangerously reckless: an unconscious animal cannot forage, mate, or spot approaching predators. Yet virtually every animal with a nervous system sleeps, demonstrating that brain maintenance performs non-negotiable biological repairs. For species that must swim nonstop to breathe or fly thousands of kilometres over open ocean without landing, evolution forged an astonishing compromise called unihemispheric slow-wave sleep—shutting down one half of the brain for restorative rest while keeping the opposite hemisphere and its connected eye fully alert."
          },
          {
            label: "B",
            text: "Air-breathing marine mammals provided the earliest neurophysiological proof of half-brain sleep. Unlike humans, whose breathing runs automatically during deep slumber, bottlenose dolphins are voluntary breathers that would drown if both hemispheres went offline simultaneously. Electroencephalogram recordings show that dolphins rest their left and right hemispheres in alternating two-hour shifts while continuing to swim slowly toward the surface for air. Newborn calves and their mothers push this endurance even further, swimming continuously for the first month after birth while taking brief unihemispheric naps on the move."
          },
          {
            label: "C",
            text: "For decades, ornithologists suspected that pelagic seabirds capable of staying aloft for weeks also slept on the wing, yet proving it required miniature sensors light enough not to impede flight. In 2016, Dr. Niels Rattenborg at the Max Planck Institute for Ornithology fitted great frigatebirds with featherweight brain-wave loggers across ten-day foraging flights over the Galapagos. The data confirmed that frigatebirds do sleep mid-air—usually while spiralling effortlessly upward inside rising thermal air currents—keeping the eye facing the direction of their turn wide open to avoid mid-air collisions."
          },
          {
            label: "D",
            text: "Equally striking was how little total sleep the airborne frigatebirds actually took. Even when soaring undisturbed over calm seas, they averaged barely forty-two minutes of sleep per twenty-four hours—mostly in ten-second micro-bouts—compared with twelve hours per day once back on dry land. Similarly, migratory white-crowned sparrows held in laboratory aviaries voluntarily slash their nightly sleep by two-thirds during spring and autumn migration seasons without showing the severe memory or coordination impairments that afflict sleep-deprived mammals."
          },
          {
            label: "E",
            text: "Unihemispheric sleep is not restricted to extreme oceanic journeys; it also operates as a flexible anti-predator shield on familiar ground. When mallard ducks line up in a row along a pond bank to rest, individuals sleeping safely in the centre of the group close both eyes and rest both brain hemispheres together. Ducks stationed at the exposed outer edges, however, more than double their use of half-brain sleep, deliberately pointing their single open eye outward away from the flock to scan for foxes or hawks."
          },
          {
            label: "F",
            text: "Humans lack the anatomical wiring for true unihemispheric sleep, yet neuroscientists at Brown University recently uncovered a faint evolutionary echo known as the first-night effect. When volunteers spend their first night in an unfamiliar laboratory bed, brain scans reveal that the left hemisphere sleeps noticeably lighter and responds faster to faint unexpected sounds than the right hemisphere. By the second night, once the bedroom feels safe, both halves synchronise—suggesting that even our own brains retain an ancient asymmetrical night-watchman mechanism."
          }
        ],
        groups: [
          {
            heading: "Questions 14–19: Matching Headings",
            instruction: "Choose the correct heading (i–viii) for each paragraph A–F.",
            kind: "select-headings",
            questions: [
              { num: 14, prompt: "Paragraph A", ans: ["vii"], para: "A", trap: "RDG-KW", quote: "From a strictly evolutionary perspective, sleep looks dangerously reckless... Yet virtually every animal with a nervous system sleeps", note: "Introduces the evolutionary puzzle of sleep vs. predator risk -> vii." },
              { num: 15, prompt: "Paragraph B", ans: ["i"], para: "B", trap: "RDG-KW", quote: "bottlenose dolphins are voluntary breathers that would drown if both hemispheres went offline simultaneously", note: "Why marine mammals cannot lose full consciousness -> i." },
              { num: 16, prompt: "Paragraph C", ans: ["ii"], para: "C", trap: "RDG-KW", quote: "fitted great frigatebirds with featherweight brain-wave loggers... confirmed that frigatebirds do sleep mid-air", note: "Miniature loggers confirming mid-air seabird sleep -> ii." },
              { num: 17, prompt: "Paragraph D", ans: ["iv"], para: "D", trap: "RDG-KW", quote: "averaged barely forty-two minutes of sleep per twenty-four hours... without showing the severe memory or coordination impairments", note: "Migrating birds' resilience to extreme sleep reduction -> iv." },
              { num: 18, prompt: "Paragraph E", ans: ["iii"], para: "E", trap: "RDG-KW", quote: "Ducks stationed at the exposed outer edges... deliberately pointing their single open eye outward away from the flock", note: "Flock position alters half-brain vigilance in ducks -> iii." },
              { num: 19, prompt: "Paragraph F", ans: ["v"], para: "F", trap: "RDG-KW", quote: "Humans lack the anatomical wiring for true unihemispheric sleep, yet neuroscientists at Brown University recently uncovered a faint evolutionary echo", note: "Humans cannot switch off one hemisphere at will, only show faint first-night asymmetry -> v." }
            ]
          },
          {
            heading: "Questions 20–23: Matching Species",
            instruction: "Match each behaviour (Questions 20–23) with the correct species (A–D).",
            kind: "select-features",
            questions: [
              { num: 20, prompt: "Keep one eye facing outward when resting at the exposed edge of a sleeping line.", ans: ["C"], para: "E", trap: "RDG-SYN", quote: "mallard ducks line up in a row... Ducks stationed at the exposed outer edges... pointing their single open eye outward", note: "Matches Mallard ducks -> C." },
              { num: 21, prompt: "Sleep in brief airborne intervals while circling upward inside warm air currents.", ans: ["B"], para: "C", trap: "RDG-SYN", quote: "frigatebirds do sleep mid-air—usually while spiralling effortlessly upward inside rising thermal air currents", note: "Matches Great frigatebirds -> B." },
              { num: 22, prompt: "Cut nightly sleep by two-thirds during migratory seasons without losing coordination.", ans: ["D"], para: "D", trap: "RDG-SYN", quote: "migratory white-crowned sparrows... voluntarily slash their nightly sleep by two-thirds during spring and autumn migration seasons without showing the severe memory or coordination impairments", note: "Matches White-crowned sparrows -> D." },
              { num: 23, prompt: "Alternate resting each brain hemisphere in two-hour shifts so they can keep surfacing to breathe.", ans: ["A"], para: "B", trap: "RDG-SYN", quote: "bottlenose dolphins... rest their left and right hemispheres in alternating two-hour shifts while continuing to swim slowly toward the surface for air", note: "Matches Bottlenose dolphins -> A." }
            ]
          },
          {
            heading: "Questions 24–26: Summary Completion",
            instruction: "Complete the summary below. Choose ONE WORD ONLY from Paragraph B, C, or F for each answer.",
            kind: "text",
            questions: [
              { num: 24, prompt: "Because dolphins are ______ breathers, falling completely asleep in both hemispheres would cause them to drown.", ans: ["voluntary"], maxWords: 1, para: "B", trap: "RDG-FORM", quote: "bottlenose dolphins are voluntary breathers that would drown if both hemispheres went offline", note: "Exact adjective 'voluntary' from Paragraph B." },
              { num: 25, prompt: "Soaring frigatebirds keep one eye open toward their turn direction to prevent mid-air ______.", ans: ["collisions"], maxWords: 1, para: "C", trap: "RDG-FORM", quote: "keeping the eye facing the direction of their turn wide open to avoid mid-air collisions", note: "Exact plural noun 'collisions' from Paragraph C." },
              { num: 26, prompt: "In unfamiliar beds, the human ______ hemisphere stays lighter and more responsive to faint sounds.", ans: ["left"], maxWords: 1, para: "F", trap: "RDG-FORM", quote: "brain scans reveal that the left hemisphere sleeps noticeably lighter and responds faster to faint unexpected sounds", note: "Exact word 'left' from Paragraph F." }
            ]
          }
        ]
      },

      /* EXAM 5 — PASSAGE 3 (Q27–40) */
      {
        id: "rt5p3",
        taskId: "reading-t5-p3",
        shortTab: "Passage 3 • Economics of Repairability (Q27–40)",
        title: "The Economics of Repairability and Modular Design",
        subtitle: "Full Exam 5 • Reading Passage 3 • Questions 27–40 • Recommended Split: 20 min",
        totalQuestions: 14,
        endingsList: [
          { key: "A", text: "often makes replacing an entire gadget cheaper than paying a technician to fix one minor fault." },
          { key: "B", text: "requires electronics makers to supply spare parts and public repairability scores." },
          { key: "C", text: "proves that glued smartphones always last longer than modular laptops." },
          { key: "D", text: "can block independent workshops from swapping components even with identical replacement parts." },
          { key: "E", text: "helps extend product lifespans when users can upgrade individual modules easily." },
          { key: "F", text: "generates vast volumes of discarded electronics whose precious metals are rarely recovered." },
          { key: "G", text: "eliminates all waterproofing and thinness trade-offs automatically." }
        ],
        paragraphs: [
          {
            label: "A",
            text: "For most of the twentieth century, household appliances—from sewing machines and vacuum cleaners to desktop radios—arrived with printed circuit diagrams tucked inside the casing so local technicians could diagnose faults and replace worn switches. Over the past three decades, however, consumer electronics have shifted decisively toward sealed, glued enclosures, proprietary screws, and soldered batteries. As a result, global electronic waste surged past sixty million metric tonnes annually, with less than a quarter formally collected and recycled into reusable rare metals."
          },
          {
            label: "B",
            text: "Critics often blame deliberate 'planned obsolescence', yet industrial economists point to a more prosaic structural driver: the divergence between falling factory assembly costs and rising local skilled labour wages. Automated Asian mega-factories can stamp out a sleek replacement tablet for a fraction of what a neighbourhood repair shop in Europe or North America must charge for ninety minutes of manual disassembly and troubleshooting. When a cracked screen or tired battery costs sixty per cent of a brand-new device's retail price, even environmentally conscientious buyers rationally choose replacement over repair."
          },
          {
            label: "C",
            text: "Hardware manufacturers also defend sealed designs on legitimate engineering grounds. Replacing standard fasteners and removable battery trays with industrial adhesives shaves precious millimetres off smartphone thickness while dramatically improving dust and water resistance. Yet repair advocates argue that design choices increasingly cross from physical compactness into deliberate software barriers—most notably 'parts pairing', a cryptographic lock that disables camera or fingerprint features unless a replacement part is authenticated through the manufacturer's proprietary servers, effectively freezing out independent workshops."
          },
          {
            label: "D",
            text: "In response, right-to-repair legislation has gained rapid momentum on both sides of the Atlantic. France pioneered a mandatory ten-point repairability index displayed beside store price tags, grading laptops and washing machines on ease of disassembly, spare-parts availability, and technical documentation. Following suit, the European Union's ecodesign directives now compel smartphone and tablet makers to guarantee spare batteries and screens for at least five to seven years after a model leaves production, while banning arbitrary software locks on genuine replacement components."
          },
          {
            label: "E",
            text: "A handful of challenger hardware firms have gone further by treating modularity as a core commercial advantage. Companies such as Fairphone and Framework design phones and laptops with colour-coded captive screws, QR-coded interior labels, and snap-out port cards, allowing non-experts to swap a degraded battery or upgrade a processor board in five minutes using a single screwdriver. Early sales show a fiercely loyal niche audience willing to accept a slightly thicker chassis in exchange for ten-year longevity and transparent ownership."
          },
          {
            label: "F",
            text: "Still, circular-economy researchers caution that legal mandates alone will not transform throwaway consumption unless repair becomes economically effortless. Tax incentives—such as Sweden's reduced value-added tax on repair services and Austria's government repair vouchers covering half of household fix bills—directly narrow the price gap between mending and buying new. Ultimately, shifting electronics from disposable status symbols back toward durable tools requires aligning three levers together: modular engineering, open parts ecosystems, and fiscal rewards that make repairing the obvious default choice."
          }
        ],
        groups: [
          {
            heading: "Questions 27–31: YES / NO / NOT GIVEN",
            instruction: "Do the following statements agree with the views or claims of the writer in Reading Passage 3? Choose YES, NO, or NOT GIVEN.",
            kind: "radio",
            choices: ["YES", "NO", "NOT GIVEN"],
            questions: [
              { num: 27, prompt: "Less than twenty-five per cent of global electronic waste is currently collected and recycled formally.", ans: ["YES"], para: "A", trap: "RDG-SYN", quote: "with less than a quarter formally collected and recycled into reusable rare metals", note: "'less than a quarter' = 'less than twenty-five per cent' -> YES." },
              { num: 28, prompt: "Deliberate planned obsolescence is the sole economic reason people throw away broken gadgets.", ans: ["NO"], para: "B", trap: "RDG-FNG", quote: "Critics often blame deliberate 'planned obsolescence', yet industrial economists point to a more prosaic structural driver: the divergence between falling factory assembly costs and rising local skilled labour wages", note: "Contradicts 'sole economic reason' -> NO." },
              { num: 29, prompt: "Using adhesives instead of removable trays can genuinely improve a smartphone's water resistance.", ans: ["YES"], para: "C", trap: "RDG-SYN", quote: "Replacing standard fasteners and removable battery trays with industrial adhesives shaves precious millimetres off smartphone thickness while dramatically improving dust and water resistance", note: "Explicitly conceded as a legitimate engineering benefit -> YES." },
              { num: 30, prompt: "Fairphone and Framework currently sell more devices worldwide than major sealed-phone manufacturers.", ans: ["NOT GIVEN"], para: "E", trap: "RDG-FNG", quote: "Early sales show a fiercely loyal niche audience willing to accept a slightly thicker chassis", note: "No sales volume comparison against major brands is given -> NOT GIVEN." },
              { num: 31, prompt: "Right-to-repair laws by themselves are enough to end throwaway electronics habits.", ans: ["NO"], para: "F", trap: "RDG-FNG", quote: "circular-economy researchers caution that legal mandates alone will not transform throwaway consumption unless repair becomes economically effortless", note: "Direct contradiction -> NO." }
            ]
          },
          {
            heading: "Questions 32–35: Multiple Choice",
            instruction: "Choose the correct letter, A, B, C, or D.",
            kind: "mcq",
            questions: [
              {
                num: 32,
                prompt: "Why do many environmentally aware consumers still replace broken gadgets instead of repairing them, according to Paragraph B?",
                ans: ["A"],
                para: "B",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "Local repair labour can cost nearly as much as buying a mass-produced new device." },
                  { k: "B", text: "Independent repair shops refuse to work on tablets or laptops." },
                  { k: "C", text: "Factory-made devices are illegal to open after warranty expiration." },
                  { k: "D", text: "Consumers prefer throwing away old batteries to protect personal privacy." }
                ],
                quote: "When a cracked screen or tired battery costs sixty per cent of a brand-new device's retail price, even environmentally conscientious buyers rationally choose replacement over repair",
                note: "Matches Option A cleanly."
              },
              {
                num: 33,
                prompt: "What is 'parts pairing' in Paragraph C?",
                ans: ["C"],
                para: "C",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "Bundling two spare batteries inside every new smartphone box" },
                  { k: "B", text: "Using glue to attach cameras permanently to glass screens" },
                  { k: "C", text: "A software restriction requiring manufacturer server approval for swapped components to work fully" },
                  { k: "D", text: "Matching recycled rare metals to specific factory assembly lines" }
                ],
                quote: "a cryptographic lock that disables camera or fingerprint features unless a replacement part is authenticated through the manufacturer's proprietary servers",
                note: "Matches Option C directly."
              },
              {
                num: 34,
                prompt: "What trade-off do buyers of Fairphone and Framework devices accept?",
                ans: ["B"],
                para: "E",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "They must mail devices overseas for every minor battery change." },
                  { k: "B", text: "A slightly thicker casing in return for easy self-repair and longer lifespan." },
                  { k: "C", text: "Lower screen resolution in exchange for free government vouchers." },
                  { k: "D", text: "Proprietary screws that require specialist workshop tools." }
                ],
                quote: "willing to accept a slightly thicker chassis in exchange for ten-year longevity and transparent ownership",
                note: "Matches Option B directly."
              },
              {
                num: 35,
                prompt: "Why does the writer cite Sweden and Austria in Paragraph F?",
                ans: ["D"],
                para: "F",
                trap: "RDG-SCOPE",
                options: [
                  { k: "A", text: "To show countries that banned imported smartphones entirely." },
                  { k: "B", text: "To prove that repairability labels failed to influence shoppers." },
                  { k: "C", text: "To illustrate regions where skilled repair technicians are scarce." },
                  { k: "D", text: "To give examples of tax breaks and vouchers that make repairing financially attractive." }
                ],
                quote: "Tax incentives—such as Sweden's reduced value-added tax on repair services and Austria's government repair vouchers covering half of household fix bills—directly narrow the price gap",
                note: "Matches Option D cleanly."
              }
            ]
          },
          {
            heading: "Questions 36–40: Matching Sentence Endings",
            instruction: "Complete each sentence with the correct ending, A–G, from the box above.",
            kind: "select-endings",
            questions: [
              { num: 36, prompt: "The shift toward glued, unrepairable consumer gadgets", ans: ["F"], para: "A", trap: "RDG-SYN", quote: "global electronic waste surged past sixty million metric tonnes annually, with less than a quarter formally collected and recycled into reusable rare metals", note: "Matches ending F." },
              { num: 37, prompt: "The gap between automated factory pricing and local technician wages", ans: ["A"], para: "B", trap: "RDG-SYN", quote: "stamp out a sleek replacement tablet for a fraction of what a neighbourhood repair shop... must charge", note: "Matches ending A." },
              { num: 38, prompt: "Manufacturer software locks such as parts pairing", ans: ["D"], para: "C", trap: "RDG-SYN", quote: "effectively freezing out independent workshops", note: "Matches ending D." },
              { num: 39, prompt: "New European ecodesign and right-to-repair legislation", ans: ["B"], para: "D", trap: "RDG-SYN", quote: "mandatory ten-point repairability index... guarantee spare batteries and screens for at least five to seven years", note: "Matches ending B." },
              { num: 40, prompt: "Modular designs featuring captive screws and swappable boards", ans: ["E"], para: "E", trap: "RDG-SYN", quote: "swap a degraded battery or upgrade a processor board in five minutes... ten-year longevity", note: "Matches ending E." }
            ]
          }
        ]
      }
    ]
  };

  function bootExams3to5() {
    if (typeof window.mountReadingFullExam !== "function") return;
    window.mountReadingFullExam(EXAM_3);
    window.mountReadingFullExam(EXAM_4);
    window.mountReadingFullExam(EXAM_5);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootExams3to5);
  } else {
    bootExams3to5();
  }
})();
