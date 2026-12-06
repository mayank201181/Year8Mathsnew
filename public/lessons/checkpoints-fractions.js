/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Fraction", "A single number with one exact position on the number line."], ["Same-size pieces", "The golden rule that lets fractions behave just like whole numbers."]],
      qs: [
        { q: "What golden rule makes fractions behave just like whole numbers?", o: ["Always add the numerators and denominators separately", "Make the pieces the same size first", "Convert every fraction into a whole number first", "Always place the larger number on top"], a: 1, e: "Making the pieces the same size lets fractions act just like whole numbers." },
        { q: "A student writes 1/2 + 1/3 = 2/5. Making the pieces the same size in tenths, how can you prove 2/5 is wrong?", o: ["1/2 is 5/10 and 2/5 is 4/10, so 2/5 is smaller than 1/2", "1/2 is 2/10 and 2/5 is 4/10, so 2/5 is bigger than 1", "1/2 is 5/10 and 2/5 is 6/10, so 2/5 is bigger than 1", "1/2 is 5/10 and 2/5 is 5/10, so adding 1/3 changed nothing"], a: 0, e: "In tenths, 1/2 = 5/10 and 2/5 = 4/10, so adding two positive fractions wrongly gave a smaller answer." }
      ]
    },
    compare: {
      title: "Equivalent fractions & ordering",
      words: [["Numerator and denominator", "Top counts how many pieces you have; bottom counts equal pieces per whole."], ["Equivalent fractions", "Same value, made by multiplying or dividing both parts by one non-zero number."], ["Simplify with HCF", "Divide numerator and denominator by their highest common factor for simplest form."], ["Common denominator", "A shared bottom number, usually the lowest common multiple, used to compare fractions."], ["Benchmarks", "Reference values like zero, one half, or one used to compare fractions quickly."], ["Mirror at zero", "For negative fractions, order flips because numbers further left of zero are smaller."]],
      qs: [
        { q: "How do you simplify a fraction to its simplest form in one step?", o: ["Multiply the numerator and denominator by their lowest common multiple (LCM)", "Subtract the numerator from the denominator until the top equals 1", "Divide the denominator by the numerator and write down the remainder", "Divide the numerator and denominator by their highest common factor (HCF)"], a: 3, e: "Dividing top and bottom by their HCF removes every common factor in one step." },
        { q: "Which list orders −3/4, −2/3, 1/6, and −5/6 from smallest to largest?", o: ["−2/3, −3/4, −5/6, 1/6", "−5/6, −3/4, −2/3, 1/6", "−5/6, −2/3, −3/4, 1/6", "1/6, −2/3, −3/4, −5/6"], a: 1, e: "In twelfths, −5/6 = −10/12, −3/4 = −9/12, −2/3 = −8/12, and 1/6 = 2/12; further left means smaller." }
      ]
    },
    addsub: {
      title: "Adding & subtracting fractions",
      words: [["Adding and subtracting fractions", "Use a common denominator, add or subtract numerators only, and keep the denominator."], ["Mixed number", "A whole number paired with a proper fraction that is less than one."], ["Improper fraction", "A fraction whose numerator is greater than or equal to its denominator."], ["MAD method", "Multiply whole by denominator, add numerator, keep denominator to make an improper fraction."], ["Borrowing a whole", "Regrouping one whole into equal fraction parts when the first fraction is smaller."], ["Count up", "Finding a difference by hopping from the smaller number up to the larger."]],
      qs: [
        { q: "When using MAD to convert a mixed number to an improper fraction, what does MAD stand for?", o: ["Multiply whole by denominator, Add numerator, Denominator stays the same", "Multiply numerators, Add denominators, Divide by the whole number", "Make common denominators, Add both parts, Divide by the HCF", "Minus the whole, Add the numerator, Double the denominator"], a: 0, e: "MAD stands for Multiply whole by denominator, Add the numerator, and keep the Denominator the same." },
        { q: "Work out 5 1/4 − 2 5/6 as a mixed number in its simplest form.", o: ["3 7/12", "3 5/12", "2 5/12", "2 1/4"], a: 2, e: "In twelfths, 5 3/12 − 2 10/12 borrows 1 whole to become 4 15/12 − 2 10/12 = 2 5/12." }
      ]
    },
    multiply: {
      title: "Multiplying fractions",
      words: [["Multiplying fractions rule", "Multiply the numerators together and multiply the denominators together."], ["Cancel first", "Divide any numerator and any denominator by a common factor before multiplying."], ["Of means multiply", "Finding a fraction of a fraction or integer means multiplying them together."], ["Multiplying by a proper fraction", "Makes any positive number smaller because you take less than one whole."], ["Distributive law for mixed numbers", "For an integer times a mixed number, multiply whole and fraction parts then add."], ["Mixed times mixed", "Convert both mixed numbers to improper fractions first, then cancel and multiply."]],
      qs: [
        { q: "What must you do first when multiplying two mixed numbers together?", o: ["Multiply the whole numbers together and multiply the fraction parts separately", "Rewrite both mixed numbers over a common denominator before multiplying", "Convert both mixed numbers into improper fractions before cancelling and multiplying", "Flip the second mixed number to turn it into its reciprocal"], a: 2, e: "Never multiply wholes and fraction parts separately for mixed × mixed; convert to improper fractions first." },
        { q: "Work out 2 1/3 × 1 4/5 as a mixed number in its simplest form.", o: ["2 4/15", "3 4/15", "3 4/5", "4 1/5"], a: 3, e: "Convert to improper fractions: 7/3 × 9/5; cancel 9 with 3 to get 21/5 = 4 1/5." }
      ]
    },
    divide: {
      title: "Dividing fractions & reciprocals",
      words: [["Division as how many fit", "Dividing asks how many copies of the divisor fit inside the first number."], ["Reciprocal", "The number you multiply by to make one, found by flipping a fraction."], ["Zero has no reciprocal", "Nothing multiplied by zero equals one, so zero has no reciprocal."], ["Keep, Change, Flip", "Keep the first fraction, change divide to multiply, and flip only the divisor."], ["Dividing by a proper fraction", "Makes a positive number bigger because more small pieces fit inside it."], ["Mixed numbers in division", "Always convert mixed numbers into improper fractions before flipping the divisor."]],
      qs: [
        { q: "What is the reciprocal of a number, and which number has no reciprocal?", o: ["The number that adds to make 1; 1 has no reciprocal", "The number that multiplies with it to make 1; 0 has no reciprocal", "The negative of the original number; 1 has no reciprocal", "The number that divides it to leave 0; 0 has no reciprocal"], a: 1, e: "A number times its reciprocal equals 1, and nothing times 0 equals 1, so 0 has no reciprocal." },
        { q: "Work out 5/6 ÷ 10/9 in its simplest form.", o: ["3/4", "1 1/3", "25/27", "1 2/25"], a: 0, e: "Keep 5/6, change ÷ to ×, flip 10/9 to 9/10, then cancel to get (1 × 3)/(2 × 2) = 3/4." }
      ]
    },
    amounts: {
      title: "Fractions of amounts",
      words: [["Bar model", "A bar split into equal boxes matching the denominator to represent the whole."], ["Find one part first", "Find the value of one equal box before multiplying to get your target."], ["Fraction of an amount", "Divide the amount by the denominator, then multiply by the numerator."], ["One quantity as a fraction of another", "Convert both to the same units, put first over second, and simplify."], ["Whole from a part", "Find one part by dividing by the numerator, then multiply by the denominator."]],
      qs: [
        { q: "Before writing one measurement as a fraction of another (such as 45 minutes of 2 hours), what must you do first?", o: ["Divide the larger number by the smaller so the fraction stays under 1", "Flip the second measurement to turn it into its reciprocal", "Convert both measurements into the same units", "Add the two measurements together to find the denominator"], a: 2, e: "Both quantities must be in the same units first, such as 45 minutes over 120 minutes = 3/8." },
        { q: "After spending 3/7 of her savings on a jacket, Sofia has $48 left. How much did she have to start with?", o: ["$36", "$64", "$112", "$84"], a: 3, e: "Spending 3/7 leaves 4 boxes = $48, so 1 box = $12 and all 7 boxes = $84." }
      ]
    },
    laws: {
      title: "BIDMAS, laws & algebraic fractions",
      words: [["BIDMAS", "Brackets, indices, then division and multiplication, then addition and subtraction from left to right."], ["Commutative and associative laws", "Swapping order or regrouping works for addition and multiplication, not subtraction or division."], ["Distributive law", "Multiplying a sum equals multiplying each part separately, and works backwards to factorise."], ["Powers of a fraction", "Apply the power to both the numerator and the denominator."], ["Of the remainder", "A fraction taken from what is left over, not from the original whole."], ["Only cancel factors", "Cancel only factors multiplying the whole top and bottom, never added terms."]],
      qs: [
        { q: "Why can you cancel x in (5x)/(7x) to get 5/7, but NOT in (x + 5)/(x + 7)?", o: ["In (5x)/(7x), x multiplies the whole top and bottom, whereas in (x + 5)/(x + 7) x is an added term", "In (x + 5)/(x + 7), letters can only cancel when the top number is bigger than the bottom", "In (x + 5)/(x + 7), the letter x always equals zero, and dividing by zero is forbidden", "In (5x)/(7x), algebraic fractions follow different cancelling rules from ordinary number fractions"], a: 0, e: "You can only cancel common factors multiplying the whole top and bottom, never terms joined by + or −." },
        { q: "Work out 3/4 − (1/2)² × 2/3 in its simplest form.", o: ["1/6", "1/3", "5/12", "7/12"], a: 3, e: "Indices first: (1/2)² = 1/4; multiply next: 1/4 × 2/3 = 1/6; then subtract: 3/4 − 1/6 = 7/12." }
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
