/* ==========================================================================
   Band 7.5+ IELTS Studio — Context Lexicon & Grammar Corpus
   4 Thematic Series · 12 Episodes (6 IELTS Core + 3 Biz & Finance + 3 Classics)
   96 Linked Lexemes · 72 Cloze Drills · 24 Grammar-in-Action Micro-Rewrites
   100% Offline file:// Ready | Chinese glosses revealed strictly on click
   ========================================================================== */
(function (global) {
  "use strict";

  var GRAMMAR_TAGS = [
    {
      id: "word-form",
      label: "Word-Form Pairs",
      short: "Word Form",
      desc: "Verb/noun/adjective boundary errors (e.g., lose vs. loss, distract vs. distraction, erode vs. erosion)."
    },
    {
      id: "uncountable-sv",
      label: "Uncountable & S–V",
      short: "Uncountable S–V",
      desc: "Uncountable nouns and subject-verb agreement traps (e.g., equipment facilitates, aluminium is)."
    },
    {
      id: "prep-frame",
      label: "Prep & Infinitive Frame",
      short: "Prep / Infinitive",
      desc: "Verb and adjective valency frames (e.g., capable of + -ing, enable sb to do, susceptible to, attribute X to Y)."
    },
    {
      id: "article-chunk",
      label: "Article & Fixed Chunk",
      short: "Article / Chunk",
      desc: "Article discipline and multi-word academic frames (e.g., at an earlier age, take precedence over)."
    },
    {
      id: "register",
      label: "Academic Register",
      short: "Register",
      desc: "Upgrading informal words and vague verbs to Band 8 academic precision (e.g., children/adolescents vs. kids)."
    },
    {
      id: "precision",
      label: "Analytical Precision",
      short: "Precision",
      desc: "High-leverage analytical nouns and verbs for causal reasoning, risk, and policy trade-offs."
    }
  ];

  var SERIES = [
    /* ======================================================================
       SERIES 1: COGNITION, TECHNOLOGY & DIGITAL ENGAGEMENT
       ====================================================================== */
    {
      id: "s1",
      code: "Series 1",
      title: "Cognition, Technology & Digital Engagement",
      subtitle: "From childhood attention fragmentation to algorithmic feeds and commercial digital monetisation.",
      arcDescription: "Connects IELTS Writing Task 2 (attention & digital habits) and Academic Reading (algorithmic personalisation) with digital platform strategy.",
      episodes: [
        /* ---------------- S1-E1: IELTS Core (WT2-2) ---------------- */
        {
          id: "s1e1",
          seriesId: "s1",
          epNum: 1,
          title: "Attention Fragmentation and Structured Supervision",
          sourceType: "ielts",
          sourceBadge: "IELTS Core · WT2-2",
          sourceCitation: "Academic Writing Task 2 · Digital Attention, Focus & Supervision",
          ieltsLink: "writing.html?task=WT2-2#practice",
          ieltsLinkLabel: "Practice in Writing",
          logicChain: ["1. Ubiquity & Trigger", "2. Cognitive Mechanism", "3. Long-Term Cost", "4. Structured Intervention"],
          passage: "Smartphones and short-form video platforms have become {{lex_ubiquitous|ubiquitous}} across modern households, exposing children to rapid digital stimulation {{lex_earlier_age|at an earlier age}} than any previous generation. Because these feeds are engineered around constant alerts and autoplay loops, they create relentless {{lex_distraction|distractions}} that interrupt deep reading and homework. When young learners repeatedly switch tasks every few minutes, they gradually {{lex_lose|lose}} the mental stamina required to stay focused on demanding subjects. Over time, such fragmented habits can {{lex_erode|erode}} sustained concentration and leave students less {{lex_capable_of|capable of}} tackling multi-step academic problems independently. Although some commentators fear that early screen dependence causes {{lex_irreversible|irreversible}} cognitive harm, educational psychologists argue that deliberate boundaries still make a decisive difference. Specifically, setting device-free study windows and modelling calm reading habits can {{lex_enable|enable}} children to navigate technology productively without surrendering their focus.",
          lexemes: [
            {
              id: "lex_ubiquitous",
              headword: "ubiquitous",
              surface: "ubiquitous",
              pos: "adj.",
              chainStep: 0,
              grammarTag: "register",
              enDef: "Present, appearing, or found everywhere in everyday life; far more precise than 'everywhere' or 'very common'.",
              grammarHook: "Predicative or attributive adjective: 'become ubiquitous across [place]' or 'ubiquitous smartphones'. Do not pair with 'very' (already absolute in meaning).",
              collocations: ["become ubiquitous across", "ubiquitous presence", "ubiquitous digital devices"],
              wordFamily: ["ubiquitous (adj.)", "ubiquity (n. [U])", "ubiquitously (adv.)"],
              nativeExample: "Contactless payment terminals have become ubiquitous across Hong Kong's retail and transit networks.",
              relatedIds: ["lex_distraction", "lex_earlier_age", "lex_curate"],
              cnMeaning: "无处不在的；极为普遍的",
              cnTrap: "高分语域替换：替代 everywhere / seen everywhere；注意本身已含极致含义，不要写 very ubiquitous。"
            },
            {
              id: "lex_earlier_age",
              headword: "at an earlier age",
              surface: "at an earlier age",
              pos: "prep. phrase",
              chainStep: 0,
              grammarTag: "article-chunk",
              enDef: "Younger in life than before or than usual; requires the indefinite article 'an' before the singular countable noun 'age'.",
              grammarHook: "Fixed article chunk: always write 'at an earlier age' (or 'at an early age'), NEVER 'at earlier age'.",
              collocations: ["expose children at an earlier age", "enter formal schooling at an earlier age", "at an early age"],
              wordFamily: ["at an earlier age (phrase)", "from an early age (phrase)"],
              nativeExample: "Children today acquire digital fluency at an earlier age, yet they still need structured offline routines.",
              relatedIds: ["lex_ubiquitous", "lex_adolescents", "lex_predisposition"],
              cnMeaning: "在更小的年纪；更早的时候",
              cnTrap: "高频冠词丢分点（GRA-ERR）：age 此处为单数可数名词，绝对不能漏掉 an（❌ at earlier age → ✅ at an earlier age）。"
            },
            {
              id: "lex_distraction",
              headword: "distraction",
              surface: "distractions",
              pos: "noun [C/U]",
              chainStep: 1,
              grammarTag: "word-form",
              enDef: "Something that diverts attention away from a task or goal; countable when referring to specific sources (alerts, pop-ups).",
              grammarHook: "Noun vs. verb boundary: 'distraction(s)' is the noun; 'distract' is ONLY a verb ('alerts distract students', NOT 'create distract').",
              collocations: ["relentless distractions", "minimise classroom distractions", "a constant source of distraction"],
              wordFamily: ["distract (v.)", "distraction (n.)", "distracted (adj.)", "distracting (adj.)"],
              nativeExample: "Turning off non-essential notifications eliminates the most frequent distractions during exam revision.",
              relatedIds: ["lex_lose", "lex_erode", "lex_friction"],
              cnMeaning: "分心事物；干扰",
              cnTrap: "高频词性混用（LR-COLL）：distract 只能作动词，不可直接跟在 create / cause 后作名词（❌ create distract → ✅ create distractions）。"
            },
            {
              id: "lex_lose",
              headword: "lose",
              surface: "lose",
              pos: "verb",
              chainStep: 1,
              grammarTag: "word-form",
              enDef: "To gradually cease to have or retain a quality, ability, or resource.",
              grammarHook: "Verb vs. noun trap: 'lose' (/luːz/) is the verb (lose–lost–lost); 'loss' (/lɒs/) is strictly a noun ('suffer a loss', NEVER 'they loss focus').",
              collocations: ["lose mental stamina", "lose concentration", "lose ground to competitors"],
              wordFamily: ["lose (v.)", "loss (n.)", "losing (adj./participle)"],
              nativeExample: "If readers skim only headlines, they gradually lose the patience required for nuanced arguments.",
              relatedIds: ["lex_distraction", "lex_erode", "lex_erosion"],
              cnMeaning: "失去；丧失（动词）",
              cnTrap: "极高频拼写与词性陷阱（LR-COLL）：lose 是动词，loss 是名词！切忌写出 ❌ they loss concentration 或 ❌ concentration losing。"
            },
            {
              id: "lex_erode",
              headword: "erode",
              surface: "erode",
              pos: "verb",
              chainStep: 2,
              grammarTag: "register",
              enDef: "To gradually weaken, wear away, or diminish an ability, trust, or advantage over time.",
              grammarHook: "Transitive academic verb: 'X erodes Y' (e.g., 'fragmented habits erode concentration'). Stronger and more natural than 'undermine losing'.",
              collocations: ["erode sustained concentration", "erode public trust", "erode profit margins"],
              wordFamily: ["erode (v.)", "erosion (n. [U])", "erosive (adj.)"],
              nativeExample: "Prolonged inflation can quietly erode household purchasing power even when nominal wages rise.",
              relatedIds: ["lex_erosion", "lex_lose", "lex_deteriorate"],
              cnMeaning: "逐渐削弱；侵蚀",
              cnTrap: "地道高分搭配：表达“削弱专注力/信任/利润率”直接用 erode + 名词，替代生硬的 ❌ concentration undermining。"
            },
            {
              id: "lex_capable_of",
              headword: "capable of",
              surface: "capable of",
              pos: "adj. + prep.",
              chainStep: 2,
              grammarTag: "prep-frame",
              enDef: "Having the ability, capacity, or skill required to perform a specific action.",
              grammarHook: "Mandatory preposition frame: 'capable of + V-ing / noun' (NEVER 'capable to do'). Contrast with 'able to + V'.",
              collocations: ["capable of tackling", "capable of sustaining focus", "capable of independent analysis"],
              wordFamily: ["capable (adj.)", "capability (n.)", "incapable of (adj.)"],
              nativeExample: "Well-trained analysts are capable of distinguishing temporary noise from structural shifts.",
              relatedIds: ["lex_enable", "lex_susceptible_to", "lex_cognitive"],
              cnMeaning: "有能力做……的",
              cnTrap: "高频搭配红线（GRA-ERR）：受 able to 干扰极易误写成 ❌ capable to tackle，必须锁定 ✅ capable of + V-ing。"
            },
            {
              id: "lex_irreversible",
              headword: "irreversible",
              surface: "irreversible",
              pos: "adj.",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "Impossible to undo, reverse, or restore to an earlier state.",
              grammarHook: "Do not confuse with 'inconvertible' (a finance term for currencies/bonds). Use 'irreversible' for damage, decline, or change.",
              collocations: ["irreversible cognitive harm", "irreversible environmental damage", "an irreversible shift"],
              wordFamily: ["reverse (v.)", "reversible (adj.)", "irreversible (adj.)", "irreversibly (adv.)"],
              nativeExample: "Delaying coastal protection could trigger irreversible damage to low-lying wetland ecosystems.",
              relatedIds: ["lex_erode", "lex_repercussions", "lex_deteriorate"],
              cnMeaning: "不可逆转的；无法挽回的",
              cnTrap: "精准选词纠偏（LR-COLL）：表达“不可逆的损害”用 irreversible，不要误用金融术语 ❌ inconvertible（不可兑换的）。"
            },
            {
              id: "lex_enable",
              headword: "enable",
              surface: "enable",
              pos: "verb",
              chainStep: 3,
              grammarTag: "prep-frame",
              enDef: "To give someone the means, framework, or opportunity to do something effectively.",
              grammarHook: "Infinitive frame: 'enable + someone + to + V' (formal). Contrast with 'let + someone + bare V' (NEVER 'let sb to V').",
              collocations: ["enable children to navigate", "enable firms to scale", "enable regulators to intervene"],
              wordFamily: ["enable (v.)", "enabler (n.)", "enabling (adj.)"],
              nativeExample: "Clear feedback loops enable learners to spot recurring grammar slips before exam day.",
              relatedIds: ["lex_capable_of", "lex_autonomy", "lex_incentivise"],
              cnMeaning: "使能够；赋能",
              cnTrap: "动词句型红线（GRA-ERR）：千万别写 ❌ let children to navigate！用 let 必须不带 to（let sb do），正式书面语优先用 ✅ enable sb to do。"
            }
          ],
          cloze: [
            {
              id: "s1e1_c1",
              before: "Children are now exposed to interactive screens at",
              after: "earlier age than their parents were.",
              cue: "article",
              accepted: ["an"],
              grammarTag: "article-chunk",
              explanation: "Fixed singular countable phrase: 'at an earlier age' requires 'an' before the vowel sound in 'earlier'."
            },
            {
              id: "s1e1_c2",
              before: "Constant push notifications create frequent",
              after: "that break a student's train of thought.",
              cue: "distract → plural noun",
              accepted: ["distractions"],
              grammarTag: "word-form",
              explanation: "After 'create frequent', a plural noun is required ('distractions'), never the verb 'distract'."
            },
            {
              id: "s1e1_c3",
              before: "Without device-free study blocks, young learners gradually",
              after: "the stamina needed for extended essays.",
              cue: "loss / lose → verb",
              accepted: ["lose"],
              grammarTag: "word-form",
              explanation: "'lose' is the verb meaning to cease having; 'loss' is strictly a noun."
            },
            {
              id: "s1e1_c4",
              before: "Habitual multitasking leaves students less capable",
              after: "sustaining deep concentration for forty minutes.",
              cue: "preposition",
              accepted: ["of"],
              grammarTag: "prep-frame",
              explanation: "'capable' always takes 'of + V-ing / noun', never 'to'."
            },
            {
              id: "s1e1_c5",
              before: "Structured evening routines can",
              after: "children to balance digital recreation with focused study.",
              cue: "formal verb (+ sb + to V)",
              accepted: ["enable"],
              grammarTag: "prep-frame",
              explanation: "'enable + object + to + verb' is formal and grammatically sound; 'let' cannot take 'to'."
            },
            {
              id: "s1e1_c6",
              before: "Few researchers claim that early smartphone habits cause completely",
              after: "damage to attention spans.",
              cue: "reverse → negative adj.",
              accepted: ["irreversible"],
              grammarTag: "precision",
              explanation: "'irreversible' means impossible to undo (not 'inconvertible')."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 4 word-form, article, and verb-frame slips in this Band 5.5 sentence:",
              flawedSentence: "Because kids use phones at earlier age, constant distract makes them loss focus and less capable to study.",
              slipsCount: 4,
              modelFix: "Because children use phones at an earlier age, constant distractions cause them to lose focus and leave them less capable of studying.",
              keyRules: [
                "kids → children (academic register)",
                "at earlier age → at an earlier age (missing article)",
                "distract → distractions (verb used as noun); loss → lose (noun used as verb)",
                "capable to study → capable of studying (preposition + gerund frame)"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain Band 6 sentence into a crisp Band 8 academic sentence using at least 2 target words:",
              baseSentence: "Smartphones are everywhere today, and they slowly hurt children's focus, so parents should help kids use them well.",
              requiredLexIds: ["lex_ubiquitous", "lex_erode", "lex_enable"],
              band8Model: "Although smartphones have become ubiquitous and can gradually erode sustained concentration, clear household boundaries enable children to use technology productively.",
              whyBetter: "Replaces vague 'everywhere / slowly hurt / help kids' with precise academic collocations ('become ubiquitous', 'erode sustained concentration', 'enable children to') in one balanced concessive clause."
            }
          }
        },

        /* ---------------- S1-E2: IELTS Core (Reading Exam 2 P3) ---------------- */
        {
          id: "s1e2",
          seriesId: "s1",
          epNum: 2,
          title: "The Paradox of Algorithmic Personalisation",
          sourceType: "ielts",
          sourceBadge: "IELTS Core · Reading Exam 2 P3",
          sourceCitation: "Adapted from IELTS Workbench Full Reading Exam 2, Passage 3 (Algorithmic Personalisation)",
          ieltsLink: "reading.html?exam=t2#practice",
          ieltsLinkLabel: "Practice in Reading",
          logicChain: ["1. Feed Curation", "2. Feedback Loop", "3. Cognitive Cost", "4. Agency & Autonomy"],
          passage: "Recommendation engines promised to liberate users from information overload by learning individual preferences and {{lex_curate|curating}} tailored streams of news, music, and video. In practice, however, engagement-driven ranking models tend to {{lex_reinforce|reinforce}} existing tastes rather than broaden intellectual horizons. Because {{lex_adolescents|adolescents}} are still forming independent habits of judgement, researchers warn that they are particularly {{lex_susceptible_to|susceptible to}} narrow feedback loops that reward outrage or passive scrolling. Critics contend that this gradual {{lex_erosion|erosion}} of accidental discovery—often termed {{lex_serendipity|serendipity}}—reduces exposure to unfamiliar viewpoints and weakens shared civic debate. Even when users feel satisfied in the short term, over-reliance on automated feeds can narrow {{lex_cognitive|cognitive}} flexibility, since algorithms spare individuals the effort of searching, comparing, and verifying sources themselves. Restoring genuine user {{lex_autonomy|autonomy}} therefore requires transparent ranking controls rather than opaque default playlists.",
          lexemes: [
            {
              id: "lex_curate",
              headword: "curate",
              surface: "curating",
              pos: "verb",
              chainStep: 0,
              grammarTag: "register",
              enDef: "To select, organise, and present content carefully for a specific audience or purpose.",
              grammarHook: "Transitive verb: 'curate + content/feeds/collections'. Often appears as participial phrase ('by curating tailored streams').",
              collocations: ["curate tailored streams", "algorithmically curated feeds", "curate a balanced portfolio"],
              wordFamily: ["curate (v.)", "curation (n. [U])", "curator (n.)"],
              nativeExample: "Editorial newsletters add value by curating high-signal analysis rather than flooding readers with raw headlines.",
              relatedIds: ["lex_ubiquitous", "lex_reinforce", "lex_retention"],
              cnMeaning: "策展；精选并编排（内容/信息流）",
              cnTrap: "比 choose / pick 更具学术与科技商业语感，常用于媒体、算法推荐和内容平台话题。"
            },
            {
              id: "lex_reinforce",
              headword: "reinforce",
              surface: "reinforce",
              pos: "verb",
              chainStep: 1,
              grammarTag: "precision",
              enDef: "To strengthen an existing belief, behaviour, or pattern through repeated feedback.",
              grammarHook: "Transitive verb: 'reinforce + bias/tastes/inequality'. Connects directly to 'self-reinforcing' in Series 2 (Soros).",
              collocations: ["reinforce existing tastes", "reinforce confirmation bias", "mutually reinforcing"],
              wordFamily: ["reinforce (v.)", "reinforcement (n. [U])", "self-reinforcing (adj.)"],
              nativeExample: "Echo chambers reinforce pre-existing assumptions by filtering out dissenting evidence.",
              relatedIds: ["lex_self_reinforcing", "lex_curate", "lex_susceptible_to"],
              cnMeaning: "强化；加深（观念/趋势）",
              cnTrap: "雅思 Task 2 和金融分析双高频词：和 Series 2 索罗斯的 self-reinforcing（自我强化）直接呼应。"
            },
            {
              id: "lex_adolescents",
              headword: "adolescents",
              surface: "adolescents",
              pos: "noun [C]",
              chainStep: 1,
              grammarTag: "register",
              enDef: "Young people transitioning from childhood to adulthood (roughly ages 12–18); formal academic replacement for 'kids' or 'teens'.",
              grammarHook: "Countable plural noun: 'adolescents are...' (takes plural verb). Avoid repeating 'kids' in Task 2 essays.",
              collocations: ["adolescents and young adults", "impressionable adolescents", "adolescent development"],
              wordFamily: ["adolescent (n./adj.)", "adolescence (n. [U])"],
              nativeExample: "Sleep deprivation disproportionately affects adolescents whose circadian rhythms shift later during secondary school.",
              relatedIds: ["lex_earlier_age", "lex_susceptible_to", "lex_predisposition"],
              cnMeaning: "青少年（学术正式用词）",
              cnTrap: "语域升级关键词（LR-COLL）：雅思写作严禁反复出现 kids，按年龄段精准替换为 children / adolescents / young learners。"
            },
            {
              id: "lex_susceptible_to",
              headword: "susceptible to",
              surface: "susceptible to",
              pos: "adj. + prep.",
              chainStep: 1,
              grammarTag: "prep-frame",
              enDef: "Likely or liable to be influenced, harmed, or affected by a particular force or risk.",
              grammarHook: "Mandatory preposition: 'be susceptible to + noun / V-ing' (NEVER 'susceptible of' or 'susceptible for' in this sense).",
              collocations: ["particularly susceptible to", "susceptible to manipulation", "susceptible to market volatility"],
              wordFamily: ["susceptible (adj.)", "susceptibility (n. [U])"],
              nativeExample: "Highly leveraged firms are especially susceptible to abrupt rises in borrowing costs.",
              relatedIds: ["lex_capable_of", "lex_volatility", "lex_predisposition"],
              cnMeaning: "易受……影响的；对……敏感脆弱的",
              cnTrap: "介词固定骨架：必须搭配 to（be susceptible to + 名词/动名词），既是雅思阅读高频词，也是金融风险分析常用词。"
            },
            {
              id: "lex_erosion",
              headword: "erosion",
              surface: "erosion",
              pos: "noun [U]",
              chainStep: 2,
              grammarTag: "word-form",
              enDef: "The gradual weakening or wearing away of a standard, institution, or habit (noun form of 'erode').",
              grammarHook: "Uncountable noun: 'the erosion of + [noun]' takes a SINGULAR verb ('this erosion weakens...', NOT 'weaken').",
              collocations: ["gradual erosion of", "erosion of public trust", "margin erosion"],
              wordFamily: ["erode (v.)", "erosion (n. [U])", "erosive (adj.)"],
              nativeExample: "A steady erosion of brand loyalty often precedes a visible drop in quarterly revenue.",
              relatedIds: ["lex_erode", "lex_lose", "lex_contraction"],
              recycledNote: "Recycled from S1-E1: verb 'erode' upgraded to nominalised noun 'erosion of' for formal subject variety.",
              cnMeaning: "侵蚀；逐步削弱（名词）",
              cnTrap: "跨篇复现 + 名词化升级：由 S1-E1 动词 erode 派生；作主语时为不可数单数，谓语必须用三单。"
            },
            {
              id: "lex_serendipity",
              headword: "serendipity",
              surface: "serendipity",
              pos: "noun [U]",
              chainStep: 2,
              grammarTag: "uncountable-sv",
              enDef: "The occurrence of valuable or pleasant discoveries by chance rather than deliberate search.",
              grammarHook: "Uncountable noun: never pluralised ('serendipity fosters innovation', singular verb).",
              collocations: ["accidental serendipity", "preserve intellectual serendipity", "serendipitous discovery"],
              wordFamily: ["serendipity (n. [U])", "serendipitous (adj.)"],
              nativeExample: "Browsing physical library shelves encourages a degree of serendipity that narrow search queries rarely replicate.",
              relatedIds: ["lex_erosion", "lex_curate", "lex_autonomy"],
              cnMeaning: "意外发现的机缘；不期而遇的好运",
              cnTrap: "不可数名词，不可加 -s；极佳的 Band 8 精准概念词，用于科技算法与创新类话题。"
            },
            {
              id: "lex_cognitive",
              headword: "cognitive",
              surface: "cognitive",
              pos: "adj.",
              chainStep: 2,
              grammarTag: "register",
              enDef: "Relating to mental processes of perception, memory, reasoning, and problem-solving.",
              grammarHook: "Attributive adjective placed before nouns ('cognitive flexibility / load / stamina'). Pair with specific nouns instead of vague 'cognitive activities'.",
              collocations: ["cognitive flexibility", "cognitive load", "cognitive stamina"],
              wordFamily: ["cognition (n. [U])", "cognitive (adj.)", "cognitively (adv.)"],
              nativeExample: "Breaking complex data into structured exhibits lowers cognitive load for senior decision-makers.",
              relatedIds: ["lex_capable_of", "lex_distraction", "lex_autonomy"],
              cnMeaning: "认知的；思维过程的",
              cnTrap: "搭配精准度（CC-MECH）：避免反复笼统写 cognitive activities，改为具体搭配 cognitive flexibility / cognitive load / cognitive stamina。"
            },
            {
              id: "lex_autonomy",
              headword: "autonomy",
              surface: "autonomy",
              pos: "noun [U]",
              chainStep: 3,
              grammarTag: "uncountable-sv",
              enDef: "The right or capacity to make independent, self-directed decisions without external control.",
              grammarHook: "Uncountable noun: no plural form, no 'a/an' ('restore user autonomy', 'autonomy requires...').",
              collocations: ["user autonomy", "preserve editorial autonomy", "professional autonomy"],
              wordFamily: ["autonomy (n. [U])", "autonomous (adj.)", "autonomously (adv.)"],
              nativeExample: "Granting local managers greater operational autonomy accelerated response times across regional stores.",
              relatedIds: ["lex_enable", "lex_accountability", "lex_friction"],
              cnMeaning: "自主权；独立决策能力",
              cnTrap: "不可数名词：不要写 ❌ an autonomy 或 ❌ autonomies；作主语时谓语动词用单数。"
            }
          ],
          cloze: [
            {
              id: "s1e2_c1",
              before: "Engagement algorithms often",
              after: "pre-existing views instead of exposing users to contrasting arguments.",
              cue: "strengthen (v.)",
              accepted: ["reinforce"],
              grammarTag: "precision",
              explanation: "'reinforce' is the precise academic verb for strengthening existing beliefs or patterns."
            },
            {
              id: "s1e2_c2",
              before: "Researchers warn that",
              after: "are especially vulnerable to social comparison on image-based platforms.",
              cue: "formal plural for teens",
              accepted: ["adolescents"],
              grammarTag: "register",
              explanation: "'adolescents' replaces informal 'kids/teens' and agrees with the plural verb 'are'."
            },
            {
              id: "s1e2_c3",
              before: "Young viewers remain highly susceptible",
              after: "emotionally charged headlines engineered to trigger clicks.",
              cue: "preposition",
              accepted: ["to"],
              grammarTag: "prep-frame",
              explanation: "'susceptible' strictly collocates with 'to'."
            },
            {
              id: "s1e2_c4",
              before: "The gradual",
              after: "of intellectual serendipity narrows public debate.",
              cue: "erode → noun [U]",
              accepted: ["erosion"],
              grammarTag: "word-form",
              explanation: "After 'The gradual', a noun is required ('erosion'), matching singular verb 'narrows'."
            },
            {
              id: "s1e2_c5",
              before: "Genuine user autonomy",
              after: "clear opt-out controls rather than hidden default settings.",
              cue: "require → S–V form",
              accepted: ["requires"],
              grammarTag: "uncountable-sv",
              explanation: "'autonomy' is an uncountable singular noun, so the verb takes third-person singular '-s' ('requires')."
            },
            {
              id: "s1e2_c6",
              before: "Relying entirely on automated feeds can reduce",
              after: "flexibility over the long term.",
              cue: "cognition → adj.",
              accepted: ["cognitive"],
              grammarTag: "word-form",
              explanation: "Adjective 'cognitive' modifies the noun 'flexibility'."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Correct the 3 grammar and register slips in this sentence:",
              flawedSentence: "Teenage kids are very susceptible for echo chambers, and this erode of independent thinking weaken their autonomies.",
              slipsCount: 3,
              modelFix: "Adolescents are highly susceptible to echo chambers, and this erosion of independent thinking weakens their autonomy.",
              keyRules: [
                "Teenage kids → Adolescents (formal register)",
                "susceptible for → susceptible to (preposition frame)",
                "erode → erosion (noun) + weakens (singular S–V) + autonomy (uncountable, no -ies)"
              ]
            },
            upgrade: {
              prompt: "Rewrite this basic sentence into Band 8 academic prose using at least 2 target words:",
              baseSentence: "Algorithms pick videos for users and make their old ideas stronger, which takes away their freedom to choose.",
              requiredLexIds: ["lex_curate", "lex_reinforce", "lex_autonomy"],
              band8Model: "By curating personalised video feeds that reinforce existing preferences, ranking algorithms can gradually narrow user autonomy.",
              whyBetter: "Uses a concise 'By + V-ing' participial opener and exact C1/C2 lexical collocations ('curating personalised feeds', 'reinforce existing preferences', 'user autonomy')."
            }
          }
        },

        /* ---------------- S1-E3: Business & Finance (Digital Strategy) ---------------- */
        {
          id: "s1e3",
          seriesId: "s1",
          epNum: 3,
          title: "Monetising Digital Engagement Without Alienating Users",
          sourceType: "workspace",
          sourceBadge: "Biz & Finance · Digital Strategy",
          sourceCitation: "Business & Economics · Digital Platform Monetisation & Retail Strategy",
          ieltsLink: "writing.html?task=WT2-6#practice",
          ieltsLinkLabel: "Apply in Writing",
          logicChain: ["1. Revenue Base", "2. Engagement Loop", "3. Conversion Friction", "4. Net Incremental Lift"],
          passage: "When a traditional mall operator launches a shopper-engagement app, management must distinguish core leasing income from {{lex_ancillary|ancillary}} digital revenues such as targeted promotions and paid parking. Because fixed retail rent depends directly on leasable area and {{lex_occupancy|occupancy}}, an app only justifies its development budget if it lifts footfall enough to strengthen tenant {{lex_retention|retention}} at lease renewal. However, aggressive push notifications or clunky loyalty sign-ups introduce user {{lex_friction|friction}} that drives rapid app {{lex_churn|churn}} within the first thirty days. Similarly, in digital publishing, erecting a hard paywall too abruptly can depress visitor {{lex_conversion|conversion}} and even {{lex_cannibalise|cannibalise}} high-margin display advertising. Disciplined product leaders therefore run controlled pilots to isolate truly {{lex_incremental|incremental}} profit rather than mistaking shifted existing spending for genuine growth.",
          lexemes: [
            {
              id: "lex_ancillary",
              headword: "ancillary",
              surface: "ancillary",
              pos: "adj.",
              chainStep: 0,
              grammarTag: "register",
              enDef: "Providing secondary, supplementary support or revenue alongside a core business activity.",
              grammarHook: "Attributive adjective: 'ancillary revenue / services / fees'. Avoid spelling errors (one 'c', double 'l').",
              collocations: ["ancillary revenue", "ancillary services", "ancillary fees"],
              wordFamily: ["ancillary (adj./n.)"],
              nativeExample: "Budget airlines increasingly rely on ancillary fees from baggage and seat selection to protect operating margins.",
              relatedIds: ["lex_occupancy", "lex_incremental", "lex_auxiliary"],
              cnMeaning: "辅助的；附属的（收入/服务）",
              cnTrap: "咨询/投研高频词：描述主营业务之外的增值收入（如商场广告、停车费）极精准；注意拼写 an-cil-lary（单 c 双 l）。"
            },
            {
              id: "lex_occupancy",
              headword: "occupancy",
              surface: "occupancy",
              pos: "noun [U]",
              chainStep: 0,
              grammarTag: "uncountable-sv",
              enDef: "The proportion of available spaces (stores, hotel rooms, offices) that are leased or in use.",
              grammarHook: "Uncountable noun: 'occupancy rises / remains high' (singular verb); commonly paired with 'rate' ('occupancy rate').",
              collocations: ["occupancy rate", "boost mall occupancy", "full occupancy"],
              wordFamily: ["occupy (v.)", "occupancy (n. [U])", "occupant (n.)"],
              nativeExample: "Raising mid-tier mall occupancy from 80% to 90% unlocks substantial high-margin rental upside.",
              relatedIds: ["lex_ancillary", "lex_retention", "lex_penetration"],
              cnMeaning: "出租率；入住率；占用率",
              cnTrap: "商业建模核心词：作不可数名词使用（occupancy rises），在商业地产与酒店分析中是核心运营指标。"
            },
            {
              id: "lex_retention",
              headword: "retention",
              surface: "retention",
              pos: "noun [U]",
              chainStep: 1,
              grammarTag: "uncountable-sv",
              enDef: "The continued possession, use, or loyalty of customers, tenants, or employees over time.",
              grammarHook: "Uncountable noun: never 'retentions'. Takes singular verb ('customer retention improves profitability').",
              collocations: ["tenant retention", "customer retention rate", "drive long-term retention"],
              wordFamily: ["retain (v.)", "retention (n. [U])", "retentive (adj.)"],
              nativeExample: "Improving annual subscriber retention by five percentage points often outweighs spending heavily on new acquisitions.",
              relatedIds: ["lex_churn", "lex_curate", "lex_replenishment"],
              cnMeaning: "留存；续约保持（客户/租户/人才）",
              cnTrap: "不可数名词，与动词 retain 对应；与 churn（流失）构成商业分析最经典反义对。"
            },
            {
              id: "lex_friction",
              headword: "friction",
              surface: "friction",
              pos: "noun [U]",
              chainStep: 2,
              grammarTag: "uncountable-sv",
              enDef: "Unnecessary effort, delay, or annoyance that slows down a user workflow or commercial transaction.",
              grammarHook: "Uncountable noun: 'reduce / introduce friction' (NEVER 'a friction' or 'frictions' in product/business English).",
              collocations: ["introduce user friction", "eliminate checkout friction", "channel friction"],
              wordFamily: ["friction (n. [U])", "frictionless (adj.)"],
              nativeExample: "One-click checkout removes payment friction and raises mobile order completion rates.",
              relatedIds: ["lex_churn", "lex_conversion", "lex_distraction"],
              cnMeaning: "摩擦；体验阻力；流程卡点",
              cnTrap: "不可数名词（GRA-ERR）：商业语境下不加冠词也不加复数（❌ reduce a friction → ✅ reduce friction）。"
            },
            {
              id: "lex_churn",
              headword: "churn",
              surface: "churn",
              pos: "noun [U] / verb",
              chainStep: 2,
              grammarTag: "uncountable-sv",
              enDef: "The rate at which existing customers, users, or subscribers stop using a product or cancel a service.",
              grammarHook: "Uncountable noun ('customer churn accelerates', singular verb) or intransitive verb ('subscribers churn after the trial').",
              collocations: ["accelerate customer churn", "churn rate", "curb early churn"],
              wordFamily: ["churn (n. [U]/v.)"],
              nativeExample: "Raising subscription prices without upgrading content quality typically triggers a spike in monthly churn.",
              relatedIds: ["lex_retention", "lex_friction", "lex_contraction"],
              cnMeaning: "客户流失（率）",
              cnTrap: "不可数名词：直接说 customer churn / curb churn，避免中式直译 ❌ customer losing rate。"
            },
            {
              id: "lex_conversion",
              headword: "conversion",
              surface: "conversion",
              pos: "noun [U/C]",
              chainStep: 2,
              grammarTag: "word-form",
              enDef: "The process of turning visitors, leads, or free users into paying customers.",
              grammarHook: "Noun form of 'convert': 'drive/depress conversion' (uncountable rate) vs. 'convert visitors into subscribers' (verb + into).",
              collocations: ["paid conversion rate", "depress visitor conversion", "convert free readers into subscribers"],
              wordFamily: ["convert (v.)", "conversion (n.)", "convertible (adj.)"],
              nativeExample: "Metered paywalls let readers sample three articles first, lifting paid conversion among engaged visitors.",
              relatedIds: ["lex_friction", "lex_cannibalise", "lex_penetration"],
              cnMeaning: "转化；付费转化（率）",
              cnTrap: "动词与名词区分：convert A into B（动词），conversion rate（名词）；注意拼写是 -sion 不是 -tion。"
            },
            {
              id: "lex_cannibalise",
              headword: "cannibalise",
              surface: "cannibalise",
              pos: "verb",
              chainStep: 3,
              grammarTag: "precision",
              enDef: "To reduce the sales, revenue, or traffic of one's own existing product by introducing a new product or channel.",
              grammarHook: "Transitive verb: 'X cannibalises Y' (UK '-ise' / US '-ize' both valid in IELTS, just stay consistent).",
              collocations: ["cannibalise existing sales", "cannibalise ad revenue", "avoid product cannibalisation"],
              wordFamily: ["cannibalise (v.)", "cannibalisation (n. [U])"],
              nativeExample: "Launching a discounted economy line can cannibalise flagship store sales if brand positioning overlaps.",
              relatedIds: ["lex_incremental", "lex_substitution", "lex_conversion"],
              cnMeaning: "自我蚕食；内部替代（抢占自家原有收入）",
              cnTrap: "商业案例点睛动词：精确表达“新品抢老品销量/付费墙伤广告收入”，比 eat own sales 专业得多。"
            },
            {
              id: "lex_incremental",
              headword: "incremental",
              surface: "incremental",
              pos: "adj.",
              chainStep: 3,
              grammarTag: "precision",
              enDef: "Representing net additional gain, cost, or change produced specifically by a new action beyond the baseline.",
              grammarHook: "Attributive adjective: 'incremental revenue / profit / cost'. Pairs naturally with 'net' or 'truly'.",
              collocations: ["incremental profit", "incremental revenue lift", "incremental operating costs"],
              wordFamily: ["increment (n.)", "incremental (adj.)", "incrementally (adv.)"],
              nativeExample: "A promotion is value-accretive only when incremental gross margin exceeds the cost of the discount.",
              relatedIds: ["lex_cannibalise", "lex_ancillary", "lex_feasible"],
              cnMeaning: "增量的；净新增的",
              cnTrap: "咨询与金融必备精准词：区分“原有转移”和“真实净增量”（incremental profit），雅思图表或政策分析也极好用。"
            }
          ],
          cloze: [
            {
              id: "s1e3_c1",
              before: "Beyond base tenant rent, shopping malls earn",
              after: "income from parking fees and digital atrium signage.",
              cue: "supplementary (adj.)",
              accepted: ["ancillary"],
              grammarTag: "register",
              explanation: "'ancillary' precisely describes secondary revenue streams supporting a core business."
            },
            {
              id: "s1e3_c2",
              before: "Complex registration forms introduce unnecessary",
              after: "that causes new shoppers to abandon the app.",
              cue: "uncountable noun (no -s)",
              accepted: ["friction"],
              grammarTag: "uncountable-sv",
              explanation: "'friction' is uncountable in product and business English—never add 'a' or '-s'."
            },
            {
              id: "s1e3_c3",
              before: "Higher tenant",
              after: "reduces vacancy gaps and stabilises annual cash flows.",
              cue: "retain → noun [U]",
              accepted: ["retention"],
              grammarTag: "word-form",
              explanation: "Noun 'retention' fits as the subject of singular verb 'reduces'."
            },
            {
              id: "s1e3_c4",
              before: "An abrupt hard paywall may",
              after: "existing display advertising without generating enough subscriptions.",
              cue: "eat into own revenue (v.)",
              accepted: ["cannibalise", "cannibalize"],
              grammarTag: "precision",
              explanation: "'cannibalise/cannibalize' means eroding one's own existing revenue stream."
            },
            {
              id: "s1e3_c5",
              before: "Free trials aim to convert casual browsers",
              after: "long-term paying subscribers.",
              cue: "preposition",
              accepted: ["into"],
              grammarTag: "prep-frame",
              explanation: "'convert A into B' is the mandatory verb-preposition frame."
            },
            {
              id: "s1e3_c6",
              before: "Finance teams evaluate whether the new loyalty tier delivers truly",
              after: "profit after promotional expenses.",
              cue: "increment → adj.",
              accepted: ["incremental"],
              grammarTag: "precision",
              explanation: "'incremental profit' isolates net additional profit above the existing baseline."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 countability and word-form slips in this business case sentence:",
              flawedSentence: "A clunky sign-up creates many frictions, which increase customer churns and hurt paid convert.",
              slipsCount: 3,
              modelFix: "A clunky sign-up creates unnecessary friction, which increases customer churn and hurts paid conversion.",
              keyRules: [
                "many frictions → unnecessary friction (uncountable noun)",
                "increase customer churns → increases customer churn (singular S–V + uncountable)",
                "paid convert → paid conversion (verb used as noun)"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain business summary using at least 2 target words:",
              baseSentence: "The new mall app should make extra money from ads and keep shops staying longer without stealing old revenue.",
              requiredLexIds: ["lex_ancillary", "lex_retention", "lex_cannibalise"],
              band8Model: "The mobile app should unlock ancillary advertising revenue and strengthen tenant retention without cannibalising core leasing income.",
              whyBetter: "Compresses informal phrasing ('make extra money / keep shops staying / stealing old revenue') into crisp consulting-grade collocations."
            }
          }
        }
      ]
    },

    /* ======================================================================
       SERIES 2: MARKETS, RISK & REFLEXIVITY
       ====================================================================== */
    {
      id: "s2",
      code: "Series 2",
      title: "Markets, Risk & Reflexivity",
      subtitle: "Financial theory from Soros and Mandelbrot to live US & Hong Kong IPO pricing discipline.",
      arcDescription: "Synthesises classic market-theory essays (Soros, Mandelbrot) and capital-markets IPO analysis to sharpen analytical precision and causal grammar.",
      episodes: [
        /* ---------------- S2-E1: Classics (Soros) ---------------- */
        {
          id: "s2e1",
          seriesId: "s2",
          epNum: 1,
          title: "Fallibility, Reflexivity, and Financial Disequilibrium",
          sourceType: "books",
          sourceBadge: "Classics · George Soros",
          sourceCitation: "Financial Theory Classics · Reflexivity & Market Cycles",
          ieltsLink: "writing.html?task=WT2-4#practice",
          ieltsLinkLabel: "Apply in Writing",
          logicChain: ["1. Human Fallibility", "2. Flawed Paradigm", "3. Reflexive Boom-Bust", "4. Institutional Safeguard"],
          passage: "In his critique of financial crises, George Soros begins from a universal premise: human {{lex_fallibility|fallibility}} ensures that neither investors nor regulators ever possess complete knowledge. He argues that the {{lex_prevailing|prevailing}} doctrine of market fundamentalism—which insists that financial markets naturally tend toward stable {{lex_equilibrium|equilibrium}}—is dangerously misleading. Rather than treating periodic crashes as random accidents, Soros {{lex_attribute|attributes}} severe credit bubbles to a two-way feedback loop he calls reflexivity. When biased perceptions push asset prices higher, rising collateral values actually alter the underlying fundamentals, setting off a {{lex_self_reinforcing|self-reinforcing}} expansion that eventually becomes self-defeating. Because participants' views rarely match the idealised stability {{lex_postulate|postulated}} by classical textbooks, unchecked credit booms grow increasingly {{lex_unsustainable|unsustainable}} until a sharp reversal erupts. Soros therefore concludes that preserving the stability of the financial system must {{lex_precedence|take precedence over}} the short-term self-interest of individual market participants.",
          lexemes: [
            {
              id: "lex_fallibility",
              headword: "fallibility",
              surface: "fallibility",
              pos: "noun [U]",
              chainStep: 0,
              grammarTag: "uncountable-sv",
              enDef: "The inherent human tendency to make mistakes, misjudge evidence, or hold imperfect understanding.",
              grammarHook: "Uncountable noun: takes singular verb ('human fallibility ensures...', NEVER 'fallibilities ensure').",
              collocations: ["human fallibility", "acknowledge our own fallibility", "principle of fallibility"],
              wordFamily: ["fallible (adj.)", "infallible (adj.)", "fallibility (n. [U])"],
              nativeExample: "Recognising institutional fallibility encourages policymakers to build error-correction mechanisms into public programmes.",
              relatedIds: ["lex_refute", "lex_tenable", "lex_accountability"],
              cnMeaning: "易错性；认知不完美性",
              cnTrap: "索罗斯与波普尔体系核心词：不可数名词，作主语必配单数动词；写科技/政策/科学反思类雅思 Task 2 极具思辨深度。"
            },
            {
              id: "lex_prevailing",
              headword: "prevailing",
              surface: "prevailing",
              pos: "adj.",
              chainStep: 1,
              grammarTag: "register",
              enDef: "Existing, dominant, or most widely accepted at a particular time.",
              grammarHook: "Attributive adjective (almost always placed BEFORE the noun): 'the prevailing paradigm / view / consensus'.",
              collocations: ["prevailing paradigm", "prevailing wisdom", "prevailing market conditions"],
              wordFamily: ["prevail (v.)", "prevailing (adj.)", "prevalence (n. [U])"],
              nativeExample: "The new archaeological evidence directly challenges the prevailing assumption about early maritime trade.",
              relatedIds: ["lex_consensus", "lex_postulate", "lex_refute"],
              cnMeaning: "主流的；占主导地位的；盛行的",
              cnTrap: "替代 popular / mainstream 的绝佳 Band 8 形容词，几乎只作定语放在名词前（the prevailing view）。"
            },
            {
              id: "lex_equilibrium",
              headword: "equilibrium",
              surface: "equilibrium",
              pos: "noun [U/C]",
              chainStep: 1,
              grammarTag: "uncountable-sv",
              enDef: "A state of balance in which opposing economic, physical, or social forces offset one another.",
              grammarHook: "Usually uncountable in economics ('tend toward equilibrium', 'restore equilibrium'). Plural (rare): equilibria.",
              collocations: ["tend toward equilibrium", "unstable disequilibrium", "restore fiscal equilibrium"],
              wordFamily: ["equilibrium (n.)", "disequilibrium (n.)", "equilibrate (v.)"],
              nativeExample: "Supply shocks can push commodity prices far away from their long-run equilibrium for several quarters.",
              relatedIds: ["lex_convergence", "lex_asymmetry", "lex_calibrate"],
              cnMeaning: "均衡；平衡状态",
              cnTrap: "注意拼写 equi-lib-rium（只有一个 l）；搭配介词常为 tend toward equilibrium / in equilibrium。"
            },
            {
              id: "lex_attribute",
              headword: "attribute",
              surface: "attributes",
              pos: "verb + prep.",
              chainStep: 1,
              grammarTag: "prep-frame",
              enDef: "To regard an outcome or phenomenon as being caused by a particular factor.",
              grammarHook: "Mandatory frame: 'attribute [effect] to [cause]' OR passive '[effect] is attributed to [cause]'. Never swap cause and effect!",
              collocations: ["attribute bubbles to reflexivity", "largely attributed to", "misattribute correlation to causation"],
              wordFamily: ["attribute (v./n.)", "attribution (n. [U])", "attributable to (adj.)"],
              nativeExample: "Economists largely attribute the slowdown in housing starts to persistently elevated mortgage rates.",
              relatedIds: ["lex_correlation", "lex_confound", "lex_repercussions"],
              cnMeaning: "把……归因于……",
              cnTrap: "因果倒置高危陷阱：attribute [结果] to [原因]！如果把原因放前面就全反了；被动式 [结果] be attributed to [原因] 极适合雅思 Task 2。"
            },
            {
              id: "lex_self_reinforcing",
              headword: "self-reinforcing",
              surface: "self-reinforcing",
              pos: "adj.",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "Describing a cycle or trend whose effects feed back to intensify the original movement.",
              grammarHook: "Hyphenated compound adjective before nouns ('a self-reinforcing cycle / expansion'). Often contrasted with 'self-defeating'.",
              collocations: ["self-reinforcing cycle", "self-reinforcing boom", "self-reinforcing feedback loop"],
              wordFamily: ["reinforce (v.)", "self-reinforcing (adj.)", "self-defeating (adj.)"],
              nativeExample: "Falling store density can trigger a self-reinforcing downward spiral as slower delivery drives away remaining buyers.",
              relatedIds: ["lex_reinforce", "lex_unsustainable", "lex_contraction"],
              recycledNote: "Builds on S1-E2 'reinforce': compound adjective describing two-way reflexive feedback loops.",
              cnMeaning: "自我强化的；循环加剧的",
              cnTrap: "由 S1-E2 的 reinforce 进阶而来；修饰名词时务必加连字符（self-reinforcing cycle）。"
            },
            {
              id: "lex_postulate",
              headword: "postulate",
              surface: "postulated",
              pos: "verb",
              chainStep: 2,
              grammarTag: "register",
              enDef: "To propose or assume a theoretical principle as the basis for reasoning or modelling.",
              grammarHook: "Transitive verb: 'postulate + noun / that-clause' or reduced passive participle ('the stability postulated by classical textbooks').",
              collocations: ["postulate a hypothesis", "postulated by economic theory", "postulate an idealised model"],
              wordFamily: ["postulate (v./n.)", "postulation (n.)"],
              nativeExample: "Classical trade models postulate frictionless labour mobility, an assumption that rarely holds in practice.",
              relatedIds: ["lex_prevailing", "lex_invalidate", "lex_empirical"],
              cnMeaning: "假定；提出（理论前提）",
              cnTrap: "高阶学术动词：比 guess / suppose 更精准，常用于批判某项理论假设与现实脱节（as postulated by...）。"
            },
            {
              id: "lex_unsustainable",
              headword: "unsustainable",
              surface: "unsustainable",
              pos: "adj.",
              chainStep: 2,
              grammarTag: "word-form",
              enDef: "Unable to be maintained at the current rate, pace, or level without eventually collapsing.",
              grammarHook: "Adjective (not a verb or noun): 'become / prove unsustainable'. Pair with 'sustain (v.)' and 'sustainability (n.)'.",
              collocations: ["grow increasingly unsustainable", "unsustainable debt levels", "ecologically unsustainable"],
              wordFamily: ["sustain (v.)", "sustainable (adj.)", "unsustainable (adj.)", "sustainability (n. [U])"],
              nativeExample: "Subsidising loss-making deliveries indefinitely is financially unsustainable once venture funding tightens.",
              relatedIds: ["lex_self_reinforcing", "lex_viable", "lex_dampen"],
              cnMeaning: "不可持续的；难以为继的",
              cnTrap: "词族必背：sustain (v.) → sustainable / unsustainable (adj.) → sustainability (n. 不可数)，环境、经济、金融话题通吃。"
            },
            {
              id: "lex_precedence",
              headword: "take precedence over",
              surface: "take precedence over",
              pos: "verb phrase",
              chainStep: 3,
              grammarTag: "article-chunk",
              enDef: "To be treated as more important or urgent than something else.",
              grammarHook: "Fixed chunk (zero article before 'precedence'): 'X takes precedence over Y' (NEVER 'take a precedence on').",
              collocations: ["take precedence over short-term profit", "public safety takes precedence over", "give precedence to"],
              wordFamily: ["precede (v.)", "precedence (n. [U])", "precedent (n. [C])"],
              nativeExample: "In clinical trials, patient safety must always take precedence over speed to market.",
              relatedIds: ["lex_safeguard", "lex_equitable", "lex_accountability"],
              cnMeaning: "优先于；比……更重要",
              cnTrap: "固定零冠词词块 + 易混词辨析：precedence（优先权，不可数，不加 a，配 over）≠ precedent（先例，可数）。"
            }
          ],
          cloze: [
            {
              id: "s2e1_c1",
              before: "Soros attributes severe asset bubbles",
              after: "a two-way reflexive loop between expectations and fundamentals.",
              cue: "preposition",
              accepted: ["to"],
              grammarTag: "prep-frame",
              explanation: "'attribute [effect] to [cause]' always requires the preposition 'to'."
            },
            {
              id: "s2e1_c2",
              before: "Human fallibility",
              after: "that no forecasting model can capture every future shock.",
              cue: "ensure → S–V form",
              accepted: ["ensures"],
              grammarTag: "uncountable-sv",
              explanation: "'fallibility' is uncountable and takes the singular verb 'ensures'."
            },
            {
              id: "s2e1_c3",
              before: "The",
              after: "paradigm in twentieth-century finance assumed that markets self-correct smoothly.",
              cue: "dominant (adj.)",
              accepted: ["prevailing"],
              grammarTag: "register",
              explanation: "'prevailing paradigm' is the exact collocation for a dominant theory."
            },
            {
              id: "s2e1_c4",
              before: "Long-term systemic stability should take precedence",
              after: "short-term speculative gains.",
              cue: "preposition",
              accepted: ["over"],
              grammarTag: "article-chunk",
              explanation: "Fixed academic chunk: 'take precedence over' (never 'on' or 'than')."
            },
            {
              id: "s2e1_c5",
              before: "Credit expansions driven purely by rising collateral eventually prove",
              after: "when interest rates climb.",
              cue: "sustain → negative adj.",
              accepted: ["unsustainable"],
              grammarTag: "word-form",
              explanation: "After linking verb 'prove', the adjective 'unsustainable' is required."
            },
            {
              id: "s2e1_c6",
              before: "Real-world markets rarely settle at the neat",
              after: "postulated by textbook models.",
              cue: "state of balance (n.)",
              accepted: ["equilibrium"],
              grammarTag: "uncountable-sv",
              explanation: "'equilibrium' denotes a theoretical state of market balance."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 preposition, article, and cause-effect slips in this sentence:",
              flawedSentence: "Many analysts attribute rising rates to the housing slump, arguing that market stability must take a precedence on short-term profit.",
              slipsCount: 3,
              modelFix: "Many analysts attribute the housing slump to rising rates, arguing that market stability must take precedence over short-term profit.",
              keyRules: [
                "attribute [effect] to [cause]: housing slump (effect) → rising rates (cause)",
                "take a precedence → take precedence (uncountable, zero article)",
                "precedence on → precedence over (fixed preposition)"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain statement using at least 2 target words from Soros's framework:",
              baseSentence: "The common economic belief that markets always balance themselves is wrong because rising prices can push themselves even higher until they cannot continue.",
              requiredLexIds: ["lex_prevailing", "lex_equilibrium", "lex_self_reinforcing", "lex_unsustainable"],
              band8Model: "The prevailing assumption that markets naturally reach equilibrium overlooks self-reinforcing credit booms that eventually become unsustainable.",
              whyBetter: "Replaces wordy informal clauses ('common belief / balance themselves / cannot continue') with tight, Band 8.5 analytical precision."
            }
          }
        },

        /* ---------------- S2-E2: Classics (Mandelbrot) ---------------- */
        {
          id: "s2e2",
          seriesId: "s2",
          epNum: 2,
          title: "Convergence Risk, Fat Tails, and Structural Breaks",
          sourceType: "books",
          sourceBadge: "Classics · Benoit Mandelbrot",
          sourceCitation: "Quantitative Finance Classics · Fractals, Fat Tails & Scaling",
          ieltsLink: "reading.html?exam=t1#practice",
          ieltsLinkLabel: "Practice in Reading",
          logicChain: ["1. Pair Construction", "2. Convergence Assumption", "3. Tail Discontinuity", "4. Feasible Risk Control"],
          passage: "In statistical arbitrage, a trader sizes two related positions to {{lex_offset|offset}} shared market exposure, betting on the {{lex_convergence|convergence}} of an unusually wide price spread. Unlike physically {{lex_interchangeable|interchangeable}} contracts where delivery forces prices together at expiry, a statistical pair can continue to {{lex_diverge|diverge}} indefinitely whenever an earnings shock alters one firm's fundamentals. Mandelbrot's scaling models highlight why a single structural break can {{lex_invalidate|invalidate}} years of historical correlation overnight. Because financial series exhibit sudden {{lex_discontinuity|discontinuity}}—what Mandelbrot terms the Noah effect—one extreme jump can wipe out six ordinary winning trades. This sharp {{lex_asymmetry|asymmetry}} between frequent small gains and rare catastrophic losses means a high win rate offers minimal protection on its own. Before deploying capital, quantitative researchers must therefore test whether a strategy remains {{lex_feasible|feasible}} after realistic transaction costs and imperfect stop-order execution.",
          lexemes: [
            {
              id: "lex_offset",
              headword: "offset",
              surface: "offset",
              pos: "verb",
              chainStep: 0,
              grammarTag: "precision",
              enDef: "To counterbalance, neutralise, or compensate for an opposing risk, cost, or loss.",
              grammarHook: "Irregular verb: offset – offset – offset (NEVER 'offsetted'). Transitive: 'offset + cost/risk/decline'.",
              collocations: ["offset shared risk", "offset rising labour costs", "more than offset"],
              wordFamily: ["offset (v./n.)", "offsetting (adj.)"],
              nativeExample: "Higher B2B office contracts can partially offset declining residential water deliveries.",
              relatedIds: ["lex_mitigate", "lex_contraction", "lex_dampen"],
              cnMeaning: "抵消；对冲；弥补",
              cnTrap: "不规则动词红线：过去式和过去分词都是 offset（切忌写成 ❌ offsetted）；雅思图表与商业分析双高频。"
            },
            {
              id: "lex_convergence",
              headword: "convergence",
              surface: "convergence",
              pos: "noun [U]",
              chainStep: 0,
              grammarTag: "word-form",
              enDef: "The process of two prices, trends, or trajectories moving closer together toward a shared point.",
              grammarHook: "Noun form of 'converge': 'convergence of A and B' or 'bet on convergence'. Antonym pair: converge / diverge.",
              collocations: ["price convergence", "convergence risk", "gradual convergence toward"],
              wordFamily: ["converge (v.)", "convergence (n. [U])", "convergent (adj.)"],
              nativeExample: "Regulatory alignment accelerated the convergence of sustainability reporting standards across Europe and Asia.",
              relatedIds: ["lex_diverge", "lex_equilibrium", "lex_correlation"],
              cnMeaning: "收敛；趋同；汇合",
              cnTrap: "与 diverge（发散/背离）配对记忆；既可用于量化价差交易，也常用于雅思科技/经济趋同话题。"
            },
            {
              id: "lex_interchangeable",
              headword: "interchangeable",
              surface: "interchangeable",
              pos: "adj.",
              chainStep: 1,
              grammarTag: "precision",
              enDef: "Capable of being substituted for one another without altering function, value, or meaning.",
              grammarHook: "Often used with 'with' ('A is interchangeable with B') or plural subject ('two interchangeable claims'). Keep the 'e' before '-able'!",
              collocations: ["interchangeable contracts", "interchangeable components", "not interchangeable with"],
              wordFamily: ["interchange (v./n.)", "interchangeable (adj.)", "interchangeably (adv.)"],
              nativeExample: "Correlation and causation are frequently confused in media headlines, yet the two concepts are never interchangeable.",
              relatedIds: ["lex_substitution", "lex_correlation", "lex_invalidate"],
              cnMeaning: "可互换的；等同替代的",
              cnTrap: "拼写高频坑：必须保留 e（interchange + able），不可漏写成 ❌ interchangable。"
            },
            {
              id: "lex_diverge",
              headword: "diverge",
              surface: "diverge",
              pos: "verb",
              chainStep: 1,
              grammarTag: "prep-frame",
              enDef: "To move further apart or develop in different directions from a common point or expectation.",
              grammarHook: "Intransitive verb: 'A and B diverge' OR 'A diverges from B' (preposition 'from').",
              collocations: ["continue to diverge", "diverge sharply from", "diverging trajectories"],
              wordFamily: ["diverge (v.)", "divergence (n.)", "divergent (adj.)"],
              nativeExample: "After 2022, US and Hong Kong IPO fundraising volumes began to diverge sharply.",
              relatedIds: ["lex_convergence", "lex_asymmetry", "lex_volatility"],
              cnMeaning: "发散；背离；分道扬镳",
              cnTrap: "固定介词：diverge from（偏离/背离某基准）；雅思 Task 1 折线图描述两条线拉开差距的王牌动词！"
            },
            {
              id: "lex_invalidate",
              headword: "invalidate",
              surface: "invalidate",
              pos: "verb",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "To render a model, assumption, or argument no longer valid or reliable.",
              grammarHook: "Transitive verb: 'invalidate + assumption / relationship / findings'. Stronger than 'make wrong'.",
              collocations: ["invalidate historical correlation", "invalidate a core assumption", "invalidate the thesis"],
              wordFamily: ["valid (adj.)", "validate (v.)", "invalidate (v.)", "validity (n. [U])"],
              nativeExample: "A sudden regulatory ban can invalidate a startup's entire revenue forecast within weeks.",
              relatedIds: ["lex_refute", "lex_postulate", "lex_discontinuity"],
              cnMeaning: "使失效；推翻（假设/关系）",
              cnTrap: "比 make invalid 更凝练的高分及物动词，与 validate（验证）构成正反对称。"
            },
            {
              id: "lex_discontinuity",
              headword: "discontinuity",
              surface: "discontinuity",
              pos: "noun [U/C]",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "A sharp break, abrupt jump, or interruption in an otherwise smooth sequence or trend.",
              grammarHook: "Used uncountably ('exhibit discontinuity') or countably ('a single discontinuity').",
              collocations: ["abrupt discontinuity", "structural discontinuity", "exhibit sudden discontinuity"],
              wordFamily: ["continuous (adj.)", "continuity (n.)", "discontinuity (n.)", "discontinuous (adj.)"],
              nativeExample: "Standard Gaussian risk models underestimate losses because they ignore price discontinuity during liquidity crunches.",
              relatedIds: ["lex_asymmetry", "lex_volatility", "lex_invalidate"],
              cnMeaning: "不连续性；突变断层；跳空",
              cnTrap: "曼德勃罗分形金融核心词：描述“非平滑的突然跳跃/结构断层”，科技变革与金融危机语境都极为高级。"
            },
            {
              id: "lex_asymmetry",
              headword: "asymmetry",
              surface: "asymmetry",
              pos: "noun [U/C]",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "A lack of balance or symmetry between two sides, such as upside reward versus downside risk, or information access.",
              grammarHook: "Often followed by 'between A and B' or 'in + noun' ('information asymmetry', 'asymmetry between gains and losses').",
              collocations: ["sharp asymmetry between", "information asymmetry", "asymmetric payoff"],
              wordFamily: ["symmetry (n.)", "asymmetry (n.)", "asymmetric (adj.)"],
              nativeExample: "Information asymmetry between corporate insiders and retail investors justifies strict IPO disclosure rules.",
              relatedIds: ["lex_disproportionate", "lex_equilibrium", "lex_headwind"],
              cnMeaning: "不对称性（风险/收益/信息）",
              cnTrap: "金融与政策通用高频词：搭配 between A and B；注意拼写单 s 双 m（a-sym-me-try）。"
            },
            {
              id: "lex_feasible",
              headword: "feasible",
              surface: "feasible",
              pos: "adj.",
              chainStep: 3,
              grammarTag: "register",
              enDef: "Practical, workable, and capable of being achieved under real-world constraints.",
              grammarHook: "Linking verb + feasible ('remain feasible', 'commercially feasible') or 'it is feasible to + V'.",
              collocations: ["remain commercially feasible", "economically feasible", "a feasible holding period"],
              wordFamily: ["feasible (adj.)", "infeasible (adj.)", "feasibility (n. [U])"],
              nativeExample: "Retrofitting bulk carriers with wind rotors is far more feasible than installing sails on stacked container ships.",
              relatedIds: ["lex_viable", "lex_pragmatic", "lex_incremental"],
              cnMeaning: "可行的；现实可操作的",
              cnTrap: "与 viable（商业/长期可存活的）互为近义替补，雅思 Task 2 评估政策方案是否落地必用词。"
            }
          ],
          cloze: [
            {
              id: "s2e2_c1",
              before: "Higher commercial office sales partially",
              after: "last year's decline in residential demand.",
              cue: "offset → past tense",
              accepted: ["offset"],
              grammarTag: "precision",
              explanation: "'offset' is irregular: its past tense is 'offset', never 'offsetted'."
            },
            {
              id: "s2e2_c2",
              before: "Actual market prices often diverge sharply",
              after: "the smooth path assumed by simple models.",
              cue: "preposition",
              accepted: ["from"],
              grammarTag: "prep-frame",
              explanation: "'diverge from' is the fixed verb-preposition frame."
            },
            {
              id: "s2e2_c3",
              before: "A sudden earnings shock can",
              after: "a statistical pairing that held steady for years.",
              cue: "valid → make invalid (v.)",
              accepted: ["invalidate"],
              grammarTag: "word-form",
              explanation: "Verb 'invalidate' fits cleanly after modal 'can'."
            },
            {
              id: "s2e2_c4",
              before: "Strict disclosure laws aim to reduce information",
              after: "between issuers and public shareholders.",
              cue: "lack of balance (n.)",
              accepted: ["asymmetry"],
              grammarTag: "precision",
              explanation: "'information asymmetry' is the standard economics and finance collocation."
            },
            {
              id: "s2e2_c5",
              before: "Statistical pairs are not",
              after: "with physically deliverable futures contracts.",
              cue: "interchange → adj.",
              accepted: ["interchangeable"],
              grammarTag: "word-form",
              explanation: "Adjective 'interchangeable' retains the 'e' before '-able' and pairs with 'with'."
            },
            {
              id: "s2e2_c6",
              before: "Backtests must confirm that the trading rule remains",
              after: "once brokerage fees are deducted.",
              cue: "workable / practical (adj.)",
              accepted: ["feasible"],
              grammarTag: "register",
              explanation: "'remain feasible' expresses practical viability under real constraints."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 verb-form, spelling, and preposition slips in this quantitative risk sentence:",
              flawedSentence: "Last quarter's small gains offsetted only part of the loss when the spread diverged with its historical mean, proving the two assets are not interchangable.",
              slipsCount: 3,
              modelFix: "Last quarter's small gains offset only part of the loss when the spread diverged from its historical mean, proving the two assets are not interchangeable.",
              keyRules: [
                "offsetted → offset (irregular past tense)",
                "diverged with → diverged from (preposition frame)",
                "interchangable → interchangeable (keep 'e' before '-able')"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain risk commentary using at least 2 target words:",
              baseSentence: "One sudden big jump can break the old pattern and show that small wins and huge losses are not balanced.",
              requiredLexIds: ["lex_discontinuity", "lex_invalidate", "lex_asymmetry"],
              band8Model: "A single price discontinuity can invalidate historical correlations, exposing the sharp asymmetry between frequent small gains and rare extreme losses.",
              whyBetter: "Elevates basic vocabulary ('big jump / break / not balanced') into crisp institutional finance and Band 8.5 academic diction."
            }
          }
        },

        /* ---------------- S2-E3: Business & Finance (Equity Markets) ---------------- */
        {
          id: "s2e3",
          seriesId: "s2",
          epNum: 3,
          title: "Valuation Discipline and Aftermarket Liquidity in US & HK IPOs",
          sourceType: "workspace",
          sourceBadge: "Biz & Finance · Equity Markets",
          sourceCitation: "Capital Markets & Corporate Finance · IPO Pipelines & Pricing Power",
          ieltsLink: "speaking.html?set=set5#practice",
          ieltsLinkLabel: "Use in Speaking P3",
          logicChain: ["1. Macro Headwinds", "2. Deferred Pipeline", "3. Investor Appetite", "4. Pricing Benchmark"],
          passage: "Entering early 2027, equity capital markets in New York and Hong Kong illustrate how macro {{lex_headwind|headwinds}} reshape listing calendars. Several high-growth hardware and data-centre issuers {{lex_deferred|deferred}} their public debuts late last year after elevated interest rates began to {{lex_dampen|dampen}} valuation multiples across loss-making tech names. Yet the underlying HKEX {{lex_pipeline|pipeline}} remains crowded with semiconductor, industrial robotics, and domestic AI champions waiting for a cleaner window. Institutional {{lex_appetite|appetite}} has not vanished; instead, fund managers have grown far more selective, rewarding companies with proven cash flow and durable {{lex_pricing_power|pricing power}} over speculative growth narratives. Planned chip {{lex_spin_off|spin-offs}} from major Chinese internet platforms are now watched closely as a live {{lex_benchmark|benchmark}} for aftermarket liquidity. If anchor investors insist on realistic entry multiples, new listings are far less likely to suffer post-IPO valuation resets.",
          lexemes: [
            {
              id: "lex_headwind",
              headword: "headwind",
              surface: "headwinds",
              pos: "noun [C]",
              chainStep: 0,
              grammarTag: "precision",
              enDef: "An external economic, regulatory, or market condition that slows down growth or makes progress harder.",
              grammarHook: "Usually plural in finance/macro ('macro headwinds', 'face strong headwinds'). Antonym: 'tailwind(s)'.",
              collocations: ["macro headwinds", "face regulatory headwinds", "structural tailwinds"],
              wordFamily: ["headwind (n.)", "tailwind (n.)"],
              nativeExample: "Export-oriented manufacturers face twin headwinds from rising shipping costs and weaker European demand.",
              relatedIds: ["lex_dampen", "lex_volatility", "lex_asymmetry"],
              cnMeaning: "逆风；外部不利阻力",
              cnTrap: "投研/财报必用比喻词（常复数 headwinds），与 tailwinds（顺风/利好）成对出现，Speaking Part 3 谈经济趋势非常地道。"
            },
            {
              id: "lex_deferred",
              headword: "defer",
              surface: "deferred",
              pos: "verb",
              chainStep: 1,
              grammarTag: "word-form",
              enDef: "To postpone or put off an action, launch, or payment to a later date.",
              grammarHook: "Double the 'r' in past/participle: defer → deferred / deferring (NOT 'defered'). Transitive: 'defer + noun / V-ing'.",
              collocations: ["defer a public debut", "defer capital expenditure", "deferred tax liability"],
              wordFamily: ["defer (v.)", "deferral (n.)", "deferred (adj.)"],
              nativeExample: "Several mid-cap issuers deferred their listings until bond yields showed clearer signs of stabilising.",
              relatedIds: ["lex_pipeline", "lex_dampen", "lex_unsustainable"],
              cnMeaning: "推迟；延后；递延",
              cnTrap: "拼写高频坑：重读闭音节结尾，过去式必须双写 r（deferred），不能写成 ❌ defered。"
            },
            {
              id: "lex_dampen",
              headword: "dampen",
              surface: "dampen",
              pos: "verb",
              chainStep: 1,
              grammarTag: "register",
              enDef: "To reduce the strength, intensity, or enthusiasm of demand, sentiment, or inflation.",
              grammarHook: "Transitive verb: 'dampen + appetite / multiples / enthusiasm / demand'. Formal alternative to 'cool down' or 'hurt'.",
              collocations: ["dampen investor appetite", "dampen valuation multiples", "dampen consumer sentiment"],
              wordFamily: ["dampen (v.)", "dampening (adj.)"],
              nativeExample: "Persistent geopolitical friction can dampen cross-border investment flows even when domestic earnings remain solid.",
              relatedIds: ["lex_appetite", "lex_headwind", "lex_stifle"],
              cnMeaning: "抑制；给……降温；削弱（热情/估值）",
              cnTrap: "金融与雅思经济题高分动词：精准搭配 appetite / sentiment / demand / multiples。"
            },
            {
              id: "lex_pipeline",
              headword: "pipeline",
              surface: "pipeline",
              pos: "noun [C]",
              chainStep: 1,
              grammarTag: "register",
              enDef: "A queue of projects, deals, or products currently in preparation and scheduled for future release.",
              grammarHook: "Countable singular/plural: 'the IPO pipeline remains crowded' or 'in the pipeline' (fixed phrase).",
              collocations: ["IPO pipeline", "product pipeline", "deals in the pipeline"],
              wordFamily: ["pipeline (n.)"],
              nativeExample: "Biotech valuations depend heavily on the clinical-trial milestones sitting in a company's drug pipeline.",
              relatedIds: ["lex_deferred", "lex_spin_off", "lex_appetite"],
              cnMeaning: "储备项目队列；待发管线（IPO/研发）",
              cnTrap: "固定介词短语 in the pipeline（在筹备中）；作主语时为单数可数名词（the pipeline remains...）。"
            },
            {
              id: "lex_appetite",
              headword: "appetite",
              surface: "appetite",
              pos: "noun [U/C]",
              chainStep: 2,
              grammarTag: "prep-frame",
              enDef: "A strong willingness or demand among investors or consumers to take on risk or buy an asset.",
              grammarHook: "Preposition frame: 'appetite for + noun' ('risk appetite', 'institutional appetite for tech IPOs').",
              collocations: ["institutional appetite for", "risk appetite", "whetting investor appetite"],
              wordFamily: ["appetite (n.)"],
              nativeExample: "Global funds showed renewed appetite for profitable consumer staples after a volatile quarter in growth equities.",
              relatedIds: ["lex_dampen", "lex_pricing_power", "lex_volatility"],
              cnMeaning: "胃口；偏好；需求意愿（风险/投资）",
              cnTrap: "固定介词搭配：appetite for + 名词（如 appetite for risk / for growth equities），不可误用 to。"
            },
            {
              id: "lex_pricing_power",
              headword: "pricing power",
              surface: "pricing power",
              pos: "noun phrase [U]",
              chainStep: 2,
              grammarTag: "uncountable-sv",
              enDef: "A company's ability to raise prices without losing significant sales volume to competitors.",
              grammarHook: "Uncountable compound noun: 'durable pricing power enables firms to...' (singular verb; no plural '-s').",
              collocations: ["durable pricing power", "command pricing power", "erode pricing power"],
              wordFamily: ["price (v./n.)", "pricing power (n. [U])"],
              nativeExample: "Brands with strong pricing power can pass higher raw-material costs on to buyers without sacrificing margin.",
              relatedIds: ["lex_defensible", "lex_erode", "lex_appetite"],
              cnMeaning: "定价权",
              cnTrap: "投研核心概念词块：不可数名词（no 'a' / no '-s'），常用动词搭配 command / possess / retain pricing power。"
            },
            {
              id: "lex_spin_off",
              headword: "spin-off",
              surface: "spin-offs",
              pos: "noun [C]",
              chainStep: 3,
              grammarTag: "word-form",
              enDef: "A new independent company created by separating a division or subsidiary from a larger parent corporation.",
              grammarHook: "Hyphenated countable noun ('chip spin-offs'); phrasal verb has a space ('spin off a subsidiary').",
              collocations: ["chip spin-offs", "corporate spin-off", "spin off a business unit"],
              wordFamily: ["spin off (v.)", "spin-off (n.)"],
              nativeExample: "Spinning off the logistics arm allowed the parent conglomerate to unlock hidden valuation on the Hong Kong exchange.",
              relatedIds: ["lex_pipeline", "lex_benchmark", "lex_ancillary"],
              cnMeaning: "分拆上市；分拆子公司",
              cnTrap: "名词 vs. 动词格式区分：名词带连字符 spin-off(s)，动词短语不带连字符 spin off。"
            },
            {
              id: "lex_benchmark",
              headword: "benchmark",
              surface: "benchmark",
              pos: "noun [C] / verb",
              chainStep: 3,
              grammarTag: "precision",
              enDef: "A standard, reference point, or bellwether against which other performances or valuations are measured.",
              grammarHook: "Countable noun ('serve as a benchmark for...') or transitive verb ('benchmark performance against peers').",
              collocations: ["serve as a benchmark for", "benchmark against peers", "industry benchmark"],
              wordFamily: ["benchmark (n./v.)", "benchmarking (n. [U])"],
              nativeExample: "The inaugural bond issue will serve as a pricing benchmark for regional green-energy developers.",
              relatedIds: ["lex_spin_off", "lex_equilibrium", "lex_empirical"],
              cnMeaning: "基准；标杆；参照标准",
              cnTrap: "介词区分：作名词常配 for（a benchmark for liquidity），作动词常配 against（benchmark A against B）。"
            }
          ],
          cloze: [
            {
              id: "s2e3_c1",
              before: "Two robotics firms",
              after: "their Hong Kong IPOs in December because of choppy equity markets.",
              cue: "defer → past tense",
              accepted: ["deferred"],
              grammarTag: "word-form",
              explanation: "'defer' doubles the final 'r' in the past tense: 'deferred'."
            },
            {
              id: "s2e3_c2",
              before: "Higher borrowing costs tend to",
              after: "investor enthusiasm for unprofitable early-stage listings.",
              cue: "cool / reduce (v.)",
              accepted: ["dampen"],
              grammarTag: "register",
              explanation: "'dampen' collocates naturally with enthusiasm, appetite, and multiples."
            },
            {
              id: "s2e3_c3",
              before: "Global funds still show healthy appetite",
              after: "cash-generative industrial leaders.",
              cue: "preposition",
              accepted: ["for"],
              grammarTag: "prep-frame",
              explanation: "'appetite for + noun' is the fixed preposition frame."
            },
            {
              id: "s2e3_c4",
              before: "Durable pricing power",
              after: "incumbent suppliers to defend gross margins during inflation.",
              cue: "enable → S–V form",
              accepted: ["enables"],
              grammarTag: "uncountable-sv",
              explanation: "'pricing power' is uncountable singular, requiring 'enables'."
            },
            {
              id: "s2e3_c5",
              before: "Analysts benchmark each new listing",
              after: "comparable listed peers in the same sector.",
              cue: "preposition",
              accepted: ["against"],
              grammarTag: "prep-frame",
              explanation: "The verb 'benchmark' pairs with 'against' when comparing with peers."
            },
            {
              id: "s2e3_c6",
              before: "Persistent macro",
              after: "forced underwriters to narrow the initial price range.",
              cue: "adverse external forces (plural n.)",
              accepted: ["headwinds"],
              grammarTag: "precision",
              explanation: "'macro headwinds' is the standard institutional collocation."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 spelling, preposition, and S–V slips in this equity research note:",
              flawedSentence: "Several issuers defered their IPOs because investor appetite to loss-making firms fell, while strong pricing power help profitable leaders stand out.",
              slipsCount: 3,
              modelFix: "Several issuers deferred their IPOs because investor appetite for loss-making firms fell, while strong pricing power helps profitable leaders stand out.",
              keyRules: [
                "defered → deferred (double 'r')",
                "appetite to → appetite for (preposition frame)",
                "pricing power help → pricing power helps (uncountable singular S–V)"
              ]
            },
            upgrade: {
              prompt: "Upgrade this informal market summary using at least 2 target words:",
              baseSentence: "Bad economic conditions slowed down buyers' interest in new stocks, so several tech companies delayed their launches.",
              requiredLexIds: ["lex_headwind", "lex_dampen", "lex_appetite", "lex_deferred"],
              band8Model: "Persistent macro headwinds dampened institutional appetite for new equities, prompting several technology issuers to defer their public debuts.",
              whyBetter: "Replaces basic phrasing ('bad economic conditions / slowed down buyers' interest') with authentic equity-research and Band 8.5 vocabulary."
            }
          }
        }
      ]
    },
    /* ======================================================================
       SERIES 3: INDUSTRY, INFRASTRUCTURE & URBAN SUSTAINABILITY
       ====================================================================== */
    {
      id: "s3",
      code: "Series 3",
      title: "Industry, Infrastructure & Urban Sustainability",
      subtitle: "From industrial recycling and marine engineering to last-mile urban distribution economics.",
      arcDescription: "Links Academic Task 1 industrial processes and Academic Reading (vertical farming, Roman concrete, wind shipping) with supply-chain operations.",
      episodes: [
        /* ---------------- S3-E1: IELTS Core (WT1-3 & Reading Exam 1 P1) ---------------- */
        {
          id: "s3e1",
          seriesId: "s3",
          epNum: 1,
          title: "Closed-Loop Recycling and Vertical Farming Systems",
          sourceType: "ielts",
          sourceBadge: "IELTS Core · WT1-3 & Reading P1",
          sourceCitation: "Academic Task 1 & Reading · Closed-Loop Recycling & Vertical Farming",
          ieltsLink: "writing.html?task=WT1-3#practice",
          ieltsLinkLabel: "Practice in Writing",
          logicChain: ["1. Material Input", "2. Industrial Processing", "3. Resource Efficiency", "4. Commercial Viability"],
          passage: "In modern municipal recycling facilities, {{lex_discarded|discarded}} beverage cans are collected, cleaned, and shredded before the scrap {{lex_aluminium|aluminium}} is melted and rolled into thin sheets. Once the metal is {{lex_compressed|compressed}} into dense blocks, specialised sorting {{lex_equipment|equipment}} facilitates rapid reprocessing while slashing energy demand relative to smelting raw ore. A comparable engineering logic underpins urban vertical farms, which replace open-field soil with {{lex_closed_loop|closed-loop}} hydroponic networks that circulate mineral-rich water directly around suspended roots. Because indoor towers shield crops from drought and seasonal frost, they can dramatically lift annual agricultural {{lex_yield|yields}} per square metre. At the same time, controlled lighting and heat recovery help operators {{lex_mitigate|mitigate}} the heavy electricity burden that traditionally challenged indoor cultivation. Whether full-scale farming skyscrapers become commercially {{lex_viable|viable}}, however, still hinges on falling renewable-power tariffs and reliable urban logistics.",
          lexemes: [
            {
              id: "lex_discarded",
              headword: "discarded",
              surface: "discarded",
              pos: "adj. / past participle",
              chainStep: 0,
              grammarTag: "register",
              enDef: "Thrown away or disposed of after use; formal academic replacement for 'thrown-away' or 'used'.",
              grammarHook: "Attributive past participle before nouns ('discarded cans / packaging') or transitive verb ('consumers discard millions of bottles').",
              collocations: ["discarded beverage cans", "discarded electronic waste", "discard unused materials"],
              wordFamily: ["discard (v.)", "discarded (adj.)"],
              nativeExample: "Municipal collection hubs sort discarded glass by colour before crushing it into cullet for remelting.",
              relatedIds: ["lex_aluminium", "lex_compressed", "lex_spoilage"],
              cnMeaning: "废弃的；被丢弃的",
              cnTrap: "Task 1 流程图高频高分修饰词：替代 used / thrown-away，精准简洁。"
            },
            {
              id: "lex_aluminium",
              headword: "aluminium",
              surface: "aluminium",
              pos: "noun [U]",
              chainStep: 0,
              grammarTag: "uncountable-sv",
              enDef: "A lightweight silvery metal widely used in beverage cans, aircraft frames, and construction.",
              grammarHook: "Uncountable material noun: ALWAYS takes a singular verb ('aluminium is melted / recycled', NEVER 'aluminium are').",
              collocations: ["scrap aluminium", "molten aluminium", "recycled aluminium sheets"],
              wordFamily: ["aluminium (n. [U], UK)", "aluminum (n. [U], US)"],
              nativeExample: "Because aluminium retains its structural properties after remelting, it is recycled repeatedly without degrading.",
              relatedIds: ["lex_equipment", "lex_compressed", "lex_corrode"],
              cnMeaning: "铝（不可数金属名词）",
              cnTrap: "直接命中你 WT1-3 真题失分点（GRA-ERR）：金属/材料名词不可数，谓语必须用单数（❌ aluminium are → ✅ aluminium is）。"
            },
            {
              id: "lex_compressed",
              headword: "compress",
              surface: "compressed",
              pos: "verb",
              chainStep: 1,
              grammarTag: "word-form",
              enDef: "To press or squeeze material into a smaller, denser volume for transport or processing.",
              grammarHook: "Passive process frame (ideal for Task 1): 'is/are compressed into + [shape/form]' (preposition 'into').",
              collocations: ["compressed into dense blocks", "compress margins", "volume compression"],
              wordFamily: ["compress (v.)", "compressed (adj.)", "compression (n. [U])"],
              nativeExample: "Shredded plastic flakes are washed, dried, and compressed into uniform pellets for industrial moulding.",
              relatedIds: ["lex_aluminium", "lex_discarded", "lex_contraction"],
              cnMeaning: "压缩；压紧（成块）",
              cnTrap: "Task 1 流程图必备被动句型：be compressed into [形态]，同时也用于金融领域 margin compression（利润率压缩）。"
            },
            {
              id: "lex_equipment",
              headword: "equipment",
              surface: "equipment",
              pos: "noun [U]",
              chainStep: 1,
              grammarTag: "uncountable-sv",
              enDef: "The machines, tools, or apparatus needed for a particular industrial, scientific, or educational purpose.",
              grammarHook: "STRICTLY uncountable: NEVER write 'equipments' or 'an equipment', and ALWAYS use singular verb ('equipment facilitates', NOT 'facilitate').",
              collocations: ["specialised sorting equipment", "industrial equipment", "a piece of equipment"],
              wordFamily: ["equip (v.)", "equipment (n. [U])", "equipped with (adj.)"],
              nativeExample: "Modern diagnostic equipment enables hospital clinicians to detect anomalies far earlier than manual screening.",
              relatedIds: ["lex_aluminium", "lex_auxiliary", "lex_enable"],
              cnMeaning: "设备；器材（严格不可数）",
              cnTrap: "直接命中你 WT2-2 真题失分点（GRA-ERR）：equipment 绝对不可数，不能加 s，后接定语从句动词必用三单（❌ equipment that facilitate → ✅ equipment that facilitates）。"
            },
            {
              id: "lex_closed_loop",
              headword: "closed-loop",
              surface: "closed-loop",
              pos: "adj.",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "Operating as a self-contained cycle in which outputs, water, or waste are continuously recycled back as inputs.",
              grammarHook: "Hyphenated compound adjective before nouns ('closed-loop recycling / hydroponic networks').",
              collocations: ["closed-loop system", "closed-loop recycling", "closed-loop water network"],
              wordFamily: ["closed-loop (adj.)"],
              nativeExample: "Closed-loop cooling systems cut freshwater consumption in coastal power plants by more than seventy per cent.",
              relatedIds: ["lex_mitigate", "lex_decarbonise", "lex_unsustainable"],
              cnMeaning: "闭环的；循环自给的",
              cnTrap: "修饰名词时加连字符（closed-loop system），环保、制造业、商业生态话题的极佳高分复合形容词。"
            },
            {
              id: "lex_yield",
              headword: "yield",
              surface: "yields",
              pos: "noun [C] / verb",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "The amount of agricultural produce, industrial output, or financial return generated per unit of input.",
              grammarHook: "Countable noun ('annual crop yields', 'bond yields') OR transitive verb ('the process yields consistent output').",
              collocations: ["lift agricultural yields", "bond yields", "yield measurable gains"],
              wordFamily: ["yield (n./v.)", "high-yielding (adj.)"],
              nativeExample: "Precision irrigation boosted grain yields while cutting groundwater extraction across arid farming belts.",
              relatedIds: ["lex_viable", "lex_abundance", "lex_incremental"],
              cnMeaning: "产量；产出；收益率",
              cnTrap: "跨领域神词：农业/工业里指“产量”，金融里指“收益率”（bond yields），作动词表示“产生（结果/回报）”。"
            },
            {
              id: "lex_mitigate",
              headword: "mitigate",
              surface: "mitigate",
              pos: "verb",
              chainStep: 3,
              grammarTag: "register",
              enDef: "To make a risk, burden, or harmful impact less severe, serious, or painful.",
              grammarHook: "Transitive verb (NO preposition!): 'mitigate + risk/burden/impact' (NEVER 'mitigate against' in strict academic English).",
              collocations: ["mitigate the electricity burden", "mitigate climate risk", "mitigate unintended harm"],
              wordFamily: ["mitigate (v.)", "mitigation (n. [U])", "mitigating (adj.)"],
              nativeExample: "Diversifying supplier networks helps manufacturers mitigate geopolitical disruption.",
              relatedIds: ["lex_offset", "lex_safeguard", "lex_deteriorate"],
              cnMeaning: "缓解；减轻（风险/负担/危害）",
              cnTrap: "及物动词直接接宾语（mitigate risk），不要画蛇添足加介词 against 或 with；替代 reduce / make less bad 的王牌词。"
            },
            {
              id: "lex_viable",
              headword: "viable",
              surface: "viable",
              pos: "adj.",
              chainStep: 3,
              grammarTag: "register",
              enDef: "Capable of working successfully and surviving financially or practically over the long run.",
              grammarHook: "Adjective: 'commercially / economically viable' or 'a viable alternative to + noun'.",
              collocations: ["commercially viable", "a viable alternative to", "remain financially viable"],
              wordFamily: ["viable (adj.)", "viability (n. [U])", "unviable (adj.)"],
              nativeExample: "Battery storage has become a commercially viable complement to intermittent solar farms.",
              relatedIds: ["lex_feasible", "lex_unsustainable", "lex_defensible"],
              recycledNote: "Pairs with S2-E2 'feasible': 'feasible' = technically doable; 'viable' = able to survive commercially long-term.",
              cnMeaning: "可行的；具有商业存活力的",
              cnTrap: "与 S2-E2 的 feasible 精准区分：feasible 侧重技术/操作可行，viable 侧重长期经济/商业上活得下去。"
            }
          ],
          cloze: [
            {
              id: "s3e1_c1",
              before: "Specialised optical sorting equipment",
              after: "high-speed separation of steel and beverage cans.",
              cue: "facilitate → S–V form",
              accepted: ["facilitates"],
              grammarTag: "uncountable-sv",
              explanation: "'equipment' is strictly uncountable and takes singular verb 'facilitates'."
            },
            {
              id: "s3e1_c2",
              before: "Once shredded, scrap aluminium",
              after: "melted in high-temperature furnaces and cast into ingots.",
              cue: "be → S–V form",
              accepted: ["is"],
              grammarTag: "uncountable-sv",
              explanation: "'aluminium' is an uncountable material noun, requiring singular 'is'."
            },
            {
              id: "s3e1_c3",
              before: "Cleaned metal scraps are compressed",
              after: "compact bales prior to smelting.",
              cue: "preposition",
              accepted: ["into"],
              grammarTag: "prep-frame",
              explanation: "Process frame: 'be compressed into + [resulting shape]'."
            },
            {
              id: "s3e1_c4",
              before: "Heat-recovery loops help urban vertical farms",
              after: "their substantial electricity burden.",
              cue: "lessen / reduce severity (v.)",
              accepted: ["mitigate"],
              grammarTag: "register",
              explanation: "'mitigate' is a transitive verb taking 'burden' directly without any preposition."
            },
            {
              id: "s3e1_c5",
              before: "Municipal depots collect",
              after: "aluminium containers from residential bins every week.",
              cue: "discard → adj.",
              accepted: ["discarded"],
              grammarTag: "word-form",
              explanation: "Past participle adjective 'discarded' modifies 'aluminium containers'."
            },
            {
              id: "s3e1_c6",
              before: "Without lower power prices, large indoor towers may struggle to remain commercially",
              after: "against open-field farms.",
              cue: "economically workable (adj.)",
              accepted: ["viable"],
              grammarTag: "register",
              explanation: "'commercially viable' is the exact collocation for long-term economic survival."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 uncountable S–V and preposition slips in this Task 1 process sentence:",
              flawedSentence: "After the used aluminium are washed, modern sorting equipments facilitate the process and mitigate against energy waste.",
              slipsCount: 3,
              modelFix: "After the discarded aluminium is washed, modern sorting equipment facilitates the process and mitigates energy waste.",
              keyRules: [
                "aluminium are → aluminium is (uncountable metal noun)",
                "equipments facilitate → equipment facilitates (uncountable noun + singular verb)",
                "mitigate against → mitigates (direct transitive verb, no 'against')"
              ]
            },
            upgrade: {
              prompt: "Upgrade this simple Task 1 / Task 2 sentence using at least 2 target words:",
              baseSentence: "Indoor farms reuse water in a circle to increase crop output and reduce the high power cost.",
              requiredLexIds: ["lex_closed_loop", "lex_yield", "lex_mitigate"],
              band8Model: "Indoor vertical farms rely on closed-loop irrigation to boost annual crop yields while deploying heat recovery to mitigate high electricity costs.",
              whyBetter: "Replaces childish phrasing ('reuse water in a circle / reduce the high power cost') with precise academic engineering collocations."
            }
          }
        },

        /* ---------------- S3-E2: IELTS Core (Reading Exam 2 P1 & Exam 3 P1) ---------------- */
        {
          id: "s3e2",
          seriesId: "s3",
          epNum: 2,
          title: "Self-Healing Marine Concrete and Wind-Assisted Shipping",
          sourceType: "ielts",
          sourceBadge: "IELTS Core · Reading Exams 2–3",
          sourceCitation: "Grounded in IELTS Workbench Reading Exam 2 P1 (Roman Marine Concrete) & Exam 3 P1 (Wind-Assisted Shipping)",
          ieltsLink: "reading.html?exam=t2#practice",
          ieltsLinkLabel: "Practice in Reading",
          logicChain: ["1. Structural Wear", "2. Engineering Retrofit", "3. Cost & Carbon Driver", "4. Operational Limit"],
          passage: "Two millennia after Roman engineers poured harbour breakwaters, their volcanic-ash mortar continues to {{lex_endure|endure}} relentless Mediterranean waves. By contrast, modern steel-reinforced seawalls routinely {{lex_deteriorate|deteriorate}} within decades as seawater penetrates tiny pores and causes internal rebar to {{lex_corrode|corrode}}. A similar quest for low-carbon durability is reshaping global shipping, where fuel-price {{lex_volatility|volatility}} and European carbon levies have revived wind-assisted propulsion. Shipowners can now {{lex_retrofit|retrofit}} collapsible rotor sails onto existing bulk grain carriers, cutting diesel consumption by up to fifteen per cent on windy ocean corridors. Yet maritime analysts caution that wind power alone cannot {{lex_decarbonise|decarbonise}} deep-sea freight: mega-container vessels stacked with metal boxes lack the {{lex_unobstructed|unobstructed}} deck space required for tall wing sails, and calm equatorial belts still force crews to rely entirely on {{lex_auxiliary|auxiliary}} engines.",
          lexemes: [
            {
              id: "lex_endure",
              headword: "endure",
              surface: "endure",
              pos: "verb",
              chainStep: 0,
              grammarTag: "register",
              enDef: "To withstand harsh conditions, pressure, or wear over a long period without failing.",
              grammarHook: "Transitive ('endure relentless waves / scrutiny') or intransitive ('the structure has endured for centuries').",
              collocations: ["endure relentless waves", "endure economic shocks", "enduring legacy"],
              wordFamily: ["endure (v.)", "endurance (n. [U])", "enduring (adj.)"],
              nativeExample: "Businesses with conservative balance sheets are far better positioned to endure prolonged recessions.",
              relatedIds: ["lex_deteriorate", "lex_corrode", "lex_defensible"],
              cnMeaning: "经受住；持久存续；耐受",
              cnTrap: "比 last long / survive 更具学术分量，常用于建筑耐久性、企业抗周期韧性与文化传承话题。"
            },
            {
              id: "lex_deteriorate",
              headword: "deteriorate",
              surface: "deteriorate",
              pos: "verb",
              chainStep: 0,
              grammarTag: "word-form",
              enDef: "To become progressively worse in quality, condition, or performance.",
              grammarHook: "Strictly INTRANSITIVE: 'structures / air quality deteriorate(s)' (NEVER passive 'be deteriorated'!).",
              collocations: ["deteriorate rapidly", "deteriorating infrastructure", "deterioration in credit quality"],
              wordFamily: ["deteriorate (v.)", "deterioration (n. [U])"],
              nativeExample: "Urban air quality tends to deteriorate sharply during winter temperature inversions.",
              relatedIds: ["lex_erode", "lex_corrode", "lex_contraction"],
              cnMeaning: "恶化；退化；变差（不及物）",
              cnTrap: "高频被动误用红线（GRA-ERR）：deteriorate 是严格不及物动词，绝不能写成 ❌ was deteriorated，只能写 ✅ deteriorated。"
            },
            {
              id: "lex_corrode",
              headword: "corrode",
              surface: "corrode",
              pos: "verb",
              chainStep: 0,
              grammarTag: "word-form",
              enDef: "To chemically eat away or rust metal over time; figuratively, to slowly destroy trust or morale.",
              grammarHook: "Both transitive ('chloride ions corrode rebar') and intransitive ('rebar corrodes'). Noun: corrosion [U].",
              collocations: ["corrode internal rebar", "corrosion resistance", "corrode institutional trust"],
              wordFamily: ["corrode (v.)", "corrosion (n. [U])", "corrosive (adj.)"],
              nativeExample: "Salt spray corrodes exposed coastal steel unless protective coatings are reapplied regularly.",
              relatedIds: ["lex_aluminium", "lex_deteriorate", "lex_erode"],
              cnMeaning: "腐蚀；锈蚀；（喻）侵蚀",
              cnTrap: "名词变形为 corrosion（双 r 单 s，不可数），与 erode → erosion 构词规律一致，成对记忆。"
            },
            {
              id: "lex_volatility",
              headword: "volatility",
              surface: "volatility",
              pos: "noun [U]",
              chainStep: 1,
              grammarTag: "uncountable-sv",
              enDef: "Liability to change rapidly and unpredictably, especially in prices, markets, or weather.",
              grammarHook: "Uncountable noun: 'fuel-price volatility has revived...' (singular verb; NEVER 'volatilities').",
              collocations: ["fuel-price volatility", "market volatility", "dampen earnings volatility"],
              wordFamily: ["volatile (adj.)", "volatility (n. [U])"],
              nativeExample: "Long-term power purchase agreements shield industrial buyers from spot-market electricity volatility.",
              relatedIds: ["lex_headwind", "lex_discontinuity", "lex_susceptible_to"],
              cnMeaning: "波动性；剧烈起伏（价格/市场）",
              cnTrap: "金融与雅思能源/经济题双料王牌词：不可数名词，作主语谓语用单数（volatility has...）。"
            },
            {
              id: "lex_retrofit",
              headword: "retrofit",
              surface: "retrofit",
              pos: "verb / noun [C]",
              chainStep: 1,
              grammarTag: "prep-frame",
              enDef: "To install new technology, parts, or energy-saving features onto an existing building, vehicle, or system.",
              grammarHook: "Two frames: 'retrofit [new part] onto [existing asset]' OR 'retrofit [existing asset] with [new part]'. Past: retrofitted.",
              collocations: ["retrofit rotor sails onto vessels", "retrofit older buildings with heat pumps", "cost-effective retrofit"],
              wordFamily: ["retrofit (v./n.)", "retrofitted (adj.)"],
              nativeExample: "Retrofitting legacy apartment blocks with double-glazed windows cuts winter heating demand substantially.",
              relatedIds: ["lex_decarbonise", "lex_feasible", "lex_viable"],
              cnMeaning: "加装改造；翻新升级（既有设施）",
              cnTrap: "双介词骨架要分清：retrofit [新部件] onto [旧设备] / retrofit [旧设备] with [新部件]；过去式双写 t（retrofitted）。"
            },
            {
              id: "lex_decarbonise",
              headword: "decarbonise",
              surface: "decarbonise",
              pos: "verb",
              chainStep: 2,
              grammarTag: "register",
              enDef: "To reduce or eliminate carbon dioxide emissions from an industry, energy grid, or transport sector.",
              grammarHook: "Transitive verb ('decarbonise deep-sea freight / heavy industry'). UK '-ise' / US '-ize' both accepted.",
              collocations: ["decarbonise deep-sea shipping", "decarbonise the power grid", "industrial decarbonisation"],
              wordFamily: ["decarbonise (v.)", "decarbonisation (n. [U])"],
              nativeExample: "Electrifying passenger cars is far simpler than decarbonising aviation or cement manufacturing.",
              relatedIds: ["lex_closed_loop", "lex_mitigate", "lex_retrofit"],
              cnMeaning: "脱碳；去碳化",
              cnTrap: "环保/能源类雅思写作与 ESG 投研超高频词：精准替代 make less carbon。"
            },
            {
              id: "lex_unobstructed",
              headword: "unobstructed",
              surface: "unobstructed",
              pos: "adj.",
              chainStep: 3,
              grammarTag: "precision",
              enDef: "Clear and free from physical obstacles, blockages, or interference.",
              grammarHook: "Attributive adjective ('unobstructed deck space / views / airflow'). Antonym: 'obstructed'.",
              collocations: ["unobstructed deck space", "unobstructed airflow", "unobstructed view"],
              wordFamily: ["obstruct (v.)", "obstruction (n.)", "unobstructed (adj.)"],
              nativeExample: "Rooftop solar panels require unobstructed southern exposure to reach their rated output.",
              relatedIds: ["lex_auxiliary", "lex_feasible", "lex_friction"],
              cnMeaning: "无遮挡的；畅通无阻的",
              cnTrap: "雅思阅读物理/空间描述高频词，可用于地图题、流程题或工程约束分析。"
            },
            {
              id: "lex_auxiliary",
              headword: "auxiliary",
              surface: "auxiliary",
              pos: "adj.",
              chainStep: 3,
              grammarTag: "register",
              enDef: "Providing supplementary, backup, or secondary mechanical power or support.",
              grammarHook: "Attributive adjective: 'auxiliary engines / power / staff'. Watch the spelling: aux-il-i-ary.",
              collocations: ["auxiliary engines", "auxiliary power unit", "auxiliary support"],
              wordFamily: ["auxiliary (adj./n.)"],
              nativeExample: "Hospitals maintain auxiliary diesel generators to keep intensive-care equipment running during grid outages.",
              relatedIds: ["lex_ancillary", "lex_equipment", "lex_unobstructed"],
              recycledNote: "Pairs with S1-E3 'ancillary': 'ancillary' fits revenue/services; 'auxiliary' fits backup engines, power, or staff.",
              cnMeaning: "辅助的；备用的（动力/引擎/人员）",
              cnTrap: "与 S1-E3 的 ancillary 区分：ancillary 偏商业附属收入/服务，auxiliary 偏工程备用动力/辅助人员；注意拼写 aux-il-i-ary。"
            }
          ],
          cloze: [
            {
              id: "s3e2_c1",
              before: "Exposed steel-reinforced piers routinely",
              after: "within fifty years when chloride ions reach the internal bars.",
              cue: "get worse (intransitive v.)",
              accepted: ["deteriorate"],
              grammarTag: "word-form",
              explanation: "'deteriorate' is intransitive—use active voice ('piers deteriorate'), never passive."
            },
            {
              id: "s3e2_c2",
              before: "Recent fuel-price volatility",
              after: "forced maritime operators to revisit wind propulsion.",
              cue: "have → S–V form",
              accepted: ["has"],
              grammarTag: "uncountable-sv",
              explanation: "'volatility' is uncountable singular, taking 'has'."
            },
            {
              id: "s3e2_c3",
              before: "Engineers can retrofit older cargo vessels",
              after: "folding rotor sails during scheduled dry-dock maintenance.",
              cue: "preposition (asset ___ new part)",
              accepted: ["with"],
              grammarTag: "prep-frame",
              explanation: "Frame: 'retrofit [existing asset] with [new technology]' (vs. 'retrofit [new part] onto [asset]')."
            },
            {
              id: "s3e2_c4",
              before: "When ocean winds die down, crews rely entirely on",
              after: "diesel engines to keep schedules intact.",
              cue: "backup / supplementary (adj.)",
              accepted: ["auxiliary"],
              grammarTag: "register",
              explanation: "'auxiliary engines' is the exact engineering collocation for backup power."
            },
            {
              id: "s3e2_c5",
              before: "Ancient harbour piers have",
              after: "two thousand years of pounding waves without steel rebar.",
              cue: "endure → past participle",
              accepted: ["endured"],
              grammarTag: "word-form",
              explanation: "Present perfect 'have endured' captures continuous durability up to the present."
            },
            {
              id: "s3e2_c6",
              before: "Wind sails alone cannot",
              after: "global container shipping without green methanol or ammonia.",
              cue: "remove carbon from (v.)",
              accepted: ["decarbonise", "decarbonize"],
              grammarTag: "register",
              explanation: "'decarbonise/decarbonize' is the standard academic verb for eliminating carbon emissions."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 voice, S–V, and preposition slips in this engineering sentence:",
              flawedSentence: "Modern seawalls are deteriorated quickly when fuel volatilities force ports to retrofit old vessels onto cheaper coatings.",
              slipsCount: 3,
              modelFix: "Modern seawalls deteriorate quickly when fuel volatility forces ports to retrofit old vessels with cheaper coatings.",
              keyRules: [
                "are deteriorated → deteriorate (strictly intransitive verb)",
                "fuel volatilities force → fuel volatility forces (uncountable singular)",
                "retrofit old vessels onto → retrofit old vessels with (vessel is the asset receiving the coating)"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain climate-engineering sentence using at least 2 target words:",
              baseSentence: "Adding wind sails to old ships helps cut carbon emissions, even though ships still need backup engines in calm seas.",
              requiredLexIds: ["lex_retrofit", "lex_decarbonise", "lex_auxiliary"],
              band8Model: "Retrofitting existing vessels with wind sails helps decarbonise maritime freight, even though crews still rely on auxiliary engines in calm equatorial belts.",
              whyBetter: "Replaces informal 'adding / cut carbon / backup engines' with crisp engineering and IELTS Band 8.5 vocabulary."
            }
          }
        },

        /* ---------------- S3-E3: Business & Finance (Operations) ---------------- */
        {
          id: "s3e3",
          seriesId: "s3",
          epNum: 3,
          title: "Structural Substitution and Last-Mile Route Density",
          sourceType: "workspace",
          sourceBadge: "Biz & Finance · Operations Case",
          sourceCitation: "Operations Management · Cold-Chain Logistics & Capacity Turnaround",
          ieltsLink: "speaking.html?set=set4#practice",
          ieltsLinkLabel: "Use in Speaking P3",
          logicChain: ["1. Demand Contraction", "2. Structural Substitution", "3. Operating Leverage Squeeze", "4. Defensible Turnaround"],
          passage: "When a market leader in residential barreled-water delivery experiences five years of falling order frequency, management faces a structural revenue {{lex_contraction|contraction}} rather than a temporary dip. Two forces drive this erosion: rapid product {{lex_substitution|substitution}} by under-sink water purifiers, and shrinking household sizes that clash with a seven-day post-opening {{lex_spoilage|spoilage}} window. Even a modest five per cent drop in orders triggers a {{lex_disproportionate|disproportionate}} squeeze on operating profit because neighbourhood station rent and base courier wages remain {{lex_sticky|sticky}} as drop density falls. To reverse this trajectory, the company can deploy 30-day shelf-life packaging to unlock {{lex_penetration|penetration}} among one- and two-person households while converting passive WeChat ordering into automated {{lex_replenishment|replenishment}} subscriptions. Over the longer horizon, cross-selling daily staples through its trusted street crews transforms fixed stations into a {{lex_defensible|defensible}} hyperlocal logistics network.",
          lexemes: [
            {
              id: "lex_contraction",
              headword: "contraction",
              surface: "contraction",
              pos: "noun [C/U]",
              chainStep: 0,
              grammarTag: "word-form",
              enDef: "A sustained shrinkage or reduction in revenue, market size, or economic output.",
              grammarHook: "Noun form of 'contract' (/kənˈtrækt/): 'structural revenue contraction', 'economic contraction'.",
              collocations: ["revenue contraction", "economic contraction", "margin contraction"],
              wordFamily: ["contract (v.)", "contraction (n.)"],
              nativeExample: "A sharp contraction in export orders forced coastal factories to scale back overtime shifts.",
              relatedIds: ["lex_erosion", "lex_churn", "lex_compressed"],
              cnMeaning: "收缩；萎缩（营收/经济/市场）",
              cnTrap: "比 shrinking 更正式的商业/经济学核心名词，对应动词 contract（重音在第二音节）。"
            },
            {
              id: "lex_substitution",
              headword: "substitution",
              surface: "substitution",
              pos: "noun [U]",
              chainStep: 1,
              grammarTag: "uncountable-sv",
              enDef: "The replacement of one product, channel, or word with another that serves the same function.",
              grammarHook: "Uncountable noun: 'product substitution', 'referencing and substitution' (also an official IELTS Cohesion criterion!).",
              collocations: ["structural product substitution", "channel substitution", "lexical substitution"],
              wordFamily: ["substitute (v./n.)", "substitution (n. [U])"],
              nativeExample: "In IELTS Writing, accurate lexical substitution prevents mechanical repetition of the same nouns.",
              relatedIds: ["lex_interchangeable", "lex_cannibalise", "lex_contraction"],
              cnMeaning: "替代；替换（产品替代 / 雅思词汇替换）",
              cnTrap: "一词双用：商业里指竞品替代（product substitution），雅思 CC 评分标准里指避免重复的“词汇替换”。"
            },
            {
              id: "lex_spoilage",
              headword: "spoilage",
              surface: "spoilage",
              pos: "noun [U]",
              chainStep: 1,
              grammarTag: "uncountable-sv",
              enDef: "The process by which food or drinking water loses freshness and becomes unsafe or unusable.",
              grammarHook: "Uncountable noun: 'food spoilage', 'reduce spoilage' (NEVER 'spoilages').",
              collocations: ["seven-day spoilage window", "reduce food spoilage", "spoilage barrier"],
              wordFamily: ["spoil (v.)", "spoilage (n. [U])", "spoiled (adj.)"],
              nativeExample: "Cold-chain upgrades cut fresh-produce spoilage by nearly a third between rural farms and urban supermarkets.",
              relatedIds: ["lex_discarded", "lex_deteriorate", "lex_penetration"],
              cnMeaning: "变质；腐坏损耗（不可数）",
              cnTrap: "不可数名词：替代口语 go bad，商业案例与雅思农业/食品浪费话题都非常地道。"
            },
            {
              id: "lex_disproportionate",
              headword: "disproportionate",
              surface: "disproportionate",
              pos: "adj.",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "Too large or too small in comparison with something else; out of proportion to the triggering cause.",
              grammarHook: "Often paired with 'to' ('disproportionate to the risk') or adverb 'disproportionately' ('disproportionately affects...').",
              collocations: ["a disproportionate squeeze on profit", "disproportionately affect", "disproportionate share"],
              wordFamily: ["proportion (n.)", "proportionate (adj.)", "disproportionate (adj.)", "disproportionately (adv.)"],
              nativeExample: "Regressive consumption taxes place a disproportionate burden on lower-income households.",
              relatedIds: ["lex_asymmetry", "lex_equitable", "lex_repercussions"],
              cnMeaning: "不成比例的；远超比例的",
              cnTrap: "雅思 Task 1/2 与商业分析通杀高分词：精准描述“小跌幅引发大利润下滑”或“政策对弱势群体不成比例的冲击”。"
            },
            {
              id: "lex_sticky",
              headword: "sticky",
              surface: "sticky",
              pos: "adj.",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "In economics and business, slow to fall or change downward (costs/prices/inflation), or loyal and hard to lose (customers).",
              grammarHook: "Predicative or attributive: 'wages remain sticky', 'sticky inflation', 'sticky subscription revenue'.",
              collocations: ["sticky fixed costs", "sticky inflation", "sticky customer base"],
              wordFamily: ["sticky (adj.)", "stickiness (n. [U])"],
              nativeExample: "Central banks delayed rate cuts because services-sector inflation proved far stickier than goods prices.",
              relatedIds: ["lex_retention", "lex_disproportionate", "lex_headwind"],
              cnMeaning: "有黏性的；刚性的（不易下降的成本/高留存客户）",
              cnTrap: "经济学地道词义：不是“黏糊糊”，而是指成本/通胀刚性难降（sticky costs）或用户留存极强（sticky users）。"
            },
            {
              id: "lex_penetration",
              headword: "penetration",
              surface: "penetration",
              pos: "noun [U]",
              chainStep: 3,
              grammarTag: "uncountable-sv",
              enDef: "The proportion of a target market or population that currently uses a product or service.",
              grammarHook: "Uncountable noun: 'household penetration rises / remains low' (singular verb); often 'penetration rate' or 'penetration among [group]'.",
              collocations: ["unlock household penetration", "market penetration rate", "smartphone penetration"],
              wordFamily: ["penetrate (v.)", "penetration (n. [U])"],
              nativeExample: "Electric-vehicle penetration among urban commuters has climbed rapidly as public charging stations expanded.",
              relatedIds: ["lex_occupancy", "lex_conversion", "lex_spoilage"],
              cnMeaning: "渗透率；市场普及度",
              cnTrap: "不可数名词，搭配介词 among / in（penetration among young households），咨询 Market Sizing 必用词。"
            },
            {
              id: "lex_replenishment",
              headword: "replenishment",
              surface: "replenishment",
              pos: "noun [U]",
              chainStep: 3,
              grammarTag: "word-form",
              enDef: "The act of refilling, restocking, or automatically reordering consumable supplies before they run out.",
              grammarHook: "Uncountable noun from 'replenish' (v.): 'automated replenishment subscriptions', 'inventory replenishment'.",
              collocations: ["automated replenishment", "inventory replenishment cycle", "replenish stock"],
              wordFamily: ["replenish (v.)", "replenishment (n. [U])"],
              nativeExample: "Automated replenishment reminders turn sporadic one-off buyers into predictable monthly subscribers.",
              relatedIds: ["lex_retention", "lex_churn", "lex_defensible"],
              cnMeaning: "补货；复购补给",
              cnTrap: "对应动词 replenish（补充/补货），零售供应链与订阅制商业模式的核心专业词。"
            },
            {
              id: "lex_defensible",
              headword: "defensible",
              surface: "defensible",
              pos: "adj.",
              chainStep: 3,
              grammarTag: "precision",
              enDef: "Capable of being protected against competitors (a moat/advantage) or justified logically against criticism.",
              grammarHook: "Attributive or predicative: 'a defensible logistics network', 'an ethically defensible policy'. Watch spelling: '-ible' (not '-able').",
              collocations: ["a defensible competitive moat", "defensible logistics network", "logically defensible"],
              wordFamily: ["defend (v.)", "defensible (adj.)", "indefensible (adj.)"],
              nativeExample: "Dense neighbourhood stations give the incumbent a defensible last-mile advantage that pure online rivals struggle to copy.",
              relatedIds: ["lex_pricing_power", "lex_viable", "lex_tenable"],
              cnMeaning: "可防守的（护城河）；站得住脚的",
              cnTrap: "拼写高频坑：结尾是 -ible（defensible），不是 ❌ defensable；商业中指“竞争对手难抄的护城河”，学术中指“立论站得住脚”。"
            }
          ],
          cloze: [
            {
              id: "s3e3_c1",
              before: "A modest dip in delivery volume can trigger a",
              after: "drop in operating profit when station rent is fixed.",
              cue: "out of proportion (adj.)",
              accepted: ["disproportionate"],
              grammarTag: "precision",
              explanation: "'disproportionate' precisely captures operating leverage where a small volume drop causes a much larger profit squeeze."
            },
            {
              id: "s3e3_c2",
              before: "Extending shelf life to thirty days removes the",
              after: "barrier that deters single-person households.",
              cue: "spoil → noun [U]",
              accepted: ["spoilage"],
              grammarTag: "uncountable-sv",
              explanation: "'spoilage' is the uncountable noun for food/water going bad."
            },
            {
              id: "s3e3_c3",
              before: "Household penetration among young urban renters",
              after: "well below twenty per cent.",
              cue: "remain → S–V form",
              accepted: ["remains"],
              grammarTag: "uncountable-sv",
              explanation: "'penetration' is uncountable singular, requiring 'remains'."
            },
            {
              id: "s3e3_c4",
              before: "Fixed station leases and base courier wages remain",
              after: "even when weekly orders decline.",
              cue: "slow to fall (adj.)",
              accepted: ["sticky"],
              grammarTag: "precision",
              explanation: "'sticky' is the standard economics term for costs or prices that do not adjust downward easily."
            },
            {
              id: "s3e3_c5",
              before: "Automated",
              after: "subscriptions stabilise route density for street delivery crews.",
              cue: "replenish → noun [U]",
              accepted: ["replenishment"],
              grammarTag: "word-form",
              explanation: "Noun 'replenishment' modifies 'subscriptions' cleanly."
            },
            {
              id: "s3e3_c6",
              before: "Combining trusted neighbourhood crews with multi-category cross-selling builds a",
              after: "local logistics moat.",
              cue: "defend → adj. (-ible)",
              accepted: ["defensible"],
              grammarTag: "word-form",
              explanation: "'defensible' ends in '-ible' and means protectable against rivals."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 spelling, countability, and S–V slips in this strategy memo:",
              flawedSentence: "Because water spoilages deter singles, household penetrations remain low and the firm lacks a defensable edge.",
              slipsCount: 3,
              modelFix: "Because water spoilage deters singles, household penetration remains low and the firm lacks a defensible edge.",
              keyRules: [
                "spoilages deter → spoilage deters (uncountable noun + singular verb)",
                "penetrations remain → penetration remains (uncountable noun + singular verb)",
                "defensable → defensible (spelling ends in -ible)"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain business analysis using at least 2 target words:",
              baseSentence: "Because rent does not go down easily, even a small drop in orders causes a much bigger drop in profit.",
              requiredLexIds: ["lex_sticky", "lex_contraction", "lex_disproportionate"],
              band8Model: "Because station rents remain sticky, even a modest contraction in order volume triggers a disproportionate squeeze on operating profit.",
              whyBetter: "Translates informal cause-effect ('does not go down easily / much bigger drop') into tight consulting and Band 8.5 economics prose."
            }
          }
        }
      ]
    },

    /* ======================================================================
       SERIES 4: INSTITUTIONS, SCIENCE & PUBLIC POLICY
       ====================================================================== */
    {
      id: "s4",
      code: "Series 4",
      title: "Institutions, Science & Public Policy",
      subtitle: "From Karl Popper's open society and empirical science to balanced public regulation.",
      arcDescription: "Synthesises institutional philosophy (Popper), Academic Reading (genetics, ecology & mycorrhizal networks), and Task 2 policy synthesis.",
      episodes: [
        /* ---------------- S4-E1: Classics (Popper) ---------------- */
        {
          id: "s4e1",
          seriesId: "s4",
          epNum: 1,
          title: "Unintended Consequences and the Open Society",
          sourceType: "books",
          sourceBadge: "Classics · Karl Popper",
          sourceCitation: "Political Economy Classics · Institutional Checks & Market Safeguards",
          ieltsLink: "writing.html?task=WT2-1#practice",
          ieltsLinkLabel: "Apply in Writing",
          logicChain: ["1. Doctrinal Claim", "2. Empirical Refutation", "3. Unwanted Repercussions", "4. Equitable Prerequisite"],
          passage: "In evaluating grand theories of historical destiny, Karl Popper distinguishes between insights that are methodologically {{lex_tenable|tenable}} and sweeping prophecies that collapse under scrutiny. While economic conditions shape social institutions, Popper warns that analysts easily {{lex_overrate|overrate}} a single material cause, reducing complex human ideas to a crude {{lex_distortion|distortion}} of reality. Whenever ideologues claim to possess final truth—whether through rigid central planning or untrammelled market fundamentalism—real-world events soon {{lex_refute|refute}} their certainty and expose the unwanted {{lex_repercussions|repercussions}} of unchecked dogma. Echoing Popper, George Soros observes that a purely transactional society suffers from a deep {{lex_deficiency|deficiency}} of shared civic values. Because human understanding is always incomplete, open criticism and the rule of law are a non-negotiable {{lex_prerequisite|prerequisite}} for peaceful reform, allowing societies to correct errors and pursue more {{lex_equitable|equitable}} living conditions without pretending to achieve perfection.",
          lexemes: [
            {
              id: "lex_tenable",
              headword: "tenable",
              surface: "tenable",
              pos: "adj.",
              chainStep: 0,
              grammarTag: "register",
              enDef: "Able to be logically defended or maintained against criticism and counter-evidence.",
              grammarHook: "Commonly predicative ('no longer tenable', 'methodologically tenable'). Antonym: 'untenable'.",
              collocations: ["logically tenable", "no longer tenable", "an untenable assumption"],
              wordFamily: ["tenable (adj.)", "untenable (adj.)"],
              nativeExample: "Once independent audits revealed the accounting gap, the company's initial revenue guidance became untenable.",
              relatedIds: ["lex_defensible", "lex_refute", "lex_fallibility"],
              cnMeaning: "站得住脚的；经得起反驳的",
              cnTrap: "波普尔论证核心词：与 untenable（站不住脚的）成对使用，写雅思 Task 2 反驳反方观点时极其老练。"
            },
            {
              id: "lex_overrate",
              headword: "overrate",
              surface: "overrate",
              pos: "verb",
              chainStep: 1,
              grammarTag: "precision",
              enDef: "To assign greater importance, accuracy, or value to something than the evidence warrants.",
              grammarHook: "Transitive verb: 'overrate + the importance / impact of X'. Formal synonym of 'overestimate'; antonym: 'underrate'.",
              collocations: ["overrate the importance of", "widely overrated", "overrate short-term forecasts"],
              wordFamily: ["overrate (v.)", "overrated (adj.)", "underrate (v.)"],
              nativeExample: "Commentators frequently overrate the speed of technological disruption while underestimating regulatory inertia.",
              relatedIds: ["lex_distortion", "lex_confound", "lex_prevailing"],
              cnMeaning: "高估；过分夸大（重要性）",
              cnTrap: "及物动词直接接宾语，用于雅思 Task 2 平衡论证（承认某因素重要，但警惕高估它）非常精准。"
            },
            {
              id: "lex_distortion",
              headword: "distortion",
              surface: "distortion",
              pos: "noun [C/U]",
              chainStep: 1,
              grammarTag: "word-form",
              enDef: "A misleading twisting or misrepresentation of facts, incentives, or market prices.",
              grammarHook: "Countable ('a crude distortion of reality') or uncountable ('price distortion'). Verb: 'distort'.",
              collocations: ["a crude distortion of", "market distortion", "distort incentives"],
              wordFamily: ["distort (v.)", "distortion (n.)", "distorted (adj.)"],
              nativeExample: "Poorly designed subsidies can create severe price distortions that outlast the original policy goal.",
              relatedIds: ["lex_overrate", "lex_repercussions", "lex_incentivise"],
              cnMeaning: "扭曲；曲解；失真（事实/激励/价格）",
              cnTrap: "名词 distortion 搭配介词 of（a distortion of reality），动词 distort 直接接宾语（distort incentives）。"
            },
            {
              id: "lex_refute",
              headword: "refute",
              surface: "refute",
              pos: "verb",
              chainStep: 1,
              grammarTag: "register",
              enDef: "To prove a claim, theory, or ideology to be false or flawed using evidence or logic.",
              grammarHook: "Transitive verb: 'evidence refutes the claim' (stronger than 'deny'—'refute' means proving wrong, not merely disagreeing).",
              collocations: ["refute a claim", "refuted by empirical evidence", "refute the assumption"],
              wordFamily: ["refute (v.)", "refutation (n.)", "irrefutable (adj.)"],
              nativeExample: "Longitudinal clinical data decisively refuted the earlier belief that dietary fat alone drove heart disease.",
              relatedIds: ["lex_invalidate", "lex_empirical", "lex_tenable"],
              cnMeaning: "证伪；有力驳倒",
              cnTrap: "精准辨析：deny 只是嘴上否认，refute 是拿证据驳倒/证伪；被动式 be refuted by evidence 极适合学术写作。"
            },
            {
              id: "lex_repercussions",
              headword: "repercussions",
              surface: "repercussions",
              pos: "noun [C, usually plural]",
              chainStep: 2,
              grammarTag: "register",
              enDef: "Unintended, far-reaching, and usually unwelcome indirect consequences of an action or policy.",
              grammarHook: "Almost always PLURAL: 'far-reaching / unwanted repercussions for + [group]' (takes plural verb: 'repercussions extend...').",
              collocations: ["unwanted repercussions", "far-reaching repercussions for", "economic repercussions"],
              wordFamily: ["repercussion (n., usually pl.)"],
              nativeExample: "Abruptly cutting public-transit funding carries long-term repercussions for urban air quality and social mobility.",
              relatedIds: ["lex_unintended", "lex_irreversible", "lex_disproportionate"],
              cnMeaning: "深远后果；连锁负面影响（常用复数）",
              cnTrap: "复数主谓一致提醒：几乎只用复数 repercussions，搭配介词 for（repercussions for society），比 bad results 高级得多。"
            },
            {
              id: "lex_deficiency",
              headword: "deficiency",
              surface: "deficiency",
              pos: "noun [C/U]",
              chainStep: 2,
              grammarTag: "prep-frame",
              enDef: "A shortage, lack, or structural inadequacy of something essential (values, nutrients, capital).",
              grammarHook: "Preposition frame: 'a deficiency of / in + [noun]' ('a deficiency of shared civic values', 'vitamin deficiency').",
              collocations: ["a deficiency of civic values", "structural deficiency", "address a deficiency in"],
              wordFamily: ["deficient (adj.)", "deficiency (n.)"],
              nativeExample: "Short-term exam cramming cannot disguise a deeper deficiency in everyday lexical range.",
              relatedIds: ["lex_prerequisite", "lex_abundance", "lex_fallibility"],
              cnMeaning: "匮乏；不足；缺陷",
              cnTrap: "固定介词：a deficiency of / in + 名词；注意与 efficiency（效率）拼写区分，别看花眼。"
            },
            {
              id: "lex_prerequisite",
              headword: "prerequisite",
              surface: "prerequisite",
              pos: "noun [C]",
              chainStep: 3,
              grammarTag: "prep-frame",
              enDef: "A necessary prior condition that must exist before another goal or outcome can happen.",
              grammarHook: "Preposition frame: 'a prerequisite for + noun / V-ing' (countable noun: requires 'a' in singular!).",
              collocations: ["a prerequisite for peaceful reform", "a fundamental prerequisite for", "essential prerequisite"],
              wordFamily: ["prerequisite (n./adj.)"],
              nativeExample: "Transparent accounting standards are a prerequisite for attracting long-term international institutional capital.",
              relatedIds: ["lex_equitable", "lex_precedence", "lex_accountability"],
              cnMeaning: "先决条件；必要前提",
              cnTrap: "冠词 + 介词双卡点：单数必带 a（a prerequisite），后接介词 for（for + 名词/动名词）。"
            },
            {
              id: "lex_equitable",
              headword: "equitable",
              surface: "equitable",
              pos: "adj.",
              chainStep: 3,
              grammarTag: "register",
              enDef: "Fair, impartial, and just in how opportunities, burdens, or resources are distributed.",
              grammarHook: "Adjective ('equitable access / distribution / conditions'). More precise than 'equal' (equitable = fair, not necessarily identical).",
              collocations: ["equitable access to education", "equitable distribution", "more equitable living conditions"],
              wordFamily: ["equity (n. [U])", "equitable (adj.)", "inequitable (adj.)", "equitably (adv.)"],
              nativeExample: "Targeted scholarships offer a more equitable way to widen university access than blanket tuition freezes.",
              relatedIds: ["lex_disproportionate", "lex_prerequisite", "lex_safeguard"],
              cnMeaning: "公平合理的；公正分配的",
              cnTrap: "高阶语义区分：equal 是“绝对均等”，equitable 是“公正合理”（兼顾差异），雅思教育/医疗/税收题必用升级词。"
            }
          ],
          cloze: [
            {
              id: "s4e1_c1",
              before: "The rule of law is an essential prerequisite",
              after: "sustainable private investment.",
              cue: "preposition",
              accepted: ["for"],
              grammarTag: "prep-frame",
              explanation: "'a prerequisite for + noun / V-ing' is the fixed frame."
            },
            {
              id: "s4e1_c2",
              before: "New longitudinal evidence decisively",
              after: "the simplistic claim that one factor explains the entire crisis.",
              cue: "prove wrong (past tense)",
              accepted: ["refuted"],
              grammarTag: "register",
              explanation: "'refuted' means proved false with evidence (stronger than 'denied')."
            },
            {
              id: "s4e1_c3",
              before: "Hasty policy bans often carry far-reaching",
              after: "for small businesses that were not the intended target.",
              cue: "unintended consequences (plural n.)",
              accepted: ["repercussions"],
              grammarTag: "register",
              explanation: "'repercussions' is used in the plural for far-reaching unwelcome consequences."
            },
            {
              id: "s4e1_c4",
              before: "A purely transactional culture risks a deep deficiency",
              after: "public trust.",
              cue: "preposition",
              accepted: ["of", "in"],
              grammarTag: "prep-frame",
              explanation: "'a deficiency of / in + noun' is the standard preposition frame."
            },
            {
              id: "s4e1_c5",
              before: "Once the core data error emerged, the original forecast was no longer",
              after: ".",
              cue: "logically defensible (adj.)",
              accepted: ["tenable"],
              grammarTag: "register",
              explanation: "'no longer tenable' is a crisp C2 academic phrase."
            },
            {
              id: "s4e1_c6",
              before: "Progressive funding formulas aim to create more",
              after: "educational opportunities across rural and urban districts.",
              cue: "fair and just (adj.)",
              accepted: ["equitable"],
              grammarTag: "register",
              explanation: "'equitable' captures fairness in resource distribution."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 article, preposition, and number slips in this policy argument:",
              flawedSentence: "Open debate is prerequisite to fair reform, and ignoring critics brings serious repercussion to public trust.",
              slipsCount: 3,
              modelFix: "Open debate is a prerequisite for equitable reform, and ignoring critics brings serious repercussions for public trust.",
              keyRules: [
                "is prerequisite to → is a prerequisite for (article 'a' + preposition 'for')",
                "serious repercussion to → serious repercussions for (plural noun + 'for')",
                "fair → equitable (academic register upgrade)"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain essay claim using at least 2 target words from Popper/Soros:",
              baseSentence: "People often think one cause explains everything, but real facts quickly prove that idea wrong and show bad side effects.",
              requiredLexIds: ["lex_overrate", "lex_refute", "lex_repercussions"],
              band8Model: "Analysts frequently overrate single-cause explanations, yet real-world events quickly refute such dogma and expose its unintended repercussions.",
              whyBetter: "Elevates vague everyday phrasing into authoritative Band 8.5 argumentative prose."
            }
          }
        },

        /* ---------------- S4-E2: IELTS Core (Reading Exam 1 P2 & Exam 3 P2) ---------------- */
        {
          id: "s4e2",
          seriesId: "s4",
          epNum: 2,
          title: "Genetic Predisposition, Obesity, and Ecological Trade-Offs",
          sourceType: "ielts",
          sourceBadge: "IELTS Core · Reading Exams 1 & 3",
          sourceCitation: "Academic Reading · Biological Predisposition & Forest Ecology Networks",
          ieltsLink: "reading.html?exam=t3#practice",
          ieltsLinkLabel: "Practice in Reading",
          logicChain: ["1. Biological Baseline", "2. Environmental Trigger", "3. Empirical Evidence", "4. Policy Intervention"],
          passage: "Public-health research on rising obesity rates shows that biology and environment rarely act in isolation. Twin studies reveal a clear genetic {{lex_predisposition|predisposition}} toward weight gain, yet human DNA has not changed rapidly enough to explain a sharp surge over the past forty years. Instead, the {{lex_interplay|interplay}} between inherited metabolism, an unprecedented {{lex_abundance|abundance}} of ultra-processed food, and increasingly {{lex_sedentary|sedentary}} urban lifestyles drives the epidemic. Similar analytical caution applies in ecology, where {{lex_empirical|empirical}} isotope tracing demonstrates underground nutrient exchange between forest trees, while sceptics warn against mistaking statistical {{lex_correlation|correlation}} for altruistic cooperation. Because overlapping variables such as income, sleep, and neighbourhood design frequently {{lex_confound|confound}} observational studies, scientists insist that any public-health {{lex_intervention|intervention}} be evaluated against rigorous control groups rather than appealing headlines.",
          lexemes: [
            {
              id: "lex_predisposition",
              headword: "predisposition",
              surface: "predisposition",
              pos: "noun [C]",
              chainStep: 0,
              grammarTag: "prep-frame",
              enDef: "A built-in biological or psychological tendency to develop a particular condition or behave in a certain way.",
              grammarHook: "Preposition frame: 'a predisposition to / toward + noun' OR 'a predisposition to + V' (countable: takes 'a').",
              collocations: ["genetic predisposition toward", "a predisposition to", "inherited predisposition"],
              wordFamily: ["predispose (v.)", "predisposed (adj.)", "predisposition (n.)"],
              nativeExample: "A genetic predisposition toward hypertension does not guarantee illness if diet and exercise are managed early.",
              relatedIds: ["lex_susceptible_to", "lex_interplay", "lex_adolescents"],
              cnMeaning: "倾向；易感体质（先天/心理）",
              cnTrap: "介词骨架：a predisposition to / toward + 名词（单数可数带 a），健康医疗类雅思阅读与写作核心词。"
            },
            {
              id: "lex_interplay",
              headword: "interplay",
              surface: "interplay",
              pos: "noun [U/sing.]",
              chainStep: 1,
              grammarTag: "prep-frame",
              enDef: "The dynamic way in which two or more factors interact and influence one another.",
              grammarHook: "Fixed frame: 'the interplay between A and B' (singular verb: 'the interplay between X and Y drives...').",
              collocations: ["the interplay between", "complex interplay of factors", "dynamic interplay"],
              wordFamily: ["interplay (n. [U])"],
              nativeExample: "Urban housing affordability reflects the complex interplay between zoning laws, transit access, and borrowing costs.",
              relatedIds: ["lex_predisposition", "lex_correlation", "lex_equilibrium"],
              cnMeaning: "相互作用；交互影响",
              cnTrap: "万能高分架构词：the interplay between A and B（作主语用单数动词），写双因素共同作用时完胜 interaction。"
            },
            {
              id: "lex_abundance",
              headword: "abundance",
              surface: "abundance",
              pos: "noun [U/sing.]",
              chainStep: 1,
              grammarTag: "article-chunk",
              enDef: "A very large, plentiful supply of something—often exceeding basic need.",
              grammarHook: "Article chunk: 'an abundance of + [noun]' (takes 'an'!) or 'in abundance'. Antonym: 'deficiency / scarcity'.",
              collocations: ["an abundance of processed food", "in abundance", "abundant evidence"],
              wordFamily: ["abundant (adj.)", "abundance (n.)", "abundantly (adv.)"],
              nativeExample: "An abundance of cheap short-term credit encouraged property developers to overbuild.",
              relatedIds: ["lex_deficiency", "lex_yield", "lex_sedentary"],
              cnMeaning: "充裕；过剩；丰富",
              cnTrap: "冠词词块：必须写 ✅ an abundance of（不能漏 an）；与 S4-E1 的 deficiency 构成反义对照。"
            },
            {
              id: "lex_sedentary",
              headword: "sedentary",
              surface: "sedentary",
              pos: "adj.",
              chainStep: 1,
              grammarTag: "register",
              enDef: "Involving long hours of sitting and very little physical movement.",
              grammarHook: "Attributive adjective: 'sedentary lifestyles / occupations / habits'. Watch spelling: sed-en-tary (all 'e's except '-ary').",
              collocations: ["sedentary urban lifestyles", "sedentary office work", "prolonged sedentary behaviour"],
              wordFamily: ["sedentary (adj.)"],
              nativeExample: "Remote desk work has made sedentary routines far more common among young professionals.",
              relatedIds: ["lex_predisposition", "lex_abundance", "lex_intervention"],
              cnMeaning: "久坐不动的；缺乏运动的",
              cnTrap: "雅思健康/城市生活话题高频词：精准替代 sitting too much；注意拼写 sed-en-tary。"
            },
            {
              id: "lex_empirical",
              headword: "empirical",
              surface: "empirical",
              pos: "adj.",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "Based on direct observation, measurable data, or controlled experiment rather than pure theory.",
              grammarHook: "Attributive adjective: 'empirical evidence / data / studies'. Remember 'evidence' is uncountable ('empirical evidence shows').",
              collocations: ["empirical evidence", "empirical research", "empirically verified"],
              wordFamily: ["empirical (adj.)", "empirically (adv.)", "empiricism (n. [U])"],
              nativeExample: "Policy reforms should rest on empirical evidence from pilot cities rather than untested ideology.",
              relatedIds: ["lex_postulate", "lex_refute", "lex_benchmark"],
              cnMeaning: "实证的；基于观察与数据的",
              cnTrap: "学术论证王牌形容词：与 theoretical / postulated（纯理论假定的）相对；常搭不可数名词 empirical evidence。"
            },
            {
              id: "lex_correlation",
              headword: "correlation",
              surface: "correlation",
              pos: "noun [C/U]",
              chainStep: 2,
              grammarTag: "prep-frame",
              enDef: "A measurable statistical relationship in which two variables move together, without necessarily proving cause and effect.",
              grammarHook: "Preposition frame: 'a strong correlation between A and B' (or 'correlate with'). Never confuse with causation.",
              collocations: ["correlation between A and B", "mistake correlation for causation", "positive correlation"],
              wordFamily: ["correlate (v.)", "correlation (n.)", "correlated (adj.)"],
              nativeExample: "Researchers observed a strong correlation between green-space proximity and lower stress biomarkers.",
              relatedIds: ["lex_attribute", "lex_confound", "lex_interchangeable"],
              cnMeaning: "相关性；关联关系",
              cnTrap: "固定搭配：correlation between A and B / correlate with；雅思与数据分析中切忌把 correlation 等同于 causation。"
            },
            {
              id: "lex_confound",
              headword: "confound",
              surface: "confound",
              pos: "verb",
              chainStep: 2,
              grammarTag: "precision",
              enDef: "To distort or complicate the interpretation of a study by mixing in an uncontrolled third variable; or to surprise expectations.",
              grammarHook: "Transitive verb: 'variables confound observational studies' or adjective 'confounding variables / factors'.",
              collocations: ["confound observational studies", "confounding variables", "confound market expectations"],
              wordFamily: ["confound (v.)", "confounding (adj.)"],
              nativeExample: "Household income often acts as a confounding variable when measuring the impact of screen time on exam scores.",
              relatedIds: ["lex_correlation", "lex_empirical", "lex_overrate"],
              cnMeaning: "混淆（干扰变量）；使预期落空",
              cnTrap: "统计与雅思阅读双高频词：confounding variables（混杂变量）在科研/社会科学论证中极具说服力。"
            },
            {
              id: "lex_intervention",
              headword: "intervention",
              surface: "intervention",
              pos: "noun [C/U]",
              chainStep: 3,
              grammarTag: "register",
              enDef: "A deliberate action taken by a government, school, or clinician to improve a situation or prevent harm.",
              grammarHook: "Countable ('a targeted intervention') or uncountable ('state intervention'). Verb: 'intervene in + [situation]'.",
              collocations: ["public-health intervention", "early intervention", "regulatory intervention"],
              wordFamily: ["intervene (v.)", "intervention (n.)", "interventionist (adj.)"],
              nativeExample: "Early educational intervention narrows literacy gaps far more cheaply than remedial programmes in adulthood.",
              relatedIds: ["lex_safeguard", "lex_calibrate", "lex_repercussions"],
              cnMeaning: "干预；介入措施（政策/医疗/教育）",
              cnTrap: "动词 intervene 必须配介词 in（intervene in markets），名词 intervention 可直接替代 government action。"
            }
          ],
          cloze: [
            {
              id: "s4e2_c1",
              before: "The complex interplay",
              after: "genetic traits and urban food environments shapes obesity risk.",
              cue: "preposition",
              accepted: ["between"],
              grammarTag: "prep-frame",
              explanation: "Fixed frame: 'the interplay between A and B'."
            },
            {
              id: "s4e2_c2",
              before: "Modern supermarkets offer",
              after: "abundance of calorie-dense convenience snacks.",
              cue: "article",
              accepted: ["an"],
              grammarTag: "article-chunk",
              explanation: "Fixed chunk: 'an abundance of + noun'."
            },
            {
              id: "s4e2_c3",
              before: "Desk-bound commutes have made",
              after: "lifestyles the default across major cities.",
              cue: "sitting-heavy (adj.)",
              accepted: ["sedentary"],
              grammarTag: "register",
              explanation: "'sedentary lifestyles' is the standard public-health collocation."
            },
            {
              id: "s4e2_c4",
              before: "Empirical evidence",
              after: "that single-nutrient bans rarely alter total calorie intake.",
              cue: "show → S–V form",
              accepted: ["shows", "suggests"],
              grammarTag: "uncountable-sv",
              explanation: "'evidence' is strictly uncountable and requires singular verb 'shows' (or 'suggests')."
            },
            {
              id: "s4e2_c5",
              before: "Researchers found a clear correlation",
              after: "daily step counts and cardiovascular resilience.",
              cue: "preposition",
              accepted: ["between"],
              grammarTag: "prep-frame",
              explanation: "'correlation between A and B' is the fixed preposition frame."
            },
            {
              id: "s4e2_c6",
              before: "Unmeasured socioeconomic differences can",
              after: "observational health surveys.",
              cue: "mix up / distort (v.)",
              accepted: ["confound"],
              grammarTag: "precision",
              explanation: "'confound' is the exact statistical verb for third-variable interference."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 countability, article, and preposition slips in this scientific sentence:",
              flawedSentence: "Empirical evidences show that abundance of cheap snacks and the interplay with genes and sitting habits raise obesity.",
              slipsCount: 3,
              modelFix: "Empirical evidence shows that an abundance of cheap snacks and the interplay between genes and sedentary habits raise obesity.",
              keyRules: [
                "evidences show → evidence shows (uncountable noun + singular verb)",
                "abundance of → an abundance of (missing indefinite article)",
                "interplay with → interplay between (preposition frame); sitting habits → sedentary habits"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain public-health statement using at least 2 target words:",
              baseSentence: "Real data shows that government action works best when it looks at both genes and sitting-heavy city life.",
              requiredLexIds: ["lex_empirical", "lex_intervention", "lex_interplay", "lex_sedentary"],
              band8Model: "Empirical evidence shows that public-health intervention is most effective when it addresses the interplay between genetic predisposition and sedentary urban lifestyles.",
              whyBetter: "Upgrades informal phrasing ('real data / government action / sitting-heavy') into exact Band 8.5 academic prose."
            }
          }
        },

        /* ---------------- S4-E3: IELTS Core (Capstone Band 8 Synthesis) ---------------- */
        {
          id: "s4e3",
          seriesId: "s4",
          epNum: 3,
          title: "Balancing Regulation, Innovation, and Public Accountability",
          sourceType: "ielts",
          sourceBadge: "IELTS Core · Band 8 Synthesis",
          sourceCitation: "Capstone Synthesis — IELTS Academic Writing Task 2 & Speaking Part 3 Policy Argumentation",
          ieltsLink: "writing.html?task=WT2-8#practice",
          ieltsLinkLabel: "Write a Timed Essay",
          logicChain: ["1. Policy Dilemma", "2. Smart Incentives", "3. Calibrated Safeguards", "4. Pragmatic Consensus"],
          passage: "Across artificial intelligence, clean energy, and urban housing, governments face a recurring dilemma: how to {{lex_safeguard|safeguard}} the public interest without imposing rigid rules that {{lex_stifle|stifle}} entrepreneurial innovation. Heavy-handed bans frequently trigger {{lex_unintended|unintended}} side effects, pushing activity into unregulated corners while penalising compliant firms. Rather than relying solely on prohibition, policymakers can {{lex_incentivise|incentivise}} responsible behaviour through transparent disclosure standards, phased tax credits, and measurable performance targets. Crucially, regulators must {{lex_calibrate|calibrate}} oversight to the actual scale of systemic risk—applying lighter touch to experimental startups while demanding strict {{lex_accountability|accountability}} from dominant platforms and financial institutions. Building broad {{lex_consensus|consensus}} on such trade-offs is rarely effortless, yet a {{lex_pragmatic|pragmatic}}, evidence-led approach consistently outperforms ideological extremes over the long term.",
          lexemes: [
            {
              id: "lex_safeguard",
              headword: "safeguard",
              surface: "safeguard",
              pos: "verb / noun [C]",
              chainStep: 0,
              grammarTag: "register",
              enDef: "To protect something valuable (public trust, privacy, financial stability) with formal measures.",
              grammarHook: "Transitive verb ('safeguard + public interest / privacy') or countable noun ('institutional safeguards against abuse').",
              collocations: ["safeguard the public interest", "institutional safeguards", "safeguard consumer privacy"],
              wordFamily: ["safeguard (v./n.)"],
              nativeExample: "Independent audits serve as a vital safeguard against conflicts of interest in corporate governance.",
              relatedIds: ["lex_precedence", "lex_mitigate", "lex_accountability"],
              cnMeaning: "保护；捍卫；保障机制",
              cnTrap: "比 protect 更正式的政策与商业高分动词；作名词时为可数（safeguards against...）。"
            },
            {
              id: "lex_stifle",
              headword: "stifle",
              surface: "stifle",
              pos: "verb",
              chainStep: 0,
              grammarTag: "register",
              enDef: "To suppress, choke off, or prevent the growth of innovation, debate, or competition.",
              grammarHook: "Transitive verb: 'stifle innovation / competition / dissent'. Stronger and cleaner than 'kill' or 'stop'.",
              collocations: ["stifle entrepreneurial innovation", "stifle healthy competition", "stifle open debate"],
              wordFamily: ["stifle (v.)", "stifling (adj.)"],
              nativeExample: "Excessive licensing fees can stifle small-business entry and entrench legacy monopolies.",
              relatedIds: ["lex_dampen", "lex_incentivise", "lex_calibrate"],
              cnMeaning: "扼杀；抑制（创新/竞争/讨论）",
              cnTrap: "雅思 Task 2 监管 vs. 创新经典反义搭配：safeguard public interest vs. stifle innovation。"
            },
            {
              id: "lex_unintended",
              headword: "unintended",
              surface: "unintended",
              pos: "adj.",
              chainStep: 0,
              grammarTag: "precision",
              enDef: "Not planned, foreseen, or meant to happen—especially side effects of well-meaning policies.",
              grammarHook: "Attributive adjective: 'unintended consequences / side effects / outcomes'. Links directly to Popper's S4-E1 theme.",
              collocations: ["unintended consequences", "unintended side effects", "mitigate unintended harm"],
              wordFamily: ["intend (v.)", "intended (adj.)", "unintended (adj.)"],
              nativeExample: "Strict rent ceilings can produce the unintended consequence of discouraging new apartment construction.",
              relatedIds: ["lex_repercussions", "lex_distortion", "lex_mitigate"],
              recycledNote: "Connects directly to S4-E1 (Popper) 'repercussions': together they anchor Band 8+ policy counter-arguments.",
              cnMeaning: "非预期的；意料之外的（后果）",
              cnTrap: "政策分析第一黄金搭配：unintended consequences，与 S4-E1 的 repercussions 交替使用可彻底避免重复。"
            },
            {
              id: "lex_incentivise",
              headword: "incentivise",
              surface: "incentivise",
              pos: "verb",
              chainStep: 1,
              grammarTag: "prep-frame",
              enDef: "To motivate or encourage a person or organisation to act in a desired way by offering rewards or structured rules.",
              grammarHook: "Two frames: 'incentivise + [behaviour]' OR 'incentivise + [someone] + to + V' (UK '-ise' / US '-ize').",
              collocations: ["incentivise responsible behaviour", "incentivise firms to decarbonise", "align financial incentives"],
              wordFamily: ["incentive (n. [C])", "incentivise (v.)"],
              nativeExample: "Carbon pricing incentivises manufacturers to invest in cleaner kilns rather than merely paying recurring fines.",
              relatedIds: ["lex_enable", "lex_distortion", "lex_stifle"],
              cnMeaning: "激励；引导（通过制度/回报）",
              cnTrap: "动词句型与 enable 同步：incentivise sb to do（绝不漏 to），替代口语 encourage / push。"
            },
            {
              id: "lex_calibrate",
              headword: "calibrate",
              surface: "calibrate",
              pos: "verb",
              chainStep: 2,
              grammarTag: "prep-frame",
              enDef: "To adjust or fine-tune a policy, instrument, or response precisely to match a specific scale or target.",
              grammarHook: "Frame: 'calibrate [A] to [B]' ('calibrate oversight to systemic risk'). Much sharper than 'adjust'.",
              collocations: ["calibrate oversight to risk", "carefully calibrated policy", "calibrate expectations"],
              wordFamily: ["calibrate (v.)", "calibration (n. [U])", "calibrated (adj.)"],
              nativeExample: "Central banks attempt to calibrate interest-rate moves carefully so inflation cools without triggering recession.",
              relatedIds: ["lex_equilibrium", "lex_intervention", "lex_pragmatic"],
              cnMeaning: "精准校准；精细调节",
              cnTrap: "固定介词：calibrate A to B（按 B 精准调节 A），极具政策与金融专业高级感。"
            },
            {
              id: "lex_accountability",
              headword: "accountability",
              surface: "accountability",
              pos: "noun [U]",
              chainStep: 2,
              grammarTag: "uncountable-sv",
              enDef: "The obligation of individuals or institutions to explain, justify, and accept responsibility for their actions.",
              grammarHook: "Uncountable noun: 'demand strict accountability from [actor]' (singular verb; NEVER 'accountabilities').",
              collocations: ["public accountability", "hold platforms accountable for", "demand strict accountability from"],
              wordFamily: ["accountable (adj.)", "accountability (n. [U])"],
              nativeExample: "Clear performance metrics strengthen public accountability across municipal infrastructure projects.",
              relatedIds: ["lex_autonomy", "lex_fallibility", "lex_safeguard"],
              cnMeaning: "问责制；责任担当（不可数）",
              cnTrap: "不可数名词：搭配 hold sb accountable for sth / demand accountability from sb；切忌加复数。"
            },
            {
              id: "lex_consensus",
              headword: "consensus",
              surface: "consensus",
              pos: "noun [U/sing.]",
              chainStep: 3,
              grammarTag: "uncountable-sv",
              enDef: "General agreement reached among a group of experts, stakeholders, or citizens.",
              grammarHook: "Usually uncountable ('build broad consensus on + topic', 'there is growing consensus that...'). Watch spelling: con-sen-sus (two 's's, no 'c' in the middle!).",
              collocations: ["build broad consensus on", "growing scientific consensus", "reach a consensus"],
              wordFamily: ["consensus (n.)", "consensual (adj.)"],
              nativeExample: "There is broad scientific consensus that early childhood nutrition shapes long-term cognitive outcomes.",
              relatedIds: ["lex_prevailing", "lex_pragmatic", "lex_empirical"],
              cnMeaning: "共识；普遍一致意见",
              cnTrap: "超高频拼写坑：con-sen-sus（中间是 s 不是 c，切忌写成 ❌ concensus）；搭配介词 on / that 从句。"
            },
            {
              id: "lex_pragmatic",
              headword: "pragmatic",
              surface: "pragmatic",
              pos: "adj.",
              chainStep: 3,
              grammarTag: "register",
              enDef: "Dealing with problems sensibly and realistically based on practical outcomes rather than rigid ideology.",
              grammarHook: "Attributive or predicative: 'a pragmatic approach / compromise', 'adopt a pragmatic stance'.",
              collocations: ["a pragmatic approach", "pragmatic compromise", "pragmatic policymakers"],
              wordFamily: ["pragmatic (adj.)", "pragmatism (n. [U])", "pragmatically (adv.)"],
              nativeExample: "A pragmatic energy transition pairs renewable expansion with grid storage rather than shutting down baseload power overnight.",
              relatedIds: ["lex_feasible", "lex_viable", "lex_consensus"],
              cnMeaning: "务实的；讲究实效的",
              cnTrap: "雅思 Task 2 结尾段“定调升华”王牌形容词（a pragmatic, evidence-led approach）。"
            }
          ],
          cloze: [
            {
              id: "s4e3_c1",
              before: "Regulators must protect consumers without imposing rigid rules that",
              after: "startup innovation.",
              cue: "choke off / suppress (v.)",
              accepted: ["stifle"],
              grammarTag: "register",
              explanation: "'stifle innovation' is the exact Band 8 collocation."
            },
            {
              id: "s4e3_c2",
              before: "Carbon credits can",
              after: "manufacturers to invest in cleaner industrial kilns.",
              cue: "incentive → verb (+ sb + to V)",
              accepted: ["incentivise", "incentivize"],
              grammarTag: "prep-frame",
              explanation: "'incentivise/incentivize + object + to + verb' is the formal causal frame."
            },
            {
              id: "s4e3_c3",
              before: "Policymakers should calibrate financial oversight",
              after: "the actual scale of systemic risk.",
              cue: "preposition",
              accepted: ["to"],
              grammarTag: "prep-frame",
              explanation: "Fixed frame: 'calibrate A to B'."
            },
            {
              id: "s4e3_c4",
              before: "Public accountability",
              after: "transparent reporting from dominant technology platforms.",
              cue: "require → S–V form",
              accepted: ["requires", "demands"],
              grammarTag: "uncountable-sv",
              explanation: "'accountability' is uncountable singular, taking 'requires' or 'demands'."
            },
            {
              id: "s4e3_c5",
              before: "Building broad",
              after: "on climate taxation takes sustained dialogue across regions.",
              cue: "general agreement (watch spelling!)",
              accepted: ["consensus"],
              grammarTag: "uncountable-sv",
              explanation: "'consensus' is spelled with '-sen-' (not '-cen-')."
            },
            {
              id: "s4e3_c6",
              before: "A",
              after: ", evidence-led compromise usually outlasts ideological extremes.",
              cue: "practical / realistic (adj.)",
              accepted: ["pragmatic"],
              grammarTag: "register",
              explanation: "'a pragmatic approach/compromise' is a high-value Task 2 conclusion chunk."
            }
          ],
          rewrites: {
            spotSlip: {
              prompt: "Fix the 3 spelling, countability, and verb-frame slips in this Task 2 conclusion:",
              flawedSentence: "Governments should build concensus and demand strict accountabilities while incentivising companies adopt cleaner tech.",
              slipsCount: 3,
              modelFix: "Governments should build consensus and demand strict accountability while incentivising companies to adopt cleaner technology.",
              keyRules: [
                "concensus → consensus (spelling: -sen-, not -cen-)",
                "accountabilities → accountability (uncountable noun)",
                "incentivising companies adopt → incentivising companies to adopt (mandatory 'to' infinitive)"
              ]
            },
            upgrade: {
              prompt: "Upgrade this plain Task 2 conclusion into a Band 8.5 synthesis using at least 2 target words:",
              baseSentence: "In conclusion, governments need a practical plan that protects the public without killing innovation.",
              requiredLexIds: ["lex_pragmatic", "lex_safeguard", "lex_stifle", "lex_calibrate"],
              band8Model: "In conclusion, governments should adopt a pragmatic, carefully calibrated framework that safeguards the public interest without stifling innovation.",
              whyBetter: "Replaces generic 'practical plan / protects / killing' with balanced, Band 8.5 academic diction ready for immediate Task 2 reuse."
            }
          }
        }
      ]
    }
  ];

  global.IELTS_LEXICON_DATA = {
    version: 1,
    grammarTags: GRAMMAR_TAGS,
    series: SERIES
  };
})(window);
