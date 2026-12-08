/* Clinical → Data Engineering bootcamp
   Vanilla JS, hash routing, localStorage progress, sql.js SQL lab. */
(function () {
  "use strict";

  var META = window.BOOTCAMP_META || {};
  var DAYS = [].concat(window.WEEK1 || [], window.WEEK2 || []);
  var CHALLENGES = window.CHALLENGES || [];
  var KEY = "de-bootcamp-v1";

  var main = document.getElementById("main");
  var toastEl = document.getElementById("toast");

  /* ---------------- state ---------------- */
  function blank() { return { done: {}, tasks: {}, quiz: {}, solved: {} }; }
  function loadState() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var s = JSON.parse(raw);
      return {
        done: s.done || {}, tasks: s.tasks || {},
        quiz: s.quiz || {}, solved: s.solved || {}
      };
    } catch (e) { return blank(); }
  }
  var state = loadState();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function doneCount() { return DAYS.filter(function (d) { return state.done[d.id]; }).length; }

  /* ---------------- utils ---------------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2000);
  }
  function updateProgress() {
    var n = doneCount(), pct = Math.round((n / DAYS.length) * 100);
    var ring = document.getElementById("ring");
    if (ring) ring.style.setProperty("--p", pct);
    var t = document.getElementById("ringText");
    if (t) t.textContent = pct + "%";
    var l = document.getElementById("ringLabel");
    if (l) l.textContent = n + " of " + DAYS.length + " days";
  }

  /* ---------------- routing ---------------- */
  function route() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    var parts = raw.split("/");
    var name = parts[0] || "home";
    var param = parts[1];

    if (name === "day") { viewDay(parseInt(param, 10)); }
    else if (name === "sandbox") { viewSandbox(); }
    else if (name === "capstone") { viewCapstone(); }
    else if (name === "glossary") { viewGlossary(); }
    else { viewHome(); name = "home"; }

    Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === name);
    });
    updateProgress();
  }

  /* ---------------- home ---------------- */
  function viewHome() {
    var groups = [
      { label: "Week 1", days: DAYS.filter(function (d) { return d.week === 1; }), note: "Foundations + SQL that actually gets used" },
      { label: "Week 2", days: DAYS.filter(function (d) { return d.week === 2; }), note: "Pipelines, quality, delivery, portfolio" }
    ];

    var html = '' +
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<span class="eyebrow">Two weeks · No CS degree required</span>' +
          '<h1>From clinical work to <span>data engineering</span>, one honest step at a time.</h1>' +
          '<p class="lead">You already understand messy data, strict definitions, and why the 7am report matters. This bootcamp turns that instinct into SQL, pipelines, tests, and a portfolio project a hiring manager can click through.</p>' +
          '<div class="hero-actions">' +
            '<a class="btn" href="#/day/1">Start Day 1 →</a>' +
            '<a class="btn ghost" href="#/sandbox">Try the SQL Lab</a>' +
            '<a class="btn subtle" href="#/capstone">See the capstone</a>' +
          '</div>' +
        '</div>' +
        '<div class="stat-stack">' +
          '<div class="stat"><b>14</b><span>days, 45–120 min each</span></div>' +
          '<div class="stat"><b>1</b><span>portfolio project, built as you learn</span></div>' +
          '<div class="stat"><b>0</b><span>real patient records needed</span></div>' +
        '</div>' +
      '</section>' +

      '<div class="card">' +
        '<h2 style="margin-top:0">How this works</h2>' +
        '<p>Each day has the same shape, so you never wonder what to do next: a short lesson in plain English, a lab you actually do, a deliverable you commit, and a couple of quiz questions. Days 1–7 build the SQL and modelling foundation. Days 8–14 build and ship the capstone.</p>' +
        '<div class="grid-3" style="margin-top:1rem">' +
          '<div class="mini-card"><span class="num">Step 1</span><h3>Read the lesson</h3><p>Eight to twelve minutes. Clinical analogies, no jargon walls.</p></div>' +
          '<div class="mini-card"><span class="num">Step 2</span><h3>Do the lab</h3><p>Tick the steps as you go. Every lab produces a file or a query.</p></div>' +
          '<div class="mini-card"><span class="num">Step 3</span><h3>Commit it</h3><p>Your public repo becomes the evidence. Consistency beats brilliance.</p></div>' +
        '</div>' +
        '<div class="callout" style="margin-bottom:0"><strong>If you fall behind:</strong> do not restart. Do the lab, skip the reading, keep the streak going. A bootcamp is a habit, not a syllabus you must honour.</div>' +
      '</div>' +

      '<div class="section-head"><h2>The 14-day plan</h2><p>Click any day to open it</p></div>' +
      groups.map(function (g) {
        return '<div class="week-head"><span class="badge">' + g.label + '</span><h2>' + g.note + '</h2></div>' +
          '<div class="day-grid">' + g.days.map(dayCard).join("") + '</div>';
      }).join("") +

      '<div class="section-head"><h2>What you need before Day 1</h2></div>' +
      '<div class="grid-2">' +
        '<div class="mini-card"><h3>Non-negotiables</h3><ul style="margin-bottom:0"><li>A computer you can install things on</li><li>A free GitHub account (your portfolio lives there)</li><li>~90 minutes a day, or two longer weekend blocks</li><li>Willingness to be a beginner in public</li></ul></div>' +
        '<div class="mini-card"><h3>Helpful, not required</h3><ul style="margin-bottom:0"><li>Any spreadsheet experience — you likely have plenty</li><li>Comfort with clinical terms (ICD, DRG, LOS, readmission)</li><li>Python installed (Day 8 walks you through it)</li><li>No statistics, no calculus, no LeetCode</li></ul></div>' +
      '</div>' +

      '<div class="section-head"><h2>Your clinical experience is the advantage</h2><p>Hiring managers can teach SQL. They cannot teach context.</p></div>' +
      '<div class="grid-3">' +
        '<div class="mini-card"><h3>You know what “dirty data” means</h3><p>Duplicate MRNs, free-text notes, a field that means three different things across units. That is half of data engineering.</p></div>' +
        '<div class="mini-card"><h3>You already run controlled processes</h3><p>Med reconciliation, shift handoff, infection-control audits — same discipline as idempotent pipelines and data tests.</p></div>' +
        '<div class="mini-card"><h3>You know who consumes the number</h3><p>You have been the person at 7am needing a trustworthy report. That makes you unusually good at designing marts.</p></div>' +
      '</div>' +

      '<div class="card" style="margin-top:2rem;display:flex;gap:1rem;align-items:center;justify-content:space-between;flex-wrap:wrap">' +
        '<div><h3 style="margin:0">Ready?</h3><p style="margin:.2rem 0 0" class="muted">Day 1 takes about 60 minutes and ends with a public repo.</p></div>' +
        '<a class="btn" href="#/day/1">Open Day 1 →</a>' +
      '</div>';

    main.innerHTML = html;
  }

  function dayCard(d) {
    var done = state.done[d.id];
    return '<a class="day-card' + (done ? " done" : "") + '" href="#/day/' + d.id + '">' +
      '<span class="day-num">' + String(d.id).padStart(2, "0") + '</span>' +
      '<span><h3>' + esc(d.title) + '</h3><p>' + esc(d.tag) + ' · ' + d.minutes + ' min</p></span>' +
      '</a>';
  }

  /* ---------------- day ---------------- */
  function viewDay(id) {
    var d = DAYS.filter(function (x) { return x.id === id; })[0];
    if (!d) { main.innerHTML = '<div class="card"><h1>Day not found</h1><p><a href="#/">Back to the plan</a></p></div>'; return; }

    var idx = DAYS.indexOf(d);
    var prev = DAYS[idx - 1], next = DAYS[idx + 1];

    var side = '<aside class="day-side"><div class="side-title">The 14 days</div><ol>' +
      DAYS.map(function (x) {
        var cls = (x.id === d.id ? "current " : "") + (state.done[x.id] ? "done" : "");
        return '<li><a class="' + cls + '" href="#/day/' + x.id + '"><span class="dot"></span><span class="n">' + String(x.id).padStart(2, "0") + '</span><span>' + esc(x.short || x.title) + '</span></a></li>';
      }).join("") + '</ol></aside>';

    var sections = (d.sections || []).map(function (s, i) {
      var out = '<h2>' + esc(s.h) + '</h2>';
      (s.p || []).forEach(function (p) { out += '<p>' + p + '</p>'; });
      if (s.list && s.list.length) {
        out += '<ul>' + s.list.map(function (li) { return '<li>' + li + '</li>'; }).join("") + '</ul>';
      }
      if (s.code) {
        out += '<div class="code-lang">' + esc(s.code.lang || "shell") + '</div><pre><code>' + esc(s.code.text) + '</code></pre>';
      }
      if (s.note) out += '<div class="callout">' + s.note + '</div>';
      if (i === 0) out += ''; // keeps section spacing predictable
      return out;
    }).join("");

    var lab = d.lab ? (
      '<section class="lab"><div class="lab-head"><span class="tag">Lab</span><h2>' + esc(d.lab.title) + '</h2></div>' +
      '<ol class="task-list">' + (d.lab.steps || []).map(function (s, i) {
        var key = "d" + d.id + "-t" + i;
        var checked = state.tasks[key] ? " checked" : "";
        return '<li><input type="checkbox" id="' + key + '" data-task="' + key + '"' + checked + '><label for="' + key + '">' + s + '</label></li>';
      }).join("") + '</ol>' +
      (d.lab.deliverable ? '<div class="deliverable"><span class="label">Deliverable</span>' + d.lab.deliverable + '</div>' : '') +
      '</section>'
    ) : "";

    var quiz = (d.quiz && d.quiz.length) ? (
      '<section class="quiz"><h2>Check yourself</h2>' +
      d.quiz.map(function (q, qi) {
        var qid = "d" + d.id + "-q" + qi;
        var chosen = state.quiz[qid];
        return '<div class="q-block" data-qid="' + qid + '"><p class="q">' + esc(q.q) + '</p><div class="opts">' +
          q.options.map(function (o, oi) {
            var cls = "opt";
            if (chosen != null) {
              if (oi === q.correct) cls += " correct";
              else if (oi === chosen) cls += " wrong";
            }
            return '<button class="' + cls + '" data-action="answer" data-qid="' + qid + '" data-opt="' + oi + '" data-correct="' + q.correct + '">' + esc(o) + '</button>';
          }).join("") +
          '</div><div class="q-why' + (chosen != null ? " show" : "") + '">' + esc(q.why) + '</div></div>';
      }).join("") + '</section>'
    ) : "";

    var res = (d.resources && d.resources.length) ? (
      '<section class="resources"><h2>If you want to go deeper</h2><ul>' +
      d.resources.map(function (r) {
        return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.label) + '</a> <span>— ' + esc(r.why || "") + '</span></li>';
      }).join("") + '</ul></section>'
    ) : "";

    var nav = '<div class="day-nav">' +
      (prev ? '<a class="btn ghost" href="#/day/' + prev.id + '"><span><small>Previous</small>← ' + esc(prev.short || prev.title) + '</span></a>' : '<span></span>') +
      (next ? '<a class="btn" href="#/day/' + next.id + '"><span><small>Next</small>' + esc(next.short || next.title) + ' →</span></a>' : '<a class="btn" href="#/capstone"><span><small>Next</small>Capstone →</span></a>') +
      '</div>';

    var isDone = !!state.done[d.id];
    main.innerHTML = '<div class="day-layout">' + side +
      '<article class="day-main">' +
        '<header class="day-header">' +
          '<div class="meta"><span class="chip">Day ' + d.id + ' of 14</span><span class="chip">' + esc(d.tag) + '</span><span class="chip">' + d.minutes + ' min</span>' + (isDone ? '<span class="chip" style="color:var(--good);border-color:var(--good)">completed</span>' : '') + '</div>' +
          '<h1>' + esc(d.title) + '</h1>' +
          '<p class="goal"><strong>Goal:</strong> ' + esc(d.goal) + '</p>' +
        '</header>' +
        (d.bridge ? '<div class="bridge"><span class="label">From your clinical life</span><p>' + d.bridge + '</p></div>' : '') +
        '<div class="lesson">' + sections + '</div>' +
        lab + quiz + res +
        '<div style="margin-top:2rem"><button class="btn ' + (isDone ? "ghost" : "") + '" data-action="toggle-day" data-day="' + d.id + '">' + (isDone ? "✓ Day complete — undo" : "Mark Day " + d.id + " complete") + '</button></div>' +
        nav +
      '</article></div>';
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  /* ---------------- capstone ---------------- */
  function viewCapstone() {
    var c = META.capstone || {};
    var phases = (c.phases || []).map(function (p) {
      return '<div class="phase"><div class="dayrange">' + esc(p.days) + '</div><div><h3>' + esc(p.title) + '</h3><p>' + p.text + '</p></div></div>';
    }).join("");

    main.innerHTML = '<div class="card">' +
      '<span class="eyebrow">Portfolio project</span>' +
      '<h1>' + esc(c.title || "Capstone") + '</h1>' +
      '<p class="lead">' + (c.intro || "") + '</p>' +
      '<div class="grid-3" style="margin:1rem 0 1.5rem">' +
        (c.facts || []).map(function (f) { return '<div class="mini-card"><span class="num">' + esc(f.label) + '</span><h3 style="font-size:1.3rem">' + esc(f.value) + '</h3><p>' + esc(f.note || "") + '</p></div>'; }).join("") +
      '</div>' +
      '<h2>What you are building</h2>' + (c.what || "") +
      '<h2>Repo shape</h2>' +
      '<div class="panel" style="margin:1rem 0"><pre style="margin:0;border-radius:0"><code class="tree">' + esc(c.tree || "") + '</code></pre></div>' +
      '<h2>Milestones, mapped to the bootcamp</h2>' + phases +
      '<h2>Definition of done</h2>' +
      '<div class="grid-2">' +
        '<div class="mini-card"><h3>Technical</h3><ul style="margin-bottom:0">' + (c.doneTech || []).map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul></div>' +
        '<div class="mini-card"><h3>Portfolio</h3><ul style="margin-bottom:0">' + (c.donePortfolio || []).map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul></div>' +
      '</div>' +
      '<h2>How it will be judged (be your own reviewer)</h2>' +
      '<div class="table-wrap"><table><thead><tr><th>Signal</th><th>What “good” looks like</th><th>Points</th></tr></thead><tbody>' +
        (c.rubric || []).map(function (r) { return '<tr><td><strong>' + esc(r.signal) + '</strong></td><td>' + esc(r.good) + '</td><td>' + esc(r.points) + '</td></tr>'; }).join("") +
      '</tbody></table></div>' +
      '<h2>README template</h2>' +
      '<div class="callout">Copy this into your repo README and fill it in. Hiring managers read this file before they read a line of code.</div>' +
      '<pre><code>' + esc(c.readme || "") + '</code></pre>' +
      '<h2>Say it out loud</h2>' +
      '<p>Two minutes, camera optional, no slides. Answer: what problem, what data, what pipeline, what did you test, what did you learn, what would you do with more time. Practise once out loud — it is the difference between “I did a bootcamp” and “I built this”.</p>' +
      '<div class="callout" style="margin-bottom:0"><strong>Resume bullets that are honest:</strong><br>' + esc(c.resume || "") + '</div>' +
      '</div>';
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ---------------- glossary ---------------- */
  function viewGlossary() {
    var gl = META.glossary || [];
    var dict = META.dictionary || [];
    main.innerHTML = '<div class="card">' +
      '<h1>Glossary, in human</h1>' +
      '<p class="lead">Every term you will hear in Week 1 and 2, translated. If a word on a job advert is missing here, that is a rabbit hole for later — not a reason to stop.</p>' +
      '<input class="filter-input" id="glossFilter" type="search" placeholder="Filter terms…" aria-label="Filter glossary terms">' +
      '<dl class="glossary-grid" id="glossList">' +
      gl.map(function (g) {
        return '<div class="term" data-term="' + esc((g.term + " " + g.plain).toLowerCase()) + '"><dt>' + esc(g.term) + '</dt><dd>' + esc(g.plain) + (g.analogy ? '<span class="analogy">In the hospital: ' + esc(g.analogy) + '</span>' : '') + '</dd></div>';
      }).join("") +
      '</dl>' +
      '<h2>Clinical → data dictionary</h2>' +
      '<p>When someone asks why a clinician makes a good data engineer, this is the table you point at.</p>' +
      '<div class="table-wrap"><table><thead><tr><th>You already know</th><th>What it is called in data</th></tr></thead><tbody>' +
      dict.map(function (r) { return '<tr><td>' + esc(r.clinical) + '</td><td>' + esc(r.data) + '</td></tr>'; }).join("") +
      '</tbody></table></div>' +
      '</div>';

    var input = document.getElementById("glossFilter");
    if (input) {
      input.addEventListener("input", function () {
        var q = input.value.trim().toLowerCase();
        Array.prototype.forEach.call(document.querySelectorAll("#glossList .term"), function (el) {
          el.style.display = !q || el.getAttribute("data-term").indexOf(q) > -1 ? "" : "none";
        });
      });
    }
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ---------------- SQL lab ---------------- */
  var SQL = {
    db: null,
    loading: false,
    failed: false,
    current: 0,
    lastResult: null
  };

  function viewSandbox() {
    main.innerHTML = '' +
      '<div class="sandbox-head">' +
        '<span class="eyebrow">SQL Lab</span>' +
        '<h1>Write real SQL against a fake hospital</h1>' +
        '<p class="lead">Four tables, twelve patients, twenty-two encounters. Everything runs locally in your browser — nothing is sent anywhere. Answers are checked by running a reference query next to yours.</p>' +
      '</div>' +
      '<div class="sandbox-status" id="sandboxStatus">Loading the database…</div>' +
      '<div class="chips" id="challengeChips"></div>' +
      '<div class="sandbox-grid">' +
        '<div class="panel"><div class="panel-body">' +
          '<h2 id="chTitle"></h2>' +
          '<p class="prompt" id="chPrompt"></p>' +
          '<div class="req-cols" id="chCols"></div>' +
          '<textarea id="sqlInput" spellcheck="false" aria-label="SQL editor"></textarea>' +
          '<div class="run-bar">' +
            '<button class="btn" data-action="run-sql">Run query</button>' +
            '<button class="btn ghost" data-action="check-sql">Check answer</button>' +
            '<button class="btn subtle" data-action="hint-sql">Hint</button>' +
            '<button class="btn subtle" data-action="reset-sql">Reset</button>' +
            '<span class="kbd">Ctrl/⌘ + Enter to run</span>' +
          '</div>' +
          '<div class="result-area" id="resultArea"></div>' +
        '</div></div>' +
        '<div class="panel"><div class="panel-body schema">' +
          '<h2 style="font-size:1rem">Tables</h2>' +
          '<p class="muted" style="font-size:.8rem;margin-bottom:.4rem">Click a table to see its columns.</p>' +
          '<div id="schemaList"><p class="muted" style="font-size:.8rem">Loading…</p></div>' +
        '</div></div>' +
      '</div>';

    renderChips();
    bindSandbox();
    loadSqlJs();
  }

  function renderChips() {
    var wrap = document.getElementById("challengeChips");
    if (!wrap) return;
    wrap.innerHTML = CHALLENGES.map(function (c, i) {
      return '<button class="chip-btn' + (i === SQL.current ? " active" : "") + (state.solved[c.id] ? " solved" : "") + '" data-action="pick-challenge" data-i="' + i + '">' + esc(c.title) + '</button>';
    }).join("");
  }

  function loadChallenge(i) {
    SQL.current = i;
    var c = CHALLENGES[i];
    if (!c) return;
    var t = document.getElementById("chTitle");
    if (t) t.textContent = c.title;
    var p = document.getElementById("chPrompt");
    if (p) p.innerHTML = '<span class="chip">' + esc(c.level) + '</span> ' + c.prompt;
    var cols = document.getElementById("chCols");
    if (cols) cols.innerHTML = '<span class="muted" style="font-size:.78rem;align-self:center">Return:</span>' + c.cols.map(function (x) { return '<code>' + esc(x) + '</code>'; }).join("");
    var ta = document.getElementById("sqlInput");
    if (ta) ta.value = c.starter || "";
    var area = document.getElementById("resultArea");
    if (area) area.innerHTML = "";
    renderChips();
  }

  function bindSandbox() {
    var ta = document.getElementById("sqlInput");
    loadChallenge(SQL.current);
    if (ta) {
      ta.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runSql(true); }
      });
    }
  }

  function loadSqlJs() {
    if (SQL.db) { updateStatus(); fillSchema(); return; }
    if (SQL.loading) return;
    SQL.loading = true;
    if (typeof window.initSqlJs === "function") { initDb(); return; }

    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.js";
    s.onload = function () { initDb(); };
    s.onerror = function () { sandboxFailed(); };
    document.head.appendChild(s);

    setTimeout(function () {
      if (!SQL.db && !SQL.failed) sandboxFailed();
    }, 12000);
  }

  function sandboxFailed() {
    if (SQL.db) return;
    SQL.failed = true;
    var st = document.getElementById("sandboxStatus");
    if (st) st.innerHTML = "The in-browser database could not load (a CDN or network problem). You can still practise: the prompts, hints and reference queries are listed below, and every challenge is also solvable with DuckDB or SQLite on your own machine.";
    var area = document.getElementById("resultArea");
    if (area) {
      area.innerHTML = '<div class="err">sql.js did not load. Check your connection, or run the same queries locally:\n\n  pip install duckdb\n  duckdb mydb.duckdb\n\nThen paste in the schema from data/seed.sql.</div>';
    }
  }

  function initDb() {
    window.initSqlJs({
      locateFile: function (f) { return "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/" + f; }
    }).then(function (SQLModule) {
      return fetch("data/seed.sql").then(function (r) {
        if (!r.ok) throw new Error("seed.sql not found");
        return r.text();
      }).then(function (sql) {
        SQL.db = new SQLModule.Database();
        SQL.db.run(sql);
        SQL.loading = false;
        updateStatus();
        fillSchema();
      });
    }).catch(function (err) {
      console.error(err);
      sandboxFailed();
    });
  }

  function updateStatus() {
    var st = document.getElementById("sandboxStatus");
    if (!st) return;
    if (SQL.db) {
      var solved = CHALLENGES.filter(function (c) { return state.solved[c.id]; }).length;
      st.innerHTML = 'Ready · ' + CHALLENGES.length + ' challenges · <strong>' + solved + '</strong> solved. Tables: <code>patients</code>, <code>encounters</code>, <code>diagnoses</code>, <code>labs</code>.';
    }
  }

  function fillSchema() {
    var wrap = document.getElementById("schemaList");
    if (!wrap || !SQL.db) return;
    try {
      var tables = SQL.db.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;")[0].values;
      wrap.innerHTML = tables.map(function (row) {
        var name = row[0];
        var info = SQL.db.exec("PRAGMA table_info(" + name + ");")[0];
        var cols = info ? info.values.map(function (c) { return c[1] + " <span style='color:#9ab'>" + c[2] + "</span>"; }) : [];
        var count = SQL.db.exec("SELECT COUNT(*) FROM " + name + ";")[0].values[0][0];
        return '<details><summary>' + name + ' <span style="color:var(--muted);font-weight:400">(' + count + ' rows)</span></summary><ul>' +
          cols.map(function (c) { return '<li>' + c + '</li>'; }).join("") + '</ul></details>';
      }).join("");
    } catch (e) {
      wrap.innerHTML = '<p class="muted">Schema unavailable.</p>';
    }
  }

  function runQuery(sql) {
    var res = SQL.db.exec(sql);
    if (!res.length) return { columns: [], values: [] };
    return { columns: res[0].columns, values: res[0].values };
  }

  function normNums(v) {
    if (v === null || v === undefined) return null;
    if (typeof v === "number") return Math.round(v * 1e6) / 1e6;
    return v;
  }

  function resultKey(res) {
    return res.values.map(function (r) {
      return JSON.stringify(r.map(normNums));
    }).sort();
  }

  function tablesHtml(res) {
    if (!res.values.length) return '<p class="muted">The query ran but returned no rows.</p>';
    var shown = res.values.slice(0, 100);
    return '<div class="table-wrap result-table"><table><thead><tr>' +
      res.columns.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join("") +
      '</tr></thead><tbody>' +
      shown.map(function (r) {
        return '<tr>' + r.map(function (v) { return '<td>' + esc(v === null ? "NULL" : v) + '</td>'; }).join("") + '</tr>';
      }).join("") +
      '</tbody></table></div>' + '<p class="muted" style="font-size:.78rem">' + res.values.length + ' row(s)' + (res.values.length > 100 ? ", showing first 100" : "") + '</p>';
  }

  function runSql(showOnly) {
    var area = document.getElementById("resultArea");
    var ta = document.getElementById("sqlInput");
    if (!area || !ta) return;
    if (!SQL.db) { area.innerHTML = '<div class="err">Database is still loading (or unavailable). Give it a second, then try again.</div>'; return; }
    var sql = ta.value.trim();
    if (!sql) { area.innerHTML = '<div class="err">Write a query first.</div>'; return; }
    try {
      var res = runQuery(sql);
      SQL.lastResult = res;
      area.innerHTML = '<div class="ok">Query ran: ' + res.values.length + ' row(s).</div>' + tablesHtml(res);
    } catch (err) {
      area.innerHTML = '<div class="err">' + esc(err.message) + '</div>';
    }
  }

  function checkSql() {
    var area = document.getElementById("resultArea");
    var ta = document.getElementById("sqlInput");
    if (!area || !ta) return;
    if (!SQL.db) { area.innerHTML = '<div class="err">Database is still loading (or unavailable).</div>'; return; }
    var c = CHALLENGES[SQL.current];
    var sql = ta.value.trim();
    if (!sql) { area.innerHTML = '<div class="err">Write a query first.</div>'; return; }
    try {
      var mine = runQuery(sql);
      var ref = runQuery(c.solution);
      var a = resultKey(mine), b = resultKey(ref);
      var sameCols = mine.columns.length === ref.columns.length;
      var match = sameCols && a.length === b.length && a.every(function (x, i) { return x === b[i]; });

      if (match) {
        state.solved[c.id] = true; save();
        renderChips(); updateStatus();
        area.innerHTML = '<div class="ok"><strong>Correct.</strong> ' + mine.values.length + ' row(s) match the reference answer. Keep it — this pattern shows up in real work.</div>' + tablesHtml(mine);
        toast("Solved: " + c.title);
      } else {
        var msg = "Not quite yet.";
        if (!sameCols) msg += " You returned " + mine.columns.length + " column(s); the task expects " + ref.columns.length + " (" + ref.columns.join(", ") + ").";
        else if (mine.values.length !== ref.values.length) msg += " You returned " + mine.values.length + " row(s); the reference returns " + ref.values.length + ". Think about filtering or grouping.";
        else msg += " Same number of rows, different values or order. Check your filters, join conditions and the exact column order.";
        area.innerHTML = '<div class="err">' + esc(msg) + '</div>' + tablesHtml(mine);
      }
    } catch (err) {
      area.innerHTML = '<div class="err">' + esc(err.message) + '</div>';
    }
  }

  /* ---------------- events ---------------- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");

    if (action === "toggle-day") {
      var id = Number(btn.getAttribute("data-day"));
      state.done[id] = !state.done[id];
      save();
      updateProgress();
      viewDay(id);
      toast(state.done[id] ? "Day " + id + " complete" : "Day " + id + " reopened");
    }

    if (action === "answer") {
      var qid = btn.getAttribute("data-qid");
      var opt = Number(btn.getAttribute("data-opt"));
      var correct = Number(btn.getAttribute("data-correct"));
      state.quiz[qid] = opt;
      save();
      var block = btn.closest(".q-block");
      if (block) {
        Array.prototype.forEach.call(block.querySelectorAll(".opt"), function (o, i) {
          o.classList.remove("correct", "wrong");
          if (i === correct) o.classList.add("correct");
          else if (i === opt) o.classList.add("wrong");
        });
        var why = block.querySelector(".q-why");
        if (why) why.classList.add("show");
      }
      toast(opt === correct ? "Correct" : "Not quite — read the explanation");
    }

    if (action === "pick-challenge") {
      loadChallenge(Number(btn.getAttribute("data-i")));
    }
    if (action === "run-sql") runSql(true);
    if (action === "check-sql") checkSql();
    if (action === "hint-sql") {
      var area = document.getElementById("resultArea");
      var c = CHALLENGES[SQL.current];
      if (area) area.innerHTML = '<div class="hint"><strong>Hint.</strong> ' + esc(c.hint) + '</div>';
    }
    if (action === "reset-sql") {
      var ta = document.getElementById("sqlInput");
      var ch = CHALLENGES[SQL.current];
      if (ta) ta.value = ch.starter || "";
      var area2 = document.getElementById("resultArea");
      if (area2) area2.innerHTML = "";
    }
  });

  document.addEventListener("change", function (e) {
    var box = e.target.closest("[data-task]");
    if (!box) return;
    state.tasks[box.getAttribute("data-task")] = box.checked;
    save();
  });

  window.addEventListener("hashchange", route);
  route();
  updateProgress();
})();
