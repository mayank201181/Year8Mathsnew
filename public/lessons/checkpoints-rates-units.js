/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Measurement", "Every measurement consists of a number and a unit."], ["Squared area units", "Area is squared, so one square metre equals ten thousand square centimetres."], ["Decimal hours", "One hour has 60 minutes, so 1.5 hours is 1 hour 30 minutes."], ["Miles and kilometres", "Five miles is approximately equal to eight kilometres."]],
      qs: [
        { q: "How many 1 cm by 1 cm tiles are needed to cover a 1 m² mat?", o: ["100", "1,000", "10,000", "100,000"], a: 2, e: "Area is squared: 100 tiles along each edge times 100 rows equals 10,000 tiles." },
        { q: "A bus trip takes 2.5 hours. How long is this in hours and minutes?", o: ["2 hours 30 minutes", "2 hours 50 minutes", "2 hours 5 minutes", "2 hours 15 minutes"], a: 0, e: "An hour has 60 minutes, so 0.5 hours is half of 60, which is 30 minutes." }
      ]
    },
    metric: {
      title: "Metric conversions",
      words: [["Metric base units", "Metre measures length, gram measures mass, and litre measures capacity."], ["Capacity", "The amount of liquid a container holds, measured in litres or millilitres."], ["Metric prefixes", "Kilo means times one thousand, centi means one hundredth, and milli means one thousandth."], ["Conversion ladder rule", "Convert to a smaller unit by multiplying, or to a bigger unit by dividing."], ["Matching units", "Always convert measurements to the same unit before comparing, adding, subtracting, or dividing."], ["Sensible units", "Choose a unit giving a manageable number, such as millimetres for a phone."]],
      qs: [
        { q: "When converting a measurement to a smaller metric unit, what operation should you use?", o: ["Divide by a power of 10", "Multiply by a power of 10", "Add a power of 10", "Subtract a power of 10"], a: 1, e: "You need more of a smaller unit to make the same amount, so you multiply." },
        { q: "Which of these lengths is the shortest?", o: ["0.6 km", "580 m", "62,000 cm", "75,000 mm"], a: 3, e: "In metres these are 600 m, 580 m, 620 m, and 75 m, so 75,000 mm is shortest." }
      ]
    },
    areavol: {
      title: "Area & volume units",
      words: [["Area unit factor", "Square the length factor for area; one square metre equals ten thousand square centimetres."], ["Volume unit factor", "Cube the length factor for volume; one cubic metre equals one million cubic centimetres."], ["Hectare", "A unit of land area equal to ten thousand square metres."], ["Volume and capacity", "One cubic centimetre equals one millilitre, and one thousand cubic centimetres equals one litre."], ["Cubic metre to litres", "One cubic metre holds one thousand litres of liquid."], ["Convert lengths first", "The safest method: convert each length before calculating an area or volume."]],
      qs: [
        { q: "How many cubic centimetres are equal to 1 cubic metre (1 m³)?", o: ["100 cm³", "1,000 cm³", "10,000 cm³", "1,000,000 cm³"], a: 3, e: "Cube the length factor for volume: 100 × 100 × 100 = 1,000,000 cm³." },
        { q: "A rectangular tank measures 60 cm by 50 cm by 30 cm. How many litres does it hold when full?", o: ["9 litres", "90 litres", "900 litres", "9,000 litres"], a: 1, e: "Volume is 60 × 50 × 30 = 90,000 cm³, and dividing by 1,000 gives 90 litres." }
      ]
    },
    milestime: {
      title: "Miles, km & time calculations",
      words: [["Imperial units", "Non-metric UK and US units such as miles, inches, pounds, and pints."], ["Miles to kilometres", "Five miles is approximately eight kilometres; multiply miles by 1.6, divide kilometres by 1.6."], ["24-hour clock", "Four-digit clock from 00 to 23; add 12 to afternoon hours from 1 p.m."], ["Duration", "A length of time, found by counting on in friendly jumps to whole hours."], ["Minutes and decimal hours", "Divide minutes by 60 for hours; multiply the decimal part by 60 for minutes."]],
      qs: [
        { q: "How is 4:25 p.m. written on the 24-hour clock?", o: ["04:25", "14:25", "16:25", "18:25"], a: 2, e: "From 1 p.m. onwards, add 12 to the hour: 4 + 12 = 16, giving 16:25." },
        { q: "Using 5 miles ≈ 8 km, approximately how many kilometres is 45 miles?", o: ["72 km", "28 km", "53 km", "90 km"], a: 0, e: "Multiply miles by 1.6 (or take 9 lots of 8 km): 45 × 1.6 = 72 km." }
      ]
    },
    speed: {
      title: "Speed, distance & time",
      words: [["Speed", "Distance covered per unit of time; speed equals distance divided by time."], ["Compound unit", "A unit combining two measurements, such as kilometres per hour or metres per second."], ["DST triangle", "Distance equals speed times time, and time equals distance divided by speed."], ["Speed unit conversion", "Kilometres per hour to metres per second: divide by 3.6; reverse: multiply by 3.6."], ["Average speed", "Total distance divided by total time, always including any stops in the total time."], ["Distance-time graph", "Gradient shows speed; steeper means faster, and a flat horizontal line means stopped."]],
      qs: [
        { q: "On a distance–time graph, what does a flat horizontal section of the line represent?", o: ["Moving at steady fast speed", "Speeding up steadily", "Returning to the start", "Stopped and not moving"], a: 3, e: "Gradient shows speed on a distance–time graph, so a flat line means zero speed (stopped)." },
        { q: "A cyclist rides 30 km in 1.5 hours, rests for 30 minutes, then rides 30 km in 1 hour. What is the average speed for the whole trip?", o: ["15 km/h", "20 km/h", "24 km/h", "25 km/h"], a: 1, e: "Total distance is 60 km and total time is 1.5 + 0.5 + 1 = 3 h, so 60 ÷ 3 = 20 km/h." }
      ]
    },
    rates: {
      title: "Unit pricing & density",
      words: [["Rate", "Compares two different quantities using per, which means divide one by the other."], ["Unit price", "The cost of one unit; the lowest unit price gives the best buy."], ["Density", "Mass per unit volume; density equals mass divided by volume."], ["Mass and volume formulas", "Mass equals density times volume, and volume equals mass divided by density."], ["Floating and sinking", "Water has density one gram per cubic centimetre; less dense floats, denser sinks."]],
      qs: [
        { q: "Water has a density of 1 g/cm³. Which statement about floating and sinking in water is correct?", o: ["Objects less dense than water float, and denser objects sink", "Objects denser than water float, and less dense objects sink", "Only objects with a mass under 1 g can float", "Objects with the same mass always have the same density"], a: 0, e: "Objects with density below 1 g/cm³ (like cork or ice) float; denser ones sink." },
        { q: "Soy milk costs $2.85 for a 1-litre carton or $4.05 for a 1.5-litre carton. What is the unit price of the 1.5-litre carton, and which is better value?", o: ["$2.70 per litre; the 1-litre carton", "$2.90 per litre; the 1-litre carton", "$2.70 per litre; the 1.5-litre carton", "$2.90 per litre; the 1.5-litre carton"], a: 2, e: "Divide cost by volume: $4.05 ÷ 1.5 = $2.70 per litre, which is cheaper than $2.85 per litre." }
      ]
    },
    graphs: {
      title: "Conversion graphs & pressure",
      words: [["Conversion graph", "A straight-line graph used to switch between two units; steeper means a bigger rate."], ["Direct proportion", "Shown by a straight line through the origin; doubling one quantity doubles the other."], ["Pressure", "Force acting per unit of area; pressure equals force divided by area."], ["Newtons and pascals", "Force is measured in newtons, and one newton per square metre equals one pascal."], ["Area and pressure", "For the same force, a smaller contact area creates a bigger pressure."], ["Pressure unit conversion", "One newton per square centimetre equals ten thousand newtons per square metre."]],
      qs: [
        { q: "When does a conversion graph show that two quantities are in direct proportion?", o: ["When it is any straight line", "When it is a straight line through the origin", "When it is a curved line through the origin", "When it starts at 32 on the vertical axis"], a: 1, e: "A straight line through (0, 0) means doubling one quantity doubles the other (direct proportion)." },
        { q: "A box weighing 360 N has a rectangular base 0.6 m by 0.5 m. What pressure does it exert on the floor?", o: ["108 Pa", "120 Pa", "600 Pa", "1,200 Pa"], a: 3, e: "Base area is 0.6 × 0.5 = 0.3 m², so pressure = 360 ÷ 0.3 = 1,200 N/m² (1,200 Pa)." }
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
