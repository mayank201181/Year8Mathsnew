/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Proportion", "Scaling quantities up or down by multiplying every amount by the same number."], ["Multiply, never add", "Adding the same number breaks a ratio; multiplying keeps the comparison unchanged."], ["Find one, then multiply", "Find the value of one part or one unit, then multiply."]],
      qs: [
        { q: "Why did Minus's method of adding 2 to every mango lassi ingredient fail?", o: ["You should add 2 only to the solid ingredients, not the liquids.", "Adding the same number breaks the ratio; recipes scale by multiplying every amount.", "Adding 2 makes the recipe smaller instead of larger.", "You should divide every ingredient by 2 instead of adding 2."], a: 1, e: "Adding 2 doubled the mangoes while barely changing the yoghurt; proportion requires multiplying every amount by the same factor." },
        { q: "A drink recipe for 4 people uses 300 ml of milk and 60 g of sugar. How much milk and sugar are needed for 6 people?", o: ["302 ml of milk and 62 g of sugar", "600 ml of milk and 120 g of sugar", "450 ml of milk and 90 g of sugar", "360 ml of milk and 72 g of sugar"], a: 2, e: "The multiplier is 6 ÷ 4 = 1.5, so multiply both amounts by 1.5: 300 × 1.5 = 450 ml and 60 × 1.5 = 90 g." }
      ]
    },
    basics: {
      title: "Ratio notation, simplifying & 1 : n",
      words: [["Ratio", "Compares same-kind quantities; order matters, and simplified ratios have no units."], ["Equivalent ratios", "Ratios made by multiplying or dividing every part by the same number."], ["Simplest form", "Whole numbers with no common factor except 1; divide every part by the HCF."], ["Tidy-up rules", "Match units first, clear decimals with 10 or 100, and fractions with the LCM."], ["Form 1 to n", "Divide both parts by the first part to compare fairly; decimals are expected."], ["Combining ratios", "Match the shared part using its LCM so two ratios join into one."]],
      qs: [
        { q: "How do you write a ratio in the form 1 : n?", o: ["Divide both parts by the first part; n can be a decimal.", "Divide both parts by the second part; n must be a whole number.", "Subtract the first part from both parts until the first part is 1.", "Divide both parts by their highest common factor so both stay whole numbers."], a: 0, e: "For 1 : n, divide both parts by the first part; decimals like 1 : 4.5 are expected." },
        { q: "Write 40 cm : 1.5 m as a ratio in its simplest form.", o: ["8 : 3", "15 : 4", "40 : 150", "4 : 15"], a: 3, e: "Convert to the same units first: 1.5 m = 150 cm, giving 40 : 150, then divide both parts by the HCF of 10 to get 4 : 15." }
      ]
    },
    sharing: {
      title: "Sharing in a ratio & fractions",
      words: [["Bar model", "Equal boxes for each ratio part so any clue gives one part's value."], ["Add, Divide, Multiply", "Add the parts, divide total by parts for one part, then multiply for shares."], ["Difference clue", "Subtract the ratio parts to match the given difference, then divide for one part."], ["Part to part", "A ratio compares one part directly with another part, not with the whole."], ["Part of whole", "A fraction of the total equals that part divided by the sum of parts."], ["Fraction to ratio", "Find the rest by subtracting from 1, then write the parts as a ratio."]],
      qs: [
        { q: "In a class, the ratio of boys to girls is 2 : 3. What fraction of the whole class are boys, and why?", o: ["2/3, because the ratio directly gives the numerator and denominator.", "2/5, because there are 2 + 3 = 5 equal parts altogether and boys are 2 of them.", "3/5, because girls are 3 of the 5 equal parts in the class.", "1/3, because 2 boys out of 3 girls leaves 1 part left over."], a: 1, e: "A ratio compares part to part, so add the parts (2 + 3 = 5) to find the whole; boys are 2/5 of the class, while 2/3 compares boys with girls." },
        { q: "Maya and Liam share marbles in the ratio 7 : 3. Maya gets 24 more marbles than Liam. How many marbles do they share altogether?", o: ["42 marbles", "80 marbles", "240 marbles", "60 marbles"], a: 3, e: "The difference is 7 − 3 = 4 parts = 24 marbles, so 1 part is 6 marbles and the total of 10 parts is 10 × 6 = 60 marbles." }
      ]
    },
    direct: {
      title: "Direct proportion & best buys",
      words: [["Direct proportion", "Two quantities scale by the same multiplier, so y divided by x stays constant."], ["Unitary method", "Find the value of one unit first, then multiply to find any amount."], ["Direct proportion graph", "A straight line passing through the origin, with equation y equals k times x."], ["Fixed charge", "A flat fee like delivery lifts the graph off the origin, breaking direct proportion."], ["Unit price", "Cost divided by quantity, such as per item or per 100 g."], ["Best buy", "Compare unit prices for different pack sizes; the lowest unit price wins."]],
      qs: [
        { q: "How can you tell from a graph that two quantities are in direct proportion?", o: ["It is any straight line, even if a fixed fee lifts it above the origin.", "It is a curved line that gets steeper as x increases.", "It is a straight line passing through the origin, with a constant ratio y ÷ x.", "It is a horizontal line showing the cost stays fixed for every quantity."], a: 2, e: "Direct proportion follows y = kx, so 0 of one gives 0 of the other and the graph is a straight line through the origin." },
        { q: "Cereal is sold in three packs: Small 200 g for $1.80, Medium 500 g for $4.25, and Large 1 kg for $8.80. Which pack is the best buy?", o: ["Small (200 g), because $1.80 is the lowest total price.", "Medium (500 g), because $0.85 per 100 g is the lowest unit price.", "Large (1 kg), because the biggest pack is always the best value.", "Large (1 kg), because $0.88 per 100 g is lower than Medium's unit price."], a: 1, e: "Per 100 g: Small is $1.80 ÷ 2 = $0.90, Medium is $4.25 ÷ 5 = $0.85, and Large is $8.80 ÷ 10 = $0.88, so Medium wins." }
      ]
    },
    recipes: {
      title: "Recipes & currency conversion",
      words: [["Recipe multiplier", "New amount divided by old amount; multiply every ingredient by this number."], ["Limiting ingredient", "The ingredient that allows the fewest batches and runs out first."], ["Exchange rate", "How much of another currency you get for one unit of your currency."], ["Currency conversion", "Multiply by the rate going from one unit; divide by it going back."], ["Currency sense-check", "Check which currency amount should be larger so you do not reverse operations."]],
      qs: [
        { q: "When you have limited supplies in the cupboard, what is the limiting ingredient?", o: ["The ingredient you have the smallest mass of in grams.", "The ingredient that allows the greatest number of batches.", "The most expensive ingredient per 100 g in the recipe.", "The ingredient that runs out first because it allows the fewest batches."], a: 3, e: "Divide what you have by what one batch needs for each ingredient; the smallest number of batches comes from the limiting ingredient." },
        { q: "The exchange rate is $1 = RM 3.40. A jacket costs RM 102 in Malaysia. How much is that in Singapore dollars?", o: ["$30", "$346.80", "$34", "$98.60"], a: 0, e: "Going from ringgit back to dollars means dividing by 3.40: 102 ÷ 3.40 = $30, and dollars should be the smaller number." }
      ]
    },
    scales: {
      title: "Scale factors, drawings & maps",
      words: [["Map scale", "A unitless ratio giving how many real units match one map unit."], ["Map conversions", "One metre equals 100 cm; one kilometre equals 100,000 cm."], ["Map direction rule", "Map to real multiplies by the scale number; real to map divides by it."], ["Similar shapes", "Shapes with equal angles where every length multiplies by the same scale factor."], ["Scale factor", "Scale factor equals new length divided by original length, using corresponding sides."], ["Corresponding sides", "Sides in matching positions on two similar shapes used to find the scale factor."]],
      qs: [
        { q: "What does a map scale of 1 : 25,000 mean?", o: ["1 cm on the map represents 25,000 m in real life.", "1 cm on the map represents 25,000 km in real life.", "1 cm on the map represents 25,000 cm in real life.", "25,000 cm on the map represents 1 cm in real life."], a: 2, e: "A scale ratio has no units, so both sides use the same unit: 1 cm on the map stands for 25,000 cm (250 m) in real life." },
        { q: "On a map with scale 1 : 20,000, a park path measures 9 cm. How long is the real path in kilometres?", o: ["0.18 km", "1.8 km", "18 km", "180 km"], a: 1, e: "Multiply by the scale: 9 × 20,000 = 180,000 cm, then divide by 100,000 cm per km to get 1.8 km." }
      ]
    },
    inverse: {
      title: "Inverse proportion",
      words: [["Inverse proportion", "Multiplying one quantity by a number divides the other by that same number."], ["Constant product", "In inverse proportion, x times y stays constant and equals k."], ["Inverse proportion graph", "Curve y equals k divided by x, approaching but never touching the axes."], ["Inverse method", "Check direction first, find the constant product, then divide by the new value."], ["Not always inverse", "Check if more truly means proportionally less; more singers never halve a song."]],
      qs: [
        { q: "In inverse proportion, what stays constant between x and y, and what is the equation?", o: ["The ratio y ÷ x stays constant, with equation y = kx.", "The sum x + y stays constant, with equation y = k − x.", "The difference y − x stays constant, with equation y = x + k.", "The product x × y stays constant, with equation y = k / x."], a: 3, e: "Direct proportion keeps the ratio y ÷ x constant (y = kx), whereas inverse proportion keeps the product x × y constant (y = k / x)." },
        { q: "5 identical taps fill a water tank in 12 minutes. How long would 3 of these taps take?", o: ["20 minutes", "7.2 minutes", "14 minutes", "15 minutes"], a: 0, e: "Fewer taps take longer; the constant product is 5 × 12 = 60 tap-minutes, so 3 taps take 60 ÷ 3 = 20 minutes." }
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
