/* Scene 5: Comparing, ordering & calculators.
   Jun's claim busted on power-band number line (9.9 x 10^4 vs 1.1 x 10^5) ->
   Showpiece Singapore HDB block (#12-05 vs #09-99: Floor first, then the flat) ->
   Ordering large numbers -> Ordering negative powers (microscope sizes) ->
   Cal's E-notation decoder (3.2E4, 2.4E-08) -> Exam rule (never write E or 2.4^-8). */
scene('compare', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* Number-line power bands: 9.9 x 10^4 vs 1.1 x 10^5 */
  const junG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, junG);
  T(junG, 0, -140, 'BIGGER POWER ALWAYS WINS  (POSITIVE NUMBERS)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axis from 0 to 120 000 mapped to x = -300 .. +300 (5 px per 1000)
  const nx = v => -300 + (v / 120000) * 600;
  E('line', { x1: -308, y1: 18, x2: 318, y2: 18, stroke: '#E2F1FF', 'stroke-width': 4 }, junG);
  [0, 20000, 40000, 60000, 80000, 100000, 120000].forEach(v => {
    const x = nx(v);
    E('line', { x1: x, y1: 10, x2: x, y2: 26, stroke: '#94A3B8', 'stroke-width': 2.5 }, junG);
    T(junG, x, 52, v === 0 ? '0' : (v / 1000) + 'k', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  });
  // Power 4 band (10k..100k) and Power 5 band (100k..120k+)
  E('rect', { x: nx(10000), y: 68, width: nx(100000) - nx(10000), height: 26, rx: 6, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, junG);
  T(junG, (nx(10000) + nx(100000)) / 2, 88, 'all A × 10⁴  (10k to <100k)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: nx(100000), y: 68, width: 112, height: 26, rx: 6, fill: 'rgba(250,204,21,0.3)', stroke: '#FACC15', 'stroke-width': 2.5 }, junG);
  T(junG, nx(100000) + 56, 88, 'A × 10⁵ →', { size: 19, weight: 800, anchor: 'middle', fill: '#FDE047' });
  // Markers: 9.9 x 10^4 (99k) and 1.1 x 10^5 (110k)
  const m1x = nx(99000), m2x = nx(110000);
  E('line', { x1: m1x - 70, y1: -42, x2: m1x, y2: 12, stroke: '#F87171', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, junG);
  E('circle', { cx: m1x, cy: 18, r: 8, fill: '#F87171', stroke: '#FFFFFF', 'stroke-width': 2.5 }, junG);
  T(junG, m1x - 70, -76, '9.9 × 10⁴', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(junG, m1x - 70, -50, '= 99 000', { size: 20, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  E('line', { x1: m2x + 15, y1: -42, x2: m2x, y2: 12, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, junG);
  E('circle', { cx: m2x, cy: 18, r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, junG);
  T(junG, m2x + 15, -76, '1.1 × 10⁵', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(junG, m2x + 15, -50, '= 110 000', { size: 20, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(junG, 0, 146, '99 000 < 110 000   ⇒   1.1 × 10⁵ is BIGGER!', { size: 29, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Showpiece: Singapore HDB Rule ("Floor first, then the flat") */
  const hdbG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, hdbG);
  T(hdbG, 0, -140, 'THE HDB RULE:  FLOOR FIRST, THEN THE FLAT', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  // HDB block graphic on left
  const bld = G(hdbG); tr(bld, -230, 18);
  E('rect', { x: -86, y: -128, width: 172, height: 248, rx: 10, fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 4 }, bld);
  E('rect', { x: -86, y: -128, width: 172, height: 24, rx: 6, fill: '#0D9488' }, bld);
  T(bld, 0, -110, 'BLK 8M', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  [['#12-05', true], ['#11-05', false], ['#10-05', false], ['#09-99', false]].forEach(([u, hi], i) => {
    const y = -88 + i * 50;
    E('rect', { x: -72, y, width: 144, height: 38, rx: 6, fill: hi ? '#FEF08A' : '#1E293B', stroke: hi ? '#CA8A04' : '#475569', 'stroke-width': 2.5 }, bld);
    T(bld, 0, y + 26, u, { size: 22, weight: 800, anchor: 'middle', fill: hi ? '#0F1E34' : '#94A3B8' });
  });
  // Rules on right side
  T(hdbG, -108, -72, '1) Compare **powers** first', { size: 26, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(hdbG, -108, -36, '   (the floor number!)', { size: 22, weight: 600, fill: '#A8D0EC', font: FB });
  T(hdbG, -108, 12, '2) Same power? Compare **A**', { size: 26, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(hdbG, -108, 48, '   e.g. 6.1 × 10⁷ > 5.8 × 10⁷', { size: 23, weight: 700, fill: '#86EFAC' });
  T(hdbG, -108, 98, '3) Repair impostors first!', { size: 25, weight: 800, fill: '#FCA5A5' });
  T(hdbG, -108, 134, '   25 × 10³  →  2.5 × 10⁴', { size: 24, weight: 800, fill: '#FFE45C' });

  const cOrdBig = mthCard(d.fg, '**Order smallest first:**\n4.2 × 10⁵,   3.9 × 10⁶,   8.1 × 10⁵,   2.7 × 10⁴\n1) Powers:  10⁴  <  10⁵  <  10⁶\n2) Same power 10⁵:  4.2 < 8.1\n⇒  **2.7 × 10⁴  <  4.2 × 10⁵  <  8.1 × 10⁵  <  3.9 × 10⁶** ✓', { w: 710, size: 27, stroke: '#56D69B', tab: 'ORDERING LARGE', tabCol: '#15803D', boldFill: '#56D69B' });

  const cOrdSmall = mthCard(d.fg, '**Negative powers: closer to 0 is BIGGER!**\n−3 > −5  ⇒  **2 × 10⁻³** (0.002) > **9 × 10⁻⁵** (0.000 09)\nMicroscope order (powers: −5 < −4 < −3):\n**6 × 10⁻⁵  <  1.2 × 10⁻⁴  <  3.5 × 10⁻⁴  <  2 × 10⁻³** ✓', { w: 710, size: 27, stroke: MTH.rose, tab: 'ORDERING SMALL', tabCol: '#BE123C', boldFill: '#FFE45C' });

  /* Calculator display decoder table */
  const calG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, calG);
  T(calG, 0, -128, 'READING A CALCULATOR DISPLAY  (E = EXPONENT)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  [
    ['3.2E4', '3.2 × 10⁴', '32 000'],
    ['2.4E-08', '2.4 × 10⁻⁸', '0.000 000 024'],
    ['4.7×10⁹', '4.7 × 10⁹', '4 700 000 000'],
  ].forEach(([disp, sf, ord], i) => {
    const y = -68 + i * 74;
    E('rect', { x: -322, y: y - 28, width: 170, height: 54, rx: 10, fill: '#A7F3D0', stroke: '#065F46', 'stroke-width': 2.5 }, calG);
    T(calG, -237, y + 9, disp, { size: 26, weight: 800, anchor: 'middle', fill: '#064E3B' });
    T(calG, -126, y + 9, '→', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(calG, -18, y + 9, sf, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(calG, 196, y + 9, ord, { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  });
  T(calG, 0, 140, 'Priya:  0.0006 × 0.000 04  =  2.4E-08  =  2.4 × 10⁻⁸', { size: 23, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const cCalc2 = mthCard(d.fg, '**E stands for EXPONENT (the power of 10)!**\n✗  NEVER write  2.4⁻⁸   (that means something else!)\n✗  NEVER copy  2.4E-08  as your final exam answer\n✓  Always write proper standard form:  **2.4 × 10⁻⁸**', { w: 710, size: 29, stroke: MTH.gold, tab: 'EXAM RULE', tabCol: '#B45309', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('hdb') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.93, mood: 'happy', ruler: 1 } } })
    .shot(at('ordbig') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('ordsmall') - 0.05, { set: 'lab', cast: { minus: { x: 215, y: 465, s: 0.94, mood: 'smug', spark: 1 } } })
    .shot(at('calc1') - 0.05, { conf: 'cal', cast: { cal: { x: 245, y: 445, s: 1.02, mood: 'deadpan', screen: '2.4E-08' } } })
    .shot(at('calc2') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(junG, at('jun') + 0.06, end('jun') + 0.05, 765, 380);
  d.pop(hdbG, at('hdb') + 0.06, end('hdb') + 0.05, 765, 380);
  d.pop(cOrdBig, at('ordbig') + 0.08, end('ordbig') + 0.05, 765, 375);
  d.pop(cOrdSmall, at('ordsmall') + 0.08, end('ordsmall') + 0.05, 770, 375);
  d.pop(calG, at('calc1') + 0.06, end('calc1') + 0.05, 775, 380);
  d.pop(cCalc2, at('calc2') + 0.08, Infinity, 765, 375);

  return t => { d.upd(t); };
});
