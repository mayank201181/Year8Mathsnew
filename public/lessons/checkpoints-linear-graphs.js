/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["y equals m x plus c", "The equation form that draws straight lines on a graph."], ["Downhill gradient", "A line sloping downhill has a negative gradient, not a positive one."]],
      qs: [
        { q: "In the cold open, which general equation does Mrs Tan say draws straight lines?", o: ["y = x²", "y = mx + c", "y = x³", "y = 1/x"], a: 1, e: "Mrs Tan rejects y = x² and introduces y = mx + c as the equation that draws straight-line graphs." },
        { q: "Minus corrects Cal for getting the sign of a downhill gradient wrong. Which of these could be the gradient of a line sloping downhill?", o: ["+2", "+5", "−3", "0"], a: 2, e: "A downhill slope always has a negative gradient, so only −3 can represent a downhill line." }
      ]
    },
    coords: {
      title: "Coordinates, midpoints & special lines",
      words: [["Coordinate pair", "Two numbers, x across first then y up or down, fixing a point."], ["Origin", "The point zero, zero where the x-axis and y-axis cross."], ["Quadrants", "Four regions numbered anticlockwise from top right; points on axes sit in none."], ["Midpoint", "Halfway point: mean of the x-coordinates and mean of the y-coordinates."], ["Vertical and horizontal lines", "x equals a is vertical; y equals b is horizontal."], ["Diagonal lines", "y equals x has equal coordinates; y equals negative x has opposite coordinates."]],
      qs: [
        { q: "Which statement correctly describes the line x = 3?", o: ["It is a vertical line where every point has x-coordinate 3.", "It is a horizontal line crossing the x-axis at (3, 0).", "It is a diagonal line rising at 45° through the origin.", "It is a vertical line where every point has y-coordinate 3."], a: 0, e: "On x = 3, x stays fixed at 3 while y varies freely, producing a vertical line." },
        { q: "What is the midpoint of the line segment joining R(−5, 4) and S(3, −8)?", o: ["(−2, −4)", "(−4, 6)", "(−2, −1)", "(−1, −2)"], a: 3, e: "Average each pair of coordinates: (−5 + 3) ÷ 2 = −1 and (4 + (−8)) ÷ 2 = −2, giving (−1, −2)." }
      ]
    },
    plotting: {
      title: "Plotting straight lines",
      words: [["Linear equation", "Equation with x, not x squared or one over x; draws a straight line."], ["Plotting a straight line", "Make a table, substitute x, plot neat crosses, and draw one ruled line."], ["Brackets on negatives", "Put brackets around negative x-values when substituting to prevent sign slips."], ["Constant differences", "In a linear table, y changes equally for each step of 1 in x."], ["Testing a point", "A point is on a line when its coordinates make the equation true."]],
      qs: [
        { q: "In a table of values for a linear equation where x increases by 1 each time, how can you spot an error before plotting?", o: ["Every y-value must be positive.", "The y-values must change by the same amount each step.", "Every y-value must double each step.", "The y-values must always equal the x-values."], a: 1, e: "A linear equation produces constant differences in y for each step of 1 in x, so any jump out of step flags an error." },
        { q: "Which point lies on the line y = 4 − 3x?", o: ["(−2, 10)", "(−2, −2)", "(2, 10)", "(3, −4)"], a: 0, e: "Substitute x = −2 with brackets: y = 4 − 3 × (−2) = 4 + 6 = 10, so (−2, 10) lies on the line." }
      ]
    },
    gradient: {
      title: "Gradient & y = mx + c",
      words: [["Gradient", "Rise divided by run, or change in y divided by change in x."], ["Gradient signs", "Uphill is positive, downhill is negative, horizontal is zero, and vertical has no gradient."], ["Reading a gradient", "Measure run left to right using axis values, never just counting grid squares."], ["y-intercept", "Where a line crosses the y-axis, at the point zero, c."], ["Equation y equals m x plus c", "Straight-line equation where m is the gradient and c is the y-intercept."], ["Reordered equation", "In y equals c plus m x, gradient m still multiplies x, sign included."]],
      qs: [
        { q: "What is the gradient of a horizontal line like y = 7, and of a vertical line like x = 3?", o: ["Horizontal has no gradient; vertical has gradient 0.", "Horizontal has gradient 7; vertical has gradient 3.", "Horizontal has gradient 0; vertical has no gradient.", "Both horizontal and vertical lines have gradient 1."], a: 2, e: "A horizontal line has rise 0 so its gradient is 0, while a vertical line has run 0 and dividing by zero gives no gradient." },
        { q: "What are the gradient m and y-intercept c of the line y = 8 − 5x?", o: ["m = 8, c = −5", "m = 5, c = 8", "m = −5, c = −8", "m = −5, c = 8"], a: 3, e: "Reorder to y = −5x + 8: the gradient is the number multiplying x with its sign (m = −5), and the y-intercept is c = 8." }
      ]
    },
    equations: {
      title: "Parallel lines & two-point equations",
      words: [["Matching a graph", "Check three clues: sign of m, size of m, and y-intercept c."], ["Parallel lines", "Lines with the same gradient that keep a fixed gap and never meet."], ["Words to equation", "Write a linear rule as starting value plus rate times amount."], ["Making y the subject", "Rearrange into y equals m x plus c before reading m and c."], ["Two-point gradient formula", "m equals y two minus y one, divided by x two minus x one."], ["Finding c from a point", "Substitute gradient m and one point's coordinates to solve for y-intercept c."]],
      qs: [
        { q: "How can you tell from their y = mx + c equations that two different straight lines are parallel?", o: ["They have the same gradient m.", "They have the same y-intercept c.", "Their gradients have opposite signs.", "Both equations have c = 0."], a: 0, e: "Parallel lines have equal gradients (m₁ = m₂), keeping a constant vertical gap so they never meet." },
        { q: "What is the equation of the straight line passing through (2, 3) and (5, 15)?", o: ["y = 4x + 5", "y = 4x − 5", "y = 4x + 3", "y = 3x − 3"], a: 1, e: "Gradient m = (15 − 3) ÷ (5 − 2) = 4; substituting (2, 3) into y = 4x + c gives c = −5, so y = 4x − 5." }
      ]
    },
    proportion: {
      title: "Direct proportion & conversion graphs",
      words: [["Direct proportion", "y equals k x: a straight line through the origin, where doubling doubles output."], ["Constant of proportionality", "Fixed multiplier k, equal to y divided by x: the gradient and unit rate."], ["Origin test", "A direct proportion graph needs both a straight line and the point zero, zero."], ["Table test", "In a direct proportion table, y divided by x stays constant for every pair."], ["Conversion graph", "A straight-line graph for changing units; most pass through the origin, but Celsius to Fahrenheit does not."], ["Reading a conversion backwards", "To reverse a conversion from y back to x, divide by the gradient k."]],
      qs: [
        { q: "Which two features must a graph have to show direct proportion?", o: ["A curve passing through the origin (0, 0).", "A straight line with a positive y-intercept.", "A straight line passing through the origin (0, 0).", "A horizontal line above the x-axis."], a: 2, e: "Direct proportion (y = kx) requires both a straight line and passing through the origin (0, 0)." },
        { q: "The cost of printing is directly proportional to the number of pages. If 40 pages cost $6, how much do 150 pages cost?", o: ["$18.00", "$21.00", "$24.00", "$22.50"], a: 3, e: "The constant of proportionality is k = 6 ÷ 40 = $0.15 per page, so 150 pages cost 0.15 × 150 = $22.50." }
      ]
    },
    reallife: {
      title: "Distance–time & real-life graphs",
      words: [["Speed on a distance-time graph", "The gradient of a distance-time graph: speed equals distance divided by time."], ["Flat horizontal section", "Distance does not change, so the object is stationary and not moving."], ["Downward slope", "On a distance-time graph, sloping down means returning towards the start."], ["Curved distance-time graph", "Shows changing speed: curving steeper means speeding up, flattening means slowing down."], ["Crossing point", "Where two graphs meet, both quantities are equal at that same moment."], ["Break-even point", "The crossing point of two cost graphs where both options cost the same."]],
      qs: [
        { q: "On a distance–time graph, what does a flat horizontal section show?", o: ["Moving at a steady speed.", "Speeding up steadily.", "Returning towards the start.", "Stationary (not moving)."], a: 3, e: "A horizontal section means distance is not changing over time, so the object is stationary." },
        { q: "Jun walks 3 km in 45 minutes at a steady speed. What is the gradient of his distance–time graph, in km/h?", o: ["4 km/h", "15 km/h", "2.25 km/h", "6 km/h"], a: 0, e: "Convert 45 minutes to ¾ hour first, then calculate speed = distance ÷ time = 3 ÷ ¾ = 4 km/h." }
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
