/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Protractor scales", "Two opposite scales whose readings at any mark always add to 180 degrees."], ["Acute angle", "An angle more than 0 degrees and smaller than a right angle."], ["Bearing", "A direction measured clockwise from North and written using three digits."]],
      qs: [
        { q: "What do the two scale readings at the same mark on a protractor always add up to?", o: ["90°", "180°", "270°", "360°"], a: 1, e: "The inner and outer protractor scales run in opposite directions, so two readings at any mark always sum to 180°." },
        { q: "An orienteering route heads 35° clockwise from North. How must this direction be written as a bearing?", o: ["35°", "350°", "035°", "145°"], a: 2, e: "Bearings are measured clockwise from North and always written with three digits, so 35° becomes 035°." }
      ]
    },
    angles: {
      title: "Measuring angles & triangles",
      words: [["Reflex angle", "Angle between 180 and 360 degrees, found as 360 minus the inside angle."], ["Triangle inequality", "The two shorter sides must add to more than the longest side."], ["SSS construction", "Drawing a triangle from three given sides using a ruler and compasses."], ["SAS construction", "Drawing a triangle from two sides and the angle between them."], ["ASA construction", "Drawing a triangle from two angles and the side between them."], ["Construction arcs", "Visible compass marks left on a drawing to show accurate geometric working."]],
      qs: [
        { q: "Which three pieces of information define an SAS triangle construction?", o: ["Three side lengths only", "Two angles and the side between them", "Two sides and an angle not between them", "Two sides and the angle between them"], a: 3, e: "SAS stands for Side-Angle-Side: two sides and the angle directly between them." },
        { q: "Which set of three side lengths can form a closed triangle?", o: ["3 cm, 5 cm, 8 cm", "4 cm, 5 cm, 10 cm", "5 cm, 6 cm, 10 cm", "2 cm, 6 cm, 9 cm"], a: 2, e: "By the triangle inequality, the two shorter sides must add to more than the longest: 5 + 6 = 11 > 10, while the other sets do not." }
      ]
    },
    bisectors: {
      title: "Bisectors & perpendiculars",
      words: [["Equidistant", "Being at the exact same distance from two points or two lines."], ["Perpendicular bisector", "Line through the midpoint at 90 degrees; every point is equidistant from both ends."], ["Angle bisector", "Line halving an angle; every point on it is equidistant from both arms."], ["Congruent triangles", "Triangles that are identical in shape and size, such as by SSS."], ["Perpendicular distance", "The shortest distance from a point to a line, meeting it at 90 degrees."], ["Hypotenuse", "The longest side of a right-angled triangle, opposite the right angle."]],
      qs: [
        { q: "When constructing the perpendicular bisector of a line segment AB with compasses, how must the compasses be set?", o: ["More than half of AB, using the same width from both ends", "Less than half of AB, using the same width from both ends", "Exactly half of AB, so the arcs just touch at the midpoint", "More than half of AB, widening the compasses before drawing from B"], a: 0, e: "The compass width must exceed half of AB so the arcs cross twice, and stay identical from A and B so both crossings are equidistant from A and B." },
        { q: "In triangle ABC, angle A = 64° and angle B = 42°. The angle bisector of angle A meets side BC at D. What is angle ADB?", o: ["64°", "74°", "84°", "106°"], a: 3, e: "Bisecting angle A gives angle BAD = 32°, so in triangle ABD, angle ADB = 180° − 32° − 42° = 106°." }
      ]
    },
    bearings: {
      title: "Three-figure bearings",
      words: [["N-C-3 rule", "Measure bearings from North, turn clockwise, and always write three figures."], ["Compass bearings", "North is 000, East 090, South 180, West 270 degrees, with halfway points between."], ["Bearing of B from A", "Stand at A, draw a North line, and measure clockwise to face B."], ["Bearings over 180 degrees", "Equal to 360 degrees minus the anticlockwise angle measured from North."], ["Intersecting bearings", "Two bearing lines from different stations cross to pinpoint an unknown position."]],
      qs: [
        { q: "What is the three-figure bearing of south-west (SW)?", o: ["135°", "225°", "270°", "315°"], a: 1, e: "South is 180° and West is 270°, so south-west is halfway between them at 180° + 45° = 225°." },
        { q: "At point P, the line PQ is 64° anticlockwise from the North line. What is the bearing of Q from P?", o: ["064°", "116°", "244°", "296°"], a: 3, e: "Bearings are always measured clockwise from North at P, so subtract the anticlockwise angle from 360°: 360° − 64° = 296°." }
      ]
    },
    backbearings: {
      title: "Back bearings & turns",
      words: [["Back bearing", "The return bearing of A from B, differing by 180 degrees."], ["Back bearing rule", "Add 180 degrees if under 180; subtract 180 degrees if 180 or more."], ["Parallel North lines", "North lines at different points are parallel, allowing alternate and co-interior angle rules."], ["Alternate angles", "Equal angles between parallel lines that prove back bearings differ by 180 degrees."], ["Angle at a turning point", "Angle between two journey legs, found from a North line and back bearing."]],
      qs: [
        { q: "How do you calculate a back bearing from a bearing that is 180° or more?", o: ["Add 180° to the bearing", "Subtract the bearing from 360°", "Subtract the bearing from 180°", "Subtract 180° from the bearing"], a: 3, e: "When a bearing is 180° or more, subtract 180° to reverse direction while staying in 000°–359°." },
        { q: "A cyclist rides from A to B on a bearing of 080°, then from B to C on a bearing of 210°. What is angle ABC?", o: ["50°", "70°", "110°", "130°"], a: 0, e: "At B, the back bearing to A is 080° + 180° = 260°, so angle ABC = 260° − 210° = 50°." }
      ]
    },
    scales: {
      title: "Scale drawings & journeys",
      words: [["Scale drawing", "An accurate drawing scaling all lengths equally while keeping every angle unchanged."], ["Ratio scale", "A map scale written without units because both sides use the exact same unit."], ["Unit conversion chain", "One kilometre equals 1000 metres, which equals 100 000 centimetres."], ["Scale conversion rule", "Map to real means multiply by the scale; real to map means divide."], ["New parallel North line", "A fresh North line drawn parallel at each turning point in a journey."]],
      qs: [
        { q: "In an accurate scale drawing of a journey, how do lengths and angles compare to real life?", o: ["Lengths are scaled equally, while all angles stay unchanged", "Both lengths and angles are divided by the scale factor", "Angles are scaled equally, while all lengths stay unchanged", "Both lengths and angles are multiplied by the scale factor"], a: 0, e: "A scale drawing scales every length by the same factor while keeping every angle identical, so bearings can be measured straight off the map." },
        { q: "A map has a scale of 1 : 25 000. A straight trail is 2 km long in real life. How long is the trail on the map?", o: ["0.8 cm", "5 cm", "8 cm", "80 cm"], a: 2, e: "Convert 2 km to 200 000 cm (1 km = 100 000 cm), then divide by the scale: 200 000 ÷ 25 000 = 8 cm." }
      ]
    },
    loci: {
      title: "Loci & special angles",
      words: [["Locus", "The set of all points that obey a given geometric rule."], ["Running-track locus", "Points at a fixed distance from a line segment, forming parallel lines and semicircles."], ["Dashed vs solid boundary", "Dashed excludes the boundary for less than; solid includes it for at least."], ["Constructing 60 degrees", "Equal compass radii form an equilateral triangle whose angles are each 60 degrees."], ["Special bisected angles", "Bisecting 60 degrees gives 30 degrees; bisecting 90 degrees gives 45 then 22.5 degrees."], ["Regular hexagon construction", "Stepping a circle's radius around its edge fits exactly six times."]],
      qs: [
        { q: "What is the locus of all points that are equidistant from two straight lines that meet?", o: ["A circle centred at their meeting point", "The perpendicular bisector of a segment", "The angle bisector of the lines", "A running-track shape around both lines"], a: 2, e: "Every point on an angle bisector is the same distance from both arms, so the locus equidistant from two meeting lines is their angle bisector." },
        { q: "Using compasses and a straight edge, you construct a 60° angle, bisect it, and then bisect one of the halves again. What size angle do you get?", o: ["10°", "15°", "22.5°", "30°"], a: 1, e: "Bisecting 60° once gives 30°, and bisecting 30° again gives 15°." }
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
