/* Scene 7: Estimated mean from grouped data (stretch).
   Showpiece: East Coast Park 40-runner grouped table & midpoint histogram (25, 35, 45, 55 -> 1610 / 40 = 40.25 min),
   plus modal/median class highlight and Siti's apple-midpoint error check (142 g vs 140 g). */
scene('grouped', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cIntro = mthCard(d.fg, '**Grouped data (Stretch):**\n• Values grouped into **classes**, e.g. **20 ≤ t < 30**\n• Means at least 20, less than 30 (**class width = 10**)\n• Tidy for large data sets — but **exact values are lost**!', { w: 700, size: 27, stroke: MTH.violet, tab: 'STRETCH SKILL', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  /* Showpiece: East Coast Park 40 runners — midpoint histogram + fx breakdown (persists across run & whyest) */
  const grp = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, grp);
  T(grp, 0, -190, '40 FUN-RUN TIMES · MIDPOINTS & HISTOGRAM', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: compact grouped table
  const tx = -335, ty = -155;
  E('rect', { x: tx, y: ty, width: 340, height: 40, rx: 8, fill: '#1E3A5F' }, grp);
  T(grp, tx + 68, ty + 27, 'Class', { size: 19, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(grp, tx + 158, ty + 27, 'f', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(grp, tx + 216, ty + 27, 'Mid', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(grp, tx + 292, ty + 27, 'fx', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const gRows = [
    ['20 ≤ t < 30', 6, 25, 150],
    ['30 ≤ t < 40', 15, 35, 525],
    ['40 ≤ t < 50', 11, 45, 495],
    ['50 ≤ t < 60', 8, 55, 440],
  ];
  let modalRowHi = null;
  const midEls = [], fxEls = [];
  gRows.forEach(([cls, f, m, fx], i) => {
    const y = ty + 72 + i * 48;
    if (i === 1) modalRowHi = E('rect', { x: tx, y: y - 28, width: 340, height: 40, rx: 8, fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', 'stroke-width': 2.5 }, grp);
    T(grp, tx + 68, y, cls, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(grp, tx + 158, y, String(f), { size: 22, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    midEls.push(T(grp, tx + 216, y, String(m), { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' }));
    fxEls.push(T(grp, tx + 292, y, String(fx), { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' }));
  });
  E('rect', { x: tx, y: ty + 250, width: 340, height: 42, rx: 8, fill: '#172A45', stroke: MTH.sky, 'stroke-width': 2 }, grp);
  T(grp, tx + 68, ty + 278, 'Total', { size: 20, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(grp, tx + 158, ty + 278, '40', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(grp, tx + 292, ty + 278, '1,610', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right half: histogram with midpoint dashed lines
  const hx = 34, hb = 116, bw = 72, scaleY = 10.5; // max f=15 -> 157.5 px (top at -41.5)
  E('line', { x1: hx, y1: hb - 190, x2: hx, y2: hb, stroke: '#94A3B8', 'stroke-width': 2.5 }, grp);
  E('line', { x1: hx, y1: hb, x2: hx + bw * 4 + 10, y2: hb, stroke: '#94A3B8', 'stroke-width': 2.5 }, grp);
  const barMids = [];
  gRows.forEach(([cls, f, m], i) => {
    const x = hx + i * bw, h = f * scaleY, isModal = i === 1;
    E('rect', { x, y: hb - h, width: bw - 2, height: h, fill: isModal ? '#F59E0B' : '#38BDF8', opacity: isModal ? 0.85 : 0.65, stroke: '#FFFFFF', 'stroke-width': 2 }, grp);
    T(grp, x + bw / 2, hb - h - 8, String(f), { size: 20, weight: 800, anchor: 'middle', fill: isModal ? '#FFE45C' : '#E2F1FF' });
    const ml = G(grp);
    E('line', { x1: x + bw / 2, y1: hb - h, x2: x + bw / 2, y2: hb, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, ml);
    T(ml, x + bw / 2, hb + 24, String(m), { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    barMids.push(ml);
  });
  [20, 30, 40, 50, 60].forEach((b, i) => T(grp, hx + i * bw, hb + 48, String(b), { size: 17, weight: 600, anchor: 'middle', fill: '#94A3B8', font: FB }));
  // Estimated mean line at 40.25 -> just past boundary 40 (hx + 2 * bw + 0.025 * bw)
  const estX = hx + 2.025 * bw;
  const estLine = G(grp);
  E('line', { x1: estX, y1: hb - 196, x2: estX, y2: hb, stroke: '#F87171', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, estLine);
  T(estLine, estX + 8, hb - 178, 'Est. 40.25', { size: 19, weight: 800, fill: '#FCA5A5' });

  const modalTag = chip(grp, 'Modal & Median: 30 ≤ t < 40', { size: 18, fill: '#B45309', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(modalTag, 182, -134);

  const grpFoot = T(grp, 0, 210, 'Estimated mean = 1,610 ÷ 40 = 40.25 min', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Siti's apple error check
  const cSiti = mthCard(d.fg, '**25 Apples — Don’t pull a Siti!**\n✗ Siti: (110 + 130 + 150 + 170) ÷ 4 = **140 g** (ignored f!)\n✓ Weighted: (330 + 1040 + 1500 + 680) ÷ 25 = **142 g**\n**Modal class:** **140 ≤ m < 160** (highest frequency = 10)', { w: 710, size: 26, stroke: '#EF4444', tab: 'WEIGHT BY f!', tabCol: '#DC2626', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('run') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '40.25' } } })
    .shot(at('whyest') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('siti') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 485, s: 0.94, mood: 'annoyed', num: 'f' } } });

  d.pop(cIntro, at('intro') + 0.06, end('intro') + 0.2, 765, 365);
  d.pop(grp, at('run') + 0.06, end('whyest') + 0.25, 775, 380);
  d.pop(cSiti, at('siti') + 0.06, end('siti') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    midEls.forEach((el, i) => op(el, P(t, mid('run', 0.14 + i * 0.08), 0.25, linear)));
    barMids.forEach((el, i) => op(el, P(t, mid('run', 0.14 + i * 0.08), 0.25, linear)));
    fxEls.forEach((el, i) => op(el, P(t, mid('run', 0.45 + i * 0.07), 0.25, linear)));
    op(estLine, P(t, mid('run', 0.72), 0.3, linear));
    op(grpFoot, P(t, mid('run', 0.72), 0.3, linear));
    const onWhy = P(t, mid('whyest', 0.35), 0.3, linear);
    op(modalRowHi, onWhy);
    op(modalTag, onWhy);
    if (t >= at('whyest')) setText(grpFoot, 'Estimate only — exact times inside each class are unknown!');
    else setText(grpFoot, 'Estimated mean = 1,610 ÷ 40 = 40.25 min');
  };
});
