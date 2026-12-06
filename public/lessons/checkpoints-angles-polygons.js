/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Not drawn to scale", "A sketch where angles must be calculated using facts, never measured with a protractor."], ["Angles on a straight line", "Neighbouring angles forming a straight line always add to 180 degrees."], ["Vertically opposite angles", "Equal angles directly across from each other where two straight lines cross."]],
      qs: [
        { q: "Why should you never use a protractor on a diagram stamped 'NOT DRAWN TO SCALE'?", o: ["Protractors only measure angles smaller than 90°", "The diagram is only a sketch, so you must calculate angles using angle facts", "Angles on a sketch add up to 180° instead of 360°", "Vertically opposite angles cannot be measured with a protractor"], a: 1, e: "A diagram not drawn to scale is only a sketch, so measured angles are unreliable and you must calculate them using angle facts." },
        { q: "Two straight lines cross, and one of the four angles is 54°. Without measuring, what are the other three angles?", o: ["54°, 36° and 36°", "54°, 136° and 136°", "54°, 126° and 126°", "102°, 102° and 102°"], a: 2, e: "The vertically opposite angle is 54°, and each straight-line neighbour is 180° − 54° = 126°." }
      ]
    },
    facts: {
      title: "Angle facts & reasons",
      words: [["Acute angle", "An angle measuring less than 90 degrees."], ["Obtuse angle", "An angle measuring between 90 degrees and 180 degrees."], ["Reflex angle", "An angle measuring between 180 degrees and 360 degrees."], ["Angles around a point", "All angles meeting at a single point add to 360 degrees."], ["Three-letter angle notation", "In angle ABC, the middle letter B marks the corner where the angle sits."], ["Give reasons", "Write the angle fact in words for every angle you calculate."]],
      qs: [
        { q: "An angle measures 215°. How is it classified?", o: ["Reflex angle", "Obtuse angle", "Acute angle", "Straight angle"], a: 0, e: "A reflex angle measures between 180° and 360°, so 215° is a reflex angle." },
        { q: "Four angles meet at a point: 2x, 3x, 5x and a right angle. What is the size of the angle 3x?", o: ["27°", "54°", "108°", "81°"], a: 3, e: "Angles around a point add to 360°, so 10x + 90 = 360, giving x = 27 and 3x = 81°." }
      ]
    },
    parallel: {
      title: "Angles in parallel lines",
      words: [["Parallel lines", "Lines pointing in the same direction that never meet, marked with matching arrows."], ["Transversal", "A straight line that crosses two or more other lines."], ["Corresponding angles", "Equal angles in the same position at each parallel crossing, forming an F shape."], ["Alternate angles", "Equal angles between parallel lines on opposite sides of the transversal, Z shape."], ["Co-interior angles", "Allied angles inside parallel lines on the same side; they add to 180 degrees."], ["Construction line", "An extra line, such as another parallel, added to link angles in a chain."]],
      qs: [
        { q: "Which written reason is accepted in exams for two equal angles sitting between parallel lines on opposite sides of a transversal?", o: ["Z angles are equal", "Alternate angles are equal", "Co-interior angles are equal", "Corresponding angles add to 180°"], a: 1, e: "Angles between parallel lines on opposite sides of the transversal are alternate angles; always write 'alternate angles are equal', never 'Z angles'." },
        { q: "Two co-interior angles between a pair of parallel lines are (4x + 5)° and (2x + 25)°. What is the size of the smaller angle?", o: ["75°", "45°", "25°", "105°"], a: 0, e: "Co-interior angles add to 180°, so 6x + 30 = 180, giving x = 25; the angles are 105° and 75°, so the smaller is 75°." }
      ]
    },
    triangles: {
      title: "Angles in triangles",
      words: [["Triangle angle sum", "The three interior angles of any triangle always add to 180 degrees."], ["Equilateral triangle", "A triangle with three equal sides and all three angles equal to 60 degrees."], ["Isosceles triangle", "A triangle with two equal sides and two equal base angles opposite them."], ["Apex angle", "The angle between the two equal sides of an isosceles triangle."], ["Exterior angle of a triangle", "Formed by extending a side; equals the sum of the two interior opposite angles."], ["Split into cases", "Check every valid option when an isosceles angle could be apex or base."]],
      qs: [
        { q: "What does the exterior angle of a triangle always equal?", o: ["Half the sum of the three interior angles", "The difference between the two interior opposite angles", "The sum of the two interior opposite angles", "180° minus the sum of the two interior opposite angles"], a: 2, e: "The exterior angle of a triangle always equals the sum of the two interior opposite angles (d = a + b)." },
        { q: "One angle of an isosceles triangle is 70°. What are the two possible pairs of other angles?", o: ["55° and 55° only", "70° and 40°, or 55° and 55°", "70° and 110°, or 55° and 55°", "70° and 40°, or 60° and 50°"], a: 1, e: "Split into cases: if 70° is a base angle the others are 70° and 40°; if 70° is the apex they are (180° − 70°) ÷ 2 = 55° each." }
      ]
    },
    quads: {
      title: "Quadrilaterals & family tree",
      words: [["Quadrilateral angle sum", "The four interior angles of any quadrilateral always add to 360 degrees."], ["Diagonal", "A straight line joining two opposite corners of a quadrilateral."], ["Bisect", "Two diagonals bisect each other when each cuts the other exactly in half."], ["Rhombus", "A quadrilateral with four equal sides whose diagonals bisect each other at 90 degrees."], ["Trapezium", "A quadrilateral with one pair of parallel sides and equal diagonals if isosceles."], ["Quadrilateral family tree", "Hierarchy where special shapes inherit properties: every square is a rectangle and rhombus."]],
      qs: [
        { q: "Which statement about the quadrilateral family tree is true?", o: ["Every rectangle is a square", "Every parallelogram is a rhombus", "Every kite is a parallelogram", "Every square is both a rectangle and a rhombus"], a: 3, e: "A square has four right angles (so it is a rectangle) and four equal sides (so it is a rhombus)." },
        { q: "A quadrilateral's diagonals are equal in length and bisect each other, but they do not cross at 90°. What is the most specific name for the shape?", o: ["Rectangle", "Rhombus", "Isosceles trapezium", "Square"], a: 0, e: "Bisecting diagonals place it in the parallelogram family, equal diagonals narrow it to a rectangle or square, and not meeting at 90° leaves a rectangle." }
      ]
    },
    polygons: {
      title: "Angles in polygons",
      words: [["Regular polygon", "A closed shape with straight sides, all sides equal and all angles equal."], ["Exterior angle sum", "The exterior angles of any polygon always add up to 360 degrees."], ["Interior angle sum", "For n sides, interior angle sum equals n minus two, times 180 degrees."], ["Regular exterior angle", "Equals 360 degrees divided by the number of sides, found first."], ["Interior plus exterior", "At every corner, the interior angle plus the exterior angle equals 180 degrees."], ["Finding the number of sides", "For a regular polygon, sides equal 360 degrees divided by one exterior angle."]],
      qs: [
        { q: "For a regular polygon with n sides, what does 360° ÷ n calculate?", o: ["Each interior angle of the polygon", "The sum of all interior angles", "Each exterior angle of the polygon", "The number of triangles inside the polygon"], a: 2, e: "Exterior angles of any polygon sum to 360°, so 360° ÷ n gives each exterior angle of a regular polygon." },
        { q: "Each interior angle of a regular polygon is 162°. How many sides does the polygon have?", o: ["10", "20", "18", "22"], a: 1, e: "First find the exterior angle, 180° − 162° = 18°, then divide: n = 360° ÷ 18° = 20 sides." }
      ]
    },
    symproof: {
      title: "Symmetry, tessellation & proofs",
      words: [["Line symmetry", "A mirror line splits a shape into two halves that fold to match exactly."], ["Rotational symmetry", "Order counts full turn fits; smallest turn equals 360 degrees divided by order."], ["Regular polygon symmetry", "A regular n sided polygon has n lines of symmetry and rotational order n."], ["Tessellation", "Tiling without gaps or overlaps; angles meeting at each point total 360 degrees."], ["Geometric proof", "A chain of statement and reason steps using letters to prove every case."], ["Counterexample", "A single example that shows a general mathematical claim is false."]],
      qs: [
        { q: "Why does measuring 20 different triangles NOT prove that an exterior angle always equals the sum of the two interior opposite angles?", o: ["You must measure at least 100 triangles before a rule is proved", "The rule only holds for equilateral and isosceles triangles", "A geometric proof can only use a protractor on right-angled triangles", "Examples only check specific cases; a proof uses letters and justified steps for every triangle"], a: 3, e: "Checking examples cannot cover infinitely many triangles; a geometric proof uses letters and statement-then-reason steps so it holds for every case." },
        { q: "A regular polygon fits onto its own outline after a smallest rotation of 36°. How many lines of symmetry does it have, and what is each interior angle?", o: ["5 lines of symmetry and 144°", "10 lines of symmetry and 154°", "10 lines of symmetry and 144°", "12 lines of symmetry and 150°"], a: 2, e: "The order is 360° ÷ 36° = 10, so it has 10 sides and 10 lines of symmetry, and each interior angle is 180° − 36° = 144°." }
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
