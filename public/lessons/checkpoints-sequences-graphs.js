/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Position-to-term rule", "A formula letting you jump straight to any term without counting every step."], ["Function machine", "A chain of steps that turns an input number into an output."], ["Reversing a machine", "Undo the last step first, like taking shoes off before socks."]],
      qs: [
        { q: "When running a function machine backwards to find the input, which step must you undo first?", o: ["The first step of the machine", "The step with the biggest number", "The last step of the machine", "Both steps at the same time"], a: 2, e: "Think shoes off before socks: always undo the last step first (for example, undo − 3 before × 4)." },
        { q: "A function machine does × 4, then − 3, and gives an output of 29. What was the input?", o: ["6.5", "8", "10.25", "113"], a: 1, e: "Undo the last step first: 29 + 3 = 32, then undo × 4: 32 ÷ 4 = 8 (check: 8 × 4 − 3 = 29)." }
      ]
    },
    patterns: {
      title: "Term-to-term rules & patterns",
      words: [["Sequence", "An ordered list of numbers called terms that follows a rule."], ["Term-to-term rule", "How to get from one term to the next; needs a first term too."], ["Inverse operation", "The undoing step used to work backwards through a sequence."], ["Pattern sequence", "A picture sequence where you count what is newly added each step."], ["Pattern n rule", "Pattern n equals first term plus n minus 1 steps of the gap."]],
      qs: [
        { q: "What two pieces of information are needed to describe a sequence completely using a term-to-term rule?", o: ["The first term and the term-to-term rule", "Only the term-to-term rule", "Only the first three terms", "Only the gap between the first two terms"], a: 0, e: "You need both the first term to know where to start and the term-to-term rule to generate the rest." },
        { q: "A row of matchstick pentagons uses 5 matches for 1 pentagon, 9 for 2, and 13 for 3 (each new pentagon shares 1 side). How many matches are needed for 12 pentagons?", o: ["48", "49", "53", "60"], a: 1, e: "Pattern 12 is 11 steps after pattern 1, so it needs 5 + 11 × 4 = 49 matches." }
      ]
    },
    nthterm: {
      title: "Using & finding the nth term",
      words: [["nth-term rule", "A position-to-term formula where you substitute position n to get any term directly."], ["Coefficient of n", "The number multiplying n, which equals the constant gap between consecutive terms."], ["Zero term", "The value one step before the first term, found by first term minus difference."], ["Linear nth term", "Difference times n plus the zero term, forming a straight line when plotted."], ["Step back, then build", "Step back one gap for the zero term, then build the linear formula."]],
      qs: [
        { q: "In a linear nth-term rule of the form dn + c, what does the coefficient d tell you about the sequence?", o: ["The first term of the sequence", "The zero term one step before the start", "The common difference from one term to the next", "The total number of terms in the sequence"], a: 2, e: "The coefficient of n is the common difference d, which is the constant step from one term to the next." },
        { q: "What is the nth term of the decreasing sequence 26, 21, 16, 11, …?", o: ["5n + 21", "26 − 5n", "21 − 5n", "31 − 5n"], a: 3, e: "The difference is −5 and stepping back gives zero term 26 + 5 = 31, so the nth term is 31 − 5n." }
      ]
    },
    checkterm: {
      title: "Is it in the sequence?",
      words: [["Testing a term", "Set the nth term equal to the number and solve for position n."], ["Positive whole number", "A valid position n must be a whole number greater than zero."], ["Remainder shortcut", "Checking the remainder after dividing by the step quickly rules out impossible numbers."], ["First term threshold", "Solve for n, round up to the next whole number, then check its neighbour."], ["Position versus term", "Position n tells where a term sits; the term is the actual number value."]],
      qs: [
        { q: "When you solve nth term = k for n, what must n be for k to be a term in the sequence?", o: ["Any positive number, including decimals", "A positive whole number (1, 2, 3, …)", "Any whole number, including 0 and negatives", "A multiple of the common difference"], a: 1, e: "Positions start at 1st, 2nd, 3rd, so n must be a positive whole number (never 0, negative, or a decimal)." },
        { q: "What is the first term of the sequence 6n − 5 that is greater than 100?", o: ["18", "97", "103", "109"], a: 2, e: "Solving 6n − 5 = 100 gives n = 17.5, so round up to n = 18; the 18th term is 6 × 18 − 5 = 103." }
      ]
    },
    families: {
      title: "Arithmetic, geometric & special",
      words: [["Arithmetic sequence", "Adds or subtracts the same common difference at every step."], ["Geometric sequence", "Multiplies by the same common ratio, found by term divided by previous term."], ["Fibonacci-type sequence", "Makes each new term by adding the two terms directly before it."], ["Square and cube numbers", "Squares are n squared and cubes are n cubed for positive whole n."], ["Triangular numbers", "Dot staircases 1, 3, 6, 10, 15: multiply n by the next number, (n + 1), then halve."], ["Powers of 2", "Doubling sequence with nth term 2 to the power of n."]],
      qs: [
        { q: "How do you find the common ratio of a geometric sequence?", o: ["Subtract the previous term from a term", "Add the two previous terms together", "Multiply a term by its position n", "Divide a term by the previous term"], a: 3, e: "A geometric sequence multiplies by the same common ratio each time, found by dividing any term by the previous term." },
        { q: "How many tins are in a 12-row triangular stack (1 tin on row 1, 2 on row 2, up to 12 on row 12)?", o: ["66", "78", "144", "156"], a: 1, e: "The 12th triangular number is 12 × 13 ÷ 2 = 78 tins (half of a 12 × 13 rectangle)." }
      ]
    },
    machines: {
      title: "Functions & function machines",
      words: [["Function", "A rule that turns each input into exactly one output."], ["Order matters", "Swapping machine steps usually changes the rule, so do them in the order given."], ["Shoes off before socks", "Reverse a function machine by undoing the last step first using its inverse."], ["Undoing a fraction multiplier", "Undo multiplying by a over b by multiplying by b over a."], ["Function notation", "f of x names the output when x is put into function f."], ["Inverse function", "f inverse of x runs function f backwards to recover the input."]],
      qs: [
        { q: "Why is 'square the input' a function, while its reverse ('give a number whose square is the input') is NOT a function?", o: ["Squaring gives every input one output, while reversing splits 9 into 3 and −3", "A function is not allowed to produce the same output from two different inputs", "A function cannot accept negative numbers like −3 as inputs", "Squaring only works for whole-number inputs and outputs"], a: 0, e: "A function allows two inputs (3 and −3) to share one output (9), but one input (9) cannot split into two outputs." },
        { q: "A function machine does × 2/3, then − 4. If the output is 8, what was the input?", o: ["6", "8", "16", "18"], a: 3, e: "Undo − 4 first (8 + 4 = 12), then undo × 2/3 by multiplying by 3/2: 12 × 3/2 = 18." }
      ]
    },
    quadratic: {
      title: "Quadratic sequences (stretch)",
      words: [["First differences", "The gaps between consecutive terms in a sequence."], ["Second differences", "The gaps between consecutive first differences; constant for any quadratic sequence."], ["Quadratic sequence", "A sequence with constant second differences and highest power n squared."], ["Halve the second", "The coefficient of n squared equals half the constant second difference."], ["Subtract the square part", "Subtract the n squared term from the sequence to find what remains."]],
      qs: [
        { q: "How do you find the coefficient of n² in a quadratic sequence from its constant second difference?", o: ["Take half of the second difference", "Use the second difference unchanged", "Double the second difference", "Square the second difference"], a: 0, e: "Remember 'halve the second': the coefficient of n² is always half the constant second difference." },
        { q: "What is the nth term of the quadratic sequence 7, 13, 23, 37, 55, …?", o: ["n² + 6", "4n² + 3", "2n² + 5", "2n² + 7"], a: 2, e: "First differences are 6, 10, 14, 18 and second differences are 4, so start with 2n² (2, 8, 18, 32, 50); each term is 5 more, giving 2n² + 5." }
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
