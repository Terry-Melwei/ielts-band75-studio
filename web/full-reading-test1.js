/* ==========================================================================
   Band 7.5+ IELTS Studio — Academic Reading Full Exam 1 (Original Mock 1)
   3 Linked Full-Length Passages · 40 Consecutive Questions (Q1–40) · 60 Min
   Mounted via window.mountReadingFullExam (reading-exam-engine.js)
   ========================================================================== */
(function () {
  "use strict";

  var EXAM_1 = {
    examNum: 1,
    mountId: "pane-reading-t1",
    prefix: "rt1",
    clockTaskId: "reading-t1-clock",
    bannerTitle: "Exam-Calibrated Full Mock 1",
    passages: [
      /* ====================================================================
         EXAM 1 — PASSAGE 1 (Q1–13)
         ==================================================================== */
      {
        id: "rt1p1",
        taskId: "reading-t1-p1",
        shortTab: "Passage 1 • Geothermal Greenhouses (Q1–13)",
        title: "Precision Geothermal Greenhouses in Sub-Arctic Iceland",
        subtitle: "Full Exam 1 • Reading Passage 1 • Questions 1–13 • Recommended Split: 15–20 min",
        totalQuestions: 13,
        paragraphs: [
          {
            label: "A",
            text: "Situated just south of the Arctic Circle, Iceland experiences barely four hours of low-angle daylight during December and long winters in which frozen volcanic soil renders open-field horticulture virtually impossible. Historically, island communities depended on preserved fish, dairy products, and costly maritime shipments for fresh produce. Yet over the past four decades, a dense cluster of glasshouses in the southern lowlands around Reykholt and Flúðir has quietly transformed local diets, supplying over half of the nation's tomatoes, cucumbers, and sweet peppers year-round without burning imported fossil fuels."
          },
          {
            label: "B",
            text: "The engine behind this sub-Arctic abundance lies roughly two kilometres beneath the valley floor, where tectonic rifting heats groundwater to temperatures exceeding ninety degrees Celsius. Boreholes tap these geothermal reservoirs and pipe hot water directly through insulated steel conduits beneath greenhouse floors and along perimeter radiators. Because heat is delivered at a fraction of European natural-gas prices, growers can maintain a stable daytime interior climate of twenty-two degrees Celsius even when gale-force snowstorms sweep across the surrounding lava fields."
          },
          {
            label: "C",
            text: "Heat alone, however, cannot sustain vigorous photosynthesis during dark Nordic winters. To overcome severe winter light deficits, Icelandic horticulturalists rely on hydro-powered electricity—generated cheaply from glacial rivers—to run rows of high-efficiency light-emitting diodes suspended above each crop canopy. Modern LED arrays allow agronomists to tune exact red and blue wavelengths for specific plant stages, accelerating fruiting while cutting electrical consumption by nearly forty per cent compared with the older sodium lamps that once bathed Icelandic valleys in an amber glow."
          },
          {
            label: "D",
            text: "Rather than planting directly into native basalt soil, which often lacks organic balance and can harbour root pathogens, commercial growers cultivate vines in sterile slabs of volcanic pumice or mineral wool. Computerised drip lines deliver precisely calibrated doses of dissolved nitrogen, potassium, and trace micronutrients directly to each root zone. Excess runoff is captured in sealed floor channels, sterilised with ultraviolet light, and recirculated through the irrigation loop, reducing total water consumption to less than a fifth of that required by conventional Mediterranean field farms."
          },
          {
            label: "E",
            text: "Biological pest management has also become a hallmark of Iceland's greenhouse sector. Because frigid outdoor winters prevent most agricultural insects from surviving outside heated structures, enclosed glasshouses operate almost like isolated ecological islands. Instead of spraying synthetic pesticides that leave chemical residues, growers release imported bumblebees to pollinate tomato blossoms and introduce predatory mites to suppress spider mites and whiteflies. This clean growing environment allows produce to be harvested ripe on the vine and delivered to Reykjavík supermarkets within hours."
          },
          {
            label: "F",
            text: "Despite these technical triumphs, exporting Iceland's geothermal greenhouse model abroad faces clear economic limits. Even with abundant renewable heat, domestic labour costs remain among the highest in Europe, and specialised glass structures capable of withstanding Atlantic wind gusts demand heavy upfront capital. Furthermore, only countries sitting along active volcanic belts—such as Kenya's Rift Valley, New Zealand, or parts of Japan—possess shallow geothermal gradients comparable to Iceland's. Analysts therefore view the Icelandic system less as a universal blueprint for global food security and more as a compelling proof that local renewable energy can displace carbon-intensive food imports."
          }
        ],
        groups: [
          {
            heading: "Questions 1–7: Notes Completion",
            instruction: "Complete the notes below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            kind: "text",
            questions: [
              { num: 1, prompt: "In the past, Icelanders relied on dairy, preserved fish, and expensive ______ to obtain fresh fruit and vegetables.", ans: ["maritime shipments"], maxWords: 2, para: "A", trap: "RDG-FORM", quote: "depended on preserved fish, dairy products, and costly maritime shipments for fresh produce", note: "Exact two-word noun phrase 'maritime shipments' from Paragraph A." },
              { num: 2, prompt: "Underground geothermal water is transported to glasshouses via insulated ______.", ans: ["steel conduits"], maxWords: 2, para: "B", trap: "RDG-FORM", quote: "pipe hot water directly through insulated steel conduits beneath greenhouse floors", note: "Exact two-word phrase 'steel conduits' follows 'insulated' in Paragraph B." },
              { num: 3, prompt: "To compensate for scarce winter sunlight, growers use electricity generated from ______.", ans: ["glacial rivers"], maxWords: 2, para: "C", trap: "RDG-FORM", quote: "hydro-powered electricity—generated cheaply from glacial rivers", note: "Exact phrase 'glacial rivers' from Paragraph C." },
              { num: 4, prompt: "Tunable LED arrays have largely replaced older ______ that previously emitted an orange glow.", ans: ["sodium lamps"], maxWords: 2, para: "C", trap: "RDG-FORM", quote: "compared with the older sodium lamps that once bathed Icelandic valleys in an amber glow", note: "Exact phrase 'sodium lamps' from Paragraph C." },
              { num: 5, prompt: "Commercial vines are grown in sterile mineral wool or ______ instead of native soil.", ans: ["volcanic pumice", "pumice"], maxWords: 2, para: "D", trap: "RDG-FORM", quote: "cultivate vines in sterile slabs of volcanic pumice or mineral wool", note: "Exact phrase 'volcanic pumice' from Paragraph D." },
              { num: 6, prompt: "Collected irrigation runoff is purified using ______ before being pumped back into the system.", ans: ["ultraviolet light"], maxWords: 2, para: "D", trap: "RDG-FORM", quote: "sterilised with ultraviolet light, and recirculated through the irrigation loop", note: "Exact two-word phrase 'ultraviolet light' from Paragraph D." },
              { num: 7, prompt: "Rather than chemical sprays, growers deploy ______ to control whiteflies and spider mites.", ans: ["predatory mites"], maxWords: 2, para: "E", trap: "RDG-FORM", quote: "introduce predatory mites to suppress spider mites and whiteflies", note: "Exact phrase 'predatory mites' from Paragraph E (watch distractor 'bumblebees', which pollinate)." }
            ]
          },
          {
            heading: "Questions 8–13: TRUE / FALSE / NOT GIVEN",
            instruction: "Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.",
            kind: "radio",
            choices: ["TRUE", "FALSE", "NOT GIVEN"],
            questions: [
              { num: 8, prompt: "Icelandic glasshouses currently produce more than fifty per cent of the country's tomatoes and cucumbers.", ans: ["TRUE"], para: "A", trap: "RDG-SYN", quote: "supplying over half of the nation's tomatoes, cucumbers, and sweet peppers year-round", note: "'over half' = more than fifty per cent -> TRUE." },
              { num: 9, prompt: "Modern LED lighting uses roughly forty per cent more power than older greenhouse lamps.", ans: ["FALSE"], para: "C", trap: "RDG-FNG", quote: "cutting electrical consumption by nearly forty per cent compared with the older sodium lamps", note: "Direct opposite ('cutting' vs. 'more power') -> FALSE." },
              { num: 10, prompt: "Icelandic greenhouses consume more water per crop than traditional open farms in the Mediterranean.", ans: ["FALSE"], para: "D", trap: "RDG-FNG", quote: "reducing total water consumption to less than a fifth of that required by conventional Mediterranean field farms", note: "Consumes less than a fifth, not more -> FALSE." },
              { num: 11, prompt: "The bumblebees used for tomato pollination are imported primarily from the Netherlands.", ans: ["NOT GIVEN"], para: "E", trap: "RDG-FNG", quote: "growers release imported bumblebees to pollinate tomato blossoms", note: "Passage states they are 'imported', never naming the Netherlands -> NOT GIVEN." },
              { num: 12, prompt: "High domestic wages are one factor limiting the international competitiveness of Icelandic greenhouse produce.", ans: ["TRUE"], para: "F", trap: "RDG-SYN", quote: "domestic labour costs remain among the highest in Europe", note: "'domestic labour costs' paraphrases 'domestic wages' -> TRUE." },
              { num: 13, prompt: "Analysts expect Iceland's geothermal greenhouse model to be replicated across almost every agricultural nation.", ans: ["FALSE"], para: "F", trap: "RDG-FNG", quote: "only countries sitting along active volcanic belts... view the Icelandic system less as a universal blueprint", note: "Direct contradiction ('only countries along active volcanic belts', 'less as a universal blueprint') -> FALSE." }
            ]
          }
        ]
      },

      /* ====================================================================
         EXAM 1 — PASSAGE 2 (Q14–26)
         ==================================================================== */
      {
        id: "rt1p2",
        taskId: "reading-t1-p2",
        shortTab: "Passage 2 • Circadian Light Architecture (Q14–26)",
        title: "Circadian Misalignment and Urban Light Architecture",
        subtitle: "Full Exam 1 • Reading Passage 2 • Questions 14–26 • Recommended Split: 20 min",
        totalQuestions: 13,
        headingsList: [
          { key: "i", text: "How a newly identified retinal sensor governs the body's internal clock" },
          { key: "ii", text: "Why hospital wards and classrooms are adopting dynamic lighting schedules" },
          { key: "iii", text: "The biological mismatch created by modern indoor work and bright evenings" },
          { key: "iv", text: "Why street lighting should be abolished across all urban districts" },
          { key: "v", text: "Municipal bylaws balancing pedestrian safety against nocturnal ecology" },
          { key: "vi", text: "Debates over whether consumer blue-light glasses deliver measurable gains" },
          { key: "vii", text: "Architectural strategies that bring natural daylight deep into office cores" },
          { key: "viii", text: "How artificial lighting first entered nineteenth-century factories" }
        ],
        featuresTitle: "List of Researchers (A–D)",
        featuresList: [
          { key: "A", text: "Dr. Mariana Figueiro (Icahn School of Medicine)" },
          { key: "B", text: "Prof. Russell Foster (University of Oxford)" },
          { key: "C", text: "Dr. Franz Hölker (Leibniz Institute of Freshwater Ecology)" },
          { key: "D", text: "Architect Signe Kongebro (Copenhagen Lighting Lab)" }
        ],
        paragraphs: [
          {
            label: "A",
            text: "For almost the entirety of human evolutionary history, daily physiology was anchored to an unambiguous contrast: dazzling, short-wavelength blue sunlight exceeding fifty thousand lux outdoors at noon, followed by near-total darkness broken only by amber firelight after dusk. Contemporary urban life has inverted that rhythm into a state chronobiologists call circadian flattening. Office workers spend ninety per cent of waking hours inside dimly lit rooms averaging barely three hundred lux, only to expose their eyes to bright, blue-enriched screens and overhead LEDs long past midnight."
          },
          {
            label: "B",
            text: "The biological mechanism linking light colour to sleep timing remained mysterious until the turn of the twenty-first century, when neuroscientists confirmed the existence of a third class of photoreceptors in the mammalian retina. Unlike rods and cones, which form visual images, these intrinsically photosensitive retinal ganglion cells contain a pigment called melanopsin that responds most acutely to sky-blue wavelengths around 480 nanometres. Prof. Russell Foster at the University of Oxford demonstrated that even some blind individuals retain intact melanopsin pathways, relaying light-dark signals directly to the brain's suprachiasmatic nucleus to suppress or trigger nighttime melatonin release."
          },
          {
            label: "C",
            text: "Translating chronobiology into interior design has sparked a wave of circadian lighting trials inside hospitals and elder-care facilities. Dr. Mariana Figueiro at the Icahn School of Medicine led multi-month studies in dementia care units where static fluorescent tubes were replaced with programmable luminaires that emit crisp, blue-rich morning light and gradually shift to warm, low-intensity amber after sunset. Residents exposed to the dynamic cycle showed markedly lower evening agitation, more consolidated nighttime sleep, and reduced daytime napping compared with control wards kept under constant illumination."
          },
          {
            label: "D",
            text: "Consumers eager to replicate those gains at home have fuelled a booming market for amber-tinted blue-light-blocking spectacles and software screen filters. Yet clinical evidence remains surprisingly mixed. Controlled trials reviewed by Prof. Foster's group indicate that while heavy evening screen exposure can delay sleep onset by twenty to forty minutes, the cognitive arousal of reading stressful messages or watching fast-paced video often disrupts sleep far more than screen spectrum alone. Simply dimming display brightness and establishing a digital curfew thirty minutes before bed frequently outperforms expensive optical coatings."
          },
          {
            label: "E",
            text: "Rather than relying solely on artificial fixtures to imitate the sun, progressive building designers argue that architecture itself must prioritise natural daylight penetration. Architect Signe Kongebro at the Copenhagen Lighting Lab advocates narrow floor plates, angled light shelves, and central sky-lit atriums that bounce natural sky illumination twelve metres deep into office interiors. Her post-occupancy audits show that employees seated within four metres of calibrated daylight apertures not only report higher alertness, but also require far less midday artificial lighting, trimming commercial electricity bills simultaneously."
          },
          {
            label: "F",
            text: "Outdoor urban illumination presents an equally delicate trade-off between human security and wildlife preservation. Dr. Franz Hölker at the Leibniz Institute of Freshwater Ecology warns that replacing warm sodium streetlamps with unshielded cool-white LEDs has dramatically expanded urban skyglow, disorienting nocturnal pollinators, migrating songbirds, and shoreline fish. In response, progressive municipalities from Flagstaff to Rotterdam now mandate full-cutoff downward fixtures, warmer colour temperatures below 2,700 Kelvin, and motion-responsive dimming on quiet residential paths—protecting pedestrian visibility while restoring dark ecological corridors overhead."
          }
        ],
        groups: [
          {
            heading: "Questions 14–19: Matching Headings",
            instruction: "Choose the correct heading for Paragraphs A–F from the List of Headings (i–viii) above.",
            kind: "select-headings",
            questions: [
              { num: 14, prompt: "Paragraph A", ans: ["iii"], para: "A", trap: "RDG-KW", quote: "Contemporary urban life has inverted that rhythm into a state chronobiologists call circadian flattening.", note: "Paragraph A contrasts ancestral light/dark cycles with dim indoor days and bright nights -> (iii)." },
              { num: 15, prompt: "Paragraph B", ans: ["i"], para: "B", trap: "RDG-KW", quote: "confirmed the existence of a third class of photoreceptors in the mammalian retina... melanopsin", note: "Explains how melanopsin ganglion cells regulate the brain's internal clock -> (i)." },
              { num: 16, prompt: "Paragraph C", ans: ["ii"], para: "C", trap: "RDG-KW", quote: "circadian lighting trials inside hospitals and elder-care facilities... programmable luminaires", note: "Focuses on dynamic lighting schedules inside care wards -> (ii)." },
              { num: 17, prompt: "Paragraph D", ans: ["vi"], para: "D", trap: "RDG-KW", quote: "booming market for amber-tinted blue-light-blocking spectacles... clinical evidence remains surprisingly mixed", note: "Evaluates mixed clinical evidence on consumer blue-light glasses -> (vi)." },
              { num: 18, prompt: "Paragraph E", ans: ["vii"], para: "E", trap: "RDG-KW", quote: "narrow floor plates, angled light shelves, and central sky-lit atriums that bounce natural sky illumination", note: "Covers architectural techniques bringing daylight deep into offices -> (vii)." },
              { num: 19, prompt: "Paragraph F", ans: ["v"], para: "F", trap: "RDG-KW", quote: "delicate trade-off between human security and wildlife preservation... mandate full-cutoff downward fixtures", note: "Details municipal bylaws balancing safety with nocturnal wildlife -> (v)." }
            ]
          },
          {
            heading: "Questions 20–22: Matching Researchers",
            instruction: "Match each finding or recommendation below to the correct researcher (A–D).",
            kind: "select-features",
            questions: [
              { num: 20, prompt: "Showed that dynamic morning-to-evening ward lighting lowered evening agitation in dementia residents.", ans: ["A"], para: "C", trap: "RDG-SYN", quote: "Dr. Mariana Figueiro... Residents exposed to the dynamic cycle showed markedly lower evening agitation", note: "Directly attributed to Dr. Mariana Figueiro (A) in Paragraph C." },
              { num: 21, prompt: "Warned that unshielded cool-white streetlights disrupt nocturnal pollinators and migrating birds.", ans: ["C"], para: "F", trap: "RDG-SYN", quote: "Dr. Franz Hölker... warns that replacing warm sodium streetlamps with unshielded cool-white LEDs... disorienting nocturnal pollinators", note: "Attributed to Dr. Franz Hölker (C) in Paragraph F." },
              { num: 22, prompt: "Demonstrated that architectural daylight features boost worker alertness while reducing electricity costs.", ans: ["D"], para: "E", trap: "RDG-SYN", quote: "Architect Signe Kongebro... employees seated within four metres of calibrated daylight apertures... trimming commercial electricity bills", note: "Attributed to Signe Kongebro (D) in Paragraph E." }
            ]
          },
          {
            heading: "Questions 23–26: Summary Completion",
            instruction: "Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            kind: "text",
            questions: [
              { num: 23, prompt: "Modern indoor lighting patterns create a condition known to researchers as ______.", ans: ["circadian flattening"], maxWords: 2, para: "A", trap: "RDG-FORM", quote: "a state chronobiologists call circadian flattening", note: "Exact two-word phrase 'circadian flattening' from Paragraph A." },
              { num: 24, prompt: "Specialised retinal ganglion cells contain a light-sensitive pigment called ______.", ans: ["melanopsin"], maxWords: 2, para: "B", trap: "RDG-FORM", quote: "contain a pigment called melanopsin that responds most acutely to sky-blue wavelengths", note: "Exact single word 'melanopsin' from Paragraph B." },
              { num: 25, prompt: "Evening sleep disruption is often driven more by ______ from stressful content than by screen light colour alone.", ans: ["cognitive arousal"], maxWords: 2, para: "D", trap: "RDG-FORM", quote: "the cognitive arousal of reading stressful messages or watching fast-paced video often disrupts sleep far more", note: "Exact two-word phrase 'cognitive arousal' from Paragraph D." },
              { num: 26, prompt: "Some cities install downward-shielded lamps and motion-activated dimming to restore dark ______.", ans: ["ecological corridors"], maxWords: 2, para: "F", trap: "RDG-FORM", quote: "protecting pedestrian visibility while restoring dark ecological corridors overhead", note: "Exact two-word phrase 'ecological corridors' from Paragraph F." }
            ]
          }
        ]
      },

      /* ====================================================================
         EXAM 1 — PASSAGE 3 (Q27–40)
         ==================================================================== */
      {
        id: "rt1p3",
        taskId: "reading-t1-p3",
        shortTab: "Passage 3 • Cartography of Ocean Currents (Q27–40)",
        title: "The Cartography of Forgotten Ocean Currents",
        subtitle: "Full Exam 1 • Reading Passage 3 • Questions 27–40 • Recommended Split: 20–25 min",
        totalQuestions: 14,
        endingsList: [
          { key: "A", text: "confirmed that deep-ocean circulation responds far more rapidly to temperature shifts than early models assumed." },
          { key: "B", text: "relied on thousands of merchant captains recording daily drift, wind direction, and sea temperature." },
          { key: "C", text: "proved that whaling captains had invented accurate chronometers decades before royal navies." },
          { key: "D", text: "shortened transatlantic postal voyages by advising British packets to avoid sailing head-on into the Gulf Stream." },
          { key: "E", text: "revealed that surface eddies carry heat and nutrients across boundaries once drawn as smooth ribbons." },
          { key: "F", text: "eliminated the need for autonomous subsurface floats in polar waters." }
        ],
        paragraphs: [
          {
            label: "A",
            text: "Open an atlas from the mid-eighteenth century and the Atlantic Ocean appears remarkably featureless: a pale expanse dotted with coastal soundings and speculative compass roses, betraying almost no awareness that immense rivers of warm and cold water were surging silently across its surface. To European naval planners of the era, the sea was largely a passive highway governed by prevailing winds. Yet American colonial whalers knew better. Decades before natural philosophers formally charted the North Atlantic, Nantucket crews routinely rode or dodged a swift, indigo band of warm water where whales gathered along the thermal boundary."
          },
          {
            label: "B",
            text: "That tacit maritime knowledge entered scientific print in 1769 through an unlikely bureaucrat: Benjamin Franklin, then serving as Deputy Postmaster General for the American colonies. Perplexed as to why British mail packets sailing from Falmouth to New York consistently took two weeks longer than heavier American merchant ships departing from London, Franklin consulted his cousin Timothy Folger, a seasoned Nantucket whaling captain. Folger sketched the sinuous course of the Gulf Stream directly onto an Admiralty chart, explaining that royal packet captains stubbornly fought against a three-knot opposing current while colonial skippers slipped outside its warm edge."
          },
          {
            label: "C",
            text: "Despite its immediate commercial utility, Franklin and Folger's chart initially met a chilly reception in London. British postal captains were reluctant to accept navigational corrections from colonial fishermen, and political tensions preceding the American Revolution soon led Franklin himself to withhold copies from wider circulation. Only in the mid-nineteenth century did ocean cartography transition from isolated sketches into systematic global data science. Matthew Fontaine Maury, superintendent of the U.S. Naval Observatory, recognised that dusty naval logbooks stored in maritime archives constituted an untapped observational network."
          },
          {
            label: "D",
            text: "Maury distributed standardised blank logsheets to merchant and naval masters worldwide, promising free updated wind-and-current charts to every captain who mailed back disciplined daily entries of ship drift, barometer readings, and surface water temperature. Within a decade, millions of observations poured in, enabling Maury to publish Pilot Charts that shaved up to forty days off sailing passages between New York and San Francisco. Historians of science note that Maury's achievement was less about solitary genius than about inventing a crowd-sourced data-collection protocol before the phrase even existed."
          },
          {
            label: "E",
            text: "Even Maury's celebrated charts, however, fostered a subtly misleading visual habit that persisted well into the twentieth century. By rendering currents as smooth, broad arrows sweeping neatly from equator to pole, classic atlases encouraged students and policymakers alike to imagine ocean circulation as a steady, predictable conveyor belt. Beginning in the 1970s, satellite altimetry—which measures millimetre-scale undulations in sea-surface height caused by pressure gradients—shattered that tidy picture. Far from gliding in uniform ribbons, major currents constantly shed swirling mesoscale eddies tens of kilometres wide, transporting heat, salt, and plankton across supposed boundaries."
          },
          {
            label: "F",
            text: "Today, satellite maps are paired with the global Argo array: nearly four thousand autonomous robotic floats that dive to two thousand metres, drift with deep currents for nine days, and surface briefly to beam vertical temperature and salinity profiles via satellite. Data from these floats, combined with moored deep-sea sensors, have overturned the assumption that abyssal circulation changes only across millennia. Subtle shifts in Greenland meltwater and Southern Ocean winds can measurably alter overturning speeds within a single decade—a finding with profound stakes for European winters and monsoon rainfall."
          },
          {
            label: "G",
            text: "Some commentators argue that autonomous satellites and robotic floats have rendered historical ship logs obsolete relics. Climate modellers firmly disagree. Because instrumental Argo coverage began only around the year 2000, distinguishing natural multi-decadal ocean cycles from human-driven warming requires extending reliable baselines back two centuries. Digitising nineteenth-century merchant logbooks—and calibrating their wooden-bucket sea-temperature readings against modern sensors—has therefore become an indispensable bridge between maritime heritage and twenty-first-century climate forecasting."
          }
        ],
        groups: [
          {
            heading: "Questions 27–31: Multiple Choice",
            instruction: "Choose the correct letter, A, B, C, or D.",
            kind: "mcq",
            questions: [
              {
                num: 27,
                prompt: "What contrast does the writer highlight in Paragraph A?",
                options: [
                  { k: "A", text: "The difference between European naval maps and the practical knowledge of colonial whalers" },
                  { k: "B", text: "The superiority of eighteenth-century compasses over modern navigation tools" },
                  { k: "C", text: "The conflict between commercial whaling and coastal fishing communities" },
                  { k: "D", text: "The higher speeds of European warships compared with merchant vessels" }
                ],
                ans: ["A"], para: "A", trap: "RDG-SYN", quote: "featureless... betraying almost no awareness... Yet American colonial whalers knew better", note: "Paragraph A directly contrasts featureless European maps with whalers' practical awareness -> A."
              },
              {
                num: 28,
                prompt: "Why did British mail packets take two weeks longer than American merchant ships?",
                options: [
                  { k: "A", text: "They carried heavier commercial cargo than colonial vessels." },
                  { k: "B", text: "They sailed directly against the opposing flow of the Gulf Stream." },
                  { k: "C", text: "They departed from London rather than from Falmouth." },
                  { k: "D", text: "Their captains lacked permission to consult Admiralty charts." }
                ],
                ans: ["B"], para: "B", trap: "RDG-KW", quote: "royal packet captains stubbornly fought against a three-knot opposing current", note: "Explicitly stated in Paragraph B -> B."
              },
              {
                num: 29,
                prompt: "According to Paragraph D, what do historians of science consider Maury's chief innovation?",
                options: [
                  { k: "A", text: "Designing a faster hull shape for California-bound clippers" },
                  { k: "B", text: "Discovering the Gulf Stream independently of Benjamin Franklin" },
                  { k: "C", text: "Creating an organised, crowd-sourced network of maritime data collection" },
                  { k: "D", text: "Replacing merchant logbooks with automated barometers" }
                ],
                ans: ["C"], para: "D", trap: "RDG-SYN", quote: "less about solitary genius than about inventing a crowd-sourced data-collection protocol", note: "Direct match with Paragraph D -> C."
              },
              {
                num: 30,
                prompt: "What misconception did classic twentieth-century atlas maps unintentionally reinforce?",
                options: [
                  { k: "A", text: "That deep-ocean currents move faster than surface winds" },
                  { k: "B", text: "That ocean currents flow smoothly like a steady, uniform conveyor belt" },
                  { k: "C", text: "That satellite altimetry cannot detect sea-surface height changes" },
                  { k: "D", text: "That plankton survive only in warm equatorial waters" }
                ],
                ans: ["B"], para: "E", trap: "RDG-SYN", quote: "rendering currents as smooth, broad arrows... encouraged students and policymakers alike to imagine ocean circulation as a steady, predictable conveyor belt", note: "Direct match with Paragraph E -> B."
              },
              {
                num: 31,
                prompt: "Why do modern climate modellers still value nineteenth-century ship logbooks?",
                options: [
                  { k: "A", text: "Wooden-bucket measurements are more accurate than robotic Argo sensors." },
                  { k: "B", text: "Argo floats cannot operate anywhere in the Atlantic Ocean." },
                  { k: "C", text: "Historical logs extend baseline records far enough back to separate natural cycles from warming." },
                  { k: "D", text: "Modern satellites are too expensive to maintain over multi-decadal periods." }
                ],
                ans: ["C"], para: "G", trap: "RDG-SYN", quote: "distinguishing natural multi-decadal ocean cycles from human-driven warming requires extending reliable baselines back two centuries", note: "Directly stated in Paragraph G -> C."
              }
            ]
          },
          {
            heading: "Questions 32–36: YES / NO / NOT GIVEN",
            instruction: "Do the following statements agree with the claims of the writer in Reading Passage 3? Choose YES, NO, or NOT GIVEN.",
            kind: "radio",
            choices: ["YES", "NO", "NOT GIVEN"],
            questions: [
              { num: 32, prompt: "British postal captains immediately adopted Franklin and Folger's Gulf Stream chart upon its release.", ans: ["NO"], para: "C", trap: "RDG-FNG", quote: "initially met a chilly reception in London. British postal captains were reluctant to accept navigational corrections", note: "Direct contradiction ('chilly reception', 'reluctant to accept') -> NO." },
              { num: 33, prompt: "Matthew Fontaine Maury charged merchant captains a steep subscription fee to receive his updated Pilot Charts.", ans: ["NO"], para: "D", trap: "RDG-FNG", quote: "promising free updated wind-and-current charts to every captain who mailed back disciplined daily entries", note: "Charts were provided free in exchange for log entries -> NO." },
              { num: 34, prompt: "The U.S. Naval Observatory later published a biography celebrating Maury's maritime voyages.", ans: ["NOT GIVEN"], para: "D", trap: "RDG-FNG", quote: "Matthew Fontaine Maury, superintendent of the U.S. Naval Observatory... publish Pilot Charts", note: "No biography is ever mentioned -> NOT GIVEN." },
              { num: 35, prompt: "Argo robotic floats transmit data continuously from two thousand metres below the surface.", ans: ["NO"], para: "F", trap: "RDG-FNG", quote: "dive to two thousand metres, drift with deep currents for nine days, and surface briefly to beam vertical temperature and salinity profiles", note: "They transmit only when they surface briefly after 9 days, not continuously from depth -> NO." },
              { num: 36, prompt: "The writer believes historical ship records remain essential alongside modern robotic ocean sensors.", ans: ["YES"], para: "G", trap: "RDG-SYN", quote: "Digitising nineteenth-century merchant logbooks... has therefore become an indispensable bridge", note: "Matches writer's endorsement ('indispensable bridge') -> YES." }
            ]
          },
          {
            heading: "Questions 37–40: Matching Sentence Endings",
            instruction: "Complete each sentence with the correct ending, A–F, from the box above.",
            kind: "select-endings",
            questions: [
              { num: 37, prompt: "Benjamin Franklin and Timothy Folger's 1769 Gulf Stream chart", ans: ["D"], para: "B", trap: "RDG-SYN", quote: "British mail packets... consistently took two weeks longer... Folger sketched the sinuous course... avoid fighting against a three-knot opposing current", note: "Matches ending D (shortening transatlantic postal voyages)." },
              { num: 38, prompt: "Matthew Fontaine Maury's nineteenth-century Pilot Charts", ans: ["B"], para: "D", trap: "RDG-SYN", quote: "distributed standardised blank logsheets to merchant and naval masters worldwide... daily entries of ship drift, barometer readings, and surface water temperature", note: "Matches ending B (relying on merchant captains' daily records)." },
              { num: 39, prompt: "Satellite altimetry measurements introduced from the 1970s onward", ans: ["E"], para: "E", trap: "RDG-SYN", quote: "satellite altimetry... shattered that tidy picture... shed swirling mesoscale eddies... transporting heat, salt, and plankton across supposed boundaries", note: "Matches ending E (revealing swirling eddies across smooth boundaries)." },
              { num: 40, prompt: "Recent data from the global Argo float network and deep moorings", ans: ["A"], para: "F", trap: "RDG-SYN", quote: "overturned the assumption that abyssal circulation changes only across millennia... measurably alter overturning speeds within a single decade", note: "Matches ending A (deep-ocean circulation responds far faster than assumed)." }
            ]
          }
        ]
      }
    ]
  };

  if (typeof window.mountReadingFullExam === "function") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        window.mountReadingFullExam(EXAM_1);
      });
    } else {
      window.mountReadingFullExam(EXAM_1);
    }
  }
})();
