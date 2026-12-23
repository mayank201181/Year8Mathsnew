/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Gap across zero", "The distance between positive and negative values combines both distances from zero."], ["Calculator BIDMAS", "Scientific calculators follow BIDMAS on what you type, not what you mean."], ["Brackets with negatives", "Without brackets, squaring acts only on the number, leaving the minus sign outside."], ["Deriving from patterns", "Finding rules for integers, powers, and roots from patterns instead of memorising."]],
      qs: [
        { q: "Why did Cal's calculator return −9 when −3² was typed without brackets?", o: ["It rounded the negative answer down to the nearest whole number", "It followed BIDMAS and squared only the 3 before applying the minus sign", "Scientific calculators always give a negative answer when squaring odd numbers", "It multiplied 3 by 2 first and then subtracted 3"], a: 1, e: "Without brackets, BIDMAS squares only the 3 to get 9, then applies the minus sign to give −9." },
        { q: "Outside it is 28 °C and inside a freezer it is −14 °C. What is the temperature gap between them?", o: ["14 °C", "32 °C", "42 °C", "−42 °C"], a: 2, e: "From −14 °C up to 0 °C is 14 degrees, plus 28 degrees up to 28 °C gives a 42 °C gap." }
      ]
    },
    negatives: {
      title: "Adding & subtracting negatives",
      words: [["Integer", "A whole number that is positive, negative, or zero."], ["Directed number", "A number with a sign showing direction, like above or below zero."], ["Subtracting a negative", "Same effect as adding: a minus negative b equals a plus b."], ["Adding a negative", "Moves left on the number line: a plus negative b equals a minus b."], ["Change", "Final value minus starting value; it can be positive or negative."], ["Difference", "Higher value minus lower value, so it is never negative."]],
      qs: [
        { q: "How is a temperature 'change' calculated, compared with a 'difference' between two temperatures?", o: ["Change is final minus start; difference is higher minus lower", "Change is higher minus lower; difference is final minus start", "Change is start minus final; difference is start plus final", "Change is always positive; difference can be positive or negative"], a: 0, e: "A change is always final minus start (which can be negative), while a difference is higher minus lower (never negative)." },
        { q: "Work out −7 − (−12) + (−3).", o: ["−22", "−16", "8", "2"], a: 3, e: "Subtracting −12 adds 12 (−7 + 12 = 5), and adding −3 subtracts 3 (5 − 3 = 2)." }
      ]
    },
    multdiv: {
      title: "Multiplying & dividing negatives",
      words: [["Same signs rule", "For multiplying and dividing, two same signs always give a positive answer."], ["Different signs rule", "For multiplying and dividing, different signs always give a negative answer."], ["Counting negatives", "When multiplying non-zero factors, even negatives give positive and odd negatives give negative."], ["Left to right rule", "Multiplication and division are equal partners, so work them strictly from left to right."], ["Estimate first", "Round numbers to one significant figure first to catch sign and size slips."]],
      qs: [
        { q: "Minus warns that 'two negatives make a positive' ONLY applies to which operations?", o: ["Addition and subtraction only", "Multiplication and division only", "Addition and multiplication only", "All four operations: +, −, × and ÷"], a: 1, e: "Same signs give a positive only for × and ÷; adding two negatives like −4 + (−6) gives −10." },
        { q: "Work out (−56) ÷ (−7) × (−2).", o: ["−16", "16", "−4", "4"], a: 0, e: "Work left to right: (−56) ÷ (−7) = 8 (same signs), then 8 × (−2) = −16 (different signs)." }
      ]
    },
    bidmas: {
      title: "Order of operations (BIDMAS)",
      words: [["BIDMAS", "Brackets, Indices, equal Division and Multiplication, then equal Addition and Subtraction left to right."], ["Indices tier", "Includes both powers and roots, calculated straight after brackets."], ["Equal partners", "Division and multiplication share rank, and addition and subtraction share rank, left to right."], ["Hidden brackets", "A fraction bar groups top and bottom; a root sign groups everything underneath."], ["Power attachment", "A power acts only on what it touches, so brackets change negative squares."]],
      qs: [
        { q: "In BIDMAS, which two symbols act as 'hidden brackets' that group parts of an expression?", o: ["A plus sign and a minus sign", "A multiplication sign and a division sign", "A fraction bar and a root sign", "An equals sign and a decimal point"], a: 2, e: "A fraction bar groups the whole top and bottom, and a root sign groups everything underneath it." },
        { q: "Work out 22 − 3 × (4 − 6)².", o: ["34", "76", "16", "10"], a: 3, e: "Brackets: 4 − 6 = −2; indices: (−2)² = 4; multiply: 3 × 4 = 12; subtract: 22 − 12 = 10." }
      ]
    },
    roots: {
      title: "Squares, cubes & roots",
      words: [["Two square roots", "Every positive number has one positive and one negative square root."], ["Radical symbol", "The square root sign on its own means the positive square root only."], ["Squares of real numbers", "Never negative, because squaring any real number gives zero or a positive result."], ["Cube root", "Every number has one cube root, and cubing keeps the original sign."], ["Estimating a square root", "Trap the number between two consecutive square numbers, then refine by squaring decimals."]],
      qs: [
        { q: "Why does −64 have a real cube root, whereas −49 has no real square root?", o: ["Because 64 is even while 49 is odd", "Because three negatives multiply to a negative, whereas squaring any real number is never negative", "Because cube roots are always smaller than square roots", "Because 64 is larger than 49"], a: 1, e: "Three negative factors multiply to a negative, so (−4)³ = −64, whereas squaring any real number is never negative." },
        { q: "Without a calculator, between which two consecutive whole numbers does √115 lie?", o: ["9 and 10", "11 and 12", "10 and 11", "57 and 58"], a: 2, e: "10² = 100 and 11² = 121, so 100 < 115 < 121, which traps √115 between 10 and 11." }
      ]
    },
    indices: {
      title: "Powers & index laws",
      words: [["Base and index", "The base is the repeated factor; the index counts how many of those factors are multiplied together."], ["Multiplying powers", "With the same base, keep the base unchanged and add the indices."], ["Dividing powers", "With the same base, keep the base unchanged and subtract the indices."], ["Power of a power", "Keep the base unchanged and multiply the two indices together."], ["Zero index", "Any non-zero base to the power zero equals one."], ["Coefficients with powers", "Handle the front numbers separately, and apply index laws to the matching letters."]],
      qs: [
        { q: "Why does 5⁰ equal 1 rather than 0?", o: ["Because multiplying 5 by 0 gives 1", "Because 5⁰ is shorthand for 5 × 1", "Because any base to the power 0 is defined as the base divided by 5", "Because 5³ ÷ 5³ equals both 1 and 5³⁻³ = 5⁰"], a: 3, e: "Anything divided by itself is 1, and the division law gives 5³ ÷ 5³ = 5³⁻³ = 5⁰, so 5⁰ = 1." },
        { q: "Simplify (3x²)³ ÷ 9x⁴.", o: ["3x²", "x²", "3x", "3x¹⁰"], a: 0, e: "Raise both parts inside the bracket: 3³ = 27 and (x²)³ = x⁶, then 27x⁶ ÷ 9x⁴ = 3x²." }
      ]
    },
    families: {
      title: "Number families & negative indices",
      words: [["Natural numbers", "The positive counting numbers starting from one, sitting inside the integers."], ["Rational numbers", "Any fraction of integers with a non-zero denominator, including terminating and recurring decimals."], ["Irrational numbers", "Real numbers whose decimals go on forever without repeating, like root two and pi."], ["Real numbers", "All rational and irrational numbers combined together."], ["Simplify before classifying", "Work out disguised values like root sixteen before naming the smallest number family."], ["Negative index", "Means reciprocal, not minus: one divided by the base to the positive power."]],
      qs: [
        { q: "Which statement about rational and irrational numbers is TRUE?", o: ["Every terminating or recurring decimal is rational, while irrational decimals never end and never repeat", "All decimals that go on forever are irrational, including recurring decimals like 0.333…", "Every square root is irrational, including √16 and √9", "Irrational numbers sit outside the real numbers"], a: 0, e: "Terminating and recurring decimals can be written as integer fractions (rational), whereas irrational decimals never end or repeat." },
        { q: "Simplify 5² × 5⁻⁵ and write your answer as a fraction.", o: ["−125", "−1/125", "1/125", "1/15"], a: 2, e: "Add the indices to get 5²⁺⁽⁻⁵⁾ = 5⁻³, and a negative index means reciprocal: 1/5³ = 1/125." }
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
