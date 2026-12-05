/* Scene 1: Factors, multiples & primes. Factors Fit in / Multiples Make more (3x8=24),
   factor pairs for 36 and 60, primes below 50 & composite definition, 1 not prime / 2 only even prime,
   testing primes up to p^2 <= n (91 and 221), divisibility tests (2,4,8 last 1,2,3; digit sum proof 471; audit 7452). */
scene('factors', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  /* 1. Factor vs Multiple */
  const cDef = mthCard(d.fg, '**3 × 8 = 24**   (Factors Fit in; Multiples Make more)\n**Factors of 24:** 1, 2, 3, 4, 6, 8, 12, 24  (finite, stops at 24)\n**Multiples of 24:** 24, 48, 72, 96, …  (goes on forever!)', { w: 720, size: 28, stroke: MTH.sky, tab: 'FACTORS VS MULTIPLES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* 2. Factor pairs for 36 */
  const mkPairs = (title, pairs, foot, stroke) => {
    const g = G(d.fg);
    const h = 148 + pairs.length * 46;
    E('rect', { x: -320, y: -h / 2, width: 640, height: h, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke, 'stroke-width': 4 }, g);
    T(g, 0, -h / 2 + 44, title, { size: 26, weight: 800, anchor: 'middle', fill: stroke });
    const rows = pairs.map(([a, b, hi], i) => {
      const r = G(g), y = -h / 2 + 94 + i * 46;
      E('rect', { x: -240, y: y - 28, width: 480, height: 38, rx: 10, fill: hi ? 'rgba(86,214,155,0.2)' : 'rgba(255,255,255,0.05)' }, r);
      T(r, -120, y, String(a), { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(r, 0, y, '×', { size: 28, weight: 700, anchor: 'middle', fill: '#94A3B8' });
      T(r, 120, y, String(b), { size: 30, weight: 800, anchor: 'middle', fill: hi ? '#56D69B' : '#E2F1FF' });
      return r;
    });
    const fEl = T(g, 0, h / 2 - 24, foot, { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
    g.rows = rows; g.foot = fEl;
    return g;
  };
  const p36 = mkPairs('FACTOR PAIRS OF 36  (STOP WHEN PAIRS MEET)', [[1, 36], [2, 18], [3, 12], [4, 9], [6, 6, true]], '9 factors: 1, 2, 3, 4, 6, 9, 12, 18, 36', MTH.gold);
  const p60 = mkPairs('FACTOR PAIRS OF 60  (SKIP 7, 8, 9 → STOP AT 10)', [[1, 60], [2, 30], [3, 20], [4, 15], [5, 12], [6, 10, true]], '12 factors: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60', '#56D69B');

  /* 3. Primes below 50 grid */
  const prG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, prG);
  T(prG, 0, -138, 'PRIMES BELOW 50  (EXACTLY 2 FACTORS: 1 & ITSELF)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  const pPills = primes.map((n, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const b = G(prG); tr(b, -248 + col * 124, -64 + row * 74);
    E('rect', { x: -46, y: -28, width: 92, height: 56, rx: 14, fill: n === 2 ? '#F59E0B' : '#15803D', stroke: '#FFFFFF', 'stroke-width': 2.5 }, b);
    T(b, 0, 11, String(n), { size: 32, weight: 800, anchor: 'middle', fill: n === 2 ? '#0F1E34' : '#FFFFFF' });
    return b;
  });
  T(prG, 0, 148, 'Composite = more than 2 factors (more than one rectangle)', { size: 24, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cOne2 = mthCard(d.fg, '✗  **1 is NOT prime** — only 1 factor (neither prime nor composite)\n★  **2 is the ONLY even prime** — every other even number divides by 2', { w: 710, size: 30, stroke: '#EF4444', tab: 'TWO GOLDEN RULES', tabCol: '#DC2626', boldFill: '#FFE45C' });

  /* 4. Prime test p^2 <= n */
  const testG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, testG);
  T(testG, 0, -138, 'IS IT PRIME?  TEST PRIMES UP TO  p² ≤ n', { size: 26, weight: 800, anchor: 'middle', fill: MTH.amber });
  E('rect', { x: -320, y: -102, width: 640, height: 96, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, testG);
  T(testG, 0, -60, '91  →  7² = 49 ≤ 91  →  91 = 7 × 13', { size: 31, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(testG, 0, -24, 'COMPOSITE! (Bigger factor 13 had smaller partner 7)', { size: 22, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const t221 = G(testG);
  E('rect', { x: -320, y: 18, width: 640, height: 130, rx: 14, fill: 'rgba(250,204,21,0.12)', stroke: '#FACC15', 'stroke-width': 2.5 }, t221);
  T(t221, 0, 56, '221  →  14² = 196 < 221 < 225 = 15²', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(t221, 0, 96, 'Try 2, 3, 5, 7, 11 ✗   →   221 ÷ 13 = 17 ✓', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(t221, 0, 132, '221 = 13 × 17  →  COMPOSITE!', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* 5. Divisibility tests */
  const cDiv1 = mthCard(d.fg, '**2, 4, 8: check the last 1, 2, 3 digits**\n• **2:** last digit even (3586)   ·   **5:** ends 0 or 5   ·   **10:** ends 0\n• **4:** last 2 digits (93**16**)   ·   **8:** last 3 digits (7**104** = 8×13)', { w: 720, size: 28, stroke: MTH.violet, tab: 'DIVISIBILITY TESTS', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cDiv2 = mthCard(d.fg, '**3 & 9: add the digits (digit sum)**\n**471** = (4×99 + 7×9) + **(4 + 7 + 1)**\nFirst part is always a multiple of 9 & 3 → digit sum decides!\n**6:** passes BOTH the **2**-test and the **3**-test', { w: 720, size: 27, stroke: MTH.sky, tab: 'DIGIT SUM PROOF', tabCol: '#0284C7', boldFill: '#56D69B' });

  /* 6. Worked audit of 7452 */
  const audG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, audG);
  T(audG, 0, -138, 'WORKED AUDIT:  7452', { size: 30, weight: 800, anchor: 'middle', fill: MTH.gold });
  const audRows = [
    ['÷ 4', 'Last 2 digits: 52 = 4 × 13', true],
    ['÷ 6', 'Even + digit sum 7+4+5+2 = 18', true],
    ['÷ 9', 'Digit sum 18 is a multiple of 9', true],
    ['÷ 8', 'Last 3 digits: 452 = 8×56 rem 4', false],
  ].map(([lbl, desc, ok], i) => {
    const r = G(audG), y = -76 + i * 70;
    E('rect', { x: -315, y: y - 28, width: 630, height: 54, rx: 12, fill: ok ? 'rgba(34,197,94,0.14)' : 'rgba(239,68,68,0.16)', stroke: ok ? '#22C55E' : '#EF4444', 'stroke-width': 2.5 }, r);
    T(r, -280, y + 9, lbl, { size: 28, weight: 800, fill: '#FFE45C' });
    T(r, -195, y + 9, desc, { size: 25, weight: 700, fill: '#FFFFFF' });
    tr(ok ? tick(r, 13) : cross(r, 11), 282, y);
    return r;
  });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('pairs') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('prime') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('one2') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'deadpan', screen: '1 != P' } } })
    .shot(at('test') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('div1') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 475, s: 0.94, mood: 'happy', num: '8' } } })
    .shot(at('div2') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('divex') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'smug', screen: '7452' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 765, 375);
  d.pop(p36, at('pairs') + 0.06, end('pairs') + 0.2, 765, 380);
  d.pop(p60, at('sixty') + 0.06, end('sixty') + 0.2, 765, 380);
  d.pop(prG, at('prime') + 0.06, end('prime') + 0.2, 765, 380);
  d.pop(cOne2, at('one2') + 0.06, end('one2') + 0.2, 775, 375);
  d.pop(testG, at('test') + 0.06, end('test') + 0.2, 765, 380);
  d.pop(cDiv1, at('div1') + 0.06, end('div1') + 0.2, 765, 375);
  d.pop(cDiv2, at('div2') + 0.06, end('div2') + 0.2, 765, 375);
  d.pop(audG, at('divex') + 0.06, end('divex') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    p36.rows.forEach((r, i) => op(r, P(t, mid('pairs', 0.16 + i * 0.13), 0.25, linear)));
    op(p36.foot, P(t, mid('pairs', 0.8), 0.25, linear));
    p60.rows.forEach((r, i) => op(r, P(t, mid('sixty', 0.08 + i * 0.1), 0.25, linear)));
    op(p60.foot, P(t, mid('sixty', 0.75), 0.25, linear));
    pPills.forEach((b, i) => op(b, P(t, mid('prime', 0.06 + i * 0.04), 0.22, linear)));
    op(t221, P(t, mid('test', 0.52), 0.35, linear));
    audRows.forEach((r, i) => op(r, P(t, mid('divex', 0.12 + i * 0.2), 0.25, linear)));
  };
});
