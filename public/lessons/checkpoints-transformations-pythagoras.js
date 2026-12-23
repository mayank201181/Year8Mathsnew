/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Transformation", "A move answering where each point goes: a slide, flip, turn, or enlargement."], ["Centre and direction", "Extra details needed alongside an angle so a rotation lands in one exact place."], ["Rectangle diagonal trap", "Folding a non-square rectangle along its diagonal does not match the corners."]],
      qs: [
        { q: "According to Mrs Tan, what one question does every transformation answer?", o: ["How many sides does the shape have?", "Where does each point go?", "What is the perimeter of the shape?", "Does the shape contain a right angle?"], a: 1, e: "Mrs Tan explains that every transformation asks one question: where each point goes." },
        { q: "Sam tells a classmate, 'Rotate this triangle 90 degrees.' Why could the classmate draw a different image from Sam's?", o: ["A triangle cannot be rotated by 90 degrees", "Rotating a triangle changes its side lengths", "Sam did not give the centre of rotation or the direction", "Sam forgot to say whether the triangle is right-angled"], a: 2, e: "Giving only the angle leaves out the centre and direction, so the triangle can land in different places." }
      ]
    },
    symmetry: {
      title: "Line & rotational symmetry",
      words: [["Line symmetry", "Folding a shape along a mirror line so both halves match exactly."], ["Rotational symmetry", "A shape fitting onto its outline after turning less than 360 degrees."], ["Order of rotational symmetry", "Times a shape fits in one full turn; no rotational symmetry is order 1."], ["Regular polygon symmetry", "A regular n-sided polygon has n mirror lines and rotational symmetry of order n."], ["Smallest turn angle", "Smallest turn equals 360 degrees divided by the order of rotational symmetry."], ["Parallelogram symmetry", "A general parallelogram has 0 lines of symmetry yet rotational symmetry of order 2."]],
      qs: [
        { q: "A shape has no rotational symmetry. What is its order of rotational symmetry?", o: ["Order 1", "Order 0", "Order 2", "Order 360"], a: 0, e: "Every shape fits onto its own outline once at a full 360-degree turn, so no rotational symmetry is order 1, never 0." },
        { q: "A tile design fits onto its outline after a smallest turn of 45 degrees. What is its order of rotational symmetry?", o: ["4", "6", "9", "8"], a: 3, e: "Divide a full turn of 360 degrees by the smallest turn: 360 ÷ 45 = 8, so the order is 8." }
      ]
    },
    translation: {
      title: "Translations & column vectors",
      words: [["Translation", "Sliding every point the same distance and direction without turning, flipping, or resizing."], ["Column vector", "Two stacked numbers: top is right or left, bottom is up or down."], ["Congruent", "Identical in both shape and size; translations always produce a congruent image."], ["Finding a translation vector", "Subtract object coordinates from image coordinates: image minus object for x, then y."], ["Reversing and combining vectors", "Reverse by changing both signs; combine two translations by adding part by part."]],
      qs: [
        { q: "What movement does the column vector (−4 over 3) describe?", o: ["4 down and 3 right", "4 right and 3 down", "4 left and 3 up", "3 left and 4 up"], a: 2, e: "The top number gives the sideways move (negative means left) and the bottom gives up or down (positive means up), so 4 left and 3 up." },
        { q: "A translation maps vertex A(3, −2) onto its image A′(−1, 5). What is the column vector of this translation?", o: ["(4 over −7)", "(−4 over 7)", "(−4 over 3)", "(7 over −4)"], a: 1, e: "Subtract image minus object: x changes by −1 − 3 = −4 and y changes by 5 − (−2) = 7, giving (−4 over 7)." }
      ]
    },
    reflection: {
      title: "Reflections & mirror lines",
      words: [["Reflection", "Flipping a shape across a mirror line into a reversed, congruent image."], ["Vertical mirror line", "A line x equals a stands vertically; the y-axis is x equals 0."], ["Horizontal mirror line", "A line y equals b lies horizontally; the x-axis is y equals 0."], ["Reflection in y equals x", "Swaps the two coordinates so a point x, y maps to y, x."], ["Reflection in y equals minus x", "Swaps the coordinates and changes both signs, giving minus y, minus x."], ["Perpendicular bisector", "A line that cuts another line in half at 90 degrees; a mirror line does this to every point-to-image join."]],
      qs: [
        { q: "Which statement about mirror lines on a coordinate grid is correct?", o: ["The line y = 3 is vertical, and the x-axis is x = 0", "The line x = 3 is horizontal, and the y-axis is y = 0", "The line y = 3 is diagonal, and points on a mirror line move twice as far", "The line x = 3 is vertical, and the y-axis is x = 0"], a: 3, e: "Lines of the form x = a stand vertically, so x = 3 is vertical and the y-axis is x = 0." },
        { q: "What is the image of the point (3, −2) when it is reflected in the diagonal mirror line y = −x?", o: ["(2, −3)", "(−2, 3)", "(−3, 2)", "(−2, −3)"], a: 0, e: "Reflecting in y = −x maps (x, y) to (−y, −x): swap (3, −2) to (−2, 3) and change both signs to get (2, −3)." }
      ]
    },
    rotation: {
      title: "Rotations & turning points",
      words: [["Rotation", "Turning every point about a fixed centre at equal distance, giving a congruent image."], ["CAD rule", "Describe a rotation by Centre, Angle, and Direction; 180 degrees needs no direction."], ["90-degree anticlockwise rule", "About the origin, a 90-degree anticlockwise turn maps x, y to minus y, x."], ["90-degree clockwise rule", "About the origin, a 90-degree clockwise turn maps x, y to y, minus x."], ["180-degree half-turn", "About the origin it maps x, y to minus x, minus y."], ["Centre of a half-turn", "The midpoint halfway between any original point and its 180-degree rotated image."]],
      qs: [
        { q: "Which three details does the CAD rule say you need to describe a rotation fully?", o: ["Coordinates, Area, and Distance", "Column vector, Axis, and Diagonal", "Centre, Angle, and Direction", "Centre, Axis, and Distance"], a: 2, e: "CAD stands for Centre, Angle, and Direction, though a 180-degree half-turn needs no direction because both ways land in the same place." },
        { q: "Point P(4, 3) is rotated 90° anticlockwise about the centre C(1, 2). What are the coordinates of the image P′?", o: ["(0, 5)", "(2, −1)", "(−3, 4)", "(−2, 1)"], a: 0, e: "The step from C(1, 2) to P(4, 3) is 3 right and 1 up; turned 90° anticlockwise it becomes 1 left and 3 up, landing at (1 − 1, 2 + 3) = (0, 5)." }
      ]
    },
    enlargement: {
      title: "Enlargements & scale factor",
      words: [["Enlargement", "Resizing a shape while keeping every angle equal, producing a similar image."], ["Scale factor", "Image length divided by matching object length; fractions like one half shrink shapes."], ["SC rule", "Describe an enlargement with its Scale factor and its Centre of enlargement."], ["Centre of enlargement", "The fixed point from which object distances are multiplied by the scale factor."], ["Ray lines", "Straight lines drawn through matching object and image vertices that meet at the centre."], ["Area scale factor", "Under scale factor k, lengths and perimeter multiply by k, area by k squared."]],
      qs: [
        { q: "How do you find the centre of an enlargement when you are given the object and its image?", o: ["Find the midpoint of one object vertex and its matching image vertex", "Measure along the longest side of the object from its edge", "Divide an image side length by the matching object side length", "Draw ray lines through matching pairs of vertices and see where they meet"], a: 3, e: "Ray lines drawn through matching object and image vertices trace back to meet at the centre of enlargement." },
        { q: "A rectangle measuring 2 cm by 5 cm (area 10 cm²) is enlarged by scale factor 3. What is the area of the enlarged rectangle?", o: ["30 cm²", "90 cm²", "60 cm²", "180 cm²"], a: 1, e: "Each side triples to 6 cm by 15 cm, so the area is 6 × 15 = 90 cm², which is 3² = 9 times the original 10 cm²." }
      ]
    },
    describe: {
      title: "Describing moves, congruent & similar",
      words: [["Describing fully", "Naming the single transformation plus every detail needed to fix one exact image."], ["Single transformation", "Giving one move only, never combining two separate moves when one is asked."], ["Congruent images", "Identical shape and size, produced by every translation, reflection, and rotation."], ["Similar images", "Equal angles and sides in the same ratio, produced by any enlargement."], ["Two perpendicular reflections", "Two reflections across perpendicular mirror lines combine into one 180-degree rotation where they cross."]],
      qs: [
        { q: "Which transformations always produce an image that is congruent to the object?", o: ["Translations, reflections, and rotations", "Translations, reflections, and enlargements", "Enlargements and rotations only", "All four transformations, including enlargements of any scale factor"], a: 0, e: "Translations, reflections, and rotations preserve lengths and angles to give congruent images, whereas enlargements give similar images." },
        { q: "A shape is reflected in the x-axis and then reflected in the y-axis, sending vertex (3, 2) to (−3, −2). Which single transformation maps the original shape directly to the final image?", o: ["Reflection in the line y = −x", "Rotation of 90° clockwise about (0, 0)", "Reflection in the line y = x", "Rotation of 180° about (0, 0)"], a: 3, e: "Two reflections across perpendicular mirror lines cancel the mirror reversal and map every (x, y) to (−x, −y), which is a single rotation of 180° about (0, 0)." }
      ]
    },
    pythagoras: {
      title: "Pythagoras' theorem (Stretch)",
      words: [["Pythagoras' theorem", "In any right-angled triangle, a squared plus b squared equals c squared."], ["Hypotenuse", "The longest side of a right-angled triangle, always opposite the 90-degree angle."], ["Finding the hypotenuse", "Square both shorter sides, add the squares together, then take the square root."], ["Finding a shorter side", "Square the hypotenuse, subtract the known shorter side squared, then take the square root."], ["Pythagorean triple", "Three whole numbers fitting a squared plus b squared equals c squared."]],
      qs: [
        { q: "Which triangles does Pythagoras' theorem apply to, and how do you find a shorter side?", o: ["Any triangle; add the two side lengths squared, then square-root", "Right-angled triangles only; subtract the known side squared from the hypotenuse squared, then square-root", "Right-angled triangles only; add the known side squared and the hypotenuse squared, then square-root", "Right-angled triangles only; subtract the known side directly from the hypotenuse without squaring"], a: 1, e: "Pythagoras' theorem works for right-angled triangles only: add the squares for the hypotenuse, or subtract the known side squared from the hypotenuse squared then square-root for a shorter side." },
        { q: "A right-angled triangle has a hypotenuse of 17 cm and one shorter side of 8 cm. What is the length of the other shorter side?", o: ["9 cm", "225 cm", "15 cm", "18.8 cm"], a: 2, e: "Because a shorter side is missing, subtract the squares: 17² − 8² = 289 − 64 = 225, then square-root to get 15 cm." }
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
