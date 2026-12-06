/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Algebra", "Arithmetic with numbers left blank, following the exact same rules as ordinary arithmetic."], ["Test it with numbers", "Plug in a chosen number to check whether an algebraic statement really works."], ["Everyone gets a handshake", "Multiply every term inside a bracket by the term outside it."]],
      qs: [
        { q: "In the cold open, what does Mrs Tan say you should do whenever you are unsure about an algebra rule?", o: ["Drop the letters and add the numbers", "Test it with numbers", "Multiply only the first term in a bracket", "Ignore negative signs until the final step"], a: 1, e: "Mrs Tan explains that algebra is arithmetic with numbers left blank, so you can test any rule with numbers." },
        { q: "A student writes 3(x + 5) = 3x + 5. If you test x = 0, what values do the left and right sides give?", o: ["Left is 8, right is 5", "Left is 15, right is 15", "Left is 5, right is 5", "Left is 15, right is 5"], a: 3, e: "At x = 0, the left side is 3(0 + 5) = 15 while the right side is 3(0) + 5 = 5, proving the statement is false." }
      ]
    },
    language: {
      title: "Expressions, equations & identities",
      words: [["Expression", "A combination of numbers and letters with no equals sign."], ["Equation", "A statement with an equals sign, true only for particular values."], ["Identity", "A statement that is identically equal for every value of the letters."], ["Formula", "A rule using an equals sign to link two or more real quantities."], ["Coefficient", "The number multiplying the letters in a term, including the sign in front."], ["Constant", "A term containing no letter, including the sign in front of it."]],
      qs: [
        { q: "Which type of algebraic statement is true for EVERY value of the letter and uses the ≡ symbol?", o: ["Identity", "Equation", "Expression", "Formula"], a: 0, e: "An identity uses ≡ ('is identically equal to') because both sides are equal for every value of the letter." },
        { q: "In the expression 5p² − p + 3q − 8, what is the coefficient of p?", o: ["5", "1", "−1", "−8"], a: 2, e: "The p-term is −p, which means −1 × p, so the coefficient of p is −1 (5p² is a separate term)." }
      ]
    },
    simplify: {
      title: "Simplifying & index laws",
      words: [["Like terms", "Terms with the exact same letters raised to the exact same powers."], ["Collecting like terms", "Add or subtract coefficients of like terms, keeping each sign with its term."], ["Multiplying powers", "When multiplying terms with the same base, add the indices together."], ["Dividing powers", "When dividing terms with the same base, subtract the second index from the first."], ["Power of a power", "Multiply the indices together, and raise any coefficient inside the bracket too."], ["Zero index", "Any nonzero number or letter raised to the power of zero equals one."]],
      qs: [
        { q: "Which pair of terms are like terms and can be combined by addition or subtraction?", o: ["4x and 4x²", "5ab and −2ba", "3a²b and 3ab²", "3x and 2y"], a: 1, e: "Like terms have the exact same letters and powers, and ab is the same product as ba, so 5ab and −2ba match." },
        { q: "What is (2k³)² ÷ k⁴ in its simplest form?", o: ["4k²", "2k²", "4k", "4k¹⁰"], a: 0, e: "Raise both parts in the bracket to get (2k³)² = 4k⁶, then subtract indices when dividing: 4k⁶ ÷ k⁴ = 4k²." }
      ]
    },
    subst: {
      title: "Substitution & BIDMAS",
      words: [["Substitution", "Replacing each letter in an expression or formula with its given numerical value."], ["BIDMAS", "Order of operations: Brackets, Indices, Division and Multiplication, then Addition and Subtraction."], ["Bracket every value", "Put substituted numbers inside brackets so signs and powers act on the whole value."], ["Indices before multiplying", "Evaluate any power before multiplying by the coefficient in front of the letter."], ["Squaring a negative", "A negative number squared is positive, while a negative number cubed stays negative."]],
      qs: [
        { q: "Why does typing −3² into a calculator give −9 instead of 9?", o: ["Because squaring any negative number always gives a negative answer", "Because calculators always ignore brackets around negative numbers", "Because under BIDMAS the index squares 3 first, and the minus sign is applied afterwards", "Because multiplication is done before indices in BIDMAS"], a: 2, e: "Under BIDMAS, indices come before the minus sign, so −3² means −(3²) = −9; use (−3)² to square −3." },
        { q: "What is the value of 7 − 3x² when x = −2?", o: ["−29", "19", "5", "−5"], a: 3, e: "Bracket the value: 7 − 3(−2)² = 7 − 3(4) = 7 − 12 = −5 (indices first, then multiply, then subtract)." }
      ]
    },
    expand: {
      title: "Expanding single & double brackets",
      words: [["Expanding brackets", "Multiplying the term outside a bracket by every single term inside it."], ["Distributive law", "Multiplying a sum by a term equals multiplying each term separately, then adding."], ["Negative outside a bracket", "A negative term outside multiplies every term inside, flipping every sign."], ["Expand and simplify", "Multiply out each bracket first, then collect all like terms together."], ["FOIL", "First, Outer, Inner, Last: the four products when expanding double brackets."], ["Squaring a bracket", "Multiply the bracket by itself as double brackets, never just square each term."]],
      qs: [
        { q: "In the double-bracket mnemonic FOIL, what do the letters stand for?", o: ["Factor, Order, Index, Last", "First, Outer, Inner, Last", "First, Opposite, Inside, Linear", "Formula, Outer, Index, Like"], a: 1, e: "FOIL stands for First, Outer, Inner, Last, reminding you to find all four products when expanding double brackets." },
        { q: "Expand and simplify 4(x + 3) − 2(3x − 5).", o: ["−2x + 22", "−2x + 2", "10x + 22", "−2x − 2"], a: 0, e: "Expanding gives 4x + 12 − 6x + 10 (since −2 × −5 = +10), which simplifies to −2x + 22." }
      ]
    },
    factor: {
      title: "Factorising into brackets",
      words: [["Factorising", "Writing an expression as a product with brackets, the exact reverse of expanding."], ["Highest common factor", "The largest number and lowest shared letter powers dividing every term exactly."], ["Fully factorised", "Factorised so the terms left inside the bracket share no common factor except one."], ["Leaving a one", "When a term equals the highest common factor, dividing it leaves one inside."], ["Expand to check", "Multiply out your factorised brackets to confirm you get the original expression back."]],
      qs: [
        { q: "When is an algebraic expression considered fully factorised?", o: ["When all brackets have been multiplied out completely", "When any common factor greater than 1 has been taken outside", "When the terms left inside the bracket have no common factor except 1", "When every term inside the bracket is a positive constant"], a: 2, e: "Taking out the highest common factor (HCF) leaves no common factor other than 1 inside the bracket." },
        { q: "Factorise fully: 15y² − 5y.", o: ["5(3y² − y)", "5y(3y)", "5y(3y − 5)", "5y(3y − 1)"], a: 3, e: "The HCF of 15y² and −5y is 5y; dividing gives 3y and −1, leaving 5y(3y − 1) (never drop the −1)." }
      ]
    },
    formulae: {
      title: "Formulae & changing the subject",
      words: [["Subject of a formula", "The single letter standing alone on one side of a formula."], ["Changing the subject", "Rearranging a formula so a different letter stands alone on one side."], ["Inverse operations", "Opposite operations that undo each other: addition with subtraction, multiplication with division."], ["Socks and shoes", "Undo operations on the new subject in reverse order, starting with the last step."], ["Balance view", "Keep a formula true by performing the exact same inverse operation on both sides."], ["Writing a formula", "Work out a numerical example first, then replace the number with a letter."]],
      qs: [
        { q: "When changing the subject of a formula using the 'socks and shoes' rule, which operation on the new subject should you undo first?", o: ["The operation that was applied to the new subject first", "The operation that was applied to the new subject last", "Any multiplication before any addition or subtraction", "Any square root before any division"], a: 1, e: "Just as shoes go on last and come off first, undo the operation applied to the new subject last first." },
        { q: "Make x the subject of the formula y = 5x − 8.", o: ["x = y/5 + 8", "x = (y − 8)/5", "x = (y + 8)/5", "x = 5y + 8"], a: 2, e: "Undo − 8 first by adding 8 to get y + 8 = 5x, then divide both sides by 5 to get x = (y + 8)/5." }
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
