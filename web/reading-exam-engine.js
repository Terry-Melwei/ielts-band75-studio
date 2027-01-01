/* ==========================================================================
   Reusable IELTS Academic Reading Full-Exam Engine (60-Min Linked 3-Passage)
   Mounts any 3-passage / 40-question Full Exam config cleanly with zero ID
   or localStorage collisions.
   ========================================================================== */
(function () {
  "use strict";

  var MOD = "reading";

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
    if (p.featuresList) {
      var fm = p.featuresList.filter(function (r) { return r.key === k; })[0];
      if (fm) return k + " — " + fm.text;
    }
    if (p.endingsList) {
      var em = p.endingsList.filter(function (e) { return e.key === k; })[0];
      if (em) return k + ". " + em.text;
    }
    return q.ans.join(" / ");
  }

  window.mountReadingFullExam = function (cfg) {
    var host = document.getElementById(cfg.mountId);
    if (!host || typeof IELTSCore === "undefined") return;

    var pf = cfg.prefix; // e.g. "rt3"
    var passages = cfg.passages;
    var examNum = cfg.examNum;
    var examTimer = null;

    var html =
      '<div class="full-score-strip" id="' + pf + '-score-strip">' +
        '<div class="fs-metrics">' +
          '<div><div class="fs-item-lbl">Full Exam ' + examNum + ' Clock (60m)</div><div class="fs-item-val" id="' + pf + '-exam-clock">60:00</div></div>' +
          '<div><div class="fs-item-lbl">Answered</div><div class="fs-item-val" id="' + pf + '-answered">0 / 40</div></div>' +
          '<div><div class="fs-item-lbl">Combined Raw Score</div><div class="fs-item-val" id="' + pf + '-total-raw">0 / 40</div></div>' +
          '<div><div class="fs-item-lbl">Estimated Band</div><div class="fs-item-val" id="' + pf + '-total-band">&mdash;</div></div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="' + pf + '-exam-start">Start Full 60:00 Exam</button>' +
          '<button type="button" class="btn btn-outline btn-sm" style="background:#FFFFFF;" id="' + pf + '-exam-pause">Pause</button>' +
          '<button type="button" class="btn btn-outline btn-sm" style="background:#FFFFFF;" id="' + pf + '-exam-reset">Reset</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="' + pf + '-grade-all">Grade Full 40-Q Exam</button>' +
        '</div>' +
      '</div>' +

      '<div class="anchor-card" style="margin-bottom:14px;">' +
        '<strong>' + esc(cfg.bannerTitle) + ' (3 Linked Passages &bull; 40 Consecutive Questions):</strong> ' +
        'Run the single 60-minute clock above and move continuously from Passage 1 (Q1&ndash;13) &rarr; Passage 2 (Q14&ndash;26) &rarr; Passage 3 (Q27&ndash;40), then click <strong>Grade Full 40-Q Exam</strong> for an official 40-question Band score and evidence highlights.' +
      '</div>' +

      '<div class="task-selector" id="' + pf + '-pills" role="tablist" aria-label="Full Exam ' + examNum + ' Passages">';

    passages.forEach(function (p, idx) {
      html += '<button type="button" class="task-pill' + (idx === 0 ? " active" : "") + '" data-' + pf + '-pid="' + p.id + '" id="' + pf + '-pill-' + p.id + '">' + esc(p.shortTab) + '</button>';
    });
    html += '</div><div id="' + pf + '-panels-root">';

    passages.forEach(function (p, idx) {
      html += '<section class="passage-panel' + (idx === 0 ? " active" : "") + '" id="' + pf + '-panel-' + p.id + '">';
      html += '<div class="practice-split">';

      // LEFT STICKY PASSAGE
      html += '<div class="sticky-pane" id="' + pf + '-sticky-' + p.id + '">';
      html += '<div class="passage-box">';
      html += '<h3 class="passage-title">' + esc(p.title) + '</h3>';
      html += '<div class="passage-sub">' + esc(p.subtitle) + '</div>';
      p.paragraphs.forEach(function (para) {
        html += '<div class="passage-para" id="' + pf + '-' + p.id + '-para-' + para.label + '">';
        html += '<span class="para-tag">' + para.label + '</span>' + esc(para.text);
        html += '</div>';
      });
      html += '</div></div>';

      // RIGHT QUESTIONS
      html += '<div>';
      html += '<div id="' + pf + '-summary-' + p.id + '"></div>';

      p.groups.forEach(function (g) {
        html += '<div class="q-section-banner"><h4>' + esc(g.heading) + '</h4><p>' + esc(g.instruction) + '</p></div>';

        if (g.kind === "select-headings" && p.headingsList) {
          html += '<div class="phrase-bank"><div class="bank-title">List of Headings</div><div class="bank-grid">';
          p.headingsList.forEach(function (h) {
            html += '<div><strong>' + esc(h.key) + ')</strong> ' + esc(h.text) + '</div>';
          });
          html += '</div></div>';
        }

        if (g.kind === "select-features" && p.featuresList) {
          html += '<div class="phrase-bank"><div class="bank-title">' + esc(p.featuresTitle || "List of Researchers / Features") + '</div><div class="bank-grid">';
          p.featuresList.forEach(function (r) {
            html += '<div><strong>' + esc(r.key) + '.</strong> ' + esc(r.text) + '</div>';
          });
          html += '</div></div>';
        }

        if (g.kind === "select-endings" && p.endingsList) {
          html += '<div class="phrase-bank"><div class="bank-title">List of Sentence Endings</div><div class="bank-grid">';
          p.endingsList.forEach(function (e) {
            html += '<div><strong>' + esc(e.key) + '.</strong> ' + esc(e.text) + '</div>';
          });
          html += '</div></div>';
        }

        g.questions.forEach(function (q) {
          html += '<div class="q-row" id="' + pf + '-qrow-' + q.num + '">';
          html += '<div class="q-head"><div><span class="q-num">Q' + q.num + '.</span><span>' + esc(q.prompt) + '</span></div><span id="' + pf + '-qbadge-' + q.num + '"></span></div>';

          if (g.kind === "text") {
            html += '<input type="text" class="q-input" id="' + pf + '-qinp-' + q.num + '" autocomplete="off" spellcheck="false" placeholder="Type exact word(s) from passage..." />';
          } else if (g.kind === "radio") {
            html += '<div class="radio-group">';
            g.choices.forEach(function (ch) {
              html += '<label class="radio-pill"><input type="radio" name="' + pf + '-qradio-' + q.num + '" value="' + esc(ch) + '" /> ' + esc(ch) + '</label>';
            });
            html += '</div>';
          } else if (g.kind === "select-headings") {
            html += '<select class="q-select" id="' + pf + '-qinp-' + q.num + '"><option value="">— Select heading —</option>';
            p.headingsList.forEach(function (h) {
              html += '<option value="' + esc(h.key) + '">' + esc(h.key) + ') ' + esc(h.text) + '</option>';
            });
            html += '</select>';
          } else if (g.kind === "select-features") {
            html += '<select class="q-select" id="' + pf + '-qinp-' + q.num + '"><option value="">— Select letter —</option>';
            p.featuresList.forEach(function (r) {
              html += '<option value="' + esc(r.key) + '">' + esc(r.key) + '. ' + esc(r.text) + '</option>';
            });
            html += '</select>';
          } else if (g.kind === "select-endings") {
            html += '<select class="q-select" id="' + pf + '-qinp-' + q.num + '"><option value="">— Select ending —</option>';
            p.endingsList.forEach(function (e) {
              html += '<option value="' + esc(e.key) + '">' + esc(e.key) + '. ' + esc(e.text) + '</option>';
            });
            html += '</select>';
          } else if (g.kind === "mcq") {
            html += '<div class="mcq-options">';
            q.options.forEach(function (opt) {
              html += '<label class="mcq-opt"><input type="radio" name="' + pf + '-qradio-' + q.num + '" value="' + esc(opt.k) + '" /> <span><strong>' + esc(opt.k) + '.</strong> ' + esc(opt.text) + '</span></label>';
            });
            html += '</div>';
          }

          html += '<div class="q-rationale" id="' + pf + '-qrat-' + q.num + '"></div>';
          html += '</div>';
        });
      });

      // Passage Navigation & Grade Bar
      html += '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin:16px 0 10px;">';
      html += '<div style="display:flex;flex-wrap:wrap;gap:8px;">';
      html += '<button type="button" class="btn btn-emerald btn-sm" id="' + pf + '-grade-' + p.id + '">Grade Passage (' + p.totalQuestions + ' Qs)</button>';
      html += '<button type="button" class="btn btn-outline btn-sm" id="' + pf + '-clear-' + p.id + '">Clear Passage</button>';
      html += '</div>';
      html += '<div style="display:flex;gap:8px;">';
      if (idx > 0) {
        html += '<button type="button" class="btn btn-outline btn-sm ' + pf + '-nav-btn" data-' + pf + '-goto="' + passages[idx - 1].id + '">&larr; Previous Passage</button>';
      }
      if (idx < passages.length - 1) {
        html += '<button type="button" class="btn btn-primary btn-sm ' + pf + '-nav-btn" data-' + pf + '-goto="' + passages[idx + 1].id + '">Next Passage &rarr;</button>';
      } else {
        html += '<button type="button" class="btn btn-emerald btn-sm" id="' + pf + '-finish-grade">Finish &amp; Grade All 40 Qs</button>';
      }
      html += '</div></div>';

      html += '</div></div></section>';
    });

    html += '</div>';

    // Full Exam Export Bar
    html +=
      '<div class="export-bar" style="margin-top:20px;">' +
        '<div class="export-bar-text"><strong>Full Exam ' + examNum + ' (40 Qs) Export:</strong> combines all 3 linked passages, 40-question Band score, and Missed-Question Distractor Autopsy.</div>' +
        '<div class="export-actions">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="' + pf + '-copy-all">Copy Grading Prompt (Exam ' + examNum + ' · 40 Qs)</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="' + pf + '-dl-all">Download .md Packet (Exam ' + examNum + ')</button>' +
        '</div>' +
      '</div>';

    host.innerHTML = html;

    examTimer = IELTSCore.createTimer({
      moduleId: MOD,
      taskId: cfg.clockTaskId,
      targetSeconds: 60 * 60,
      displayEl: document.getElementById(pf + "-exam-clock"),
      startBtn: document.getElementById(pf + "-exam-start"),
      pauseBtn: document.getElementById(pf + "-exam-pause"),
      resetBtn: document.getElementById(pf + "-exam-reset")
    });

    function switchPassage(pid) {
      host.querySelectorAll("[data-" + pf + "-pid].task-pill").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-" + pf + "-pid") === pid);
      });
      passages.forEach(function (p) {
        var el = document.getElementById(pf + "-panel-" + p.id);
        if (el) el.classList.toggle("active", p.id === pid);
      });
      host.scrollIntoView({ behavior: "smooth", block: "start" });
      if (IELTSCore.reapplyHighlights) IELTSCore.reapplyHighlights();
    }

    host.querySelectorAll("[data-" + pf + "-pid].task-pill").forEach(function (btn) {
      btn.addEventListener("click", function () { switchPassage(btn.getAttribute("data-" + pf + "-pid")); });
    });
    host.querySelectorAll("." + pf + "-nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { switchPassage(btn.getAttribute("data-" + pf + "-goto")); });
    });

    function readAnswers(p) {
      var map = {};
      getAllQs(p).forEach(function (entry) {
        var q = entry.q;
        var g = entry.group;
        if (g.kind === "radio" || g.kind === "mcq") {
          var checked = host.querySelector('input[name="' + pf + '-qradio-' + q.num + '"]:checked');
          map[String(q.num)] = checked ? checked.value : "";
        } else {
          var el = document.getElementById(pf + "-qinp-" + q.num);
          map[String(q.num)] = el ? el.value : "";
        }
      });
      return map;
    }

    function updateAnsweredCount() {
      var answered = 0;
      passages.forEach(function (p) {
        var ans = readAnswers(p);
        Object.keys(ans).forEach(function (k) {
          if (String(ans[k] || "").trim()) answered += 1;
        });
      });
      var el = document.getElementById(pf + "-answered");
      if (el) el.textContent = answered + " / 40";
    }

    function refreshSummary() {
      var totalRaw = 0;
      var gradedPassages = 0;
      var gradedQs = 0;
      passages.forEach(function (p) {
        var ts = IELTSCore.getTaskState(MOD, p.taskId);
        var pill = document.getElementById(pf + "-pill-" + p.id);
        if (ts && ts.objectiveResult) {
          gradedPassages += 1;
          totalRaw += ts.objectiveResult.correct;
          gradedQs += ts.objectiveResult.total;
          if (pill) pill.classList.add("done-pill");
        } else if (pill) {
          pill.classList.remove("done-pill");
        }
      });
      var rawEl = document.getElementById(pf + "-total-raw");
      var bandEl = document.getElementById(pf + "-total-band");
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
      var sticky = document.getElementById(pf + "-sticky-" + pid);
      if (!sticky) return;
      sticky.querySelectorAll(".passage-para.highlight-ev").forEach(function (el) { el.classList.remove("highlight-ev"); });
      var target = document.getElementById(pf + "-" + pid + "-para-" + paraLabel);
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
        var row = document.getElementById(pf + "-qrow-" + q.num);
        var badge = document.getElementById(pf + "-qbadge-" + q.num);
        var rat = document.getElementById(pf + "-qrat-" + q.num);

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
          '<button type="button" class="locate-btn" data-loc-pid="' + p.id + '" data-loc-para="' + esc(q.para) + '">Locate Evidence (Para ' + esc(q.para) + ')</button>';
        rat.classList.add("visible");

        rat.querySelector(".locate-btn").addEventListener("click", function () {
          locateEv(this.getAttribute("data-loc-pid"), this.getAttribute("data-loc-para"));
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
      document.getElementById(pf + "-summary-" + p.id).innerHTML =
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
        title: "Exam " + examNum + " — " + p.title,
        taskType: "Academic Reading Full Exam " + examNum + " (" + p.totalQuestions + " Qs)",
        answers: answers,
        completed: true
      });
      IELTSCore.setObjectiveResult(MOD, p.taskId, {
        correct: correctCount,
        total: p.totalQuestions,
        band: estBand,
        missedItems: missedItems
      });

      refreshSummary();
      if (notify) IELTSCore.toast(p.title + ": " + correctCount + "/" + p.totalQuestions + " (Band " + estBand.toFixed(1) + ").");
      return correctCount;
    }

    function gradeAll() {
      if (examTimer) examTimer.pause();
      var total = 0;
      passages.forEach(function (p) { total += gradePassage(p, false); });
      IELTSCore.toast("Full Exam " + examNum + " Graded: " + total + "/40 (Official Band " + IELTSCore.rawToBand(total, 40).toFixed(1) + ").");
    }

    function clearPassage(p) {
      var panel = document.getElementById(pf + "-panel-" + p.id);
      panel.querySelectorAll(".passage-para.highlight-ev").forEach(function (el) { el.classList.remove("highlight-ev"); });
      getAllQs(p).forEach(function (entry) {
        var q = entry.q;
        var g = entry.group;
        if (g.kind === "radio" || g.kind === "mcq") {
          panel.querySelectorAll('input[name="' + pf + '-qradio-' + q.num + '"]').forEach(function (r) { r.checked = false; });
        } else {
          var el = document.getElementById(pf + "-qinp-" + q.num);
          if (el) el.value = "";
        }
        document.getElementById(pf + "-qrow-" + q.num).classList.remove("correct", "wrong");
        var b = document.getElementById(pf + "-qbadge-" + q.num);
        b.className = "";
        b.textContent = "";
        var r = document.getElementById(pf + "-qrat-" + q.num);
        r.classList.remove("visible");
        r.innerHTML = "";
      });
      document.getElementById(pf + "-summary-" + p.id).innerHTML = "";
      var st = IELTSCore.loadState();
      if (st.modules && st.modules[MOD] && st.modules[MOD].tasks) {
        delete st.modules[MOD].tasks[p.taskId];
        IELTSCore.saveState(st);
      }
      refreshSummary();
      IELTSCore.toast("Cleared " + p.title + ".");
    }

    passages.forEach(function (p) {
      var panel = document.getElementById(pf + "-panel-" + p.id);
      panel.querySelectorAll("input, select").forEach(function (el) {
        var evt = (el.type === "text") ? "input" : "change";
        el.addEventListener(evt, function () {
          IELTSCore.saveTaskState(MOD, p.taskId, {
            title: "Exam " + examNum + " — " + p.title,
            taskType: "Academic Reading Full Exam " + examNum + " (" + p.totalQuestions + " Qs)",
            answers: readAnswers(p)
          });
          updateAnsweredCount();
        });
      });

      document.getElementById(pf + "-grade-" + p.id).addEventListener("click", function () { gradePassage(p, true); });
      document.getElementById(pf + "-clear-" + p.id).addEventListener("click", function () {
        if (window.confirm("Clear all answers for " + p.title + "?")) clearPassage(p);
      });

      var ts = IELTSCore.getTaskState(MOD, p.taskId);
      var answers = (ts && ts.answers) ? ts.answers : {};
      getAllQs(p).forEach(function (entry) {
        var q = entry.q;
        var g = entry.group;
        var val = answers[String(q.num)] || "";
        if (!val) return;
        if (g.kind === "radio" || g.kind === "mcq") {
          var rad = panel.querySelector('input[name="' + pf + '-qradio-' + q.num + '"][value="' + val.replace(/"/g, '\\"') + '"]');
          if (rad) rad.checked = true;
        } else {
          var inp = document.getElementById(pf + "-qinp-" + q.num);
          if (inp) inp.value = val;
        }
      });
      if (ts && ts.objectiveResult) gradePassage(p, false);
    });

    document.getElementById(pf + "-grade-all").addEventListener("click", gradeAll);
    var finBtn = document.getElementById(pf + "-finish-grade");
    if (finBtn) finBtn.addEventListener("click", gradeAll);

    function buildExport() {
      var items = [];
      var totalCorrect = 0;
      var graded = 0;
      passages.forEach(function (p) {
        var ts = IELTSCore.getTaskState(MOD, p.taskId);
        var res = ts && ts.objectiveResult;
        var answers = readAnswers(p);
        var lines = getAllQs(p).map(function (entry) {
          var n = entry.q.num;
          return "Q" + n + ": " + (answers[String(n)] ? answers[String(n)].trim() : "(blank)");
        });
        if (res) { graded += 1; totalCorrect += res.correct; }
        items.push({
          id: p.taskId,
          title: "Exam " + examNum + " — " + p.title,
          taskType: "Academic Reading Full Exam " + examNum + " (" + p.totalQuestions + " Qs)",
          userAnswer: lines.join("\n"),
          objectiveSummary: res
            ? ("Raw Score: **" + res.correct + "/" + res.total + "** | Scaled Band: **Band " + res.band.toFixed(1) + "**")
            : "Not graded yet — click Grade Full 40-Q Exam first.",
          missedItems: res ? res.missedItems : []
        });
      });
      var scope = graded === 3
        ? ("Full Exam " + examNum + " (40 Qs) — " + totalCorrect + "/40 (Band " + IELTSCore.rawToBand(totalCorrect, 40).toFixed(1) + ")")
        : ("Full Exam " + examNum + " — " + graded + "/3 Passages Graded");
      return IELTSCore.buildExportMarkdown({
        module: "Reading",
        scopeLabel: scope,
        targetMinutes: 60,
        elapsedSeconds: examTimer ? examTimer.getElapsed() : 0,
        items: items
      });
    }

    document.getElementById(pf + "-copy-all").addEventListener("click", function () {
      IELTSCore.copyToClipboard(buildExport(), this);
    });
    document.getElementById(pf + "-dl-all").addEventListener("click", function () {
      IELTSCore.downloadMarkdown("ielts_reading_full_exam_" + examNum + "_40q.md", buildExport());
    });

    refreshSummary();
  };
})();
