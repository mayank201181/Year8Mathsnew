/* Scene 1: Data, enquiries & sampling. 1936 Literary Digest vs Gallup poll -> 4-stage statistical enquiry cycle ->
   Categorical/Discrete/Continuous pillars (incl. shoe size!) -> Primary/Secondary + Population/Census ->
   4 sampling methods -> Systematic sampling worked example (600/30=20, start 7 -> 587) -> Marcus's survey fix. */
scene('sampling', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* 1. 1936 Election Poll Scoreboard */
  const pollG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, pollG);
  T(pollG, 0, -160, '1936 US ELECTION POLL SHOCK', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left box: Literary Digest
  E('rect', { x: -325, y: -125, width: 305, height: 225, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, pollG);
  T(pollG, -172, -84, 'Literary Digest', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pollG, -172, -38, '2.4 MILLION replies', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pollG, -172, 6, 'Phone & car owners', { size: 22, weight: 600, anchor: 'middle', fill: '#FECACA', font: FB });
  T(pollG, -172, 46, 'Predicted: Landon', { size: 24, weight: 700, anchor: 'middle', fill: '#FCA5A5' });
  T(pollG, -172, 82, 'BIASED  ✗', { size: 26, weight: 800, anchor: 'middle', fill: '#FF6070' });
  // Right box: Gallup
  E('rect', { x: 20, y: -125, width: 305, height: 225, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, pollG);
  T(pollG, 172, -84, 'George Gallup', { size: 26, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(pollG, 172, -38, '50,000 replies', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pollG, 172, 6, 'Fair cross-section', { size: 22, weight: 600, anchor: 'middle', fill: '#DCFCE7', font: FB });
  T(pollG, 172, 46, 'Predicted: Roosevelt', { size: 24, weight: 700, anchor: 'middle', fill: '#86EFAC' });
  T(pollG, 172, 82, 'WON ~61%  ✓', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const pollFoot = T(pollG, 0, 162, 'HOW you choose matters more than HOW MANY!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. 4-Stage Statistical Enquiry Cycle */
  const cycG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, cycG);
  T(cycG, 0, -168, 'THE STATISTICAL ENQUIRY CYCLE', { size: 28, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const stSpecs = [
    [0, -92, '1. PLAN', 'question & hypothesis', '#6366F1'],
    [200, 16, '2. COLLECT', 'survey · experiment · records', '#22C55E'],
    [0, 130, '3. PROCESS & REPRESENT', 'tables · charts · maths', '#F5B731'],
    [-200, 16, '4. INTERPRET', 'conclude · refine · loop', '#F06A8A'],
  ];
  // curved arrows around loop
  [
    [108, -76, 200, -34, -22],
    [200, 68, 128, 122, -22],
    [-128, 122, -200, 68, -22],
    [-200, -34, -108, -76, -22],
  ].forEach(([x1, y1, x2, y2, b]) => arrow(cycG, x1, y1, x2, y2, { color: '#94A3B8', width: 4, bend: b }));
  const stEls = stSpecs.map(([x, y, hd, sub, col]) => {
    const g = G(cycG); tr(g, x, y);
    const w = hd.length > 14 ? 320 : 250;
    E('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 16, fill: '#10243C', stroke: col, 'stroke-width': 4 }, g);
    T(g, 0, -6, hd, { size: 23, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 24, sub, { size: 19, weight: 600, anchor: 'middle', fill: '#E2F1FF', font: FB });
    return g;
  });

  /* 3. Three Data Type Pillars */
  const typG = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, typG);
  T(typG, 0, -166, 'NAME IT  ·  COUNT IT  ·  MEASURE IT', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    [-232, 'CATEGORICAL', 'Name it', ['Words or labels', 'Favourite CCA', 'Hawker drink', 'MRT line'], '#5AB4E0'],
    [0, 'DISCRETE', 'Count it', ['Separate values', 'No. of siblings', 'Goals scored', 'Shoe size (5, 5.5)!'], '#F5B731'],
    [232, 'CONTINUOUS', 'Measure it', ['Any value in range', 'Height (cm)', 'Walk time (s)', 'Durian mass (kg)'], '#56D69B'],
  ];
  const colEls = cols.map(([x, hd, hook, items, col]) => {
    const g = G(typG); tr(g, x, 14);
    E('rect', { x: -106, y: -144, width: 212, height: 318, rx: 18, fill: '#0D2036', stroke: col, 'stroke-width': 3.5 }, g);
    E('rect', { x: -96, y: -134, width: 192, height: 42, rx: 10, fill: col }, g);
    T(g, 0, -105, hd, { size: 22, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    T(g, 0, -56, hook, { size: 24, weight: 800, anchor: 'middle', fill: col });
    items.forEach((it, i) => T(g, 0, -12 + i * 44, it, { size: 21, weight: i === 3 && hd === 'DISCRETE' ? 800 : 600, anchor: 'middle', fill: i === 3 && hd === 'DISCRETE' ? '#FFE45C' : '#E2F1FF', font: FB }));
    return g;
  });

  /* 4. Primary/Secondary & Population/Census */
  const cPrim = mthCard(d.fg, '**Primary data:** collected by YOU\n**Secondary data:** collected by someone else (e.g. gov site)\n**Population:** everyone  ·  **Census:** ask everyone (slow!)', { w: 710, size: 29, stroke: MTH.sky, tab: 'KEY VOCAB', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* 5. Four Sampling Methods Grid */
  const methG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, methG);
  T(methG, 0, -160, 'FOUR SAMPLING METHODS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mItems = [
    [-172, -62, 'Simple random', 'Number all · pick by chance', '#56D69B'],
    [172, -62, 'Systematic', 'Every kth item · random start', '#5AB4E0'],
    [-172, 92, 'Stratified', 'Groups sampled in proportion', '#A78BFA'],
    [172, 92, 'Convenience', 'Whoever is nearest · BIASED!', '#FF6070'],
  ];
  const mEls = mItems.map(([x, y, hd, sub, col]) => {
    const g = G(methG); tr(g, x, y);
    E('rect', { x: -160, y: -56, width: 320, height: 118, rx: 16, fill: '#0E2238', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -12, hd, { size: 26, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 28, sub, { size: 21, weight: 600, anchor: 'middle', fill: '#E2F1FF', font: FB });
    return g;
  });

  /* 6. Systematic Sampling Worked Strip */
  const sysG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, sysG);
  T(sysG, 0, -148, 'SYSTEMATIC SAMPLE: 30 FROM 600 PUPILS', { size: 26, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sysG, 0, -95, 'Interval  =  600 ÷ 30  =  20   (every 20th pupil)', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sysNums = ['7', '27', '47', '67', '…', '587'];
  const sysBoxes = sysNums.map((n, i) => {
    const g = G(sysG); tr(g, -250 + i * 100, 12);
    E('rect', { x: -42, y: -36, width: 84, height: 72, rx: 14, fill: i === 5 ? '#15803D' : '#1E3A5F', stroke: i === 0 || i === 5 ? '#FFE45C' : '#5AB4E0', 'stroke-width': 3.5 }, g);
    T(g, 0, 11, n, { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (i < 4) T(g, 50, -44, '+20', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
    return g;
  });
  T(sysG, 0, 125, '30th pupil = 7 + 29 × 20 = 587  (≤ 600 ✓)', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 7. Marcus's Survey Fix */
  const survG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, survG);
  T(survG, 0, -172, 'FIXING A BAD SURVEY QUESTION', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Bad block
  E('rect', { x: -328, y: -145, width: 656, height: 150, rx: 16, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 3 }, survG);
  T(survG, -304, -108, '✗  How much do you spend at the canteen?', { size: 24, weight: 800, fill: '#FCA5A5' });
  T(survG, 0, -64, '[ $0–$2 ]     [ $2–$4 ]     [ $5 or more ]', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(survG, 0, -18, 'No time frame  ·  Overlap at $2  ·  Gap at $4.50!', { size: 23, weight: 700, anchor: 'middle', fill: '#FF6070', font: FB });
  // Good block
  const goodSurv = G(survG);
  E('rect', { x: -328, y: 24, width: 656, height: 166, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, goodSurv);
  T(goodSurv, -304, 62, '✓  In the last 5 school days, how much in total?', { size: 24, weight: 800, fill: '#86EFAC' });
  T(goodSurv, 0, 108, '[ Under $5 ]  [ $5–$9.99 ]  [ $10–$14.99 ]  [ $15+ ]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(goodSurv, 0, 156, 'Clear time frame  ·  No leading words  ·  No gaps/overlaps!', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'neutral', ruler: 1 } } })
    .shot(at('poll2') - 0.05, { conf: 'nadia', cast: { nadia: { x: 245, y: 455, s: 1.02, mood: 'shock' } } })
    .shot(at('cycle') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('types') - 0.05, { set: 'lab', cast: { indi: { x: 210, y: 475, s: 0.92, mood: 'happy', num: '3' } } })
    .shot(at('prim') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('methods') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'neutral', ruler: 1 } } })
    .shot(at('sys') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 480, s: 0.94, mood: 'deadpan', screen: '587' } } })
    .shot(at('survey') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.02, mood: 'annoyed', spark: 0.8 } } });

  d.pop(pollG, at('poll1') + 0.08, end('poll2') + 0.2, 785, 380);
  d.pop(cycG, at('cycle') + 0.08, end('cycle') + 0.2, 785, 380);
  d.pop(typG, at('types') + 0.08, end('types') + 0.2, 785, 380);
  d.pop(cPrim, at('prim') + 0.08, end('prim') + 0.2, 780, 365);
  d.pop(methG, at('methods') + 0.08, end('methods') + 0.2, 785, 380);
  d.pop(sysG, at('sys') + 0.08, end('sys') + 0.2, 785, 380);
  d.pop(survG, at('survey') + 0.08, end('survey') + 0.2, 785, 380);

  return t => {
    d.upd(t);
    op(pollFoot, P(t, mid('poll2', 0.35), 0.3, linear));
    stEls.forEach((el, i) => op(el, 0.28 + 0.72 * P(t, mid('cycle', 0.12 + i * 0.21), 0.3, linear)));
    colEls.forEach((el, i) => op(el, 0.25 + 0.75 * P(t, mid('types', 0.1 + i * 0.28), 0.3, linear)));
    mEls.forEach((el, i) => op(el, 0.25 + 0.75 * P(t, mid('methods', 0.1 + i * 0.21), 0.25, linear)));
    sysBoxes.forEach((el, i) => op(el, P(t, mid('sys', 0.2 + i * 0.11), 0.22, linear)));
    op(goodSurv, P(t, mid('survey', 0.55), 0.35, linear));
  };
});
