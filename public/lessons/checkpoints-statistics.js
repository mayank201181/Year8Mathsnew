/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Statistics", "Answering questions with evidence using fair sampling, clean tables, and honest charts."], ["Misleading chart", "A graph with true numbers that still gives a false visual impression."], ["Non-zero vertical axis", "Starting a bar chart axis above zero, exaggerating small differences between bars."]],
      qs: [
        { q: "Why did Shop A's bar look more than twice as tall as Shop B's on the poster?", o: ["Shop A sold more than twice as many cups as Shop B", "The vertical axis started at 95 instead of zero", "The poster changed Shop B's sales figure to a smaller number", "Shop B's bar was drawn much wider than Shop A's"], a: 1, e: "Starting the vertical axis at 95 chopped 95 cups off both bars, exaggerating a tiny 4-cup lead." },
        { q: "Two cafes sold 53 and 51 coffees. A poster draws a bar chart whose vertical axis starts at 50. How does the 53-coffee bar look compared with the 51-coffee bar?", o: ["Only slightly taller, matching the 2-coffee lead", "Twice as tall", "Three times as tall", "Fifty times as tall"], a: 2, e: "Chopping 50 off both bars leaves drawn heights of 3 and 1, making the first bar look three times as tall." }
      ]
    },
    sampling: {
      title: "Data, enquiries & sampling",
      words: [["Categorical data", "Data made of words or labels, not numbers to calculate with, like favourite CCA."], ["Discrete data", "Counted numerical data taking only separate values, such as goals scored or shoe size."], ["Continuous data", "Measured numerical data taking any value in a range, like height, time, or mass."], ["Biased sample", "An unfair sample where some answers are too likely; larger size cannot fix bias."], ["Systematic sampling", "Picking at equal intervals from a random start; interval equals population divided by sample."], ["Stratified sampling", "Splitting a population into groups and sampling each group in proportion to its size."]],
      qs: [
        { q: "Which sampling method splits a population into groups and samples each group in proportion to its size?", o: ["Stratified sampling", "Systematic sampling", "Convenience sampling", "Simple random sampling"], a: 0, e: "Stratified sampling divides the population into groups and samples each group in proportion to its size." },
        { q: "A school list has 360 pupils. For a systematic sample of 30 starting at pupil 4, which pupil is chosen 4th?", o: ["28", "40", "52", "94"], a: 1, e: "The interval is 360 ÷ 30 = 12, so starting at 4 gives 4, 16, 28, and 40 as the 4th pupil." }
      ]
    },
    tables: {
      title: "Tables, polygons & two-way grids",
      words: [["Frequency table", "A table recording how often each value occurs; frequencies must sum to the total."], ["Modal class", "The class interval with the highest frequency in a grouped frequency table."], ["Frequency diagram", "A chart for continuous grouped data whose bars touch with no gaps between them."], ["Class midpoint", "Middle value of a class: add the lower and upper bounds, then divide by two."], ["Frequency polygon", "Straight lines joining plotted midpoint and frequency pairs, ideal for comparing two distributions."], ["Two-way table", "A grid showing two categorical variables with row, column, and grand totals."]],
      qs: [
        { q: "Why must the bars touch with no gaps on a frequency diagram for continuous data?", o: ["To make the modal class stand out more clearly", "Because every class must have the same frequency", "Because grouped data can only contain whole numbers", "Because the horizontal axis is a continuous number line with no gaps between classes"], a: 3, e: "Continuous measurements run straight from one class into the next on a number line, so the bars touch." },
        { q: "70 pupils each chose either Chess or Drama. 30 are girls, 28 chose Chess, and 16 of those Chess players are girls. How many boys chose Drama?", o: ["12", "14", "28", "40"], a: 2, e: "Boys = 70 − 30 = 40, boys in Chess = 28 − 16 = 12, so boys in Drama = 40 − 12 = 28." }
      ]
    },
    charts: {
      title: "Bar charts, pie charts & line graphs",
      words: [["Dual bar chart", "A bar chart placing two groups side by side to compare each category directly."], ["Compound bar chart", "A bar chart stacking parts on top of each other to show combined totals."], ["Pie chart angle", "Angle equals frequency divided by total, times 360 degrees."], ["Pie chart frequency", "Frequency equals angle divided by 360, times the total."], ["Pie chart proportions", "Pie charts show proportions, not counts; you need both totals to compare two pies."], ["Time-series graph", "A line graph with time along the bottom, showing overall trend and seasonal patterns."]],
      qs: [
        { q: "Why can a 90° slice on one pie chart represent more people than a 120° slice on another pie chart?", o: ["Pie charts show proportions rather than counts, so the first chart could have a much larger total", "Smaller angles always represent more people than larger angles", "A 90° slice is always more than half of the total", "The full circle only equals 360° when the total is under 100"], a: 0, e: "Pie charts compare proportions of their own total; for example, 90° of 600 is 150, while 120° of 300 is 100." },
        { q: "In a survey of 45 pupils, 12 chose cycling to school. What angle should the cycling slice have on a pie chart?", o: ["27°", "30°", "48°", "96°"], a: 3, e: "One pupil gets 360° ÷ 45 = 8°, so 12 pupils get 12 × 8° = 96°." }
      ]
    },
    stemvenn: {
      title: "Stem-and-leaf, Venn & Carroll",
      words: [["Stem-and-leaf diagram", "Splits values into leading stem digits and single ordered leaf digits, keeping every value."], ["Diagram key", "Explains the place value of stems and leaves, such as 34 versus 3.4."], ["Median position", "Median position equals total values plus one, all divided by two, counted from smallest."], ["Back-to-back stem-and-leaf", "Compares two datasets sharing one stem, with left leaves read outwards from the stem."], ["Venn diagram", "Overlapping circles inside a rectangle; the overlap shows both and outside shows neither."], ["Carroll diagram", "A grid sorting items into four yes or no combinations of two properties."]],
      qs: [
        { q: "Why is a key always required on a stem-and-leaf diagram?", o: ["To show the place value, since an entry like 3 | 4 could mean 34, 3.4, or 340", "To show which values are outliers that should be ignored", "To tell you which leaves belong outside the universal set", "To replace empty stems so every row has at least one leaf"], a: 0, e: "Without a key, the reader cannot tell the place value because 3 | 4 could mean 34, 3.4, or 340." },
        { q: "In a class of 36 pupils, 21 play football, 16 play tennis, and 5 play neither. How many pupils play both football and tennis?", o: ["1", "5", "6", "11"], a: 2, e: "36 − 5 = 31 pupils play at least one sport; 21 + 16 = 37 overshoots 31 by 6, so 6 play both." }
      ]
    },
    scatter: {
      title: "Scatter graphs & correlation",
      words: [["Scatter graph", "A graph plotting pairs of numerical values to show whether two variables are related."], ["Correlation", "A relationship between two variables: positive means both rise together, negative means one falls as the other rises, none means no pattern."], ["Line of best fit", "One straight line balancing points on both sides through the mean point, ignoring outliers."], ["Interpolation", "Estimating a value inside the data range from the trend line; fairly reliable."], ["Extrapolation", "Predicting outside the range of recorded data; risky because the pattern may not continue."], ["Third variable", "A hidden factor driving two correlated variables, showing correlation does not prove causation."]],
      qs: [
        { q: "Which rule is correct when drawing a line of best fit on a scatter graph?", o: ["Always force the line to pass through the origin (0, 0)", "Draw one straight line balancing points on both sides while ignoring outliers", "Join all the plotted points dot-to-dot with straight segments", "Bend the line so it passes through every outlier"], a: 1, e: "A line of best fit is one straight line through the mean point balancing points on both sides, ignoring outliers and not forced through (0, 0)." },
        { q: "A line of best fit for hot-chocolate sales from 10 °C to 22 °C passes through (10, 80) and (20, 30). Estimate the cups sold at 16 °C and name the type of prediction.", o: ["50 cups; extrapolation", "55 cups; interpolation", "60 cups; extrapolation", "50 cups; interpolation"], a: 3, e: "The line drops 50 cups over 10 °C (5 cups per °C), giving 80 − 6 × 5 = 50 cups at 16 °C, which is interpolation inside 10–22 °C." }
      ]
    },
    misleading: {
      title: "Choosing charts & misleading graphs",
      words: [["Choosing a chart", "Match chart to data: bars for categories, lines for time, scatter for paired measurements."], ["Truncated axis", "A vertical axis not starting at zero, making small bar differences look huge."], ["Picture scaling", "Doubling an icon's height and width multiplies its area by four, exaggerating the increase."], ["Uneven scale", "Equal axis gaps representing unequal jumps, such as 0, 10, 20, 50, 100."], ["Tilted 3D pie", "A tilted 3D pie chart making front slices look bigger than equal back slices."], ["Cherry-picking", "Showing only one favourable time period or slice of data to support a claim."]],
      qs: [
        { q: "Which chart is best for showing whether two numerical variables, such as height and arm span, are related?", o: ["A scatter graph", "A pictogram", "A pie chart", "A frequency diagram"], a: 0, e: "Scatter graphs plot pairs of numerical variables to reveal whether there is a correlation between them." },
        { q: "To show that book sales tripled, an advert draws a book icon 3 times as tall and 3 times as wide as last year's icon. How many times as large is the new icon's area?", o: ["3 times as large", "6 times as large", "9 times as large", "12 times as large"], a: 2, e: "Multiplying both height and width by 3 multiplies the area by 3 × 3 = 9, making the increase look nine times as big." }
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
