/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Decimal point", "Dot separating whole numbers from decimal digits; moving it changes a number's size."], ["Place value", "Value of each digit by column, extending past units to tenths, hundredths, and thousandths."]],
      qs: [
        { q: "Why does the position of the decimal point matter even when all the digits are exact?", o: ["It only matters when writing prices with dollar signs", "It sets each digit's place value and therefore the size of the number", "It tells you how many times to multiply the digits together", "It reverses the order of the digits from left to right"], a: 1, e: "The decimal point separates whole units from decimal columns, so moving it changes every digit's place value and the number's size." },
        { q: "A faulty till drops the decimal point from a $4.75 snack and charges $475 instead. How has the bill changed?", o: ["It is 10 times bigger", "It is 100 times smaller", "It is 100 times bigger", "It is 1000 times bigger"], a: 2, e: "Removing the decimal point from 4.75 shifts every digit two places left, making 475 exactly 100 times bigger." }
      ]
    },
    multdiv: {
      title: "Multiplying & dividing decimals",
      words: [["Decimal place", "A digit after the decimal point; when multiplying, count all places together."], ["Integer method", "Multiply whole numbers, count decimal places to place the point, then drop trailing zeros."], ["Area model", "Splits decimal multiplication into parts, showing tenths times tenths always give hundredths."], ["Divisor", "The number you divide by, which is scaled to a whole number first."], ["Scaling a division", "Multiply both numbers by the same power of ten to keep the answer identical."], ["Short division", "Align the answer's decimal point straight above, adding trailing zeros if remainders continue."]],
      qs: [
        { q: "When dividing by a decimal, why do you scale BOTH numbers by the same power of 10 until the divisor is whole?", o: ["It creates an equivalent fraction, so the answer stays identical", "It makes the answer 10 times bigger so it is easier to read", "You only need to remove the decimal point from the bigger number", "It guarantees the answer will always be a whole number"], a: 0, e: "Multiplying both numbers by the same power of 10 forms an equivalent fraction, keeping the quotient identical." },
        { q: "Use the integer method to work out 0.5 × 0.04.", o: ["0.2", "0.002", "2", "0.02"], a: 3, e: "5 × 4 = 20 with 1 + 2 = 3 decimal places gives 0.020 = 0.02; place the point before dropping trailing zeros." }
      ]
    },
    rounding: {
      title: "Decimal places & significant figures",
      words: [["Decider digit", "Digit after the cut; five or more rounds up, four or less leaves it."], ["Double rounding", "Wrongly rounding in stages instead of checking only the single decider digit once."], ["Significant figures", "Digits counted from the first non-zero digit on the left, showing size."], ["Placeholder zeros", "Zeros that hold place value to keep a number's size, not counted as significant."], ["Trapped zeros", "Zeros sitting between non-zero digits, which always count as significant figures."], ["Rolling over nines", "Rounding up a nine turns it to zero and carries one; keep trailing zeros."]],
      qs: [
        { q: "Which statement about significant figures (s.f.) is TRUE?", o: ["Leading zeros in 0.00456 count as the first significant figures", "Counting starts at the first non-zero digit from the left, and trapped zeros count", "Zeros are never counted as significant figures", "Rounding 54 718 to 2 s.f. gives 55 because you drop the remaining digits"], a: 1, e: "Significant figures start at the first non-zero digit from the left; trapped zeros count, while leading zeros do not." },
        { q: "What is 4.9963 rounded to 2 decimal places?", o: ["5.00", "5", "4.99", "5.0"], a: 0, e: "Cut after 2 d.p. (4.99 | 63): decider 6 rolls the 9s over to 5.00, and both zeros must stay for 2 d.p." }
      ]
    },
    estimate: {
      title: "Estimation & catching slips",
      words: [["Estimate", "A quick approximate answer made by rounding every number to one significant figure first."], ["Approximately equal", "Spoken meaning of the wavy equals symbol used when writing an estimated answer."], ["Dividing by decimal shortcuts", "Dividing by zero point five doubles; dividing by zero point two multiplies by five."], ["Overestimate", "An estimate bigger than the exact value, from rounding factors up or divisors down."], ["Underestimate", "An estimate smaller than the exact value, from rounding factors down or divisors up."], ["Friendly numbers", "Nearby numbers chosen to divide cleanly in your head for quick mental estimates."]],
      qs: [
        { q: "In a division a ÷ b (with positive numbers), what happens to your estimate if you keep a exact and round the divisor b UP?", o: ["It gives an overestimate because b got bigger", "The estimate stays exact because a did not change", "It gives an underestimate because dividing by a bigger number makes the answer smaller", "It always makes the answer 10 times too small"], a: 2, e: "Rounding the divisor b up means dividing by a larger number, which makes the estimate smaller than the true value." },
        { q: "Estimate (3.87 × 51.2) ÷ 0.48 by rounding every number to 1 significant figure.", o: ["100", "400", "40", "1000"], a: 1, e: "Rounding to 1 s.f. gives (4 × 50) ÷ 0.5 = 200 ÷ 0.5 = 400, because dividing by 0.5 doubles." }
      ]
    },
    recurring: {
      title: "Terminating & recurring decimals",
      words: [["Terminating decimal", "A decimal that stops after a finite number of digits."], ["Recurring decimal", "A decimal where one digit or a block of digits repeats forever."], ["Dot notation", "A dot marks one repeating digit; first and last dots mark a repeating block."], ["Terminating fraction test", "After simplifying, denominator prime factors must be only twos or fives to terminate."], ["Terminating decimal to fraction", "Write the digits over ten, a hundred, or a thousand, then simplify fully."], ["Recurring decimal to fraction", "Multiply by a power of ten for the block, then subtract to cancel."]],
      qs: [
        { q: "When does a fraction convert to a terminating decimal?", o: ["Whenever the numerator is smaller than the denominator", "Whenever the denominator is an even number", "Only when the denominator is already 10, 100, or 1000", "When, in simplest form, the denominator has no prime factors other than 2 and 5"], a: 3, e: "After simplifying, only denominators built purely from prime factors 2 and 5 can scale to powers of 10 and terminate." },
        { q: "Which of these fractions gives a terminating decimal?", o: ["5/6", "6/15", "4/11", "5/12"], a: 1, e: "Simplify first: 6/15 = 2/5 = 0.4 terminates, whereas 5/6, 4/11, and 5/12 still have prime factors 3 or 11." }
      ]
    },
    shortcuts: {
      title: "Ordering & clever calculation",
      words: [["Padding zeros", "Adding trailing zeros to match decimal lengths before comparing digits from left to right."], ["Ordering negative decimals", "Further left on a number line is smaller; bigger size makes a smaller negative."], ["Commutative law", "Order can swap when adding or multiplying without changing the answer."], ["Associative law", "Grouping can change when adding or multiplying, letting you pair friendly numbers making one."], ["Distributive law", "Multiply each part inside brackets, or pull out a shared factor in reverse."], ["Round and compensate", "Round a number to an easy value, calculate, then adjust back by the difference."]],
      qs: [
        { q: "When ordering negative decimals on a number line, which rule is correct?", o: ["The negative decimal with the bigger size is further left, so it is smaller", "The negative decimal with more digits is always bigger", "Negative decimals stay in the same order as their positive sizes", "The negative decimal closer to zero is always the smallest"], a: 0, e: "Further left on the number line means smaller, so a larger magnitude makes a smaller negative (for example −0.4 < −0.35)." },
        { q: "Use the distributive law (writing 9.9 as 10 − 0.1) to work out 5.8 × 9.9.", o: ["57.9", "52.2", "57.42", "58.58"], a: 2, e: "5.8 × 9.9 = 5.8 × 10 − 5.8 × 0.1 = 58 − 0.58 = 57.42." }
      ]
    },
    bounds: {
      title: "Error intervals (stretch)",
      words: [["Error interval", "Range of possible original values for a rounded or truncated measurement, written using inequalities."], ["Lower bound", "Smallest possible original value; included using less than or equal to, filled circle."], ["Upper bound", "Top cut-off where values round up; excluded using strictly less than, open circle."], ["Half a unit rule", "Rounded bounds lie half a rounding unit below and above the given value."], ["Truncation", "Chopping digits off without rounding; its interval runs a full unit above the value."]],
      qs: [
        { q: "In an error interval such as 1.55 ≤ h < 1.65 for 1.6 m (1 d.p.), why does the upper bound use < instead of ≤?", o: ["Because 1.65 is halfway and would round up to 1.7, not 1.6", "Because 1.55 rounds down to 1.5 instead of 1.6", "Because measurements can never end in the digit 5", "Because the upper bound is always one whole unit above the rounded value"], a: 0, e: "Halfway values round up, so 1.65 rounds to 1.7 and is excluded with a strict < (open circle)." },
        { q: "A pencil is 14.3 cm long, correct to 1 decimal place. What is the error interval for its length, x cm?", o: ["14.25 ≤ x ≤ 14.35", "14.2 ≤ x < 14.4", "14.3 ≤ x < 14.4", "14.25 ≤ x < 14.35"], a: 3, e: "For 1 d.p., half a unit is 0.05, giving lower bound 14.3 − 0.05 = 14.25 (≤) and upper bound 14.3 + 0.05 = 14.35 (<)." }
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
