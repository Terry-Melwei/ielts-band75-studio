/* ==========================================================================
   Band 7.5+ IELTS Studio — Two-Layer Interactive Onboarding Tour
   Layer 1: 5-Card Whole-Site Overview Modal (first visit to index.html)
   Layer 2: Per-Module Spotlight Walkthroughs across all 9 views:
            index, writing, reading, listening, speaking,
            lex_studio, lex_grammar, lex_review, lex_advanced
   Persisted in localStorage (`ielts_studio_tour_v1`).
   ========================================================================== */
(function (global) {
  "use strict";

  var TOUR_KEY = "ielts_studio_tour_v1";

  var OVERVIEW_CARDS = [
    { titleKey: "tour.o1.title", bodyKey: "tour.o1.body", bullets: ["tour.o1.b1", "tour.o1.b2", "tour.o1.b3"] },
    { titleKey: "tour.o2.title", bodyKey: "tour.o2.body", bullets: ["tour.o2.b1", "tour.o2.b2", "tour.o2.b3"] },
    { titleKey: "tour.o3.title", bodyKey: "tour.o3.body", bullets: ["tour.o3.b1", "tour.o3.b2", "tour.o3.b3"] },
    { titleKey: "tour.o4.title", bodyKey: "tour.o4.body", bullets: ["tour.o4.b1", "tour.o4.b2", "tour.o4.b3"] },
    { titleKey: "tour.o5.title", bodyKey: "tour.o5.body", bullets: ["tour.o5.b1", "tour.o5.b2", "tour.o5.b3"] }
  ];

  var MODULE_TOURS = {
    index: [
      { selector: "#navPrimarySwitch", titleKey: "tour.idx.s1.t", bodyKey: "tour.idx.s1.b" },
      { selector: "#foldExamHub", titleKey: "tour.idx.s2.t", bodyKey: "tour.idx.s2.b" },
      { selector: "#foldLexiconHub", titleKey: "tour.idx.s3.t", bodyKey: "tour.idx.s3.b" },
      { selector: "#studyPathBar", titleKey: "tour.idx.s4.t", bodyKey: "tour.idx.s4.b" },
      { selector: "#sharedAiTopBtn, #navMoreMenuBtn", titleKey: "tour.idx.s5.t", bodyKey: "tour.idx.s5.b" }
    ],
    writing: [
      { selector: ".mode-tabs", titleKey: "tour.wri.s1.t", bodyKey: "tour.wri.s1.b" },
      { selector: "#writingFullExamBar, #taskSelector, .lesson-rail", titleKey: "tour.wri.s2.t", bodyKey: "tour.wri.s2.b" },
      { selector: "#sharedAiTopBtn, #navMoreMenuBtn", titleKey: "tour.wri.s3.t", bodyKey: "tour.wri.s3.b" }
    ],
    reading: [
      { selector: ".mode-tabs", titleKey: "tour.rdg.s1.t", bodyKey: "tour.rdg.s1.b" },
      { selector: "#ieltsHlToggle", titleKey: "tour.rdg.s2.t", bodyKey: "tour.rdg.s2.b" },
      { selector: "#navHubMenuBtn", titleKey: "tour.rdg.s3.t", bodyKey: "tour.rdg.s3.b" }
    ],
    listening: [
      { selector: ".mode-tabs", titleKey: "tour.lis.s1.t", bodyKey: "tour.lis.s1.b" },
      { selector: ".lesson-rail, #pane-listening-t1", titleKey: "tour.lis.s2.t", bodyKey: "tour.lis.s2.b" },
      { selector: "#navMoreMenuBtn", titleKey: "tour.lis.s3.t", bodyKey: "tour.lis.s3.b" }
    ],
    speaking: [
      { selector: ".mode-tabs", titleKey: "tour.spk.s1.t", bodyKey: "tour.spk.s1.b" },
      { selector: ".lesson-rail, #sec-p2", titleKey: "tour.spk.s2.t", bodyKey: "tour.spk.s2.b" },
      { selector: "#sharedAiTopBtn, #navMoreMenuBtn", titleKey: "tour.spk.s3.t", bodyKey: "tour.spk.s3.b" }
    ],
    lex_studio: [
      { selector: "[data-lex-view='studio'], .mode-tabs", titleKey: "tour.lex_studio.s1.t", bodyKey: "tour.lex_studio.s1.b" },
      { selector: "#panel-studio, main.container", titleKey: "tour.lex_studio.s2.t", bodyKey: "tour.lex_studio.s2.b" },
      { selector: "#lexApiBtn, #navMoreMenuBtn", titleKey: "tour.lex_studio.s3.t", bodyKey: "tour.lex_studio.s3.b" }
    ],
    lex_grammar: [
      { selector: "[data-lex-view='grammar']", titleKey: "tour.lex_grammar.s1.t", bodyKey: "tour.lex_grammar.s1.b" },
      { selector: "#panel-grammar", titleKey: "tour.lex_grammar.s2.t", bodyKey: "tour.lex_grammar.s2.b" }
    ],
    lex_review: [
      { selector: "[data-lex-view='review']", titleKey: "tour.lex_review.s1.t", bodyKey: "tour.lex_review.s1.b" },
      { selector: "#panel-review", titleKey: "tour.lex_review.s2.t", bodyKey: "tour.lex_review.s2.b" }
    ],
    lex_advanced: [
      { selector: "[data-lex-view='advanced']", titleKey: "tour.lex_advanced.s1.t", bodyKey: "tour.lex_advanced.s1.b" },
      { selector: "#panel-advanced", titleKey: "tour.lex_advanced.s2.t", bodyKey: "tour.lex_advanced.s2.b" }
    ]
  };

  function tr(key, vars) {
    if (global.IELTSI18n && typeof global.IELTSI18n.t === "function") {
      return global.IELTSI18n.t(key, vars);
    }
    return key;
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadTourState() {
    try {
      var raw = global.localStorage.getItem(TOUR_KEY);
      if (!raw) return { overviewSeen: false, welcomeDismissed: false, seen: {} };
      var parsed = JSON.parse(raw);
      return {
        overviewSeen: !!(parsed && parsed.overviewSeen),
        welcomeDismissed: !!(parsed && parsed.welcomeDismissed),
        seen: (parsed && parsed.seen && typeof parsed.seen === "object") ? parsed.seen : {}
      };
    } catch (e) {
      return { overviewSeen: false, welcomeDismissed: false, seen: {} };
    }
  }

  function saveTourState(st) {
    try {
      global.localStorage.setItem(TOUR_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function isWelcomeDismissed() {
    return !!loadTourState().welcomeDismissed;
  }

  function dismissWelcome() {
    var st = loadTourState();
    st.welcomeDismissed = true;
    saveTourState(st);
  }

  function resetAll() {
    saveTourState({ overviewSeen: false, welcomeDismissed: false, seen: {} });
  }

  function detectModuleKey() {
    var fn = String((global.location && global.location.pathname) || "index.html")
      .split("/").pop().replace(/\.html$/i, "").toLowerCase();
    if (fn === "lexicon") {
      var activeTab = document.querySelector("[data-lex-view].active");
      var v = activeTab ? activeTab.getAttribute("data-lex-view") : "studio";
      if (v === "grammar") return "lex_grammar";
      if (v === "review") return "lex_review";
      if (v === "advanced") return "lex_advanced";
      return "lex_studio";
    }
    if (MODULE_TOURS[fn]) return fn;
    return "index";
  }

  /* ========================================================================
     Layer 1: 5-Card Whole-Site Overview Modal
     ======================================================================== */
  var overviewIdx = 0;
  var overviewOpen = false;
  var chainAfterOverview = false;

  function closeOverview(markSeen) {
    overviewOpen = false;
    var bg = document.getElementById("ieltsTourOverview");
    if (bg) bg.classList.remove("open");
    if (markSeen) {
      var st = loadTourState();
      st.overviewSeen = true;
      saveTourState(st);
    }
  }

  function renderOverviewCard() {
    var bg = document.getElementById("ieltsTourOverview");
    if (!bg) return;
    var card = OVERVIEW_CARDS[overviewIdx] || OVERVIEW_CARDS[0];
    var total = OVERVIEW_CARDS.length;
    var isLast = overviewIdx === total - 1;

    var dots = OVERVIEW_CARDS.map(function (_, i) {
      return '<span class="tour-dot' + (i === overviewIdx ? " active" : "") + '"></span>';
    }).join("");

    var bulletsHtml = (card.bullets || []).map(function (bk) {
      return "<li>" + esc(tr(bk)) + "</li>";
    }).join("");

    bg.innerHTML =
      '<div class="tour-modal" role="dialog" aria-modal="true" aria-labelledby="tourOvTitle">' +
        '<div class="tour-modal-top">' +
          '<span class="tour-kicker">' + esc(tr("tour.overview.kicker")) + ' &middot; ' + esc(tr("tour.overview.stepOf", { n: overviewIdx + 1, total: total })) + '</span>' +
          '<button type="button" class="btn btn-outline btn-sm" id="tourOvSkip">' + esc(tr("common.skip")) + '</button>' +
        '</div>' +
        '<div class="tour-modal-body">' +
          '<h3 id="tourOvTitle">' + esc(tr(card.titleKey)) + '</h3>' +
          '<p>' + esc(tr(card.bodyKey)) + '</p>' +
          '<ul class="tour-modal-bullets">' + bulletsHtml + '</ul>' +
        '</div>' +
        '<div class="tour-modal-foot">' +
          '<div class="tour-dots" aria-hidden="true">' + dots + '</div>' +
          '<div style="display:flex;gap:8px;">' +
            (overviewIdx > 0 ? '<button type="button" class="btn btn-outline btn-sm" id="tourOvPrev">' + esc(tr("common.back")) + '</button>' : "") +
            '<button type="button" class="btn btn-emerald btn-sm" id="tourOvNext">' + esc(isLast ? tr("common.done") : tr("common.next")) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById("tourOvSkip").addEventListener("click", function () {
      closeOverview(true);
    });
    var prevBtn = document.getElementById("tourOvPrev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        overviewIdx = Math.max(0, overviewIdx - 1);
        renderOverviewCard();
      });
    }
    document.getElementById("tourOvNext").addEventListener("click", function () {
      if (isLast) {
        closeOverview(true);
        if (chainAfterOverview) {
          chainAfterOverview = false;
          startModuleTour(detectModuleKey(), false);
        }
      } else {
        overviewIdx += 1;
        renderOverviewCard();
      }
    });
  }

  function openOverview(chainSpotlight) {
    closeSpotlight(false);
    var bg = document.getElementById("ieltsTourOverview");
    if (!bg) {
      bg = document.createElement("div");
      bg.id = "ieltsTourOverview";
      bg.className = "tour-backdrop";
      bg.addEventListener("click", function (e) {
        if (e.target === bg) closeOverview(true);
      });
      document.body.appendChild(bg);
    }
    overviewIdx = 0;
    overviewOpen = true;
    chainAfterOverview = !!chainSpotlight;
    renderOverviewCard();
    bg.classList.add("open");
  }

  /* ========================================================================
     Layer 2: Per-Module Spotlight Walkthrough (Viewport-Clamped)
     ======================================================================== */
  var activeSpotKey = null;
  var activeSpotIdx = 0;

  function closeSpotlight(markSeen) {
    var ring = document.getElementById("ieltsTourRing");
    var pop = document.getElementById("ieltsTourPopover");
    if (ring) ring.remove();
    if (pop) pop.remove();
    if (markSeen && activeSpotKey) {
      var st = loadTourState();
      st.seen[activeSpotKey] = true;
      saveTourState(st);
    }
    activeSpotKey = null;
  }

  function findVisibleTarget(selectorStr) {
    if (!selectorStr) return null;
    var parts = selectorStr.split(",");
    for (var i = 0; i < parts.length; i++) {
      var sel = parts[i].trim();
      if (!sel) continue;
      try {
        var el = document.querySelector(sel);
        if (!el) continue;
        var rect = el.getBoundingClientRect();
        if (rect.width > 4 && rect.height > 4) return el;
      } catch (e) {}
    }
    return null;
  }

  function positionSpotlight() {
    if (!activeSpotKey) return;
    var steps = MODULE_TOURS[activeSpotKey];
    if (!steps || !steps.length) { closeSpotlight(true); return; }
    var step = steps[activeSpotIdx] || steps[0];
    var total = steps.length;
    var isLast = activeSpotIdx === total - 1;

    var ring = document.getElementById("ieltsTourRing");
    var pop = document.getElementById("ieltsTourPopover");
    if (!ring) {
      ring = document.createElement("div");
      ring.id = "ieltsTourRing";
      ring.className = "tour-ring";
      document.body.appendChild(ring);
    }
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "ieltsTourPopover";
      pop.className = "tour-popover";
      pop.setAttribute("role", "dialog");
      pop.setAttribute("aria-modal", "false");
      document.body.appendChild(pop);
    }

    pop.innerHTML =
      '<div class="tour-popover-kicker">' + esc(tr("tour.spot.kicker", { n: activeSpotIdx + 1, total: total })) + '</div>' +
      '<h4>' + esc(tr(step.titleKey)) + '</h4>' +
      '<p>' + esc(tr(step.bodyKey)) + '</p>' +
      '<div class="tour-popover-foot">' +
        '<button type="button" class="btn btn-outline btn-sm" id="tourSpotSkip">' + esc(tr("common.skip")) + '</button>' +
        '<div style="display:flex;gap:6px;">' +
          (activeSpotIdx > 0 ? '<button type="button" class="btn btn-outline btn-sm" id="tourSpotPrev">' + esc(tr("common.back")) + '</button>' : "") +
          '<button type="button" class="btn btn-emerald btn-sm" id="tourSpotNext">' + esc(isLast ? tr("common.done") : tr("common.next")) + '</button>' +
        '</div>' +
      '</div>';

    document.getElementById("tourSpotSkip").addEventListener("click", function () {
      closeSpotlight(true);
    });
    var prevBtn = document.getElementById("tourSpotPrev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        activeSpotIdx = Math.max(0, activeSpotIdx - 1);
        positionSpotlight();
      });
    }
    document.getElementById("tourSpotNext").addEventListener("click", function () {
      if (isLast) {
        closeSpotlight(true);
      } else {
        activeSpotIdx += 1;
        positionSpotlight();
      }
    });

    var vw = global.innerWidth || document.documentElement.clientWidth || 1280;
    var vh = global.innerHeight || document.documentElement.clientHeight || 800;
    var pad = 12;
    var target = findVisibleTarget(step.selector);

    if (target) {
      if (target.scrollIntoView) {
        try {
          var preRect = target.getBoundingClientRect();
          if (preRect.height > vh * 0.65) {
            target.scrollIntoView({ behavior: "instant", block: "start" });
          } else if (preRect.top < 60 || preRect.bottom > vh - 60) {
            target.scrollIntoView({ behavior: "instant", block: "center" });
          }
        } catch (e) {}
      }
      var r = target.getBoundingClientRect();
      var ringLeft = Math.max(4, r.left - 4);
      var ringTop = Math.max(4, r.top - 4);
      var ringW = Math.min(vw - ringLeft - 4, r.width + 8);
      var ringH = Math.min(vh - ringTop - 16, r.height + 8);
      ring.style.display = "block";
      ring.style.left = ringLeft + "px";
      ring.style.top = ringTop + "px";
      ring.style.width = Math.max(24, ringW) + "px";
      ring.style.height = Math.max(24, ringH) + "px";

      var popRect = pop.getBoundingClientRect();
      var popW = popRect.width || Math.min(360, vw - pad * 2);
      var popH = popRect.height || 180;

      var topPos = r.bottom + 12;
      if (topPos + popH > vh - pad) {
        topPos = r.top - popH - 12;
      }
      if (topPos < pad || topPos + popH > vh - pad) {
        topPos = Math.max(pad, Math.min(vh - popH - pad, Math.round(vh - popH - 20)));
      }
      var leftPos = Math.max(pad, Math.min(vw - popW - pad, r.left));
      pop.style.left = leftPos + "px";
      pop.style.top = topPos + "px";
    } else {
      ring.style.display = "none";
      var pRect = pop.getBoundingClientRect();
      var pW = pRect.width || Math.min(360, vw - pad * 2);
      var pH = pRect.height || 180;
      pop.style.left = Math.max(pad, Math.round((vw - pW) / 2)) + "px";
      pop.style.top = Math.max(pad, Math.round((vh - pH) / 2)) + "px";
    }
  }

  function startModuleTour(modKey, force) {
    if (!MODULE_TOURS[modKey]) return;
    var st = loadTourState();
    if (!force && st.seen[modKey]) return;
    closeOverview(false);
    activeSpotKey = modKey;
    activeSpotIdx = 0;
    positionSpotlight();
  }

  function startCurrentModule(force) {
    startModuleTour(detectModuleKey(), !!force);
  }

  function autoLaunch() {
    var st = loadTourState();
    var modKey = detectModuleKey();
    if (!st.seen[modKey]) {
      startModuleTour(modKey, false);
    }
  }

  function init() {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (overviewOpen) closeOverview(true);
        if (activeSpotKey) closeSpotlight(true);
      }
    });
    global.addEventListener("resize", function () {
      if (activeSpotKey) positionSpotlight();
    });
    global.addEventListener("ielts-lang-change", function () {
      if (overviewOpen) renderOverviewCard();
      if (activeSpotKey) positionSpotlight();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  global.IELTSTour = {
    TOUR_KEY: TOUR_KEY,
    OVERVIEW_CARDS: OVERVIEW_CARDS,
    MODULE_TOURS: MODULE_TOURS,
    loadTourState: loadTourState,
    isWelcomeDismissed: isWelcomeDismissed,
    dismissWelcome: dismissWelcome,
    openOverview: openOverview,
    closeOverview: closeOverview,
    startModuleTour: startModuleTour,
    startCurrentModule: startCurrentModule,
    closeSpotlight: closeSpotlight,
    resetAll: resetAll
  };
})(window);
