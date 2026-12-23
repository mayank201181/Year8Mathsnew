/* Scene 1: Multiplying & dividing decimals. Two ways to place the point in 4.6 × 3.2, animated 2.3 × 1.4 area model,
   integer method & end-zero rule (1.25 × 0.8 = 1.000 = 1), multiplying by < 1 + durian context, animated 6 m ribbon
   cut into 15 pieces of 0.4 m, scaling both numbers, and bus-stop short division. */
scene('multdiv', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cTwo = mthCard(d.fg, '**Two ways to fix 4.6 × 3.2  (digits 1472):**\n1. **Estimate:** 5 × 3 = 15  ⇒  **14.72**\n2. **Count decimal places:** 1 + 1 = 2 d.p.  ⇒  **14.72**', { w: 710, size: 29, stroke: MTH.gold, tab: 'PLACES IN = PLACES OUT', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Showpiece 1: Animated 2.3 × 1.4 Area Model */
  const areaG = G(d.fg);
  E('rect', { x: -355, y: -200, width: 710, height: 400, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, areaG);
  T(areaG, 0, -158, 'AREA MODEL:  2.3 × 1.4  =  3.22', { size: 27, weight: 800, anchor: 'middle', fill: MTH.sky });
  // rectangle origin (-230, -110), 2 -> 340 px, 0.3 -> 90 px; 1 -> 125 px, 0.4 -> 72 px
  const ax = -220, ay = -104, w1 = 340, w2 = 96, h1 = 122, h2 = 76;
  const rA = G(areaG), rB = G(areaG), rC = G(areaG), rD = G(areaG);
  E('rect', { x: ax, y: ay, width: w1, height: h1, fill: '#3B82F6', opacity: 0.35, stroke: '#93C5FD', 'stroke-width': 3 }, rA);
  T(rA, ax + w1 / 2, ay + h1 / 2 + 12, '2 × 1 = 2', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: ax + w1, y: ay, width: w2, height: h1, fill: '#F59E0B', opacity: 0.38, stroke: '#FDE68A', 'stroke-width': 3 }, rB);
  T(rB, ax + w1 + w2 / 2, ay + h1 / 2 + 10, '0.3', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: ax, y: ay + h1, width: w1, height: h2, fill: '#22C55E', opacity: 0.35, stroke: '#86EFAC', 'stroke-width': 3 }, rC);
  T(rC, ax + w1 / 2, ay + h1 + h2 / 2 + 11, '2 × 0.4 = 0.8', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: ax + w1, y: ay + h1, width: w2, height: h2, fill: '#EF4444', opacity: 0.55, stroke: '#FCA5A5', 'stroke-width': 3.5 }, rD);
  // subtle 3x4 hundredth grid in the corner
  for (let i = 1; i < 3; i++) E('line', { x1: ax + w1 + i * (w2 / 3), y1: ay + h1, x2: ax + w1 + i * (w2 / 3), y2: ay + h1 + h2, stroke: '#FCA5A5', 'stroke-width': 1.2, opacity: 0.5 }, rD);
  for (let j = 1; j < 4; j++) E('line', { x1: ax + w1, y1: ay + h1 + j * (h2 / 4), x2: ax + w1 + w2, y2: ay + h1 + j * (h2 / 4), stroke: '#FCA5A5', 'stroke-width': 1.2, opacity: 0.5 }, rD);
  T(rD, ax + w1 + w2 / 2, ay + h1 + h2 / 2 + 10, '0.12', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // side dimension labels
  T(areaG, ax + w1 / 2, ay - 14, '2', { size: 28, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(areaG, ax + w1 + w2 / 2, ay - 14, '0.3', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(areaG, ax - 18, ay + h1 / 2 + 10, '1', { size: 28, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  T(areaG, ax - 18, ay + h1 + h2 / 2 + 10, '0.4', { size: 28, weight: 800, anchor: 'end', fill: '#86EFAC' });
  T(areaG, 0, 134, '2 + 0.8 + 0.3 + 0.12  =  3.22', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const aFoot = T(areaG, 0, 174, 'Tenths × tenths = hundredths  ⇒  0.3 × 0.2 = 0.06  (NOT 0.6)', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cZeros = mthCard(d.fg, '**Place the point BEFORE dropping end zeros!**\n1.25 × 0.8  →  125 × 8 = 1000  →  3 d.p.  →  **1.000 = 1**\n0.7 × 0.08  →  7 × 8 = 56  →  3 d.p.  →  **0.056**', { w: 720, size: 28, stroke: MTH.amber, tab: 'INTEGER METHOD', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cSmall = mthCard(d.fg, '**Multiplying by 0 to 1 makes it SMALLER:**\n8 × 0.4 = **3.2**  (less than 8!)\n**Geylang durian:** 2.4 kg × $13.50 = 2.4 × 13.5\n24 × 135 = 3240  →  2 d.p.  →  **$32.40**', { w: 720, size: 28, stroke: '#56D69B', tab: 'SIZE CHECK & MONEY', tabCol: '#15803D', boldFill: '#56D69B' });

  /* Showpiece 2: Animated 6 m Ribbon cut into 15 pieces of 0.4 m */
  const ribG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, ribG);
  T(ribG, 0, -138, 'SITI’S 6 m RIBBON CUT INTO 0.4 m PIECES', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const segs = [];
  const rw = 42, rx0 = -315, ry0 = -64;
  for (let k = 0; k < 15; k++) {
    const sg = G(ribG);
    E('rect', { x: rx0 + k * rw, y: ry0, width: rw - 2, height: 64, rx: 5, fill: k % 2 === 0 ? '#3B82F6' : '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2 }, sg);
    T(sg, rx0 + k * rw + (rw - 2) / 2, ry0 + 42, String(k + 1), { size: 22, weight: 800, anchor: 'middle', fill: k % 2 === 0 ? '#FFFFFF' : '#0F1E34' });
    segs.push(sg);
  }
  // 0.4 m bracket over piece 1
  E('path', { d: `M${rx0},${ry0 - 10} V${ry0 - 22} H${rx0 + rw - 2} V${ry0 - 10}`, fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, ribG);
  T(ribG, rx0 + rw / 2, ry0 - 30, '0.4 m', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // metre marks 0 m .. 6 m
  for (let m = 0; m <= 6; m++) {
    const mx = rx0 + m * (15 * rw / 6);
    E('line', { x1: mx, y1: ry0 + 68, x2: mx, y2: ry0 + 84, stroke: '#E2F1FF', 'stroke-width': 3 }, ribG);
    T(ribG, mx, ry0 + 112, m + ' m', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  }
  const ribEq = T(ribG, 0, 108, '6 ÷ 0.4  =  60 ÷ 4  =  15 pieces', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ribG, 0, 152, 'Scale BOTH numbers so the divisor (0.4) becomes whole!', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cScale = mthCard(d.fg, '**Shift both, then divide**  (equivalent fractions!)\n2.73 ÷ 0.3  (×10)  →  27.3 ÷ 3  =  **9.1**\n0.912 ÷ 0.08  (×100)  →  91.2 ÷ 8  =  **11.4**', { w: 710, size: 29, stroke: MTH.violet, tab: 'SCALE BOTH', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  /* Bus-stop short division + Mei's rice */
  const busG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, busG);
  T(busG, 0, -148, 'SHORT DIVISION: LINE UP THE DECIMAL POINT', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  // bus stop box for 7.36 ÷ 4 = 1.84
  E('path', { d: 'M-150,-2 L-150,-70 L48,-70', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, busG);
  T(busG, -172, -12, '4', { size: 42, weight: 800, anchor: 'end', fill: '#A8D0EC' });
  T(busG, -120, -12, '7', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(busG, -90, -12, '.', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(busG, -54, -12, '3', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(busG, 2, -12, '6', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // quotient above
  T(busG, -120, -82, '1', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(busG, -90, -82, '.', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(busG, -54, -82, '8', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(busG, 2, -82, '4', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // carries
  T(busG, -74, -44, '3', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(busG, -22, -44, '1', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(busG, 195, -36, '7.36 ÷ 4 = 1.84', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(busG, 0, 52, 'Add end zeros if needed:  5.3 ÷ 4  =  5.300 ÷ 4  =  1.325', { size: 25, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  T(busG, 0, 102, 'Mei’s rice:  $9.45 ÷ 4.5 kg  =  94.5 ÷ 45  =  $2.10 / kg', { size: 25, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  T(busG, 0, 152, 'Dividing by a number between 0 and 1 makes it BIGGER!', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('area') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 190, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('zeros') - 0.05, { set: 'room', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '1.000' } } })
    .shot(at('small') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ribbon') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 190, y: 505, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('scale') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 480, s: 0.95, mood: 'smug', num: '10' } } })
    .shot(at('bus') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 505, s: 0.92, mood: 'happy' } } });

  d.pop(cTwo, at('two') + 0.08, end('two') + 0.2, 765, 365);
  d.pop(areaG, at('area') + 0.06, end('area') + 0.2, 765, 380);
  d.pop(cZeros, at('zeros') + 0.08, end('zeros') + 0.2, 765, 365);
  d.pop(cSmall, at('small') + 0.08, end('small') + 0.2, 765, 365);
  d.pop(ribG, at('ribbon') + 0.06, end('ribbon') + 0.2, 765, 380);
  d.pop(cScale, at('scale') + 0.08, end('scale') + 0.2, 765, 365);
  d.pop(busG, at('bus') + 0.06, Infinity, 765, 380);

  return t => {
    d.upd(t);
    op(rA, P(t, mid('area', 0.08), 0.35, linear));
    op(rC, P(t, mid('area', 0.20), 0.35, linear));
    op(rB, P(t, mid('area', 0.32), 0.35, linear));
    op(rD, P(t, mid('area', 0.44), 0.4, pop));
    op(aFoot, P(t, mid('area', 0.65), 0.35, linear));
    segs.forEach((sg, i) => op(sg, P(t, mid('ribbon', 0.12 + i * 0.032), 0.2, linear)));
    op(ribEq, P(t, mid('ribbon', 0.68), 0.3, linear));
  };
});
