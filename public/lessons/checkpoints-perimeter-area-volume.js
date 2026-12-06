/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Square metre conversion", "One square metre is 100 by 100 centimetres, making 10,000 square centimetres."], ["Sloping side trap", "A sloping side is never used as the height when calculating area."], ["Corner cut-out perimeter", "Removing a rectangular corner from a rectangle leaves the perimeter unchanged."], ["Cut, rearrange, unfold, fill", "The four core moves used to build every area and volume formula."]],
      qs: [
        { q: "How many 1 cm by 1 cm square tiles are needed to cover an area of 1 m²?", o: ["100 tiles", "1,000 tiles", "10,000 tiles", "100,000 tiles"], a: 2, e: "Because 1 m equals 100 cm, a 1 m² square is 100 cm by 100 cm, which holds 100 × 100 = 10,000 tiles." },
        { q: "A 10 m by 8 m rectangular floor has perimeter 36 m. A 2 m by 3 m corner is cut out to make an L-shape. What is its new perimeter?", o: ["36 m", "31 m", "30 m", "26 m"], a: 0, e: "Cutting a rectangular corner out keeps the perimeter identical because the two inner edges replace the removed outer edges, so it stays 36 m." }
      ]
    },
    flat: {
      title: "Rectangles & triangles",
      words: [["Perimeter", "Total distance around the outer edge, measured in length units like centimetres."], ["Area", "Amount of flat surface covered, counted in square units like square centimetres."], ["Rectangle formulas", "Area equals length times width; perimeter equals double the sum of length and width."], ["Triangle area formula", "Area equals half times base times perpendicular height, half the enclosing rectangle."], ["Perpendicular height", "Distance from base to opposite vertex at right angles; may fall outside."], ["Inverse operations", "Substitute known values into an area or perimeter formula to find missing lengths."]],
      qs: [
        { q: "What is the perpendicular height of a triangle?", o: ["The longest sloping side of the triangle", "Half the perimeter of the triangle", "Always one of the three sides of the triangle", "The distance from the base at right angles to the opposite vertex"], a: 3, e: "Perpendicular height meets the base at right angles up to the opposite vertex, and can even fall outside an obtuse triangle." },
        { q: "A triangle has area 48 cm² and base 12 cm. What is its perpendicular height?", o: ["4 cm", "6 cm", "8 cm", "24 cm"], a: 2, e: "Substitute into A = ½ × b × h: 48 = ½ × 12 × h = 6h, so h = 48 ÷ 6 = 8 cm." }
      ]
    },
    quads: {
      title: "Parallelograms, trapezia & compound",
      words: [["Parallelogram", "Quadrilateral with two pairs of parallel sides; area equals base times perpendicular height."], ["Trapezium", "Quadrilateral with one pair of parallel sides, labelled a and b."], ["Trapezium area formula", "Half the sum of the parallel sides, multiplied by the perpendicular height."], ["Compound shape", "Shape formed by joining or cutting simpler shapes; rectilinear ones meet at right angles."], ["Split or subtract", "Find compound area by splitting and adding, or big rectangle minus missing piece."], ["Notch perimeter rule", "Cutting a notch into a side increases perimeter by twice the notch depth."]],
      qs: [
        { q: "How do you find the area of a trapezium with parallel sides a and b and perpendicular height h?", o: ["Add a and b, then multiply by h", "Add a and b, halve the sum, then multiply by h", "Multiply a by b, then halve the result", "Multiply a by h, then add b"], a: 1, e: "Two identical trapezia form a parallelogram of area (a + b) × h, so one trapezium has area ½(a + b)h." },
        { q: "A 12 cm wide by 7 cm tall rectangle has a notch 3 cm wide and 2 cm deep cut into the middle of its top edge. What is its new perimeter?", o: ["34 cm", "38 cm", "40 cm", "42 cm"], a: 3, e: "The original perimeter is 2 × (12 + 7) = 38 cm, and the notch adds two 2 cm inside walls (+4 cm), giving 42 cm." }
      ]
    },
    solids: {
      title: "3D shapes, nets, Euler & views",
      words: [["Polyhedron", "3D solid with flat polygon faces, edges where faces meet, and corner vertices."], ["Prism and pyramid", "A prism keeps one identical cross-section throughout; a pyramid meets at one apex."], ["Euler's formula", "Vertices plus faces minus edges equals two for any polyhedron without holes."], ["Net", "Flat 2D pattern folding into a 3D solid, showing every face exactly once."], ["Plans and elevations", "Flat, true-size views without perspective: plan from above, elevations from front or side."], ["Isometric paper", "Triangular dot grid keeping vertical edges vertical and sloping other edges at 30 degrees."]],
      qs: [
        { q: "Which statement correctly describes a plan view of a 3D solid?", o: ["A flat, true-size view looking directly from above, with no perspective", "A 3D sketch drawn on isometric paper with edges at 30°", "A view looking straight at the front of the solid", "A flat unfolded pattern showing every face of the solid once"], a: 0, e: "A plan is a flat, true-size view from directly above, whereas elevations are straight-on views from the front or side." },
        { q: "A polyhedron without holes has 8 faces and 18 edges. Using Euler's formula (V + F − E = 2), how many vertices does it have?", o: ["8", "10", "12", "24"], a: 2, e: "Substitute into V + F − E = 2: V + 8 − 18 = 2, so V − 10 = 2 and V = 12." }
      ]
    },
    surface: {
      title: "Surface area & nets",
      words: [["Surface area", "Total area of all outside faces of a 3D solid, in square units."], ["Cube surface area", "Six times edge length squared, for the six identical square faces."], ["Cuboid surface area", "Double the total of length times width, length times height, and width times height."], ["Prism surface area shortcut", "Two times cross-section area plus cross-section perimeter times prism length."], ["Slant height", "Height up the middle of a pyramid's triangular face, not its vertical height."]],
      qs: [
        { q: "When calculating the surface area of a square-based pyramid, which height must you use for the four triangular faces?", o: ["The vertical height hidden inside the pyramid", "The slant height measured up the middle of each triangular face", "The perimeter of the square base", "The area of the square base divided by four"], a: 1, e: "Each triangular face uses its slant height measured up the middle of the face, not the hidden vertical height inside the pyramid." },
        { q: "A cuboid is 5 cm long, 4 cm wide, and 2 cm high. What is its total surface area?", o: ["38 cm²", "40 cm²", "68 cm²", "76 cm²"], a: 3, e: "The three pairs of faces have areas 5 × 4 = 20, 5 × 2 = 10, and 4 × 2 = 8 cm², so SA = 2 × (20 + 10 + 8) = 76 cm²." }
      ]
    },
    volume: {
      title: "Volume, units & scaling",
      words: [["Volume", "Amount of 3D space a solid takes up, measured in cubic units."], ["Cuboid volume formula", "Volume equals length times width times height, stacking layers of unit cubes."], ["Prism volume formula", "Volume equals area of cross-section times length, working for any prism."], ["Capacity conversions", "One cubic centimetre holds one millilitre; one thousand cubic centimetres hold one litre."], ["Square and cube units", "Square the length factor for area units; cube it for volume units."], ["Scaling area and volume", "Multiplying lengths by k scales area by k squared and volume by k cubed."]],
      qs: [
        { q: "Which capacity conversion is correct?", o: ["1,000 cm³ equals 1 litre, and 1 cm³ equals 1 ml", "100 cm³ equals 1 litre, and 1 cm³ equals 10 ml", "100 cm³ equals 1 litre, and 1 cm³ equals 1 ml", "1,000 cm³ equals 1 ml, and 1 m³ equals 100 litres"], a: 0, e: "A 10 cm cube has volume 10 × 10 × 10 = 1,000 cm³ = 1 litre, so each 1 cm³ holds exactly 1 ml." },
        { q: "A triangular prism is 12 cm long. Its triangular cross-section has base 8 cm and perpendicular height 5 cm. What is its volume?", o: ["120 cm³", "240 cm³", "480 cm³", "960 cm³"], a: 1, e: "The triangular cross-section has area ½ × 8 × 5 = 20 cm², so volume = 20 × 12 = 240 cm³." }
      ]
    },
    cylinders: {
      title: "Stretch: cylinders",
      words: [["Cylinder", "Circular prism whose cross-section is a circle of radius r."], ["Cylinder volume formula", "Volume equals pi times radius squared times height."], ["Curved surface area", "Unrolls into a rectangle of height h and width two times pi times radius."], ["Closed cylinder surface area", "Two times pi times radius squared, plus two times pi times radius times height."], ["Diameter trap", "Halve diameter for radius first; using diameter makes circular area four times too big."]],
      qs: [
        { q: "When you cut and unroll the curved surface of a cylinder with radius r and height h, what flat shape do you get?", o: ["A triangle with base 2πr and height h", "A rectangle with width πr² and height h", "A rectangle with width 2πr and height h", "A circle with radius r + h"], a: 2, e: "The curved label wraps once round the circular end, so unrolled it becomes a rectangle of width 2πr and height h." },
        { q: "A cylindrical tin has height 5 cm and diameter 8 cm. What is its exact volume in terms of π?", o: ["40π cm³", "80π cm³", "160π cm³", "320π cm³"], a: 1, e: "Halve the diameter first to get r = 4 cm, then V = π × 4² × 5 = 80π cm³." }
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
