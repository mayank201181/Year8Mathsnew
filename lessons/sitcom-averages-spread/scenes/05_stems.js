/* Scene 5: Stem-and-leaf diagrams.
   Showpiece: 15-pupil travel-time stem-and-leaf with running totals, median leaf circled (20 min),
   same-stem mode shaded (15 min), range endpoints (45 - 8 = 37 min), plus decimal durian key (2.5 kg). */
scene('stems', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cIntro = mthCard(d.fg, '**Stem-and-leaf diagram:**\n• Splits each value into **stem** (leading digits) and **leaf** (last digit).\n• Already **in order**, keeping every single value.\n• Step 1: **ALWAYS read the key first!**', { w: 700, size: 27, stroke: MTH.sky, tab: 'STEM & LEAF', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* Showpiece: 15 travel times stem-and-leaf (persists across travel & samestem) */
  const sl = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, sl);
  T(sl, 0, -184, 'TRAVEL TIMES (15 PUPILS) · Key: 1 | 5 = 15 min', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sl, -280, -138, 'Stem', { size: 23, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(sl, -222, -138, 'Leaves', { size: 23, weight: 800, fill: '#93C5FD' });
  T(sl, -18, -138, 'Running', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB });
  E('line', { x1: -242, y1: -124, x2: -242, y2: 126, stroke: '#94A3B8', 'stroke-width': 3 }, sl);

  // Mode highlight box (three 5s on stem 1)
  const modeHi = E('rect', { x: -195, y: -64, width: 112, height: 38, rx: 8, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, sl);
  // Median highlight circle (first leaf 0 on stem 2 = 8th value)
  const medHi = E('circle', { cx: -214, cy: 3, r: 21, fill: 'rgba(245,183,49,0.28)', stroke: '#FFE45C', 'stroke-width': 3 }, sl);
  // Range endpoint boxes (0|8 and 4|5)
  const ranHi = G(sl);
  E('rect', { x: -234, y: -112, width: 38, height: 38, rx: 8, fill: 'rgba(240,106,138,0.28)', stroke: '#F06A8A', 'stroke-width': 2.5 }, ranHi);
  E('rect', { x: -234, y: 80, width: 38, height: 38, rx: 8, fill: 'rgba(240,106,138,0.28)', stroke: '#F06A8A', 'stroke-width': 2.5 }, ranHi);

  const rows = [
    ['0', ['8', '9'], '2'],
    ['1', ['2', '5', '5', '5', '7'], '7'],
    ['2', ['0', '3', '6', '8', '8'], '12'],
    ['3', ['1', '4'], '14'],
    ['4', ['5'], '15'],
  ];
  const rtEls = [];
  rows.forEach(([stem, leaves, rt], r) => {
    const y = -84 + r * 48;
    T(sl, -280, y, stem, { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    leaves.forEach((lf, c) => T(sl, -214 + c * 36, y, lf, { size: 30, weight: 700, anchor: 'middle', fill: '#FFFFFF' }));
    rtEls.push(T(sl, -6, y, rt, { size: 24, weight: 800, anchor: 'middle', fill: '#94A3B8', font: FB }));
  });

  // Right-side callout summary column inside diagram
  const noteMed = mthCard(sl, '**Median (8th):**\nStem 2, 1st leaf = **20 min**', { w: 310, size: 20, stroke: '#FFE45C', boldFill: '#FFE45C' });
  tr(noteMed, 180, -88);
  const noteMod = mthCard(sl, '**Mode (same stem):**\nThree 5s on stem 1 = **15**', { w: 310, size: 20, stroke: '#56D69B', boldFill: '#56D69B' });
  tr(noteMod, 180, 28);
  const noteRan = mthCard(sl, '**Range (whole values):**\n45 − 8 = **37 min**', { w: 310, size: 20, stroke: '#F06A8A', boldFill: '#FDA4AF' });
  tr(noteRan, 180, 144);

  // Durians decimal key panel
  const durG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, durG);
  T(durG, 0, -168, 'DECIMAL KEY · 12 DURIANS', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const keyChip = chip(durG, 'Key:  2 | 5  means  2.5 kg   (leaves = tenths!)', { size: 23, fill: '#1E3A5F', stroke: '#FFE45C', sw: 3, color: '#FFE45C' });
  tr(keyChip, 0, -112);
  E('line', { x1: -220, y1: -68, x2: -220, y2: 78, stroke: '#94A3B8', 'stroke-width': 3 }, durG);
  [['1', '4  6  6  6'], ['2', '0  2  5  9'], ['3', '1  3  6  8']].forEach(([s, lfs], i) => {
    const y = -34 + i * 48;
    T(durG, -255, y, s, { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(durG, -195, y, lfs, { size: 30, weight: 700, fill: '#FFFFFF' });
  });
  const durAns = mthCard(durG, '**6th & 7th:** 2.2 & 2.5 → **Median 2.35 kg**\n**Mode:** **1.6 kg** (three 6s)\n**Range:** 3.8 − 1.4 = **2.4 kg**', { w: 350, size: 24, stroke: MTH.sky, boldFill: '#56D69B' });
  tr(durAns, 152, 8);
  T(durG, 0, 174, 'Same picture, totally different numbers if the key changes!', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('travel') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('samestem') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 485, s: 0.92, mood: 'annoyed', num: '15' } } })
    .shot(at('durians') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.95, mood: 'deadpan', screen: '2.35' } } });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.2, 765, 365);
  d.pop(sl, at('travel') + 0.06, end('samestem') + 0.25, 775, 380);
  d.pop(durG, at('durians') + 0.06, end('durians') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    rtEls.forEach((el, i) => op(el, P(t, mid('travel', 0.25 + i * 0.07), 0.25, linear)));
    const pMed = P(t, mid('travel', 0.58), 0.35, linear);
    op(medHi, pMed); op(noteMed, pMed);
    const pMod = P(t, mid('samestem', 0.12), 0.35, linear);
    op(modeHi, pMod); op(noteMod, pMod);
    const pRan = P(t, mid('samestem', 0.62), 0.35, linear);
    op(ranHi, pRan); op(noteRan, pRan);
    op(durAns, P(t, mid('durians', 0.35), 0.35, linear));
  };
});
