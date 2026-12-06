/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Area scaling", "Circle area grows with the square of the radius."], ["Circle area formula", "Area equals pi times radius squared; always square the radius, never the diameter."], ["Semicircle perimeter", "Half the curved circumference plus the straight diameter cut across the middle."], ["Pi", "The remarkable number behind every coin, wheel, and circular pizza."]],
      qs: [
        { q: "When finding the full edge around a semicircular pizza, what is missing if you only take half the circumference?", o: ["The straight diameter across the middle", "Half of the circle's area", "The square of the radius", "A second curved crust"], a: 0, e: "A semicircle's boundary includes both the curved half-circumference and the straight diameter cut across the middle." },
        { q: "Circle area grows with the square of the radius. If you double a pizza's radius, how many times larger does its area become?", o: ["2 times as large", "4 times as large", "6 times as large", "8 times as large"], a: 1, e: "Area grows with the square of the radius, and 2 squared is 4, so doubling the radius makes the area 4 times as large." }
      ]
    },
    parts: {
      title: "Parts of a circle",
      words: [["Radius", "The fixed distance from the centre to any point on the circle."], ["Diameter", "The longest chord, passing through the centre, equal to two times the radius."], ["Chord", "A straight line joining any two points on the circle."], ["Sector", "A region bounded by two radii and an arc, shaped like a pizza slice."], ["Segment", "A region bounded by a chord and an arc, either minor or major."], ["Tangent", "A straight line touching the circle once, meeting the radius at a right angle."]],
      qs: [
        { q: "Which part of a circle is a region bounded by a chord and an arc?", o: ["A sector", "A tangent", "A diameter", "A segment"], a: 3, e: "A segment is a region cut off by a chord and an arc, whereas a sector is bounded by two radii and an arc." },
        { q: "A circle has radius 7.5 cm. What is the longest possible chord that can be drawn inside it?", o: ["3.75 cm", "7.5 cm", "15 cm", "30 cm"], a: 2, e: "The longest chord in any circle is its diameter, and d = 2r = 2 × 7.5 = 15 cm." }
      ]
    },
    circ: {
      title: "Discovering π & circumference",
      words: [["Pi", "The constant ratio of circumference divided by diameter, identical for every circle."], ["Irrational number", "A number whose decimal digits never end or repeat, so never an exact fraction."], ["Circumference formula", "Circumference equals pi times diameter, or two times pi times radius."], ["Exact form", "Keeping pi as a symbol without rounding, such as nine pi centimetres."], ["Radius from circumference", "Divide circumference by two times pi; dividing by pi alone gives diameter."], ["Rounding with pi", "Use the calculator pi button instead of approximations, and round once at the end."]],
      qs: [
        { q: "Why is π described as an irrational number?", o: ["It changes slightly depending on how big the circle is", "It equals exactly 22/7, so its decimal repeats forever", "It stops after two decimal places at exactly 3.14", "Its decimal digits never end or repeat, so it cannot be written as an exact fraction"], a: 3, e: "An irrational number has decimal digits that never end and never repeat, so π can never be written as an exact fraction a/b." },
        { q: "A circle has circumference 18π cm. What is its radius?", o: ["4.5 cm", "9 cm", "18 cm", "36 cm"], a: 1, e: "Since C = 2πr, dividing 18π by π gives the diameter 18 cm, so the radius is 18 ÷ 2 = 9 cm." }
      ]
    },
    area: {
      title: "Area of a circle",
      words: [["Area of a circle", "Area equals pi times radius squared, measured in square units like square centimetres."], ["Wedge proof", "Interlocked circle wedges form a rectangle of base pi times radius and height radius."], ["Diameter trap", "Halve a given diameter before squaring; using diameter makes area four times too big."], ["Order of operations", "In pi times radius squared, square the radius first, then multiply by pi."], ["Radius from area", "Radius equals the square root of area divided by pi."], ["Cylinder volume", "Volume equals pi times radius squared times height, stacking identical circular areas."]],
      qs: [
        { q: "In the wedge proof of a circle's area, interlocking thin slices forms a rectangle with what base and height?", o: ["Base πr and height r", "Base 2πr and height r", "Base πr and height 2r", "Base d and height r"], a: 0, e: "Half the circumference forms the base (πr) and the radius forms the height (r), giving area πr × r = πr²." },
        { q: "A circular table mat has diameter 16 cm. What is its exact area?", o: ["16π cm²", "32π cm²", "64π cm²", "256π cm²"], a: 2, e: "Halve the diameter first to get radius r = 8 cm, then A = π × 8² = 64π cm² (using 16 gives 256π, four times too big)." }
      ]
    },
    semi: {
      title: "Semicircles & quarter circles",
      words: [["Semicircle area", "Half of a full circle's area: one half times pi times radius squared."], ["Semicircle perimeter", "Curved half of circumference plus the diameter: pi times radius plus two times radius."], ["Quadrant", "A quarter circle, with area equal to one quarter times pi times radius squared."], ["Quadrant perimeter", "One half times pi times radius for the curve, plus two straight radii."], ["Unlike terms with pi", "Never merge a pi term with a plain number, like three pi plus six."]],
      qs: [
        { q: "Which expression gives the exact perimeter of a semicircle with radius r?", o: ["πr", "πr + r", "πr + 2r", "2πr + 2r"], a: 2, e: "A semicircle's perimeter is the curved half-circumference (πr) plus the straight diameter (2r), giving πr + 2r." },
        { q: "A quarter circle has radius 6 cm. What is its exact perimeter?", o: ["3π cm", "(3π + 6) cm", "15π cm", "(3π + 12) cm"], a: 3, e: "The curved quarter is 1/4 × 2π × 6 = 3π cm, plus two 6 cm radii gives (3π + 12) cm, which cannot be merged into 15π." }
      ]
    },
    compound: {
      title: "Compound shapes with circles",
      words: [["Compound shape", "A shape made from simpler pieces, found by adding parts or subtracting holes."], ["Combining semicircles", "Two identical semicircular ends put together form one complete circle."], ["Hidden radii", "A circle fitting inside a square has diameter equal to the square's side."], ["Internal join line", "An inside edge where two pieces join; never count it in the perimeter."], ["Annulus", "A ring between two circles; subtract the two circle areas, never the radii."]],
      qs: [
        { q: "When finding the perimeter of a compound shape made by joining a rectangle and a semicircle, what do you do with the straight line where they join?", o: ["Add it once to the perimeter", "Leave it out because it lies inside the shape", "Add it twice, once for each piece", "Subtract it from the curved arc"], a: 1, e: "Perimeter traces only the outside boundary, so internal join lines inside the compound shape are never counted." },
        { q: "A circular garden of radius 4 m is surrounded by a path 2 m wide. What is the exact area of the path?", o: ["4π m²", "12π m²", "20π m²", "36π m²"], a: 2, e: "The outer radius is 4 + 2 = 6 m, so path area = π(6² − 4²) = 36π − 16π = 20π m², not π(6 − 4)²." }
      ]
    },
    sectors: {
      title: "Arc length & sector area",
      words: [["Sector fraction", "A sector of angle theta is theta divided by 360 of the full circle."], ["Arc length", "Angle theta divided by 360, times two times pi times radius."], ["Sector area", "Angle theta divided by 360, times pi times radius squared."], ["Sector perimeter", "Arc length plus two straight radii, forming the complete boundary around the sector."], ["Finding sector angle", "Divide arc length by full circumference, then multiply that fraction by 360 degrees."]],
      qs: [
        { q: "A sector has central angle θ and radius r. Which formula gives its total perimeter?", o: ["(θ / 360) × 2πr + 2r", "(θ / 360) × 2πr", "(θ / 360) × πr² + 2r", "(θ / 360) × 2πr + r"], a: 0, e: "A sector's perimeter is its curved arc length (θ / 360) × 2πr plus the two straight radii (2r)." },
        { q: "A sector has radius 6 cm and angle 120°. What is its exact area?", o: ["4π cm²", "6π cm²", "9π cm²", "12π cm²"], a: 3, e: "Angle 120° is 120/360 = 1/3 of a full circle, so sector area = 1/3 × π × 6² = 1/3 × 36π = 12π cm²." }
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
