/* What Will Java Do? CS 164 predict-the-output practice.
   Every round's answer and terminal text come from running the code with javac/java 21.
   Progress lives only in this browser (localStorage). Nothing is sent anywhere. */
(function () {
  "use strict";

  var ROUNDS_PER_SITTING = 8;
  var STORE_KEY = "wwjd-cs164-v1";
  var TERM_START = new Date(2027, 0, 18); // Monday of course week 1 (Spring 2027)
  var WEEKS = [
    { n: 1, title: "Week 1", sub: "Compile vs run, types, methods" },
    { n: 2, title: "Week 2", sub: "Conditionals, loops, Strings, Scanner" },
    { n: 3, title: "Week 3", sub: "Arrays and references" },
    { n: 4, title: "Week 4", sub: "Review for Exam 1" }
  ];
  var IDEAS = {
    "intdiv": "Integer division", "negdiv": "Negative division and %", "narrow": "Whole numbers only in an int",
    "cast": "Casting", "promise": "A variable's type is a promise", "uninit": "Locals have no starting value",
    "concat": "+ with Strings, left to right", "println": "print vs println", "bool": "true and false",
    "return": "Print vs return", "header": "Method headers are promises", "overload": "Overloading",
    "incr": "x++ in an expression", "caret": "^ is not a power", "compile-run": "javac compiles, java runs",
    "redeclare": "A variable is declared once", "charstr": "'a' is a char, \"a\" is a String",
    "semicolon": "if (...); ends the if", "braces": "Braces, not indentation, make the block",
    "truthy": "Conditions must be true or false", "chained": "No chained comparisons",
    "elseif": "else if takes the first true branch", "forparts": "The three parts of a for loop",
    "accum": "Accumulators start at the right value", "dowhile": "do-while runs at least once",
    "nested": "Nested loops", "scope": "Block scope", "final": "final constants", "equals": ".equals vs ==",
    "immutable": "Strings can't be changed", "substring": "substring(start, end)", "index": "No negative indexes",
    "strmethods": "String methods, not Python functions", "chararith": "A char is a number underneath",
    "scanner": "Scanner reads tokens and lines", "switch": "switch falls through without break"
  };
  var KEYS = ["A", "B", "C", "D"];

  // ---------- storage ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* private mode: play without saving */ }
  }
  var store = load();
  store.seen = store.seen || {};
  store.missed = store.missed || {};
  store.best = store.best || 0;
  store.streak = store.streak || 0;

  // ---------- helpers ----------
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function show(id) {
    ["start", "round", "end"].forEach(function (s) { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }
  function currentWeek() {
    var days = Math.floor((new Date() - TERM_START) / 86400000);
    if (days < 0) return 1;
    var w = Math.floor(days / 7) + 1;
    return w >= 1 && w <= 4 ? w : 0;
  }
  function updateStreak() {
    $("streak").textContent = store.streak > 0 ? "streak " + store.streak + "  best " + store.best : (store.best ? "best streak " + store.best : "");
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // ---------- start screen ----------
  function renderWeeks() {
    var box = $("weeks"); box.textContent = "";
    var cur = currentWeek();
    WEEKS.forEach(function (w) {
      var ready = !!(window.WWJD_WEEKS && window.WWJD_WEEKS[w.n]);
      var b = el("button", "week"); b.type = "button"; b.setAttribute("role", "listitem");
      b.appendChild(el("b", "", w.title));
      b.appendChild(el("span", "sub", w.sub));
      if (!ready) { b.disabled = true; b.appendChild(el("span", "sub", "Coming soon")); }
      else if (w.n === cur) { b.appendChild(el("span", "tag", "This week")); }
      if (ready) b.addEventListener("click", function () { startSitting(w.n); });
      box.appendChild(b);
    });
  }

  // ---------- picking rounds ----------
  var sit = null;

  function pickRounds(pool) {
    // Prefer rounds not seen yet and ideas missed before; at most 2 rounds per idea.
    var scored = pool.map(function (s) {
      var score = Math.random();
      if (!store.seen[s.id]) score += 3;
      if (store.missed[s.idea]) score += 4; // missed ideas come back first, even ahead of new rounds
      return { s: s, score: score };
    }).sort(function (a, b) { return b.score - a.score; });
    var out = [], perIdea = {};
    scored.forEach(function (x) {
      if (out.length >= ROUNDS_PER_SITTING) return;
      if ((perIdea[x.s.idea] || 0) >= 2) return;
      perIdea[x.s.idea] = (perIdea[x.s.idea] || 0) + 1;
      out.push(x.s);
    });
    scored.forEach(function (x) { if (out.length < ROUNDS_PER_SITTING && out.indexOf(x.s) < 0) out.push(x.s); });
    return shuffle(out);
  }

  function startSitting(weekN) {
    var pool = window.WWJD_WEEKS[weekN];
    sit = { week: weekN, pool: pool, rounds: pickRounds(pool), i: 0, right: 0, missedIdeas: [] };
    show("round");
    renderRound();
  }

  // When a call is wrong, bring the idea back two rounds later in a new snippet on the same idea.
  function scheduleComeback(s) {
    var used = sit.rounds.map(function (r) { return r.id; });
    var pick = function (test) {
      return shuffle(sit.pool.filter(function (r) { return used.indexOf(r.id) < 0 && test(r); }))[0];
    };
    var again = pick(function (r) { return r.idea === s.idea; });
    if (!again) return; // no other snippet on this idea left in this sitting: it comes back next sitting
    var at = Math.min(sit.i + 2, sit.rounds.length - 1);
    if (at <= sit.i) return; // last round: it comes back next sitting instead
    // Replace a later round that isn't already a comeback.
    for (var k = at; k < sit.rounds.length; k++) {
      if (!sit.rounds[k]._comeback) { again = Object.assign({}, again, { _comeback: true }); sit.rounds[k] = again; return; }
    }
  }

  // ---------- one round ----------
  var stepIdx = 0;

  function renderCode(s, hlLine, mode) {
    var pre = $("code"); pre.textContent = "";
    s.code.replace(/\n$/, "").split("\n").forEach(function (line, i) {
      var n = i + 1;
      var row = el("span", "ln");
      if (n === hlLine) row.className += mode === "step" ? " step" : (mode === "bad" ? " hl bad" : " hl");
      row.appendChild(el("span", "num", String(n)));
      row.appendChild(document.createTextNode(line || " "));
      pre.appendChild(row);
    });
  }

  function renderRound() {
    var s = sit.rounds[sit.i];
    $("round-count").textContent = "Round " + (sit.i + 1) + " of " + sit.rounds.length;
    $("round-idea").textContent = s._comeback ? "This idea again" : "";
    var sc = $("scenario");
    sc.hidden = !s.scenario; sc.textContent = s.scenario || "";
    $("file-name").textContent = s.file;
    renderCode(s, 0);
    var box = $("choices"); box.textContent = "";
    s.choices.forEach(function (c, j) {
      var b = el("button", "choice"); b.type = "button"; b.dataset.j = j;
      b.setAttribute("aria-label", "Choice " + KEYS[j] + ": " + c.replace(/\n/g, ", then "));
      b.appendChild(el("span", "key", KEYS[j]));
      b.appendChild(el("span", "val", c));
      b.addEventListener("click", function () { answer(j); });
      box.appendChild(b);
    });
    $("reveal").hidden = true;
    $("stepper").hidden = true;
    box.querySelector("button").focus();
  }

  function renderTerminal(text) {
    var pre = $("out"); pre.textContent = "";
    text.split("\n").forEach(function (line, i) {
      if (i) pre.appendChild(document.createTextNode("\n"));
      var cls = /^\$ /.test(line) ? "cmd" : (/error|Exception/.test(line) ? "err" : "");
      pre.appendChild(cls ? el("span", cls, line) : document.createTextNode(line));
    });
  }

  function answer(j) {
    var s = sit.rounds[sit.i];
    if (!$("reveal").hidden) return;
    var ok = j === s.answer;
    Array.prototype.forEach.call($("choices").children, function (b, k) {
      b.disabled = true;
      if (k === s.answer) b.classList.add("right");
      else if (k === j) b.classList.add("wrong");
    });
    store.seen[s.id] = (store.seen[s.id] || 0) + 1;
    if (ok) {
      sit.right++; store.streak++; if (store.streak > store.best) store.best = store.streak;
      if (store.missed[s.idea]) { store.missed[s.idea]--; if (!store.missed[s.idea]) delete store.missed[s.idea]; }
    } else {
      store.streak = 0;
      store.missed[s.idea] = (store.missed[s.idea] || 0) + 1;
      if (sit.missedIdeas.indexOf(s.idea) < 0) sit.missedIdeas.push(s.idea);
      scheduleComeback(s);
    }
    save(); updateStreak();

    var v = $("verdict");
    v.className = "verdict " + (ok ? "ok" : "no");
    v.textContent = ok ? "Right." : "Not this time. Java does this:";
    renderTerminal(s.terminal);
    $("why").textContent = s.why;
    renderCode(s, s.line, ok ? "" : "bad");
    $("step-open").hidden = ok || !(s.trace && s.trace.length);
    $("next").textContent = sit.i + 1 < sit.rounds.length ? "Next round" : "See how it went";
    $("reveal").hidden = false;
    ($("step-open").hidden ? $("next") : $("step-open")).focus();
  }

  // ---------- step through ----------
  function renderStep() {
    var s = sit.rounds[sit.i], t = s.trace[stepIdx];
    renderCode(s, t[0], "step");
    $("step-pos").textContent = "Step " + (stepIdx + 1) + " of " + s.trace.length + ": line " + t[0];
    var body = $("vars"); body.textContent = "";
    var names = Object.keys(t[1]);
    if (!names.length) {
      var r = el("tr"); var td = el("td", "muted", "(no variables yet)"); td.colSpan = 2; r.appendChild(td); body.appendChild(r);
    }
    names.forEach(function (k) {
      var r = el("tr"); r.appendChild(el("td", "", k)); r.appendChild(el("td", "", t[1][k])); body.appendChild(r);
    });
    $("step-note").textContent = t[2] || "";
    $("step-prev").disabled = stepIdx === 0;
    $("step-next").disabled = stepIdx === s.trace.length - 1;
  }
  $("step-open").addEventListener("click", function () {
    stepIdx = 0; $("stepper").hidden = false; $("step-open").hidden = true; renderStep(); $("step-next").focus();
  });
  $("step-prev").addEventListener("click", function () { if (stepIdx > 0) { stepIdx--; renderStep(); } });
  $("step-next").addEventListener("click", function () {
    var s = sit.rounds[sit.i]; if (stepIdx < s.trace.length - 1) { stepIdx++; renderStep(); }
  });

  // ---------- flow ----------
  $("next").addEventListener("click", function () {
    sit.i++;
    if (sit.i < sit.rounds.length) renderRound(); else renderEnd();
  });

  function renderEnd() {
    show("end");
    $("end-score").textContent = sit.right + " of " + sit.rounds.length + " called right";
    $("end-best").textContent = "Best streak so far: " + store.best;
    var m = $("end-missed"); m.textContent = "";
    if (sit.missedIdeas.length) {
      m.appendChild(el("p", "", "These ideas will come back in your next sitting:"));
      var ul = el("ul", "missed");
      sit.missedIdeas.forEach(function (id) { ul.appendChild(el("li", "", IDEAS[id] || id)); });
      m.appendChild(ul);
    } else {
      m.appendChild(el("p", "", "You called every round right."));
    }
    $("again").focus();
  }
  $("again").addEventListener("click", function () { startSitting(sit.week); });
  $("home").addEventListener("click", function () { renderWeeks(); show("start"); });
  $("reset").addEventListener("click", function () {
    store = { seen: {}, missed: {}, best: 0, streak: 0 }; save(); updateStreak();
    $("reset").textContent = "Progress reset";
  });

  // Keyboard: A-D or 1-4 to answer, Enter for the focused button (native).
  document.addEventListener("keydown", function (e) {
    if ($("round").hidden || !$("reveal").hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key.toUpperCase(), j = KEYS.indexOf(k);
    if (j < 0 && /^[1-4]$/.test(e.key)) j = Number(e.key) - 1;
    if (j >= 0) { e.preventDefault(); answer(j); }
  });

  renderWeeks(); updateStreak(); show("start");
})();
