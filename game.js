/* What Will Java Do? CS 164 predict-the-output practice.
   Every round's answer and terminal text come from running the code with javac/java 21.
   Progress lives only in this browser (localStorage). Nothing is sent anywhere. */
(function () {
  "use strict";

  var ROUNDS_PER_SITTING = 8;
  var REVIEW_PER_SITTING = 2; // from week 2 on, this many of the 8 rounds come from earlier weeks
  var STORE_KEY = "wwjd-cs164-v1";
  var TERM_START = new Date(2027, 0, 18); // Monday of course week 1 (Spring 2027)
  var WEEKS = [
    { n: 1, title: "Week 1", sub: "Compile vs run, types, methods" },
    { n: 2, title: "Week 2", sub: "Conditionals, loops, Strings, Scanner" },
    { n: 3, title: "Week 3", sub: "Arrays and references" },
    { n: 4, title: "Week 4", sub: "Review for Exam 1" },
    { n: 5, title: "Week 5", sub: "Classes and objects" }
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
    "scanner": "Scanner reads tokens and lines", "switch": "switch falls through without break",
    "defaults": "New arrays start with default values", "length": ".length for arrays, .length() for Strings",
    "fixedsize": "Arrays have a fixed size and one type", "bounds": "Valid indexes are 0 to length - 1",
    "printarr": "Printing an array", "maxstart": "Where a running max starts", "foreach": "for-each gives copies",
    "alias": "Two names for one array", "copy": "Copying an array", "arrayeq": "== on arrays",
    "passarr": "A method can change an array passed in", "reassign": "Reassigning a parameter",
    "passint": "Passing an int copies it", "returnarr": "Catching a returned array",
    "uninitarr": "An array variable needs an array", "nullarr": "null means no array", "traces": "Reading a crash message",
    "missingret": "Every path must return a value", "search": "Searching an array", "earlyreturn": "return ends the method at once",
    "chain": "this(...) runs the other constructor first", "fielddefaults": "Fields start with default values",
    "initorder": "A field's starting value comes before the constructor", "new": "Objects are made with new",
    "declarefields": "Fields are declared in the class", "static": "One static field for the whole class",
    "staticctx": "A static method has no object", "setter": "A constructor can skip the setter's check",
    "getter": "Read what a getter really returns", "callparens": "A method call needs ()",
    "tostring": "+ calls toString, and null prints null", "objequals": "equals is == until a class writes its own",
    "returnobj": "Catching a returned object", "returnthis": "return this hands back the same object",
    "thisother": "this and the parameter can be one object", "roundup": "Rounding up with ints",
    "nullobj": "null means no object", "private": "private means this class only",
    "parse": "A method can return null instead of an object", "leak": "A getter can hand out a private array"
  };
  var CE = "COMPILE_ERROR", CRASH = "CRASH";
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
  store.missed = store.missed || {};       // idea -> how many days it was missed and not yet cleared
  store.missedDay = store.missedDay || {}; // idea -> the last day it was missed
  store.lastSeen = store.lastSeen || {};   // round id -> when it was last played (ms)
  store.days = store.days || [];           // days with at least one round played
  delete store.streak; delete store.best;  // the old in-a-row streak is gone

  // Days are local calendar days, "YYYY-MM-DD".
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function daysThisWeek() {
    var now = new Date(), monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    var from = dayKey(monday), to = dayKey(now);
    return store.days.filter(function (d) { return d >= from && d <= to; }).length;
  }
  function daysText(n) { return n + (n === 1 ? " day" : " days") + " this week"; }
  function weekOf(s) { var m = /^w(\d+)-/.exec(s.id); return m ? Number(m[1]) : 0; }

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
    return w >= 1 && w <= WEEKS.length ? w : 0;
  }
  function updateStreak() {
    var n = daysThisWeek();
    $("streak").textContent = n ? "practiced " + daysText(n) : "";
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

  function pickRounds(pool, howMany) {
    // Prefer rounds not seen yet and ideas missed before; at most 2 rounds per idea.
    howMany = howMany || ROUNDS_PER_SITTING;
    var scored = pool.map(function (s) {
      var score = Math.random();
      if (!store.seen[s.id]) score += 3;
      if (store.missed[s.idea]) score += 4; // missed ideas come back first, even ahead of new rounds
      return { s: s, score: score };
    }).sort(function (a, b) { return b.score - a.score; });
    var out = [], perIdea = {};
    scored.forEach(function (x) {
      if (out.length >= howMany) return;
      if ((perIdea[x.s.idea] || 0) >= 2) return;
      perIdea[x.s.idea] = (perIdea[x.s.idea] || 0) + 1;
      out.push(x.s);
    });
    scored.forEach(function (x) { if (out.length < howMany && out.indexOf(x.s) < 0) out.push(x.s); });
    return out;
  }

  // Review rounds from earlier weeks: ideas still on the missed list first, then the rounds
  // played longest ago (never played counts as longest ago). One round per idea.
  function pickReview(weekN, avoidIdeas) {
    var pool = [];
    for (var w = 1; w < weekN; w++) if (window.WWJD_WEEKS[w]) pool = pool.concat(window.WWJD_WEEKS[w]);
    var scored = shuffle(pool.slice()).map(function (s) {
      return { s: s, missed: store.missed[s.idea] ? 1 : 0, last: store.lastSeen[s.id] || 0 };
    }).sort(function (a, b) { return (b.missed - a.missed) || (a.last - b.last); });
    var out = [], ideas = {};
    scored.forEach(function (x) {
      if (out.length >= REVIEW_PER_SITTING || ideas[x.s.idea]) return;
      var inOwn = avoidIdeas.filter(function (i) { return i === x.s.idea; }).length;
      if (inOwn >= 2 || (!x.missed && inOwn)) return; // the week's own rounds already cover it
      ideas[x.s.idea] = true;
      out.push(Object.assign({}, x.s, { _review: true }));
    });
    return out;
  }

  function startSitting(weekN) {
    var pool = window.WWJD_WEEKS[weekN];
    var reviewCount = weekN > 1 ? REVIEW_PER_SITTING : 0;
    var own = pickRounds(pool, ROUNDS_PER_SITTING - reviewCount);
    var review = reviewCount ? pickReview(weekN, own.map(function (s) { return s.idea; })) : [];
    while (own.length + review.length < ROUNDS_PER_SITTING && own.length < pool.length) {
      var more = pickRounds(pool, own.length + 1).filter(function (s) { return own.indexOf(s) < 0; })[0];
      if (!more) break; own.push(more);
    }
    sit = { week: weekN, pool: pool, rounds: shuffle(own.concat(review)), i: 0, right: 0, missedIdeas: [] };
    show("round");
    renderRound();
  }

  // When a call is wrong, bring the idea back two rounds later in a new snippet on the same idea.
  function scheduleComeback(s) {
    var used = sit.rounds.map(function (r) { return r.id; });
    var home = window.WWJD_WEEKS[weekOf(s)] || sit.pool; // a review round comes back from its own week
    var pick = function (test) {
      return shuffle(home.filter(function (r) { return used.indexOf(r.id) < 0 && test(r); }))[0];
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

  // Week 5 on: a round can hold more than one file. s.files lists each file's name and line count;
  // the listing shows a header per file and restarts the line numbers. Line numbers in the data count
  // through all the files, so placeOf turns one into a file name and that file's own line number.
  function placeOf(s, n) {
    if (!s.files || s.files.length < 2) return { name: null, line: n };
    var start = 0;
    for (var f = 0; f < s.files.length; f++) {
      if (n <= start + s.files[f].lines) return { name: s.files[f].name, line: n - start };
      start += s.files[f].lines;
    }
    return { name: null, line: n };
  }
  function renderCode(s, hlLine, mode) {
    var pre = $("code"); pre.textContent = "";
    var multi = s.files && s.files.length > 1;
    s.code.replace(/\n$/, "").split("\n").forEach(function (line, i) {
      var n = i + 1, place = placeOf(s, n);
      if (multi && place.line === 1) pre.appendChild(el("span", "fhead", place.name));
      var row = el("span", "ln");
      if (n === hlLine) row.className += mode === "step" ? " step" : (mode === "bad" ? " hl bad" : " hl");
      row.appendChild(el("span", "num", String(place.line)));
      row.appendChild(document.createTextNode(line || " "));
      pre.appendChild(row);
    });
  }

  function renderRound() {
    var s = sit.rounds[sit.i];
    $("round-count").textContent = "Round " + (sit.i + 1) + " of " + sit.rounds.length;
    $("round-idea").textContent = s._comeback ? "This idea again" : (s._review ? "Review from week " + weekOf(s) : "");
    var sc = $("scenario");
    sc.hidden = !s.scenario; sc.textContent = s.scenario || "";
    $("file-name").textContent = s.files && s.files.length > 1 ? s.files.length + " files" : s.file;
    renderCode(s, 0);
    $("reveal").hidden = true;
    $("stepper").hidden = true;
    var box = $("choices"); box.textContent = "";
    var typed = s.mode === "typed";
    box.hidden = typed; $("typed-box").hidden = !typed;
    if (typed) { renderTypedAsk(s); return; }
    $("ask").textContent = "What will Java do?";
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

  // ---------- typed rounds (week 3 on) ----------
  function renderTypedAsk(s) {
    var ta = $("typed");
    ta.value = ""; ta.disabled = false;
    var given = $("given");
    given.hidden = !s.show_first;
    if (s.show_first) renderTerminal(s.terminal, given);
    $("ask").textContent = s.ask || (s.numeric ? "What will Java do? Type what it prints (number only)." : "What will Java do? Type exactly what it prints.");
    $("typed-label").textContent = s.ask ? (s.numeric ? "Your answer (number only)" : "Your answer") : (s.numeric ? "Type what it prints (number only)" : "Type the output exactly, one line per line. Spaces and capitals count.");
    ta.setAttribute("inputmode", s.numeric && s.ask ? "numeric" : "text"); // a phone number pad has no minus sign, and output rounds can be negative
    ta.rows = s.ask ? 1 : Math.max(2, Math.min(6, String(s.expected).split("\n").length + 1));
    ["typed-check", "typed-ce", "typed-crash"].forEach(function (id) { $(id).disabled = false; });
    $("typed-ce").hidden = !!s.ask; $("typed-crash").hidden = !!s.ask;
    $("typed-check").textContent = s.ask ? "Check my answer" : "Check my output";
    ta.focus();
  }

  function clean(text, ask) {
    text = String(text).replace(/\r/g, "");
    return ask ? text.trim() : text.replace(/\n+$/, "");
  }
  function loose(text) { return text.replace(/\s+/g, "").toLowerCase(); }
  function showable(text) { return text.replace(/ /g, "\u00b7"); }

  // Side-by-side: what the student typed next to what Java printed, line by line.
  function renderDiff(mine, real) {
    var box = $("diff"); box.textContent = "";
    var a = mine.split("\n"), b = real.split("\n"), n = Math.max(a.length, b.length), first = null;
    var table = el("table", "diff");
    var head = el("tr"); head.appendChild(el("th", "", "")); head.appendChild(el("th", "", "You typed")); head.appendChild(el("th", "", "Java printed"));
    var thead = el("thead"); thead.appendChild(head); table.appendChild(thead);
    var body = el("tbody");
    for (var i = 0; i < n; i++) {
      var x = a[i], y = b[i], same = x === y;
      var tr = el("tr", same ? "" : "differs");
      tr.appendChild(el("td", "num", String(i + 1)));
      [x, y].forEach(function (v, side) {
        var td = el("td", "cell");
        if (v === undefined) { td.appendChild(el("span", "muted", "(no line)")); }
        else if (v === "") { td.appendChild(el("span", "muted", "(empty line)")); }
        else if (same) { td.textContent = v; }
        else {
          var other = side ? x : y, k = 0;
          if (other !== undefined) while (k < v.length && v[k] === other[k]) k++;
          td.appendChild(document.createTextNode(v.slice(0, k)));
          if (k < v.length) td.appendChild(el("mark", "", showable(v.slice(k))));
          else td.appendChild(el("mark", "gap", "\u2190 ends here"));
        }
        tr.appendChild(td);
      });
      if (!same && first === null) {
        var k2 = 0, xx = x || "", yy = y || "";
        while (k2 < xx.length && xx[k2] === yy[k2]) k2++;
        first = [i + 1, k2 + 1];
      }
      body.appendChild(tr);
    }
    table.appendChild(body);
    box.appendChild(table);
    if (first) box.appendChild(el("p", "muted small", "First difference: line " + first[0] + ", character " + first[1] + ". A \u00b7 marks a space."));
    box.hidden = false;
  }

  function answerTyped(kind) {
    var s = sit.rounds[sit.i];
    if (!$("reveal").hidden) return;
    var mine = clean($("typed").value, !!s.ask);
    if (kind === "output" && mine === "") { $("typed").focus(); return; }
    var expKind = s.ask ? "output" : (s.expected === CE ? "CE" : (s.expected === CRASH ? "CRASH" : "output"));
    var real = s.ask ? String(s.expected) : clean(s.expected, false);
    var ok = kind === expKind && (kind !== "output" || mine === real || (!!s.accept && new RegExp(s.accept).test(mine)));
    $("typed").disabled = true;
    ["typed-check", "typed-ce", "typed-crash"].forEach(function (id) { $(id).disabled = true; });

    var v = $("verdict"), msg;
    if (ok) msg = "Right.";
    else if (expKind === "CE") msg = "Not this time. javac stops it, so nothing runs:";
    else if (expKind === "CRASH") msg = "Not this time. It compiles, then crashes while running:";
    else if (kind === "CE") msg = "Not this time. It compiles, and java runs it:";
    else if (kind === "CRASH") msg = "Not this time. It runs without crashing:";
    else if (loose(mine) === loose(real)) msg = "So close. Only spaces, line breaks or capitals differ, and an autograder still marks that wrong:";
    else msg = s.ask ? "Not this time." : "Not this time. Java printed something different:";
    v.className = "verdict " + (ok ? "ok" : "no");
    v.textContent = msg;

    $("diff").hidden = true;
    if (!ok && kind === "output" && expKind === "output" && !s.ask) renderDiff(mine, real);
    if (!ok && s.ask) { $("diff").textContent = ""; $("diff").appendChild(el("p", "", "The answer is " + real + ". You typed " + mine + ".")); $("diff").hidden = false; }

    var habit = $("habit"), py = s.python;
    var hasPy = py !== undefined && py !== null;
    var saidPython = !ok && hasPy && (kind === "output" ? (py !== CE && py !== CRASH && mine === clean(py, !!s.ask)) : py === (kind === "CE" ? CE : CRASH));
    var notes = [];
    if (saidPython) notes.push((s.habit === "common" ? "That is a common wrong guess. Python would print the right answer here too." : (s.habit === "plain" ? "That is a common wrong guess." : "That is what a Python habit predicts.")) + (s.python_note ? " " + s.python_note : ""));
    if (s.note) notes.push(s.note);
    habit.textContent = notes.join(" ");
    habit.hidden = !notes.length;

    finishRound(s, ok, !s.show_first);
  }
  $("typed").addEventListener("input", function () {
    var s = sit && sit.rounds[sit.i];
    if (s && s.numeric) { var v = this.value.replace(/[^0-9-]/g, ""); v = v.charAt(0) === "-" ? "-" + v.slice(1).replace(/-/g, "") : v.replace(/-/g, ""); if (v !== this.value) this.value = v; }
  });
  $("typed-check").addEventListener("click", function () { answerTyped("output"); });
  $("typed-ce").addEventListener("click", function () { answerTyped("CE"); });
  $("typed-crash").addEventListener("click", function () { answerTyped("CRASH"); });
  $("typed").addEventListener("keydown", function (e) {
    var s = sit && sit.rounds[sit.i];
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey || (s && s.ask))) { e.preventDefault(); answerTyped("output"); }
  });

  function renderTerminal(text, target) {
    var pre = target || $("out"); pre.textContent = "";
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
    $("diff").hidden = true; $("habit").hidden = true;
    var v = $("verdict");
    v.className = "verdict " + (ok ? "ok" : "no");
    v.textContent = ok ? "Right." : "Not this time. Java does this:";
    finishRound(s, ok, true);
  }

  function finishRound(s, ok, showTerminal) {
    var today = dayKey();
    store.seen[s.id] = (store.seen[s.id] || 0) + 1;
    store.lastSeen[s.id] = Date.now();
    if (store.days.indexOf(today) < 0) { store.days.push(today); store.days = store.days.slice(-60); }
    if (ok) {
      sit.right++;
      // A right answer clears a missed idea only on a later day than the miss.
      // The same-day comeback is practice; the list keeps the idea until it sticks overnight.
      if (store.missed[s.idea] && store.missedDay[s.idea] !== today) {
        store.missed[s.idea]--;
        if (!store.missed[s.idea]) { delete store.missed[s.idea]; delete store.missedDay[s.idea]; }
      }
    } else {
      // Count each idea at most once a day, so one rough sitting doesn't pile up.
      if (store.missedDay[s.idea] !== today || !store.missed[s.idea]) store.missed[s.idea] = (store.missed[s.idea] || 0) + 1;
      store.missedDay[s.idea] = today;
      if (sit.missedIdeas.indexOf(s.idea) < 0) sit.missedIdeas.push(s.idea);
      scheduleComeback(s);
    }
    save(); updateStreak();

    $("out").hidden = !showTerminal;
    if (showTerminal) renderTerminal(s.terminal);
    $("why").textContent = s.why;
    renderCode(s, s.line, ok ? "" : "bad");
    var canStep = !!(s.trace && s.trace.length);
    $("step-open").hidden = !canStep; // offered after a right call too, to check the reasoning
    $("next").textContent = sit.i + 1 < sit.rounds.length ? "Next round" : "See how it went";
    $("reveal").hidden = false;
    (ok || !canStep ? $("next") : $("step-open")).focus();
  }

  // ---------- step through ----------
  function renderStep() {
    var s = sit.rounds[sit.i], t = s.trace[stepIdx];
    renderCode(s, t[0], "step");
    var place = placeOf(s, t[0]);
    $("step-pos").textContent = "Step " + (stepIdx + 1) + " of " + s.trace.length + ": " + (place.name ? place.name + " " : "") + "line " + place.line;
    var body = $("vars"); body.textContent = "";
    var names = Object.keys(t[1]);
    if (!names.length) {
      var r = el("tr"); var td = el("td", "muted", "(no variables yet)"); td.colSpan = 2; r.appendChild(td); body.appendChild(r);
    }
    var heap = t[3] || {}, labels = Object.keys(heap);
    // An array is a list of cells; an object is {cls, f: fields}; a class's shared (static) fields are {cls, static, f}.
    function kindOf(lab) { var h = heap[lab]; return Array.isArray(h) ? "array" : (h && h.cls ? h.cls : "array"); }
    function valueInto(td, val) {
      val = String(val);
      if (val.indexOf("->") === 0) {
        var lab = val.slice(2);
        td.appendChild(el("span", "ref ref" + (labels.indexOf(lab) % 4), "\u2192 " + kindOf(lab) + " " + lab));
      } else td.textContent = val;
    }
    names.forEach(function (k) {
      var r = el("tr"); r.appendChild(el("td", "", k));
      var td = el("td"); valueInto(td, t[1][k]);
      r.appendChild(td); body.appendChild(r);
    });
    var mem = $("heap"); mem.textContent = "";
    mem.hidden = !labels.length;
    labels.forEach(function (lab, li) {
      var h = heap[lab], row;
      if (Array.isArray(h)) {
        row = el("div", "arr");
        row.appendChild(el("span", "ref ref" + (li % 4), "array " + lab));
        var cells = el("span", "cells");
        h.forEach(function (c, ci) {
          var cell = el("span", "cell");
          cell.appendChild(el("span", "v", c));
          cell.appendChild(el("span", "i", String(ci)));
          cells.appendChild(cell);
        });
        row.appendChild(cells);
      } else {
        row = el("div", "arr");
        if (h.static) row.appendChild(el("span", "shared", "class " + h.cls + ", shared by every " + h.cls));
        else row.appendChild(el("span", "ref ref" + (li % 4), h.cls + " " + lab));
        var box = el("table", "obj" + (h.static ? " static" : ""));
        Object.keys(h.f).forEach(function (fk) {
          var fr = el("tr"); fr.appendChild(el("td", "fname", fk));
          var fv = el("td"); valueInto(fv, h.f[fk]); fr.appendChild(fv); box.appendChild(fr);
        });
        row.appendChild(box);
      }
      mem.appendChild(row);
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
    var n = daysThisWeek();
    $("end-best").textContent = "You've practiced on " + daysText(n) + ". A few short sittings on different days help more than one long one.";
    var m = $("end-missed"); m.textContent = "";
    if (sit.missedIdeas.length) {
      m.appendChild(el("p", "", "These ideas will come back in later sittings until you get them right on another day:"));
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
    store = { seen: {}, missed: {}, missedDay: {}, lastSeen: {}, days: [] }; save(); updateStreak();
    $("reset").textContent = "Progress reset";
  });

  // Keyboard: A-D or 1-4 to answer, Enter for the focused button (native).
  document.addEventListener("keydown", function (e) {
    if ($("round").hidden || !$("reveal").hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    if (sit && sit.rounds[sit.i].mode === "typed") return;
    var k = e.key.toUpperCase(), j = KEYS.indexOf(k);
    if (j < 0 && /^[1-4]$/.test(e.key)) j = Number(e.key) - 1;
    if (j >= 0) { e.preventDefault(); answer(j); }
  });

  renderWeeks(); updateStreak(); show("start");
})();
