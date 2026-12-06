/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Comparing chances", "Compare the fraction of wanted outcomes to all outcomes, not raw counts alone."], ["Coins have no memory", "Past flips never change a fair coin; tails still has chance one half."], ["No ratios for probability", "Never write a probability as a ratio such as one to two."]],
      qs: [
        { q: "After a fair coin lands on heads five times in a row, why is the probability of tails on the next flip still 1/2?", o: ["Because tails is now overdue to balance out the five heads", "Because coins have no memory, so past flips do not affect the next flip", "Because five heads makes tails less likely than heads on the next flip", "Because a coin's probability only changes after ten flips in a row"], a: 1, e: "Coins have no memory, so each flip of a fair coin still has P(tails) = 1/2 regardless of previous results." },
        { q: "Bag X has 2 red and 3 blue marbles. Bag Y has 3 red and 7 blue marbles. Which bag gives a better chance of picking a red marble at random?", o: ["Bag Y, because 3 red marbles is more than 2 red marbles", "Both are equally good, because both have more blue than red marbles", "Bag X, because 2/5 (0.4) is greater than 3/10 (0.3)", "Bag Y, because it contains more marbles in total (10 instead of 5)"], a: 2, e: "Compare the fraction of red marbles: Bag X gives 2/5 = 0.4, which beats Bag Y's 3/10 = 0.3." }
      ]
    },
    scale: {
      title: "The probability scale",
      words: [["Experiment, outcome, event", "A chance action, one possible result, and the group of outcomes you want."], ["Probability scale", "Runs from zero (impossible) to one (certain), with one half as even chance."], ["Equally likely outcomes", "Every outcome has the same chance; unequal outcomes must be split into equal parts."], ["Probability of an event", "For equally likely outcomes, favourable outcomes divided by total outcomes, or wanted over all."], ["Valid probability formats", "Write probabilities as a fraction, decimal, or percentage, never as a ratio."]],
      qs: [
        { q: "Which statement about probability is correct?", o: ["Every probability lies from 0 (impossible) to 1 (certain), with 1/2 as an even chance", "Any experiment with two outcomes always gives each outcome a probability of 1/2", "A probability can be greater than 1 if an event is extremely likely", "An outcome is the group of results you want, while an event is one single result"], a: 0, e: "Probability runs from 0 (impossible) to 1 (certain) with 1/2 as even chance, and an event is the group of wanted outcomes." },
        { q: "A spinner has three sectors: red 210°, blue 60°, and green 90°. What is P(blue)?", o: ["1/3", "1/4", "60%", "1/6"], a: 3, e: "The sectors are not equally likely, so divide the blue angle by a full turn: 60/360 = 1/6." }
      ]
    },
    complement: {
      title: "Complements & mutually exclusive",
      words: [["Complement", "The event not A; probability of not A equals one minus probability of A."], ["Mutually exclusive events", "Events that cannot happen at the same time on a single trial."], ["OR rule for mutually exclusive", "When A and B cannot overlap, probability of A or B adds their probabilities."], ["Exhaustive outcomes sum to one", "Mutually exclusive outcomes covering every possibility always have probabilities summing to one."]],
      qs: [
        { q: "When are two events A and B called mutually exclusive, allowing you to use P(A or B) = P(A) + P(B)?", o: ["When both events have the exact same probability", "When the two events have at least one outcome in common", "When the two events cannot happen at the same time", "When both events are certain to happen on every trial"], a: 2, e: "Mutually exclusive events cannot happen together, so adding P(A) + P(B) does not double-count any overlap." },
        { q: "A biased four-sided spinner has P(1) = 0.1, P(2) = 0.15, P(3) = x, and P(4) = 2x. What is P(4)?", o: ["0.25", "0.5", "0.375", "0.75"], a: 1, e: "All outcomes sum to 1, so 0.25 + 3x = 1, giving 3x = 0.75, x = 0.25, and P(4) = 2x = 0.5." }
      ]
    },
    spaces: {
      title: "Sample spaces & combined events",
      words: [["Sample space", "The complete list of every possible outcome of an experiment, systematically arranged."], ["Product rule for counting", "Multiply choices at each stage; m ways then n ways gives m times n."], ["Sample space grid", "A two-way grid of equally likely ordered pairs for two combined experiments."], ["Order matters in outcomes", "Treat heads then tails and tails then heads as two different equally likely outcomes."], ["At least one via complement", "Find probability of none, then subtract from one to get at least one."]],
      qs: [
        { q: "When two fair six-sided dice are rolled and their scores added, how many equally likely ordered outcomes are in the sample space, and what is the most likely total?", o: ["11 outcomes; every total from 2 to 12 has probability 1/11", "12 outcomes; total 6 is the most likely", "36 outcomes; total 12 is the most likely", "36 outcomes; total 7 is the most likely, with probability 1/6"], a: 3, e: "Two dice give 6 × 6 = 36 equally likely ordered pairs, and 6 diagonal pairs sum to 7, giving P(7) = 6/36 = 1/6." },
        { q: "A locker code uses two different letters chosen from A, B, C, D, followed by one digit from 0 to 9. How many different codes are possible?", o: ["120", "160", "108", "17"], a: 0, e: "By the product rule: 4 choices for the first letter, 3 left for the second, and 10 digits (0 to 9), giving 4 × 3 × 10 = 120." }
      ]
    },
    venn: {
      title: "Two-way tables & Venn diagrams",
      words: [["Two-way table", "Sorts one group by two features using row totals, column totals, and grand total."], ["Choosing the right denominator", "Divide the wanted cell by the total of the specific group being chosen from."], ["Venn diagram and universal set", "Overlapping circles inside a rectangle holding everything; fill from the middle overlap outwards."], ["Intersection and union", "Intersection is A and B in the overlap; union is A, B, or both."], ["Overlapping OR formula", "Add probability of A and probability of B, then subtract probability of both."]],
      qs: [
        { q: "When filling in a Venn diagram from totals and finding P(A or B) for overlapping events, which rule is correct?", o: ["Fill from the outside inwards, and use P(A or B) = P(A) + P(B)", "Fill from the middle overlap outwards, and use P(A or B) = P(A) + P(B) − P(A and B)", "Fill from the middle overlap outwards, and use P(A or B) = P(A) + P(B) + P(A and B)", "Only count the 'A only' and 'B only' regions, leaving out the overlap for P(A or B)"], a: 1, e: "Fill a Venn diagram from the overlap outwards, and subtract P(A and B) so the overlap is not counted twice." },
        { q: "In a group of 40 students, 24 play football, 18 play tennis, and 6 play neither. One student is chosen at random from the group. What is P(plays both)?", o: ["1/20", "3/20", "1/5", "1/3"], a: 2, e: "34 students play at least one (40 − 6), so 24 + 18 − 34 = 8 play both, giving P(both) = 8/40 = 1/5." }
      ]
    },
    frequency: {
      title: "Relative frequency & expected outcomes",
      words: [["Relative frequency", "Experimental probability: number of successes divided by total number of trials."], ["Law of large numbers", "More trials dilute random wobbles, so relative frequency settles near the true probability."], ["Pooling trials", "Combine experiments by adding all successes and all trials, never averaging decimals."], ["Fair versus biased", "Compare relative frequency with theoretical probability; a large gap over many trials suggests bias."], ["Expected number", "Probability times number of trials; a long-run prediction, not a guaranteed result."], ["Working backwards from expected", "Divide expected number by number of trials to find the probability."]],
      qs: [
        { q: "Three students test the same spinner with different numbers of spins. How should they combine their results to get the best estimate of P(red)?", o: ["Add up all the red results and divide by the total number of spins", "Calculate each student's relative frequency as a decimal, then take the mean of the three decimals", "Use only the smallest sample so there are fewer random wobbles", "Assume P(red) equals 1 divided by the number of colours on the spinner"], a: 0, e: "Always pool totals (total successes ÷ total trials) rather than averaging separate decimals from different sample sizes." },
        { q: "A fair six-sided dice is rolled 150 times. How many times would you expect to roll a number greater than 4?", o: ["25", "75", "100", "50"], a: 3, e: "Only 5 and 6 are greater than 4, so P(> 4) = 2/6 = 1/3, and expected = 1/3 × 150 = 50." }
      ]
    },
    trees: {
      title: "Tree diagrams & independence",
      words: [["Independent events", "One result does not change the probability of the next, such as with replacement."], ["Dependent events", "The first result changes the next probabilities, such as picking without replacement."], ["Tree diagram branches", "Branches from one point add to one, and all path totals add to one."], ["AND rule on trees", "Multiply probabilities along a path to find one event and then another."], ["OR rule on trees", "Add the probabilities of different paths when several paths give your wanted event."]],
      qs: [
        { q: "On a tree diagram, how do you combine probabilities along one path (AND) and across different paths (OR)?", o: ["Add along a path for AND, and multiply different paths for OR", "Multiply along a path for AND, and add different paths for OR", "Multiply along a path for AND, and also multiply different paths for OR", "Add along a path for AND, and subtract different paths for OR"], a: 1, e: "Multiply along branches for AND (this and then that), and add separate mutually exclusive paths for OR." },
        { q: "A bag holds 5 red and 3 blue sweets. Two sweets are taken at random without replacement. What is P(both red)?", o: ["25/64", "5/16", "5/14", "3/28"], a: 2, e: "Without replacement, P(first red) = 5/8 and then 4 red remain out of 7, so P(both red) = 5/8 × 4/7 = 20/56 = 5/14." }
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
