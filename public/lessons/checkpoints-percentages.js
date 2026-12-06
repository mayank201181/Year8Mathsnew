/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Multiplier", "Single number you multiply by to make a percentage change in one step."], ["Successive percentage changes", "Apply each change to the new amount; never add or subtract percentages."], ["The ten per cent trap", "Increasing by 10% then decreasing by 10% leaves 99%, down 1% overall."]],
      qs: [
        { q: "Why can you not combine 25% off and 9% GST into a single 16% discount?", o: ["GST is always calculated before any shop discount is taken off", "Each percentage acts on a different amount, so percentages cannot simply be added or subtracted", "You must add 25% and 9% to get a 34% discount instead", "Multipliers only work for discounts and cannot be used for taxes"], a: 1, e: "The 9% GST is applied to the discounted $60 price rather than the original $80, so you multiply the multipliers instead of subtracting the percentages." },
        { q: "A $200 coat rises in price by 10%, then falls by 10%. What is the final price?", o: ["$200", "$199", "$198", "$202"], a: 2, e: "First $200 × 1.1 = $220, then $220 × 0.9 = $198 — a 1% drop overall, not back to $200." }
      ]
    },
    fdp: {
      title: "Fractions, decimals & percentages",
      words: [["Per cent", "Means per hundred, so any percentage is a fraction out of 100."], ["Percentage to decimal", "Divide the percentage by 100; to go back, multiply the decimal by 100."], ["Fraction to percentage", "Scale the denominator to 100, or divide numerator by denominator then multiply by 100."], ["Percentages over 100%", "100% is one whole, so percentages above 100% represent numbers greater than 1."], ["Percentages under 1%", "Less than one hundredth; for example, 0.5% is 0.005, not one half."], ["Ordering mixed forms", "Convert all numbers to one form, sort them, then write the original forms."]],
      qs: [
        { q: "How do you convert a percentage into a decimal?", o: ["Divide by 100", "Multiply by 100", "Divide by 10", "Multiply by 10"], a: 0, e: "Per cent means out of 100, so dividing a percentage by 100 gives its decimal form (for example, 35% = 0.35)." },
        { q: "Which list puts 0.37, 3/8, 38%, and 9/25 in order from smallest to largest?", o: ["9/25, 3/8, 0.37, 38%", "0.37, 9/25, 3/8, 38%", "3/8, 9/25, 0.37, 38%", "9/25, 0.37, 3/8, 38%"], a: 3, e: "As decimals, 9/25 = 0.36, 0.37 = 0.37, 3/8 = 0.375, and 38% = 0.38, giving 9/25, 0.37, 3/8, 38%." }
      ]
    },
    amounts: {
      title: "Finding & comparing percentages",
      words: [["Percentage of an amount", "Remember 'of' means multiply; change the percentage to a decimal, then multiply."], ["Mental chunks method", "Build percentages from 10% (divide by 10), 5% (half of 10%), and 1%."], ["Percentage swap rule", "x per cent of y equals y per cent of x; swap when easier."], ["One quantity as a percentage", "Percentage equals part divided by whole, times 100, to compare scores fairly."], ["Same units first", "Convert both quantities to matching units before dividing part by whole."]],
      qs: [
        { q: "According to the percentage swap rule, why does 4% of 25 equal 25% of 4?", o: ["Only because 4 and 25 are both factors of 100", "Because adding 4 and 25 gives the same total in either order", "Because x% of y always equals y% of x, since both equal x × y ÷ 100", "Only when the percentage is smaller than the amount"], a: 2, e: "Both equal 4 × 25 ÷ 100 = 1, so x% of y always equals y% of x and you can swap them when easier." },
        { q: "Express 45 minutes as a percentage of 3 hours.", o: ["15%", "25%", "30%", "45%"], a: 1, e: "Convert to the same units first: 3 hours = 180 minutes, and 45 ÷ 180 × 100 = 25%." }
      ]
    },
    multipliers: {
      title: "Multipliers: increase & decrease",
      words: [["Start at 100%", "Add or subtract the percentage from 100%, then divide by 100 for the multiplier."], ["Increase multiplier", "For an r per cent increase, multiply by 1 plus r divided by 100."], ["Decrease multiplier", "For an r per cent decrease, multiply by 1 minus r divided by 100."], ["Reading a multiplier", "A multiplier above 1 means an increase; a multiplier below 1 means a decrease."], ["Small increase trap", "Multiplying by 1.05 adds 5%, whereas multiplying by 1.5 adds 50%."]],
      qs: [
        { q: "What percentage change does multiplying by 0.93 represent?", o: ["A 93% decrease", "A 7% increase", "A 0.7% decrease", "A 7% decrease"], a: 3, e: "0.93 is below 1 and equals 93%, which is 7% less than 100%, so it represents a 7% decrease." },
        { q: "A $450 bicycle is reduced by 4%. Which multiplier calculation gives the new price?", o: ["450 × 0.96 = $432", "450 × 0.6 = $270", "450 × 0.04 = $18", "450 × 1.04 = $468"], a: 0, e: "A 4% decrease keeps 96% (multiplier 0.96), so the new price is 450 × 0.96 = $432." }
      ]
    },
    change: {
      title: "Percentage vs absolute change",
      words: [["Absolute change", "Actual amount a value rises or falls, with units: new minus original."], ["Percentage change", "Percentage change equals change divided by original, times 100; never divide by new."], ["Multiplier shortcut", "Divide new by original to get the multiplier and read off the percentage change."], ["Increases over 100%", "Up 200% means 300% of the start (triple), and up 300% means four times."], ["Percentage points", "The direct difference between two percentages, unlike the relative percentage change between them."]],
      qs: [
        { q: "When calculating a percentage change, which value must you always divide by?", o: ["The new value", "The original value", "The larger of the two values", "The sum of the original and new values"], a: 1, e: "Follow 'New minus Old, over Old': percentage change = change ÷ original × 100." },
        { q: "Membership of a school club rises from 60 students to 75 students. What is the percentage increase?", o: ["15%", "20%", "25%", "125%"], a: 2, e: "The increase is 75 − 60 = 15, and dividing by the original gives 15 ÷ 60 × 100 = 25%." }
      ]
    },
    reverse: {
      title: "Reverse percentages",
      words: [["Reverse percentage", "Finding the original amount when given the value after a percentage change."], ["Reverse percentage formula", "Original equals new amount divided by the multiplier; divide, never add or subtract."], ["Unitary method", "Match the new value to its percentage, find 1% or 10%, then find 100%."], ["Reverse question clues", "Phrases like 'after', 'reduced to', or 'including GST' signal a reverse percentage."], ["Removing 9% GST", "A bill including 9% GST is 109% of the original, so divide by 1.09."]],
      qs: [
        { q: "To undo a percentage change and find the original amount, what should you do to the new amount?", o: ["Add or subtract the same percentage from the new amount", "Multiply it by the multiplier", "Multiply it by 100 and subtract the percentage", "Divide it by the multiplier"], a: 3, e: "Since original × multiplier = new amount, reverse it by dividing: original = new ÷ multiplier." },
        { q: "After a 20% discount, a backpack costs $64. What was its original price?", o: ["$51.20", "$76.80", "$80.00", "$84.00"], a: 2, e: "$64 is 80% of the original price, so divide by 0.8: 64 ÷ 0.8 = $80.00 (not $64 + 20%)." }
      ]
    },
    money: {
      title: "GST, profit & compound interest",
      words: [["GST and discounts", "Singapore's 9% GST multiplies the pre-tax price by 1.09; discounts reduce marked price."], ["Profit or loss percentage", "Profit or loss divided by cost price, times 100; always divide by cost price."], ["Simple interest", "Interest equals P times R times T divided by 100; same interest every year."], ["Compound interest", "Each year's interest joins the total and earns interest itself in later years."], ["Repeated change formula", "Final equals original times multiplier m to the power of n for n changes."], ["Depreciation", "Repeated percentage decrease where an item's value shrinks by the same percentage each year."]],
      qs: [
        { q: "When calculating percentage profit or percentage loss, which price must you always divide by?", o: ["The cost price", "The selling price", "The marked price including GST", "The profit or loss amount"], a: 0, e: "Profit or loss percentage always compares against the cost price: profit (or loss) ÷ cost price × 100." },
        { q: "$4000 is invested at 5% compound interest per year. What is the total value after 2 years?", o: ["$410", "$4200", "$4400", "$4410"], a: 3, e: "Multiply by 1.05 twice: 4000 × 1.05² = $4410 (year 1 gives $4200, and year 2 earns 5% on $4200)." }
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
