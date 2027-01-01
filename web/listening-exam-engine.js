/* ==========================================================================
   Reusable IELTS Listening Full-Exam Engine (4 Linked Parts · 40 Questions)
   Supports Offline Multi-Accent Audio, Auto-Advance, Zoomable SVG Map,
   Two-of-Five Multi-Select, MCQ, Matching, One-Word Lecture Notes & Export.
   ========================================================================== */
(function () {
  "use strict";

  var MOD = "listening";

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
      .replace(/[£$,]/g, "")
      .replace(/\s+/g, " ");
  }

  window.mountListeningFullExam = function (cfg) {
    var host = document.getElementById(cfg.mountId);
    if (!host || typeof IELTSCore === "undefined") return;

    var pf = cfg.prefix; // e.g. "lt3"
    var examNum = cfg.examNum;
    var pIds = cfg.partIds; // ["t3_part1", "t3_part2", "t3_part3", "t3_part4"]
    var meta = cfg.partMeta;
    var examTimer = null;
    var lastMapStates = {};

    var html =
      '<div class="full-score-strip" id="' + pf + '-score-strip">' +
        '<div class="fs-metrics">' +
          '<div><div class="fs-item-lbl">Full Exam ' + examNum + ' Clock (40m)</div><div class="fs-item-val" id="' + pf + '-clock">40:00</div></div>' +
          '<div><div class="fs-item-lbl">Answered</div><div class="fs-item-val" id="' + pf + '-answered">0 / 40</div></div>' +
          '<div><div class="fs-item-lbl">Combined Raw Score</div><div class="fs-item-val" id="' + pf + '-raw">&mdash; / 40</div></div>' +
          '<div><div class="fs-item-lbl">Official Band</div><div class="fs-item-val" id="' + pf + '-band">&mdash;</div></div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="' + pf + '-start">Start 40:00</button>' +
          '<button type="button" class="btn btn-outline btn-sm" style="background:#FFFFFF;" id="' + pf + '-pause">Pause</button>' +
          '<button type="button" class="btn btn-outline btn-sm" style="background:#FFFFFF;" id="' + pf + '-reset">Reset</button>' +
          '<button type="button" class="btn btn-primary btn-sm" id="' + pf + '-grade-all">Grade All 40 Qs</button>' +
        '</div>' +
      '</div>' +

      '<div class="anchor-card" style="margin-bottom:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
        '<div><strong>Exam-Calibrated Full Mock ' + examNum + ' (4 Linked Parts &bull; 40 Qs &bull; Offline Multi-Accent Audio):</strong> Every part includes an offline spoken track matching all 40 questions.</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">' +
          '<label style="font-size:0.8rem;font-weight:600;color:var(--navy);display:inline-flex;align-items:center;gap:6px;cursor:pointer;">' +
            '<input type="checkbox" id="' + pf + '-autoplay-next" checked /> Play Next Part Automatically' +
          '</label>' +
          '<span style="display:inline-flex;gap:4px;">' +
            '<button type="button" class="btn btn-outline btn-sm ' + pf + '-speed" data-spd="0.85">0.85x</button>' +
            '<button type="button" class="btn btn-primary btn-sm ' + pf + '-speed" data-spd="1">1.0x</button>' +
            '<button type="button" class="btn btn-outline btn-sm ' + pf + '-speed" data-spd="1.15">1.15x</button>' +
          '</span>' +
        '</div>' +
      '</div>' +

      '<div class="task-selector" id="' + pf + '-pills" role="tablist" aria-label="Full Exam ' + examNum + ' Parts">';

    pIds.forEach(function (pid, idx) {
      html += '<button type="button" class="task-pill' + (idx === 0 ? " active" : "") + '" data-' + pf + '-part="' + pid + '" id="' + pf + '-pill-' + pid + '">' + esc(meta[pid].shortTab) + '</button>';
    });
    html += '</div>';

    pIds.forEach(function (pid, idx) {
      var m = meta[pid];
      var nextPid = idx < 3 ? pIds[idx + 1] : null;
      html += '<div class="part-pane' + (idx === 0 ? " active" : "") + '" id="' + pf + '-pane-' + pid + '">';

      html +=
        '<div class="audio-bar">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<strong style="font-size:0.84rem;color:var(--navy);">' + esc(m.title) + ' &bull; Offline Practice Audio (TTS Stand-In &bull; ' + esc(m.voices) + ')</strong>' +
            '<span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--ink-soft);">' + esc(m.audio) + '</span>' +
          '</div>' +
          '<audio controls preload="metadata" id="' + pf + '-audio-' + pid + '" src="' + esc(m.audio) + '"></audio>' +
        '</div>';

      if (idx === 0) {
        html += '<div class="card"><div class="card-header" style="margin-bottom:10px;"><div><div class="chain-tag">Part 1 &bull; Q1&ndash;10</div><h3 class="card-title">' + esc(cfg.p1Title) + '</h3><p class="card-sub">Write <strong>ONE WORD AND/OR A NUMBER</strong> for each answer.</p></div><span class="part-score-badge" id="' + pf + '-badge-' + pid + '">Not graded</span></div>';
        cfg.p1Items.forEach(function (it) {
          html +=
            '<div class="q-row" id="' + pf + '-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.label) + '</span></div><span id="' + pf + '-qbadge-' + it.q + '"></span></div>' +
              '<input type="text" class="q-input" id="' + pf + '-qinp-' + it.q + '" autocomplete="off" spellcheck="false" placeholder="ONE WORD AND/OR A NUMBER..." />' +
              '<div class="q-rationale" id="' + pf + '-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        html += '</div>';
      } else if (idx === 1) {
        html += '<div class="practice-split">';
        html +=
          '<div class="card sticky-pane">' +
            '<div class="card-header" style="margin-bottom:8px;"><div><div class="chain-tag">Part 2 &bull; Q11&ndash;16 Map</div><h3 class="card-title">' + esc(cfg.p2MapTitle) + '</h3></div>' +
            '<button type="button" class="btn btn-outline btn-sm" id="' + pf + '-zoom-map">Zoom Map</button></div>' +
            '<div id="' + pf + '-map-mount"></div>' +
            '<p style="font-size:0.78rem;color:var(--ink-soft);margin-top:8px;">' + esc(cfg.p2MapHint) + '</p>' +
          '</div>';
        html += '<div class="card"><div class="card-header" style="margin-bottom:10px;"><div><div class="chain-tag">Part 2 &bull; Q11&ndash;20</div><h3 class="card-title">Map Labeling &amp; Two-of-Five Multi-Select</h3></div><span class="part-score-badge" id="' + pf + '-badge-' + pid + '">Not graded</span></div>';
        cfg.p2MapItems.forEach(function (it) {
          html +=
            '<div class="q-row" id="' + pf + '-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.label) + '</span></div><span id="' + pf + '-qbadge-' + it.q + '"></span></div>' +
              '<select class="q-select" id="' + pf + '-qinp-' + it.q + '">' +
                '<option value="">— Select letter (A–H) —</option>' +
                ["A","B","C","D","E","F","G","H"].map(function (L) { return '<option value="' + L + '">Box ' + L + '</option>'; }).join("") +
              '</select>' +
              '<div class="q-rationale" id="' + pf + '-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        cfg.p2PairGroups.forEach(function (grp) {
          html +=
            '<div class="q-row" id="' + pf + '-qrow-' + grp.id + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + grp.qs[0] + '&ndash;' + grp.qs[1] + '.</span> <span>' + esc(grp.stem) + ' <em>(Choose TWO letters, A&ndash;E)</em></span></div><span id="' + pf + '-qbadge-' + grp.id + '"></span></div>' +
              '<div class="mcq-options">' +
              grp.options.map(function (o) {
                return '<label class="mcq-opt"><input type="checkbox" name="' + pf + '-' + grp.id + '" value="' + o.l + '" data-' + pf + '-pair="' + grp.id + '" /> <span><strong>' + o.l + '.</strong> ' + esc(o.text) + '</span></label>';
              }).join("") +
              '</div>' +
              '<div class="q-rationale" id="' + pf + '-qrat-' + grp.id + '"></div>' +
            '</div>';
        });
        html += '</div></div>';
      } else if (idx === 2) {
        html += '<div class="card"><div class="card-header" style="margin-bottom:10px;"><div><div class="chain-tag">Part 3 &bull; Q21&ndash;30</div><h3 class="card-title">' + esc(cfg.p3Title) + '</h3></div><span class="part-score-badge" id="' + pf + '-badge-' + pid + '">Not graded</span></div>';
        html += '<div class="q-section-banner"><h4>Questions 21&ndash;24: Multiple Choice</h4><p>Choose the correct letter, A, B, or C. Listen for agreement vs. rejection.</p></div>';
        cfg.p3McqItems.forEach(function (it) {
          html +=
            '<div class="q-row" id="' + pf + '-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.stem) + '</span></div><span id="' + pf + '-qbadge-' + it.q + '"></span></div>' +
              '<div class="mcq-options">' +
              it.options.map(function (o) {
                return '<label class="mcq-opt"><input type="radio" name="' + pf + '-qradio-' + it.q + '" value="' + o.l + '" /> <span><strong>' + o.l + '.</strong> ' + esc(o.text) + '</span></label>';
              }).join("") +
              '</div>' +
              '<div class="q-rationale" id="' + pf + '-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        html += '<div class="q-section-banner"><h4>Questions 25&ndash;30: Matching Decisions</h4><p>' + esc(cfg.p3MatchPrompt) + '</p></div>';
        html += '<div class="phrase-bank"><div class="bank-title">Decision Options (A&ndash;D)</div><div class="bank-grid">' +
          cfg.p3Actions.map(function (a) { return '<div><strong>' + a.k + '.</strong> ' + esc(a.text) + '</div>'; }).join("") +
        '</div></div>';
        cfg.p3MatchItems.forEach(function (it) {
          html +=
            '<div class="q-row" id="' + pf + '-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.label) + '</span></div><span id="' + pf + '-qbadge-' + it.q + '"></span></div>' +
              '<select class="q-select" id="' + pf + '-qinp-' + it.q + '"><option value="">— Select decision (A–D) —</option>' +
                cfg.p3Actions.map(function (a) { return '<option value="' + a.k + '">' + a.k + '. ' + esc(a.text) + '</option>'; }).join("") +
              '</select>' +
              '<div class="q-rationale" id="' + pf + '-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        html += '</div>';
      } else if (idx === 3) {
        html += '<div class="card"><div class="card-header" style="margin-bottom:10px;"><div><div class="chain-tag">Part 4 &bull; Q31&ndash;40</div><h3 class="card-title">' + esc(cfg.p4Title) + '</h3><p class="card-sub">Complete the notes below. Write <strong>ONE WORD ONLY</strong> for each answer.</p></div><span class="part-score-badge" id="' + pf + '-badge-' + pid + '">Not graded</span></div>';
        var lastGrp = "";
        cfg.p4Items.forEach(function (it) {
          if (it.group !== lastGrp) {
            lastGrp = it.group;
            html += '<div class="q-section-banner"><h4>' + esc(it.group) + '</h4></div>';
          }
          html +=
            '<div class="q-row" id="' + pf + '-qrow-' + it.q + '">' +
              '<div class="q-head"><div><span class="q-num">Q' + it.q + '.</span> <span>' + esc(it.label) + '</span></div><span id="' + pf + '-qbadge-' + it.q + '"></span></div>' +
              '<input type="text" class="q-input" id="' + pf + '-qinp-' + it.q + '" autocomplete="off" spellcheck="false" placeholder="ONE WORD ONLY (watch plurals!)" />' +
              '<div class="q-rationale" id="' + pf + '-qrat-' + it.q + '"></div>' +
            '</div>';
        });
        html += '</div>';
      }

      html +=
        '<details style="margin:12px 0;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px 14px;">' +
          '<summary style="cursor:pointer;font-size:0.83rem;font-weight:700;color:var(--navy);">Show / Hide Review Transcript (' + esc(m.title) + ')</summary>' +
          '<pre style="white-space:pre-wrap;font-family:var(--font-sans);font-size:0.82rem;color:var(--ink-soft);margin-top:8px;line-height:1.55;">' + esc(cfg.transcripts[pid]) + '</pre>' +
        '</details>';

      html +=
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin:14px 0;">' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-emerald btn-sm" id="' + pf + '-grade-' + pid + '">Grade Part ' + m.num + ' (10 Qs)</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="' + pf + '-clear-' + pid + '">Clear Part ' + m.num + '</button>' +
          '</div>' +
          (nextPid
            ? '<button type="button" class="btn btn-primary btn-sm ' + pf + '-next-btn" data-' + pf + '-goto="' + nextPid + '">Next Part (Part ' + (m.num + 1) + ') &rarr;</button>'
            : '<button type="button" class="btn btn-emerald btn-sm" id="' + pf + '-finish-all">Finish &amp; Grade All 40 Qs</button>') +
        '</div>';

      html += '</div>';
    });

    html +=
      '<div class="export-bar" style="margin-top:20px;">' +
        '<div class="export-bar-text"><strong>Full Exam ' + examNum + ' (40 Qs) Export:</strong> combines all 4 parts, 40-Q Band estimate, and distractor breakdown.</div>' +
        '<div class="export-actions">' +
          '<button type="button" class="btn btn-emerald btn-sm" id="' + pf + '-copy-all">Copy Grading Prompt (Exam ' + examNum + ' · 40 Qs)</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="' + pf + '-dl-all">Download .md Packet (Exam ' + examNum + ')</button>' +
        '</div>' +
      '</div>';

    host.innerHTML = html;

    function renderMap(states) {
      lastMapStates = states || {};
      var m = document.getElementById(pf + "-map-mount");
      if (m) m.innerHTML = cfg.renderMapSVG(pf + "-p2", lastMapStates);
    }
    renderMap({});

    document.getElementById(pf + "-zoom-map").addEventListener("click", function () {
      IELTSCore.openModal(cfg.p2MapTitle + " — Map (Q11–16)", cfg.renderMapSVG(pf + "-zoom", lastMapStates));
    });

    examTimer = IELTSCore.createTimer({
      moduleId: MOD,
      taskId: cfg.clockTaskId,
      targetSeconds: 40 * 60,
      displayEl: document.getElementById(pf + "-clock"),
      startBtn: document.getElementById(pf + "-start"),
      pauseBtn: document.getElementById(pf + "-pause"),
      resetBtn: document.getElementById(pf + "-reset")
    });

    host.querySelectorAll("." + pf + "-speed").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sp = parseFloat(btn.getAttribute("data-spd")) || 1.0;
        host.querySelectorAll("audio").forEach(function (a) { a.playbackRate = sp; });
        host.querySelectorAll("." + pf + "-speed").forEach(function (b) {
          b.className = "btn btn-sm " + pf + "-speed " + (b === btn ? "btn-primary" : "btn-outline");
        });
        IELTSCore.toast("Exam " + examNum + " audio speed: " + sp + "x");
      });
    });

    function switchPart(pid) {
      host.querySelectorAll("[data-" + pf + "-part].task-pill").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-" + pf + "-part") === pid);
      });
      pIds.forEach(function (id) {
        var pn = document.getElementById(pf + "-pane-" + id);
        if (pn) pn.classList.toggle("active", id === pid);
      });
      if (IELTSCore.reapplyHighlights) IELTSCore.reapplyHighlights();
    }

    host.querySelectorAll("[data-" + pf + "-part].task-pill").forEach(function (btn) {
      btn.addEventListener("click", function () { switchPart(btn.getAttribute("data-" + pf + "-part")); });
    });
    host.querySelectorAll("." + pf + "-next-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchPart(btn.getAttribute("data-" + pf + "-goto"));
        host.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    pIds.forEach(function (pid, idx) {
      if (idx >= 3) return;
      var audioEl = document.getElementById(pf + "-audio-" + pid);
      if (!audioEl) return;
      audioEl.addEventListener("ended", function () {
        var autoCb = document.getElementById(pf + "-autoplay-next");
        if (!autoCb || !autoCb.checked) return;
        var nextId = pIds[idx + 1];
        IELTSCore.toast("Advancing to Part " + (idx + 2) + " in 3 seconds...");
        window.setTimeout(function () {
          switchPart(nextId);
          var nextAudio = document.getElementById(pf + "-audio-" + nextId);
          if (nextAudio) nextAudio.play().catch(function () {});
        }, 3000);
      });
    });

    host.querySelectorAll("input[data-" + pf + "-pair]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var grp = cb.getAttribute("data-" + pf + "-pair");
        var checked = host.querySelectorAll('input[name="' + pf + '-' + grp + '"]:checked');
        if (checked.length > 2) {
          cb.checked = false;
          IELTSCore.toast("Choose at most TWO letters for this pair.");
          return;
        }
        savePartAnswers(pIds[1]);
      });
    });

    function getPartAnswers(pid) {
      var ans = {};
      if (pid === pIds[0]) {
        cfg.p1Items.forEach(function (it) {
          var el = document.getElementById(pf + "-qinp-" + it.q);
          ans["Q" + it.q] = el ? el.value : "";
        });
      } else if (pid === pIds[1]) {
        cfg.p2MapItems.forEach(function (it) {
          var el = document.getElementById(pf + "-qinp-" + it.q);
          ans["Q" + it.q] = el ? el.value : "";
        });
        cfg.p2PairGroups.forEach(function (grp) {
          ans[grp.id] = Array.prototype.slice.call(host.querySelectorAll('input[name="' + pf + '-' + grp.id + '"]:checked')).map(function (c) { return c.value; });
        });
      } else if (pid === pIds[2]) {
        cfg.p3McqItems.forEach(function (it) {
          var r = host.querySelector('input[name="' + pf + '-qradio-' + it.q + '"]:checked');
          ans["Q" + it.q] = r ? r.value : "";
        });
        cfg.p3MatchItems.forEach(function (it) {
          var el = document.getElementById(pf + "-qinp-" + it.q);
          ans["Q" + it.q] = el ? el.value : "";
        });
      } else if (pid === pIds[3]) {
        cfg.p4Items.forEach(function (it) {
          var el = document.getElementById(pf + "-qinp-" + it.q);
          ans["Q" + it.q] = el ? el.value : "";
        });
      }
      return ans;
    }

    function updateAnsweredCount() {
      var n = 0;
      cfg.p1Items.forEach(function (it) { if (norm(document.getElementById(pf + "-qinp-" + it.q).value)) n += 1; });
      cfg.p2MapItems.forEach(function (it) { if (document.getElementById(pf + "-qinp-" + it.q).value) n += 1; });
      cfg.p2PairGroups.forEach(function (grp) { n += host.querySelectorAll('input[name="' + pf + '-' + grp.id + '"]:checked').length; });
      cfg.p3McqItems.forEach(function (it) { if (host.querySelector('input[name="' + pf + '-qradio-' + it.q + '"]:checked')) n += 1; });
      cfg.p3MatchItems.forEach(function (it) { if (document.getElementById(pf + "-qinp-" + it.q).value) n += 1; });
      cfg.p4Items.forEach(function (it) { if (norm(document.getElementById(pf + "-qinp-" + it.q).value)) n += 1; });
      var el = document.getElementById(pf + "-answered");
      if (el) el.textContent = n + " / 40";
    }

    function savePartAnswers(pid) {
      IELTSCore.saveTaskState(MOD, pid, {
        title: "Exam " + examNum + " — " + meta[pid].title,
        taskType: meta[pid].taskType,
        answers: getPartAnswers(pid)
      });
      updateAnsweredCount();
    }

    pIds.forEach(function (pid) {
      var pane = document.getElementById(pf + "-pane-" + pid);
      pane.addEventListener("input", function (e) { if (e.target && e.target.matches(".q-input")) savePartAnswers(pid); });
      pane.addEventListener("change", function (e) { if (e.target && e.target.matches(".q-select, input[type='radio']")) savePartAnswers(pid); });
    });

    function markRow(rowId, badgeId, ratId, ok, keyDisplay, userVal, trapNote) {
      var row = document.getElementById(rowId);
      var badge = document.getElementById(badgeId);
      var rat = document.getElementById(ratId);
      if (row) { row.classList.remove("correct", "wrong"); row.classList.add(ok ? "correct" : "wrong"); }
      if (badge) { badge.className = "status-pill " + (ok ? "pass" : "miss"); badge.textContent = ok ? "Correct" : "Missed"; }
      if (rat) {
        rat.innerHTML = '<strong>Key:</strong> ' + esc(keyDisplay) + (ok ? "" : ' &nbsp;|&nbsp; <strong>Yours:</strong> ' + esc(userVal || "(blank)")) + '<div style="margin-top:3px;">' + esc(trapNote) + '</div>';
        rat.classList.add("visible");
      }
    }

    function refreshSummary() {
      var graded = 0;
      var totalRaw = 0;
      pIds.forEach(function (pid) {
        var ts = IELTSCore.getTaskState(MOD, pid);
        var badge = document.getElementById(pf + "-badge-" + pid);
        var pill = document.getElementById(pf + "-pill-" + pid);
        if (ts && ts.objectiveResult) {
          graded += 1;
          totalRaw += ts.objectiveResult.correct;
          if (badge) badge.textContent = ts.objectiveResult.correct + "/10 • Band " + Number(ts.objectiveResult.band).toFixed(1);
          if (pill) pill.classList.add("done-pill");
        } else {
          if (badge) badge.textContent = "Not graded";
          if (pill) pill.classList.remove("done-pill");
        }
      });
      var rawEl = document.getElementById(pf + "-raw");
      var bandEl = document.getElementById(pf + "-band");
      if (graded === 4) {
        rawEl.textContent = totalRaw + " / 40";
        bandEl.textContent = "Band " + IELTSCore.rawToBand(totalRaw, 40).toFixed(1);
      } else if (graded > 0) {
        rawEl.textContent = totalRaw + " / " + (graded * 10) + " (Partial)";
        bandEl.textContent = "Est. " + IELTSCore.rawToBand(totalRaw, graded * 10).toFixed(1);
      } else {
        rawEl.innerHTML = "&mdash; / 40";
        bandEl.innerHTML = "&mdash;";
      }
      updateAnsweredCount();
    }

    function gradePart(pid, silent) {
      var ans = getPartAnswers(pid);
      var correct = 0;
      var missed = [];

      if (pid === pIds[0]) {
        cfg.p1Items.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = it.accept.indexOf(norm(u)) !== -1;
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow(pf + "-qrow-" + it.q, pf + "-qbadge-" + it.q, pf + "-qrat-" + it.q, ok, it.key, u, it.trap);
        });
      } else if (pid === pIds[1]) {
        var boxStates = {};
        cfg.p2MapItems.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = u === it.key;
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow(pf + "-qrow-" + it.q, pf + "-qbadge-" + it.q, pf + "-qrat-" + it.q, ok, "Box " + it.key, u ? ("Box " + u) : "(blank)", it.trap);
          boxStates[it.key] = { fill: ok ? "#E6F4EE" : "#EEF1F4", stroke: ok ? "#146C4E" : "#52606D", badge: "Q" + it.q, badgeColor: ok ? "#146C4E" : "#52606D" };
        });
        renderMap(boxStates);
        cfg.p2PairGroups.forEach(function (grp) {
          var chosen = ans[grp.id] || [];
          var hits = 0;
          grp.keys.forEach(function (k) { if (chosen.indexOf(k) !== -1) hits += 1; });
          correct += hits;
          var ok = hits === 2;
          if (!ok) missed.push({ qNum: grp.qs[0] + "–" + grp.qs[1], userAns: chosen.join(", ") || "(blank)", correctAns: grp.keys.join(" & "), trapNote: grp.trap });
          markRow(pf + "-qrow-" + grp.id, pf + "-qbadge-" + grp.id, pf + "-qrat-" + grp.id, ok, grp.keys.join(" & ") + " (" + hits + "/2)", chosen.join(", ") || "(blank)", grp.trap);
        });
      } else if (pid === pIds[2]) {
        cfg.p3McqItems.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = u === it.key;
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow(pf + "-qrow-" + it.q, pf + "-qbadge-" + it.q, pf + "-qrat-" + it.q, ok, it.key, u, it.trap);
        });
        cfg.p3MatchItems.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = u === it.key;
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow(pf + "-qrow-" + it.q, pf + "-qbadge-" + it.q, pf + "-qrat-" + it.q, ok, it.key, u, it.trap);
        });
      } else if (pid === pIds[3]) {
        cfg.p4Items.forEach(function (it) {
          var u = ans["Q" + it.q] || "";
          var ok = norm(u) === norm(it.key);
          if (ok) correct += 1;
          else missed.push({ qNum: it.q, userAns: u || "(blank)", correctAns: it.key, trapNote: it.trap });
          markRow(pf + "-qrow-" + it.q, pf + "-qbadge-" + it.q, pf + "-qrat-" + it.q, ok, it.key, u, it.trap);
        });
      }

      var band = IELTSCore.rawToBand(correct, 10);
      IELTSCore.saveTaskState(MOD, pid, {
        title: "Exam " + examNum + " — " + meta[pid].title,
        taskType: meta[pid].taskType,
        answers: ans,
        completed: true
      });
      IELTSCore.setObjectiveResult(MOD, pid, { correct: correct, total: 10, band: band, missedItems: missed });
      refreshSummary();
      if (!silent) IELTSCore.toast("Exam " + examNum + " Part " + meta[pid].num + ": " + correct + "/10 (scaled Band " + band.toFixed(1) + ")");
      return correct;
    }

    function gradeAll() {
      if (examTimer) examTimer.pause();
      var total = 0;
      pIds.forEach(function (pid) { total += gradePart(pid, true); });
      IELTSCore.toast("Full Listening Exam " + examNum + " Graded: " + total + "/40 (Official Band " + IELTSCore.rawToBand(total, 40).toFixed(1) + ").");
    }

    pIds.forEach(function (pid) {
      document.getElementById(pf + "-grade-" + pid).addEventListener("click", function () { gradePart(pid, false); });
      document.getElementById(pf + "-clear-" + pid).addEventListener("click", function () {
        if (!window.confirm("Clear answers for Exam " + examNum + " Part " + meta[pid].num + "?")) return;
        var pane = document.getElementById(pf + "-pane-" + pid);
        pane.querySelectorAll(".q-input").forEach(function (i) { i.value = ""; });
        pane.querySelectorAll(".q-select").forEach(function (s) { s.value = ""; });
        pane.querySelectorAll("input[type='radio'], input[type='checkbox']").forEach(function (c) { c.checked = false; });
        pane.querySelectorAll(".q-row").forEach(function (r) { r.classList.remove("correct", "wrong"); });
        pane.querySelectorAll(".status-pill").forEach(function (b) { b.className = ""; b.textContent = ""; });
        pane.querySelectorAll(".q-rationale").forEach(function (r) { r.classList.remove("visible"); r.innerHTML = ""; });
        if (pid === pIds[1]) renderMap({});
        IELTSCore.saveTaskState(MOD, pid, { answers: {}, objectiveResult: null, completed: false });
        refreshSummary();
      });

      var saved = IELTSCore.getTaskState(MOD, pid);
      if (saved && saved.answers) {
        var a = saved.answers;
        if (pid === pIds[0]) {
          cfg.p1Items.forEach(function (it) { if (a["Q" + it.q]) document.getElementById(pf + "-qinp-" + it.q).value = a["Q" + it.q]; });
        } else if (pid === pIds[1]) {
          cfg.p2MapItems.forEach(function (it) { if (a["Q" + it.q]) document.getElementById(pf + "-qinp-" + it.q).value = a["Q" + it.q]; });
          cfg.p2PairGroups.forEach(function (grp) {
            (a[grp.id] || []).forEach(function (v) {
              var cb = host.querySelector('input[name="' + pf + '-' + grp.id + '"][value="' + v + '"]');
              if (cb) cb.checked = true;
            });
          });
        } else if (pid === pIds[2]) {
          cfg.p3McqItems.forEach(function (it) {
            if (a["Q" + it.q]) {
              var r = host.querySelector('input[name="' + pf + '-qradio-' + it.q + '"][value="' + a["Q" + it.q] + '"]');
              if (r) r.checked = true;
            }
          });
          cfg.p3MatchItems.forEach(function (it) { if (a["Q" + it.q]) document.getElementById(pf + "-qinp-" + it.q).value = a["Q" + it.q]; });
        } else if (pid === pIds[3]) {
          cfg.p4Items.forEach(function (it) { if (a["Q" + it.q]) document.getElementById(pf + "-qinp-" + it.q).value = a["Q" + it.q]; });
        }
      }
      if (saved && saved.objectiveResult) gradePart(pid, true);
    });

    document.getElementById(pf + "-grade-all").addEventListener("click", gradeAll);
    var finBtn = document.getElementById(pf + "-finish-all");
    if (finBtn) finBtn.addEventListener("click", gradeAll);

    function buildExport() {
      var items = [];
      var totalCorrect = 0;
      var graded = 0;
      pIds.forEach(function (pid) {
        var ts = IELTSCore.getTaskState(MOD, pid);
        var res = ts && ts.objectiveResult;
        if (res) { graded += 1; totalCorrect += res.correct; }
        items.push({
          id: pid,
          title: "Exam " + examNum + " — " + meta[pid].title,
          taskType: meta[pid].taskType,
          objectiveSummary: res ? ("Part Score: **" + res.correct + "/10** | Scaled Band: **Band " + Number(res.band).toFixed(1) + "**") : "Not graded yet.",
          missedItems: res ? res.missedItems : []
        });
      });
      var scope = graded === 4
        ? ("Full Listening Exam " + examNum + " (40 Qs) — " + totalCorrect + "/40 (Band " + IELTSCore.rawToBand(totalCorrect, 40).toFixed(1) + ")")
        : ("Full Listening Exam " + examNum + " (" + graded + "/4 Parts Graded)");
      return IELTSCore.buildExportMarkdown({
        module: "Listening",
        scopeLabel: scope,
        targetMinutes: 40,
        elapsedSeconds: examTimer ? examTimer.getElapsed() : 0,
        items: items
      });
    }

    document.getElementById(pf + "-copy-all").addEventListener("click", function () { IELTSCore.copyToClipboard(buildExport(), this); });
    document.getElementById(pf + "-dl-all").addEventListener("click", function () { IELTSCore.downloadMarkdown("ielts_listening_full_exam_" + examNum + "_40q.md", buildExport()); });

    refreshSummary();
  };
})();
