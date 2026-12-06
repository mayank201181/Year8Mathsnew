/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Balance method", "Doing the exact same move to both sides so an equation stays true."], ["Inequality", "A statement that pins down a whole range of allowed values."]],
      qs: [
        { q: "In the balance method, what keeps an equation true after a step?", o: ["Changing only the side that has the mystery letter", "Doing the exact same move to both sides", "Always removing weights from the heavier side only", "Multiplying the first term and leaving the rest unchanged"], a: 1, e: "An equation stays balanced and true only when you apply the exact same operation to both sides." },
        { q: "A Sentosa ride sign says riders must be taller than 120 cm. Which rider is allowed on?", o: ["A rider who is 118 cm tall", "A rider who is 120 cm tall", "A rider who is 121 cm tall", "Any rider who is 120 cm or shorter"], a: 2, e: "'Taller than 120 cm' excludes 120 cm itself, so a 120 cm rider is turned away while 121 cm is allowed." }
      ]
    },
    balance: {
      title: "Balance & two-step equations",
      words: [["Equation", "A statement saying that two expressions are equal."], ["Unknown", "The letter standing for one particular hidden number to find."], ["Solution", "The value of the unknown that makes both sides equal."], ["Inverse operations", "Opposite operations that undo each other: add with subtract, multiply with divide."], ["Socks and shoes", "Undo operations in reverse order, starting with the last step done to x."], ["Never divide by zero", "The one forbidden balance move, as dividing by zero gives false equations."]],
      qs: [
        { q: "Which operation is the one forbidden move in the balance method?", o: ["Dividing both sides by zero", "Dividing both sides by a number that gives a fraction", "Subtracting a larger number so the answer is negative", "Adding an x-term to both sides of the equation"], a: 0, e: "Dividing by zero is forbidden because a true statement like 0 × 3 = 0 × 7 would falsely claim 3 = 7." },
        { q: "Solve 3x + 7 = 1 using inverse operations.", o: ["x = 2", "x = −9", "x = 8/3", "x = −2"], a: 3, e: "Subtract 7 from both sides to get 3x = −6, then divide both sides by 3 to get x = −2." }
      ]
    },
    brackets: {
      title: "Brackets & unknowns both sides",
      words: [["Expand", "Multiply every term inside a bracket by the term outside."], ["Distributive law", "The rule that multiplying a bracket multiplies every term inside it."], ["Like terms", "Terms with matching letter parts that can be collected together."], ["Coefficient", "The number multiplying an unknown letter in an algebraic term."], ["Identity", "An equation true for every value of x when all unknowns cancel."], ["No solution", "Result when unknowns cancel and leave an impossible statement like six equals five."]],
      qs: [
        { q: "While solving an equation, all the x-terms cancel out and you are left with 6 = 6. What does this mean?", o: ["The only solution is x = 6", "The equation has no solution", "The equation is an identity, true for every value of x", "The solution must be x = 0"], a: 2, e: "When all x-terms vanish and leave a statement that is always true, like 6 = 6, the equation is an identity satisfied by every value of x." },
        { q: "Solve 3(2x − 1) = 4x + 5.", o: ["x = 4", "x = 3", "x = 1", "x = 0.8"], a: 0, e: "Expand to 6x − 3 = 4x + 5, subtract 4x to get 2x − 3 = 5, add 3 to get 2x = 8, so x = 4." }
      ]
    },
    fractions: {
      title: "Equations with fractions",
      words: [["Clear the fraction", "Multiply both sides by the denominator to undo division by a fraction bar."], ["Invisible brackets", "A fraction bar groups the whole top expression, so multiply by the denominator first."], ["Reciprocal", "The flipped fraction that undoes a fractional coefficient in one multiplication step."], ["Lowest common multiple", "The smallest shared multiple of the denominators, used to clear multiple fractions together."], ["Multiply every term", "When multiplying to clear a denominator, every term on both sides must be multiplied."]],
      qs: [
        { q: "What is the best first step to clear different denominators in an equation like x/2 + x/3 = 10?", o: ["Multiply only the fraction terms and leave whole numbers unchanged", "Multiply every term on both sides by the lowest common multiple of the denominators", "Add the denominators together and multiply both sides by their sum", "Divide every term by the largest denominator"], a: 1, e: "Multiplying every term on both sides by the LCM of the denominators (here 6) clears all fractions while keeping the equation balanced." },
        { q: "Solve x/4 + 3 = 7.", o: ["x = 1", "x = 25", "x = 40", "x = 16"], a: 3, e: "Subtract 3 from both sides to get x/4 = 4, then multiply by 4 to get x = 16 (or multiply every term by 4: x + 12 = 28)." }
      ]
    },
    forming: {
      title: "Forming equations from words",
      words: [["Consecutive integers", "Whole numbers in a row: n, n plus one, and n plus two."], ["Consecutive evens or odds", "Even or odd numbers in a row: n, n plus two, n plus four."], ["Four-step routine", "Define the letter with units, express the rest, form an equation, solve and answer."], ["Angle sum facts", "Straight line and triangle total 180 degrees; point and quadrilateral total 360 degrees."], ["Stepping stone", "Finding x is often midway; always answer the actual question asked, with units."]],
      qs: [
        { q: "How should you write three consecutive odd numbers starting from n?", o: ["n, n + 2, n + 4", "n, n + 1, n + 2", "n, 2n, 3n", "n, n + 1, n + 3"], a: 0, e: "Consecutive odd (or even) numbers increase by 2 each time, so they are n, n + 2, and n + 4." },
        { q: "Two angles on a straight line are (2x + 15)° and (3x − 10)°. Find the size of the smaller angle.", o: ["35°", "85°", "95°", "157°"], a: 1, e: "Angles on a straight line add to 180°: 5x + 5 = 180 gives x = 35, so the angles are 85° and 95°, and the smaller is 85°." }
      ]
    },
    inequalities: {
      title: "Inequalities, number lines & flip",
      words: [["Small end, small number", "The pointed end of an inequality symbol always points toward the smaller number."], ["Open circle", "An unfilled circle on a number line showing a strict endpoint is excluded."], ["Closed circle", "A filled circle on a number line showing the endpoint itself is included."], ["Integers", "Whole numbers, including positive numbers, negative numbers, and zero."], ["Context rounding", "Round down for budgets you can afford, and round up for vehicles needed."], ["Negative flip rule", "Multiplying or dividing an inequality by a negative number reverses the inequality sign."]],
      qs: [
        { q: "On a number line, which inequality symbols use a closed (filled) circle ●?", o: ["Only < and >", "Only > and ≥", "Only ≤ and ≥", "All four symbols <, >, ≤ and ≥"], a: 2, e: "A line underneath fills the circle in: ≤ and ≥ include the endpoint (closed circle ●), whereas < and > exclude it (open circle ○)." },
        { q: "Solve the inequality 14 − 3x ≥ 2.", o: ["x ≥ 4", "x = 4", "x ≤ −4", "x ≤ 4"], a: 3, e: "Subtract 14 to get −3x ≥ −12, then divide by −3 and flip the sign to get x ≤ 4 (or add 3x first: 12 ≥ 3x, so x ≤ 4)." }
      ]
    },
    simultaneous: {
      title: "Simultaneous equations (stretch)",
      words: [["Simultaneous equations", "Two equations that must both be true at the same time."], ["Solution pair", "A pair of values, one for each unknown, that satisfies both equations."], ["Elimination", "Adding or subtracting two equations so that one unknown letter cancels out."], ["Same Signs Subtract", "Subtract when matching terms share a sign; add when they have opposite signs."], ["Matching coefficients", "Multiply an equation first so one letter has the same coefficient in both."], ["Crossing point", "On a graph, the solution is the point where the two straight lines cross."]],
      qs: [
        { q: "In elimination, what does the memory aid SSS tell you to do when matching terms have the same sign?", o: ["Same Signs Subtract — subtract one equation from the other", "Same Signs Sum — add the two equations together", "Same Signs Swap — swap x and y in the second equation", "Same Signs Scale — multiply both equations by the same number"], a: 0, e: "SSS stands for Same Signs Subtract: subtract when matching terms have the same sign, and add when they have opposite signs." },
        { q: "Solve the simultaneous equations 3x + 2y = 17 and 5x − 2y = 7.", o: ["x = 5, y = 1", "x = 4, y = 3", "x = 3, y = 4", "x = 3, y = −4"], a: 2, e: "The y-terms have opposite signs (+2y and −2y), so add the equations: 8x = 24 gives x = 3; then 9 + 2y = 17 gives y = 4." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
