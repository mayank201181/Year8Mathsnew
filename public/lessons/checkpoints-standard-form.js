/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["exponent (E)", "On a calculator, E stands for exponent, meaning the power of 10."], ["the add-a-zero trap", "Putting a zero at the end of a decimal leaves its value unchanged."], ["negative power of 10", "A small positive number, not negative; 10 to the minus 2 equals 0.01."]],
      qs: [
        { q: "On Cal's calculator screen showing 2.4E-08, what does the letter E stand for?", o: ["Error, meaning the answer cannot be calculated", "Exponent, meaning the power of 10", "Estimated, meaning the decimal was rounded", "Exact, meaning no zeros were removed"], a: 1, e: "Cal explains that E stands for exponent — the power of 10 — shown when an answer has too many zeros." },
        { q: "Maya tries to work out 4.8 × 10 by 'adding a zero' and writes 4.80. What value is 4.80 actually equal to?", o: ["48", "480", "4.8", "0.48"], a: 2, e: "Adding a zero at the end of a decimal does not change its value, so 4.80 is still 4.8 (whereas 4.8 × 10 is 48)." }
      ]
    },
    shift: {
      title: "Multiplying & dividing by 10, 100, 0.1 and 0.01",
      words: [["place value", "Each column is worth 10 times the column immediately to its right."], ["digits move, point stays put", "When you multiply or divide by 10 or 100, the digits shift across the columns and the point stays put."], ["place-holder zeros", "Zeros inserted into empty columns between the moved digits and the decimal point."], ["multiplying by 0.1 or 0.01", "Times 0.1 equals divided by 10; times 0.01 equals divided by 100."], ["dividing by 0.1 or 0.01", "Divided by 0.1 equals times 10; divided by 0.01 equals times 100."], ["estimate first", "Decide whether the answer should be bigger or smaller before shifting digits."]],
      qs: [
        { q: "Which calculation gives the exact same result as dividing a number by 0.01?", o: ["Multiplying it by 100", "Dividing it by 100", "Multiplying it by 10", "Dividing it by 10"], a: 0, e: "Since 0.01 is one hundredth, 100 hundredths fit in every whole, so ÷ 0.01 is the same as × 100." },
        { q: "Work out 4.8 × 0.01.", o: ["480", "48", "0.48", "0.048"], a: 3, e: "Multiplying by 0.01 is the same as dividing by 100, moving the digits of 4.8 two places right to give 0.048." }
      ]
    },
    powers: {
      title: "Positive & negative powers of 10",
      words: [["base and index", "10 is the base; the index, also called power or exponent, counts repeated tens."], ["zero power of 10", "10 to the power of 0 equals 1, never zero."], ["negative power rule", "10 to the power minus n equals 1 divided by 10 to the n."], ["place-value powers", "Every column is a power of 10, from thousands through ones to thousandths."], ["multiplying powers of 10", "Keep the base 10 and add the indices together."], ["dividing powers of 10", "Keep the base 10 and subtract the second index from the first."]],
      qs: [
        { q: "What is the value of 10⁰?", o: ["0", "10", "1", "0.1"], a: 2, e: "Dividing by 10 each step down from 10¹ = 10 gives 10⁰ = 1, matching 10³ ÷ 10³ = 10⁰ = 1." },
        { q: "Work out 10⁴ × 10⁻³ ÷ 10³ and give your answer as a decimal.", o: ["−100", "0.01", "0.1", "100"], a: 1, e: "Add then subtract the indices: 4 + (−3) − 3 = −2, and 10⁻² = 1/100 = 0.01 (positive, not −100)." }
      ]
    },
    large: {
      title: "Standard form for large numbers",
      words: [["standard form", "A times 10 to the n, with A at least 1 and under 10."], ["scientific notation", "Another name for standard form, used to write very large or tiny numbers."], ["integer", "A whole number, which the power n in standard form must always be."], ["counting places, not zeros", "For large whole numbers, n counts all digits after the first, not just zeros."], ["converting back to ordinary", "Slide the digits of A left n places and fill gaps with zeros."], ["repairing standard form", "Move factors of 10 between A and the power so A fits standard form."]],
      qs: [
        { q: "Which of these numbers is correctly written in standard form?", o: ["34 × 10²", "0.34 × 10⁴", "10 × 10⁵", "3.4 × 10³"], a: 3, e: "Standard form A × 10ⁿ requires 1 ≤ A < 10 and an integer power n, which only 3.4 × 10³ satisfies." },
        { q: "Write 68 000 in standard form.", o: ["6.8 × 10⁴", "6.8 × 10³", "6.8 × 10⁵", "68 × 10³"], a: 0, e: "Put the point after the first digit to get A = 6.8, then count all 4 digits after the 6 (not just the 3 zeros) for 6.8 × 10⁴." }
      ]
    },
    small: {
      title: "Standard form for small numbers",
      words: [["negative power in standard form", "Numbers between 0 and 1 always have a negative power of 10."], ["first non-zero digit", "Put the decimal point right after the first non-zero digit to find A."], ["leading zeros shortcut", "Count zeros before the first non-zero digit, including the zero before the point."], ["sign of the power", "Controls size: positive for 10 or more, negative for numbers between 0 and 1."], ["sign of A", "Controls whether the number itself is positive or negative, not whether it is tiny."], ["repairing small A", "Rewrite A in standard form first, then add the powers of 10 together."]],
      qs: [
        { q: "In standard form A × 10ⁿ, what are the two jobs of the power's sign and A's sign?", o: ["The power's sign shows positive or negative; A's sign shows big or tiny", "The power's sign shows big or tiny; A's sign shows positive or negative", "Both signs show whether the number is positive or negative", "Both signs show whether the number is big or tiny"], a: 1, e: "The power's sign tells you big or tiny, while A's sign tells you positive or negative (e.g. 3 × 10⁻² = 0.03 and −3 × 10⁻² = −0.03)." },
        { q: "Write 0.000 63 in standard form.", o: ["6.3 × 10⁻³", "6.3 × 10⁴", "6.3 × 10⁻⁴", "6.3 × 10⁻⁵"], a: 2, e: "Put the point after the first non-zero digit for A = 6.3; it moves 4 places right (matching 4 leading zeros), giving 6.3 × 10⁻⁴." }
      ]
    },
    compare: {
      title: "Comparing, ordering & calculators",
      words: [["HDB rule (floor then flat)", "For positive numbers, compare powers first and only compare A to break ties."], ["repair before comparing", "Convert any impostor into true standard form before comparing its power of 10."], ["ordering standard form", "Sort by power of 10 first, then sort matching powers by A."], ["comparing negative powers", "The negative power closer to zero is bigger, so minus 3 beats minus 5."], ["calculator E display", "E means times 10 to the power of; write proper standard form on exams."]],
      qs: [
        { q: "A calculator screen displays 5.7E-06. How should you write this answer in standard form on an exam?", o: ["5.7E-06", "5.7⁻⁶", "5.7 × 10⁶", "5.7 × 10⁻⁶"], a: 3, e: "E-06 means × 10⁻⁶ (never 5.7⁻⁶), and exam answers must always be written in full as 5.7 × 10⁻⁶." },
        { q: "Which of these four numbers is the largest?", o: ["1.4 × 10⁻³", "8.9 × 10⁻⁴", "9.5 × 10⁻⁵", "7.2 × 10⁻⁶"], a: 0, e: "Compare powers first: −3 is closer to zero than −4, −5 or −6, so 1.4 × 10⁻³ (0.0014) is largest." }
      ]
    },
    calc: {
      title: "Stretch: Calculating in standard form",
      words: [["multiplying in standard form", "Multiply the A parts, add the powers of 10, then re-normalise."], ["dividing in standard form", "Divide the A parts, subtract the powers of 10, then re-normalise."], ["re-normalise", "Adjust A back to at least 1 and under 10, balancing the power."], ["adding or subtracting standard form", "Never add powers; convert to ordinary numbers or match powers first."], ["standard form calculator key", "Use the times 10 to the x, EXP or EE key for standard form."]],
      qs: [
        { q: "When adding two numbers in standard form, such as 2 × 10³ + 3 × 10³, what is the correct method?", o: ["Add the A parts and add the powers of 10", "Multiply the A parts and keep the power of 10 the same", "Convert to ordinary numbers or match the powers first, and never add the powers", "Add the A parts and subtract the powers of 10"], a: 2, e: "Never add powers when adding in standard form — convert to ordinary numbers or match powers first (2 × 10³ + 3 × 10³ = 5 × 10³)." },
        { q: "Work out (4 × 10⁵) × (7 × 10²) and give your answer in standard form.", o: ["28 × 10⁷", "2.8 × 10⁸", "2.8 × 10⁶", "2.8 × 10¹¹"], a: 1, e: "Multiply A parts (4 × 7 = 28) and add powers (5 + 2 = 7) to get 28 × 10⁷, then re-normalise to 2.8 × 10⁸." }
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
