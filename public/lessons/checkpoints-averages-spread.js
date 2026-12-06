/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Mean", "Total of all values divided by how many values there are."], ["Outlier", "An extreme value far from the rest that drags the mean."], ["Median", "The middle value, giving a more typical picture when outliers exist."], ["Mode", "The most common value in a set of data."]],
      qs: [
        { q: "In the bubble-tea pay scandal, why was the shop's advertised mean of $4,000 misleading?", o: ["The shop added up the seven monthly salaries incorrectly.", "The owner's $12,200 pay was an outlier that dragged the mean above every worker's pay.", "The shop divided the total payroll by six workers instead of seven people.", "The mean is always larger than both the median and the mode."], a: 1, e: "Six workers earn $2,400 to $3,000, while the owner's $12,200 outlier drags the mean up to $4,000." },
        { q: "A small café has four staff earning $2,000 each and one owner earning $12,000. What is the mean monthly pay of all five people?", o: ["$2,000", "$3,500", "$4,000", "$7,000"], a: 2, e: "Total pay is $8,000 + $12,000 = $20,000, and $20,000 ÷ 5 = $4,000, even though every worker earns $2,000." }
      ]
    },
    measures: {
      title: "Mean, median, mode & range",
      words: [["Average", "A single typical value representing a data set: mean, median, or mode."], ["Mean", "The fair-share average, equal to total of values divided by number of values."], ["Median", "The middle ordered value, at position n plus one divided by two."], ["Mode", "The value appearing most often; data can have one mode, two, or none."], ["Bimodal", "A data set that has two equally most common modes."], ["Range", "Spread equals largest value minus smallest value; one number, never negative."]],
      qs: [
        { q: "Which of the following measures spread rather than giving an average?", o: ["Range", "Mean", "Median", "Mode"], a: 0, e: "Mean, median, and mode are averages giving a typical value, while range measures how spread out the data are." },
        { q: "The overnight lows in four cities were −5 °C, 7 °C, 3 °C, and −1 °C. What are the median and the range?", o: ["Median 5 °C, range 12 °C", "Median 1 °C, range 2 °C", "Median 5 °C, range 2 °C", "Median 1 °C, range 12 °C"], a: 3, e: "Ordered as −5, −1, 3, 7, the median is (−1 + 3) ÷ 2 = 1 °C and the range is 7 − (−5) = 12 °C." }
      ]
    },
    outliers: {
      title: "Choosing an average & outliers",
      words: [["Outlier", "A value far from the rest; investigate why before deleting it."], ["Choosing the median", "Use the median when outliers or skew would pull the mean away."], ["Skewed data", "Lopsided data, such as salaries or flat prices, best summarised by the median."], ["Categorical data", "Non-numerical data like favourite subjects where only the mode can be used."], ["Consistency", "Measured by the range: a small range means consistent, a large range means variable."]],
      qs: [
        { q: "Which two measures are affected most strongly by a single extreme outlier?", o: ["Median and mode", "Mean and range", "Mean and mode", "Median and range"], a: 1, e: "An outlier pulls the mean because it uses every value's size, and stretches the range because it uses the extremes." },
        { q: "A shoe shop wants to know which trainer size to stock most of, while a property site wants a typical HDB resale price when a few flats sold for over $1.5 million. Which averages should they use?", o: ["Mode for the shoe shop; median for the HDB flat prices", "Mean for the shoe shop; median for the HDB flat prices", "Mode for the shoe shop; mean for the HDB flat prices", "Median for the shoe shop; mode for the HDB flat prices"], a: 0, e: "Use the mode for the most popular shoe size, and the median for skewed flat prices with very high outliers." }
      ]
    },
    backwards: {
      title: "Working backwards with the mean",
      words: [["Total from a mean", "Total equals mean times number of values; always convert means to totals first."], ["Missing value", "Found by taking the required total minus the sum of known values."], ["Combined mean", "Combined total divided by combined number of values, not the mean of means."], ["Adding a constant", "Adding k to every value raises each average by k; range stays unchanged."], ["Multiplying by a constant", "Multiplying every value by positive k multiplies mean, median, mode, and range by k."]],
      qs: [
        { q: "If you add 5 to every number in a data set, what happens to the mean and the range?", o: ["Both the mean and the range increase by 5.", "The mean stays the same, and the range increases by 5.", "The mean increases by 5, and the range stays unchanged.", "Both the mean and the range are multiplied by 5."], a: 2, e: "Adding 5 shifts every value up together, so the mean rises by 5 while the gap between largest and smallest stays unchanged." },
        { q: "Group A has 10 pupils with a mean score of 50. Group B has 15 pupils with a mean score of 60. What is the combined mean score of all 25 pupils?", o: ["54", "55", "58", "56"], a: 3, e: "Group A's total is 10 × 50 = 500 and Group B's is 15 × 60 = 900, so the combined mean is 1,400 ÷ 25 = 56." }
      ]
    },
    tables: {
      title: "Averages from frequency tables",
      words: [["Frequency table", "A compact table listing each value x and how often it occurs, frequency f."], ["Mean from a table", "Total of f times x divided by total frequency, not number of rows."], ["Sigma", "The Greek letter meaning add them all up, used for totals in tables."], ["Running totals", "Cumulative frequencies added row by row to locate the median position."], ["Mode from a table", "The value x with the highest frequency, never the frequency itself."], ["Range from a table", "Largest value x minus smallest value x, never using the frequencies."]],
      qs: [
        { q: "When finding the mean from a frequency table, what should you divide the total of fx by?", o: ["The number of rows in the table", "The total frequency, Σf", "The highest frequency in the table", "The largest value of x"], a: 1, e: "Mean = Σfx ÷ Σf, so always divide the total of fx by the total frequency rather than the number of rows." },
        { q: "Ten pupils were asked how many pets they own: 0 pets (2 pupils), 1 pet (5 pupils), 2 pets (2 pupils), and 3 pets (1 pupil). What are the mean and the mode?", o: ["Mean 1.2, mode 1", "Mean 1.2, mode 5", "Mean 3, mode 1", "Mean 1.5, mode 5"], a: 0, e: "Σfx = 0 + 5 + 4 + 3 = 12 and Σf = 10, so mean = 12 ÷ 10 = 1.2; the mode is the value 1 pet, not its frequency 5." }
      ]
    },
    stems: {
      title: "Stem-and-leaf diagrams",
      words: [["Stem-and-leaf diagram", "An ordered display splitting each value into leading-digit stem and final-digit leaf."], ["Key", "Tells you the place value of stems and leaves; always read it first."], ["Median on a diagram", "Already sorted, so use row totals to count straight to the middle leaf."], ["Mode on a diagram", "The leaf that repeats most often on the same stem, read with its stem."], ["Range on a diagram", "Last whole value minus first whole value, never subtracting leaves alone."]],
      qs: [
        { q: "What must you always check first before reading any values from a stem-and-leaf diagram?", o: ["The longest row of leaves", "The total number of stems", "The key, which shows the place value of stems and leaves", "Whether every stem has at least two leaves"], a: 2, e: "The key fixes the place value of stems and leaves (for example, 2 | 5 could mean 25 or 2.5), so always read it first." },
        { q: "A stem-and-leaf diagram with key 3 | 2 = 3.2 kg has rows: Stem 1: 2, 8; Stem 2: 1, 5, 5; Stem 3: 0, 2, 6, 9. What are the median and the range?", o: ["Median 25 kg, range 27 kg", "Median 2.5 kg, range 2.7 kg", "Median 3.0 kg, range 2.7 kg", "Median 2.5 kg, range 0.7 kg"], a: 1, e: "With 9 leaves, the 5th value is 2.5 kg using the decimal key, and the range is 3.9 − 1.2 = 2.7 kg." }
      ]
    },
    comparing: {
      title: "Comparing distributions",
      words: [["Distribution", "The whole pattern of a data set: where values sit and how spread out."], ["Centre, Spread, Story", "Write two contextual sentences: one comparing an average, one comparing the range."], ["Consistent versus variable", "A smaller range means more consistent data; a larger range means more variable data."], ["Sample size", "Small samples are easily skewed by unusual values, making conclusions less reliable."], ["Suggest, never prove", "Because data vary naturally, write that results suggest a difference rather than prove it."]],
      qs: [
        { q: "What does Mrs Tan's rule 'Centre, Spread, Story' require when comparing two distributions?", o: ["Calculating only the mean of each group and naming whichever number is larger", "Combining both groups into one list and finding the overall mode", "Stating that the higher mean proves one group is better, whatever the sample size", "Writing two full sentences in context: one comparing an average and one comparing the range"], a: 3, e: "Centre, Spread, Story means comparing an average and the range in two separate full sentences written in context." },
        { q: "Bus A has a median wait of 8 minutes and range 3 minutes. Bus B has a median wait of 6 minutes and range 11 minutes. Which comparison is accurate?", o: ["Bus B is quicker on average, and Bus A's waiting times are more consistent.", "Bus A is quicker on average, and Bus B's waiting times are more consistent.", "Bus B is both quicker on average and more consistent than Bus A.", "Bus A is slower on average and has more variable waiting times than Bus B."], a: 0, e: "A lower median wait (6 vs 8 min) means Bus B is quicker on average, while a smaller range (3 vs 11 min) means Bus A is more consistent." }
      ]
    },
    grouped: {
      title: "Estimated mean from grouped data",
      words: [["Class width", "Upper bound minus lower bound of a grouped data interval."], ["Midpoint", "Lower bound plus upper bound, all divided by two; stands for each class."], ["Estimated mean", "Total of midpoint times frequency divided by total frequency, assuming values sit at midpoints."], ["Modal class", "The class interval with the highest frequency in equal-width grouped data."], ["Median class", "The class interval containing the middle value, found using running totals."]],
      qs: [
        { q: "Why is the mean calculated from a grouped frequency table only an estimate?", o: ["Because frequency tables cannot be used to find a total", "Because you divide by the number of classes instead of the total frequency", "Because exact values are lost, so we assume every value in a class sits at its midpoint", "Because the modal class always contains an outlier"], a: 2, e: "Grouping loses exact values, so pretending every value in a class sits at its midpoint produces an estimate." },
        { q: "20 pupils' homework times are grouped as: 0 ≤ t < 20 (3 pupils), 20 ≤ t < 40 (7 pupils), 40 ≤ t < 60 (6 pupils), and 60 ≤ t < 80 (4 pupils). What is the estimated mean time?", o: ["31 minutes", "40 minutes", "51 minutes", "41 minutes"], a: 3, e: "Using midpoints 10, 30, 50, and 70 gives Σfx = 30 + 210 + 300 + 280 = 820, so the estimated mean is 820 ÷ 20 = 41 minutes." }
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
