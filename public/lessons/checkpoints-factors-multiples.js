/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Prime number", "A whole number with exactly two factors, 1 and itself; 1 is not prime."], ["Prime DNA", "The prime numbers multiplied together to build a whole number greater than 1."], ["Index form", "A short way to write repeated multiplied prime factors using powers."]],
      qs: [
        { q: "Which statement about prime numbers is correct?", o: ["1 is the smallest prime number", "23 is prime, while neither 1 nor 91 is prime", "91 is prime because it is an odd number", "Every prime number can be arranged into at least two different rectangles"], a: 1, e: "23 is prime (only 1 × 23), whereas 1 has just one factor and 91 = 7 × 13 is not prime." },
        { q: "Nadia arranges square tiles into rectangles using all the tiles each time. Which number of tiles can ONLY make one single line (1 by the number)?", o: ["15", "18", "19", "21"], a: 2, e: "19 is prime, so 19 tiles only make 1 × 19; 15 (3 × 5), 18 (2 × 9), and 21 (3 × 7) make extra rectangles." }
      ]
    },
    factors: {
      title: "Factors, multiples & primes",
      words: [["Factor", "A whole number that divides another number exactly, leaving no remainder."], ["Multiple", "A number multiplied by a whole number; multiples continue forever."], ["Factor pair", "Two factors that multiply to give a number; stop searching when pairs meet."], ["Composite number", "A whole number with more than two factors; 1 is neither prime nor composite."], ["Prime test rule", "Test primes p where p squared is less than or equal to the number."], ["Divisibility tests", "Quick rules using last digits or the digit sum to spot factors without dividing."]],
      qs: [
        { q: "Which divisibility test rule is correct?", o: ["Divisible by 4 if its digit sum is a multiple of 4", "Divisible by 8 if its last two digits make a multiple of 8", "Divisible by 9 if its last digit is 0 or 9", "Divisible by 6 if it is even and its digit sum is a multiple of 3"], a: 3, e: "A number is divisible by 6 when it passes both the 2-test (even) and 3-test (digit sum a multiple of 3); 4 uses the last two digits, 8 the last three, and 9 the digit sum." },
        { q: "Using divisibility tests on 5316, which numbers from 4, 6, 8, and 9 divide 5316 exactly?", o: ["4 and 6 only", "4, 6, and 9", "4, 6, and 8", "6 and 9 only"], a: 0, e: "Last two digits 16 pass 4 and even with digit sum 15 passes 6, but 316 leaves remainder 4 on ÷ 8 and 15 is not a multiple of 9." }
      ]
    },
    primedna: {
      title: "Prime factorisation",
      words: [["Fundamental Theorem of Arithmetic", "Every whole number greater than 1 has exactly one unique prime factorisation."], ["Prime factorisation", "Writing a number as multiplied primes in index form, with no composites left."], ["Factor tree", "Splitting a number into any factor pairs until every branch reaches a prime."], ["Ladder method", "Repeatedly dividing a number by its smallest prime factor until you reach 1."], ["RSA encryption", "Online security relying on multiplying huge primes easily while cracking products is hard."]],
      qs: [
        { q: "What does the Fundamental Theorem of Arithmetic guarantee when you draw two different factor trees for the same whole number above 1?", o: ["Both trees must start with the same first factor pair", "Both trees end with the exact same prime factors", "The tree that starts with 2 always has more prime factors", "Only the ladder method gives a unique prime factorisation"], a: 1, e: "Every whole number greater than 1 has one unique prime factorisation, so any valid factor tree finishes with the same primes." },
        { q: "Given that 180 = 2² × 3² × 5, what is 540 written as a product of prime factors in index form?", o: ["2² × 3² × 15", "2³ × 3² × 5", "2² + 3³ + 5", "2² × 3³ × 5"], a: 3, e: "Since 540 = 3 × 180, increase the power of 3 by 1 to get 2² × 3³ × 5 (4 × 27 × 5 = 540); never leave composite 15 or use + signs." }
      ]
    },
    hcflcm: {
      title: "HCF and LCM",
      words: [["Highest common factor (HCF)", "The biggest whole number that divides two or more numbers exactly."], ["Lowest common multiple (LCM)", "The smallest positive whole number that is a multiple of all given numbers."], ["Venn diagram of primes", "Multiply shared primes in the overlap for HCF; multiply every prime shown for LCM."], ["Index form HCF and LCM rule", "HCF takes lower powers of shared primes; LCM takes higher powers of every prime."], ["HCF times LCM rule", "For two numbers only, HCF times LCM equals the product of both numbers."]],
      qs: [
        { q: "When finding the HCF and LCM of two numbers straight from their prime factorisations in index form, which rule is correct?", o: ["HCF uses shared primes with lower powers; LCM uses every prime with higher powers", "HCF uses every prime with higher powers; LCM uses shared primes with lower powers", "HCF uses shared primes with higher powers; LCM uses shared primes with lower powers", "HCF uses every prime with lower powers; LCM always equals the product of the two numbers"], a: 0, e: "Remember 'HCF takes the lows, LCM takes the highs': HCF takes lower powers of shared primes, and LCM takes higher powers of every prime." },
        { q: "Two numbers have an HCF of 8 and an LCM of 120. If one of the numbers is 24, what is the other number?", o: ["15", "32", "40", "96"], a: 2, e: "For two numbers, HCF × LCM = a × b, so 8 × 120 = 24 × b, giving b = 960 ÷ 24 = 40." }
      ]
    },
    problems: {
      title: "HCF & LCM word problems",
      words: [["Building up (LCM clues)", "Repeating events meeting again or matching pack totals use the lowest common multiple."], ["Breaking down (HCF clues)", "Cutting into largest equal pieces, identical groups, or biggest square tiles uses the HCF."], ["Largest square tile", "Tile side length equals the HCF of the floor length and width."], ["Answer the question asked", "Convert your HCF or LCM into the exact clock time, packs, or tiles requested."], ["Size sense-check", "HCF is at most the smaller number; LCM is at least the larger number."]],
      qs: [
        { q: "Which word-problem clue tells you to find the HCF rather than the LCM?", o: ["Two buses leaving at different intervals next departing at the same time", "Finding the largest square tile that fits a rectangular floor with no cutting", "Buying the fewest packs of cups and plates so the totals match", "Two festival lights flashing together again after starting at the same second"], a: 1, e: "Finding the largest square tile breaks the length and width into equal parts (HCF), whereas repeating events and matching packs build up (LCM)." },
        { q: "Cups come in packs of 12 and plates come in packs of 15. To buy equal numbers of cups and plates using as few packs as possible, how many packs of each should you buy?", o: ["60 packs of cups and 60 packs of plates", "4 packs of cups and 5 packs of plates", "3 packs of cups and 3 packs of plates", "5 packs of cups and 4 packs of plates"], a: 3, e: "LCM(12, 15) = 60 of each item, so divide by pack sizes: 60 ÷ 12 = 5 packs of cups and 60 ÷ 15 = 4 packs of plates." }
      ]
    },
    roots: {
      title: "Squares, cubes & roots",
      words: [["Square number prime test", "A whole number whose prime factorisation has every prime power even."], ["Cube number prime test", "A whole number whose prime factorisation has every prime power a multiple of 3."], ["Square root", "Undoes squaring; from prime factors, halve every prime power and multiply."], ["Cube root", "Undoes cubing; from prime factors, divide every prime power by 3 and multiply."], ["Smallest square multiplier", "Multiply by every prime with an odd power so all prime powers become even."]],
      qs: [
        { q: "How can you tell from a number's prime factorisation that it is a square number, and how do you find its square root?", o: ["All prime powers are even; halve every prime power", "All prime powers are multiples of 3; divide every power by 3", "All prime powers are odd; subtract 1 from each power", "All prime powers are even; divide the original number by 2"], a: 0, e: "Squaring doubles every prime power so all powers in a square are even, and finding a square root halves every power (never the number itself)." },
        { q: "Given that 360 = 2³ × 3² × 5, what is the smallest positive whole number you can multiply 360 by to make a square number?", o: ["2", "5", "10", "30"], a: 2, e: "Both 2³ and 5¹ have odd powers, so multiply by 2 × 5 = 10 to make every power even (360 × 10 = 3600 = 60²)." }
      ]
    },
    counting: {
      title: "Counting factors (stretch)",
      words: [["Factor-counting rule", "Add 1 to every prime power in index form, then multiply them together."], ["Zero power choice", "Choosing zero of a prime, power zero equals 1, adds one extra choice."], ["Odd number of factors", "Only square numbers have an odd factor count because one factor pairs with itself."], ["Numbers with 3 factors", "Squares of primes, such as 4, 9, 25, and 49, have exactly 3 factors."], ["Smallest number for a factor count", "Give bigger powers to the smallest primes, then compare each possible prime pattern."]],
      qs: [
        { q: "Which whole numbers have an ODD number of factors, and why?", o: ["Only odd numbers, because none of their factors are divisible by 2", "Only prime numbers, because they cannot be split into smaller factor pairs", "Only composite numbers, because they have more than two factors", "Only square numbers, because one factor pairs with itself and is counted once"], a: 3, e: "Factors come in pairs for an even count, except in a square number where the square root pairs with itself and is counted only once." },
        { q: "Given that 180 = 2² × 3² × 5, how many factors does 180 have in total?", o: ["9", "18", "24", "27"], a: 1, e: "Remember 5 = 5¹, so add 1 to each power and multiply: (2 + 1)(2 + 1)(1 + 1) = 3 × 3 × 2 = 18 factors." }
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
