/* Scene 6: Comparing distributions.
   Showpiece: Twin dot plots (Arjun mean 6, range 2 vs Mei mean 6, range 8),
   plus Centre-Spread-Story frame, Hawker Stalls A vs B comparison cards, and Ravi's small-sample audit. */
scene('comparing', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal');

  /* Showpiece: Twin dot plots on a shared 0-10 scale (Arjun vs Mei) */
  const dp = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, dp);
  T(dp, 0, -184, 'SAME MEAN, VERY DIFFERENT SPREAD', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const xOf = v => -290 + v * 58; // 0 -> -290, 10 -> +290
  // Shared dashed mean line at 6 (cleanly broken around Mei's title row)
  const meanX = xOf(6);
  E('line', { x1: meanX, y1: -116, x2: meanX, y2: 42, stroke: '#F87171', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, dp);
  E('line', { x1: meanX, y1: 92, x2: meanX, y2: 170, stroke: '#F87171', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, dp);
  T(dp, meanX + 12, 36, 'Both mean = 6', { size: 21, weight: 800, fill: '#FDA4AF' });

  // Arjun axis & dots (5, 6, 6, 6, 7)
  const yA = -6;
  T(dp, -295, -134, 'Arjun:  5, 6, 6, 6, 7   (Mean 6 · **Range 2** — consistent)', { size: 22, weight: 800, fill: '#93C5FD', boldFill: '#56D69B' });
  E('line', { x1: -305, y1: yA, x2: 305, y2: yA, stroke: '#94A3B8', 'stroke-width': 3 }, dp);
  for (let v = 0; v <= 10; v++) {
    const x = xOf(v);
    E('line', { x1: x, y1: yA, x2: x, y2: yA + 8, stroke: '#94A3B8', 'stroke-width': 2 }, dp);
    T(dp, x, yA + 28, String(v), { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  }
  const arjunPts = [[5, 0], [6, 0], [6, 1], [6, 2], [7, 0]];
  const arjunDots = arjunPts.map(([v, lv]) => E('circle', { cx: xOf(v), cy: yA - 16 - lv * 24, r: 10, fill: '#60A5FA', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dp));
  // Range bracket for Arjun
  const brA = G(dp);
  E('path', { d: `M${xOf(5)},${yA - 96} V${yA - 84} M${xOf(5)},${yA - 90} H${xOf(7)} M${xOf(7)},${yA - 96} V${yA - 84}`, stroke: '#56D69B', 'stroke-width': 3, fill: 'none' }, brA);
  T(brA, xOf(7) + 14, yA - 83, 'range 2', { size: 22, weight: 800, fill: '#56D69B' });

  // Mei axis & dots (2, 3, 6, 9, 10)
  const yM = 172;
  T(dp, -295, 74, 'Mei:  2, 3, 6, 9, 10   (Mean 6 · **Range 8** — variable)', { size: 22, weight: 800, fill: '#FDE68A', boldFill: '#F06A8A' });
  E('line', { x1: -305, y1: yM, x2: 305, y2: yM, stroke: '#94A3B8', 'stroke-width': 3 }, dp);
  for (let v = 0; v <= 10; v++) {
    const x = xOf(v);
    E('line', { x1: x, y1: yM, x2: x, y2: yM + 8, stroke: '#94A3B8', 'stroke-width': 2 }, dp);
    T(dp, x, yM + 29, String(v), { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  }
  const meiDots = [2, 3, 6, 9, 10].map(v => E('circle', { cx: xOf(v), cy: yM - 16, r: 10, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, dp));
  const brM = G(dp);
  E('path', { d: `M${xOf(2)},${yM - 50} V${yM - 38} M${xOf(2)},${yM - 44} H${xOf(10)} M${xOf(10)},${yM - 50} V${yM - 38}`, stroke: '#F06A8A', 'stroke-width': 3, fill: 'none' }, brM);
  T(brM, (xOf(2) + xOf(10)) / 2, yM - 56, 'range 8', { size: 22, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  const cFrame = mthCard(d.fg, '**CENTRE · SPREAD · STORY**\n1. Compare an **average** (mean or median) **in context**.\n2. Compare the **range** (consistent vs variable) **in context**.\nAlways quote the numbers in **two full sentences**!', { w: 710, size: 27, stroke: MTH.gold, tab: 'EXAM FRAME', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Two-dataset comparison cards: Hawker Stall A vs Stall B */
  const stallsG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, stallsG);
  T(stallsG, 0, -178, 'HAWKER STALL WAITING TIMES (MINUTES)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  // Card A
  E('rect', { x: -330, y: -145, width: 315, height: 195, rx: 16, fill: '#172A45', stroke: '#56D69B', 'stroke-width': 3.5 }, stallsG);
  T(stallsG, -172, -106, 'STALL A', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(stallsG, -172, -68, '4, 5, 5, 6, 6, 7, 9', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(stallsG, -172, -18, 'Median = **6 min**', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(stallsG, -172, 26, 'Range = **5 min**', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  // Card B
  E('rect', { x: 15, y: -145, width: 315, height: 195, rx: 16, fill: '#172A45', stroke: '#F59E0B', 'stroke-width': 3.5 }, stallsG);
  T(stallsG, 172, -106, 'STALL B', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stallsG, 172, -68, '1, 2, 3, 3, 4, 10, 12', { size: 22, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(stallsG, 172, -18, 'Median = **3 min**', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  T(stallsG, 172, 26, 'Range = **11 min**', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F06A8A' });
  // Full-sentence comparison takeaways
  const stSent = mthCard(stallsG, '• **Average:** Stall B is quicker on average (**3 vs 6 min**).\n• **Spread:** Stall A is more consistent (**range 5 vs 11 min**).', { w: 660, size: 24, stroke: MTH.gold, boldFill: '#56D69B' });
  tr(stSent, 0, 134);

  const cSample = mthCard(d.fg, '**Ravi’s claim: “8R beat 8Z!”**\n• Class 8R: **30 pupils**, mean **18**, range **9**\n• Class 8Z: **only 4 pupils**, mean **16**, range **15**\nTiny sample + wide spread → data **suggest**, never **prove**!', { w: 700, size: 27, stroke: '#EF4444', tab: 'SAMPLE SIZE!', tabCol: '#DC2626', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('frame') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('stalls') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'neutral' } } })
    .shot(at('sample') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 445, s: 1.05, mood: 'deadpan', screen: 'n=4!' } } });

  d.pop(dp, at('bball') + 0.06, end('bball') + 0.25, 775, 380);
  d.pop(cFrame, at('frame') + 0.06, end('frame') + 0.2, 765, 365);
  d.pop(stallsG, at('stalls') + 0.06, end('stalls') + 0.25, 775, 380);
  d.pop(cSample, at('sample') + 0.06, end('sample') + 0.2, 780, 375);

  return t => {
    d.upd(t);
    arjunDots.forEach((el, i) => op(el, P(t, mid('bball', 0.18 + i * 0.05), 0.25, linear)));
    meiDots.forEach((el, i) => op(el, P(t, mid('bball', 0.36 + i * 0.05), 0.25, linear)));
    op(brA, P(t, mid('bball', 0.64), 0.3, linear));
    op(brM, P(t, mid('bball', 0.76), 0.3, linear));
    op(stSent, P(t, mid('stalls', 0.32), 0.35, linear));
  };
});
