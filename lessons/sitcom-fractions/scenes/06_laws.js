/* Scene 6: BIDMAS, laws of arithmetic & algebraic fractions (Stretch).
   Animated side-by-side distributive rectangles (7/9 x 13 + 7/9 x 5 -> 7/9 x 18 = 14), commutative & associative laws,
   BIDMAS with fractions, powers (2/3)^2 = 4/9 & (1 1/2)^2 - 3/4 x 2 2/3 = 1/4, Priya's 6-box remainder bar model ($36),
   algebraic fractions (x/3 x 6/x = 2, (2a)/5 x 15/(4a) = 3/2, x^2/3 x 6/x = 2x, (4p)/9 ÷ (2p)/3 = 2/3),
   and Factor-Only Alarm ((x+5)/(x+7) never cancels!). */
scene('laws', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // 1. Showpiece 1: Animated side-by-side rectangles merging (distributive law)
  const distG = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, distG);
  T(distG, 0, -142, 'DISTRIBUTIVE LAW: SPOT THE STRUCTURE!', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Rect A: width 312 (13 units x 24px), Rect B: width 120 (5 units x 24px) -> total 432 px centred (-216 to +216)
  const rA = G(distG), rB = G(distG);
  E('rect', { x: -246, y: -88, width: 312, height: 90, rx: 10, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 3 }, rA);
  T(rA, -90, -34, '7/9 × 13', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 110, y: -88, width: 120, height: 90, rx: 10, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 3 }, rB);
  T(rB, 170, -34, '7/9 × 5', { size: 28, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  const plusMid = T(distG, 88, -32, '+', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mrgEq = T(distG, 0, 56, '7/9 × (13 + 5)  =  7/9 × 18  =  14!', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(distG, 0, 114, 'Expanding too:  12 × 2 3/4 = 12×2 + 12×3/4 = 24 + 9 = 33', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // 2. Commutative & associative laws
  const lawsCard = mthCard(d.fg, '**Commutative (swap) & Associative (regroup) — + and ×:**\n3/7 × 15 × 7/3  =  (3/7 × 7/3) × 15  =  **15**\n2/5 + 3/4 + 3/5  =  (2/5 + 3/5) + 3/4  =  **1 3/4**\n✗ NOT for − or ÷:  1/2 ÷ 1/4 = **2**,  but 1/4 ÷ 1/2 = **1/2**!', { w: 710, size: 29, stroke: MTH.sky, tab: 'LAWS OF ARITHMETIC', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 3. BIDMAS with fractions
  const bidCard = mthCard(d.fg, '**BIDMAS rules fractions too:**\n1/2 + 1/3 × 3/4  =  1/2 + 1/4  =  **3/4**   (multiply first!)\n(1/2 + 1/3) × 3/4  =  5/6 × 3/4  =  **5/8**   (brackets first!)\n2/3 + 1/2 ÷ 3/4  =  2/3 + 2/3  =  4/3  =  **1 1/3**', { w: 710, size: 29, stroke: MTH.amber, tab: 'BIDMAS + FRACTIONS', tabCol: '#B45309', boldFill: '#56D69B' });

  // 4. Powers with fractions
  const powCard = mthCard(d.fg, '**Powers hit TOP AND BOTTOM:**  (2/3)² = 2/3 × 2/3 = **4/9**\n**Worked example:**  (1 1/2)² − 3/4 × 2 2/3\n1. Power:  (3/2)² = **9/4**   ·   2. Multiply:  3/4 × 8/3 = **2**\n3. Subtract:  9/4 − 8/4  =  **1/4** ✓', { w: 710, size: 29, stroke: MTH.violet, tab: 'FRACTION POWERS', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 5. Showpiece 2: Priya's 6-box Remainder Bar Model
  const priG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, priG);
  T(priG, 0, -146, 'PRIYA’S MONEY: “1/4 OF THE REMAINDER”', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // 6 boxes: 92 px each = 552 total (-276 to +276)
  const pCols = ['#EF4444', '#EF4444', '#F59E0B', '#22C55E', '#22C55E', '#22C55E'];
  const pTxt = ['Book', 'Book', 'Tea', '$6', '$6', '$6'];
  const pFill = ['#FFFFFF', '#FFFFFF', '#0F1E34', '#0F1E34', '#0F1E34', '#0F1E34'];
  const pDol = [];
  for (let i = 0; i < 6; i++) {
    const x = -276 + i * 92;
    E('rect', { x, y: -48, width: 88, height: 68, rx: 8, fill: pCols[i], stroke: '#FFFFFF', 'stroke-width': 2.5 }, priG);
    const tx = T(priG, x + 44, -4, pTxt[i], { size: 25, weight: 800, anchor: 'middle', fill: pFill[i] });
    if (i >= 3) pDol.push(tx);
  }
  T(priG, -184, -68, '1/3 of all', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(priG, 92, -68, 'Remainder = 4 boxes', { size: 24, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(priG, -46, 52, '1/4 of 4 = 1 box', { size: 22, weight: 800, anchor: 'middle', fill: '#FBBF24' });
  T(priG, 138, 52, '3 boxes = $18 left', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(priG, 0, 108, '1 box = $18 ÷ 3 = $6   ⇒   6 boxes = $36!', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(priG, 0, 156, 'Check: 1/3 of $36 = $12 ($24 left); 1/4 of $24 = $6 → $18 left ✓', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // 6. Showpiece 3: Stretch — Algebraic fractions multiplying & cancelling
  const alg1G = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, alg1G);
  T(alg1G, 0, -135, 'STRETCH: ALGEBRAIC FRACTIONS  (x ≠ 0)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(alg1G, 0, -68, 'x/3 × 6/x  =  (6x)/(3x)  =  2   (since x/x = 1!)', { size: 31, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -310, y: -18, width: 620, height: 112, rx: 16, fill: '#142942', stroke: MTH.gold, 'stroke-width': 3 }, alg1G);
  T(alg1G, 0, 26, '(2a)/5  ×  15/(4a)   =   (1 × 3) / (1 × 2)   =   3/2', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(alg1G, 0, 72, 'Cancel a with a,  2 with 4 (÷2),  and 15 with 5 (÷5)!', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(alg1G, 0, 140, 'Letters stand for numbers — every fraction rule carries over!', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  // 7. Leftover power & dividing algebraic fractions
  const alg2Card = mthCard(d.fg, '**Letter left over:**  x²/3 × 6/x  =  (x × x)/3 × 6/x  =  **2x**\n**Dividing (Keep, Change, Flip):**\n(4p)/9 ÷ (2p)/3  =  (4p)/9 × 3/(2p)  =  **2/3**\nCheck with p = 3:  12/9 ÷ 6/3 = 4/3 × 1/2 = **2/3** ✓', { w: 710, size: 29, stroke: '#56D69B', tab: 'POWERS & DIVIDING', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 8. Factor-Only Alarm
  const facCard = mthCard(d.fg, '**ONLY CANCEL FACTORS — NEVER ADDED TERMS!**\n✓  (5x)/(7x)  =  **5/7**   (x multiplies the whole top & bottom)\n✗  (x + 5)/(x + 7)  →  **NOTHING CANCELS!**\nTest x = 1:  (1+5)/(1+7) = **6/8 ≠ 5/7**  ·  Denominator ≠ 0!', { w: 710, size: 29, stroke: '#EF4444', tab: 'FACTOR-ONLY ALARM', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const noCan = mthStamp(d.fg, 'NO CANCEL!', '#EF4444');

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('laws') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('bidmas') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: 'BIDMAS' } } })
    .shot(at('pow') - 0.05, { set: 'lab', cast: { indi: { x: 210, y: 465, s: 0.96, mood: 'smug', num: '2' } } })
    .shot(at('priya') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('alg1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('alg2') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'smug', screen: '2/3' } } })
    .shot(at('factor') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.0, mood: 'annoyed', spark: 1 } } });

  d.shake(at('factor') + 0.06, 8);
  d.pop(distG, at('dist') + 0.06, end('dist') + 0.2, 765, 375);
  d.pop(lawsCard, at('laws') + 0.06, end('laws') + 0.2, 765, 375);
  d.pop(bidCard, at('bidmas') + 0.06, end('bidmas') + 0.2, 765, 375);
  d.pop(powCard, at('pow') + 0.06, end('pow') + 0.2, 765, 375);
  d.pop(priG, at('priya') + 0.06, end('priya') + 0.2, 765, 375);
  d.pop(alg1G, at('alg1') + 0.06, end('alg1') + 0.2, 765, 375);
  d.pop(alg2Card, at('alg2') + 0.06, end('alg2') + 0.2, 765, 375);
  d.pop(facCard, at('factor') + 0.06, end('factor') + 0.25, 775, 338);

  return t => {
    d.upd(t);
    const mp = P(t, mid('dist', 0.35), 0.7, ease);
    tr(rA, lerp(0, 30, mp), 0);
    tr(rB, lerp(0, -44, mp), 0);
    op(plusMid, 1 - mp);
    op(mrgEq, P(t, mid('dist', 0.52), 0.35, linear));
    const pp = P(t, mid('priya', 0.55), 0.35, linear);
    pDol.forEach(tx => op(tx, pp));
    const nc = win(t, mid('factor', 0.52), end('factor') + 0.25, 0.15);
    op(noCan, nc);
    if (nc > 0) { tr(noCan, 775, 550, 0.76); noCan.set(P(t, mid('factor', 0.52), 0.35, linear)); }
  };
});
