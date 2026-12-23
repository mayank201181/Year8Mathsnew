/* Scene 4: HCF & LCM word problems. Building up (LCM) vs breaking down (HCF),
   Showpiece animated 0-72 min bus interchange timeline (7:36 am), Priya's ribbons (84 & 120 cm -> 12 cm, 17 pieces),
   float lights (8 & 12 s -> 24 s) & cicadas (13 & 17 yr primes), Showpiece animated 270x210 cm kitchen tile grid (30 cm, 63 tiles),
   Hana's burgers & buns (answer the question asked: 4 & 3 packs), and sense-checking size. */
scene('problems', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal'); d.who('minus');

  /* 1. Building up vs Breaking down */
  const decG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, decG);
  T(decG, 0, -138, 'BUILDING UP  OR  BREAKING DOWN?', { size: 28, weight: 800, anchor: 'middle', fill: MTH.gold });
  const decL = G(decG);
  E('rect', { x: -320, y: -102, width: 640, height: 118, rx: 16, fill: 'rgba(250,204,21,0.13)', stroke: '#FACC15', 'stroke-width': 3 }, decL);
  T(decL, -295, -56, 'BUILDING UP  →  LCM', { size: 28, weight: 800, fill: '#FFE45C' });
  T(decL, -295, -14, '“next time together” · timetables · matching packs', { size: 24, weight: 700, fill: '#E2F1FF', font: FB });
  const decH = G(decG);
  E('rect', { x: -320, y: 36, width: 640, height: 118, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, decH);
  T(decH, -295, 82, 'BREAKING DOWN  →  HCF', { size: 28, weight: 800, fill: '#56D69B' });
  T(decH, -295, 124, '“largest equal pieces” · identical groups · biggest tile', { size: 24, weight: 700, fill: '#E2F1FF', font: FB });

  /* Showpiece 1: Bus interchange timeline 0..72 min */
  const busG = G(d.fg);
  E('rect', { x: -360, y: -190, width: 720, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, busG);
  T(busG, 0, -146, 'BUS INTERCHANGE  ·  START 7:00 AM', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(busG, -155, -108, '● Bus A: every 12 min', { size: 22, weight: 700, anchor: 'middle', fill: '#38BDF8' });
  T(busG, 155, -108, '● Bus B: every 18 min', { size: 22, weight: 700, anchor: 'middle', fill: '#FACC15' });
  const xMin = m => -290 + (m / 72) * 580;
  // Match bars at 0, 36, 72
  const mBars = [0, 36, 72].map(m => E('rect', { x: xMin(m) - 22, y: -74, width: 44, height: 152, rx: 10, fill: m === 36 ? 'rgba(34,197,94,0.35)' : 'rgba(34,197,94,0.16)', stroke: m === 36 ? '#56D69B' : 'none', 'stroke-width': 3 }, busG));
  E('line', { x1: -305, y1: 2, x2: 305, y2: 2, stroke: '#E2F1FF', 'stroke-width': 4 }, busG);
  const busADots = [0, 12, 24, 36, 48, 60, 72].map(m => {
    const g = G(busG), x = xMin(m);
    E('circle', { cx: x, cy: -28, r: 10, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, x, -48, String(m), { size: 20, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
    return g;
  });
  const busBDots = [0, 18, 36, 54, 72].map(m => {
    const g = G(busG), x = xMin(m);
    E('circle', { cx: x, cy: 32, r: 10, fill: '#FACC15', stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, x, 66, String(m), { size: 20, weight: 800, anchor: 'middle', fill: '#FEF08A' });
    return g;
  });
  const busFoot = T(busG, 0, 146, 'LCM(12, 18) = 36 min   →   Next together: 7:36 am!', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 3. Priya's ribbons: 84 cm & 120 cm */
  const ribG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, ribG);
  T(ribG, 0, -140, 'PRIYA’S RIBBONS:  LONGEST EQUAL PIECES (HCF)', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // 84 cm = 7 * 12 cm
  T(ribG, -305, -76, '84 cm  (7 × 12 cm)', { size: 23, weight: 800, fill: '#7DD3FC' });
  const r84 = G(ribG);
  for (let k = 0; k < 7; k++) {
    E('rect', { x: -305 + k * 60, y: -62, width: 56, height: 42, rx: 6, fill: '#0284C7', stroke: '#BAE6FD', 'stroke-width': 2 }, r84);
    T(r84, -277 + k * 60, -33, '12', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  // 120 cm = 10 * 12 cm
  T(ribG, -305, 16, '120 cm  (10 × 12 cm)', { size: 23, weight: 800, fill: '#FDE047' });
  const r120 = G(ribG);
  for (let k = 0; k < 10; k++) {
    E('rect', { x: -305 + k * 60, y: 30, width: 56, height: 42, rx: 6, fill: '#D97706', stroke: '#FEF08A', 'stroke-width': 2 }, r120);
    T(r120, -277 + k * 60, 59, '12', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  const ribFoot = T(ribG, 0, 138, 'HCF(84, 120) = 12 cm   →   7 + 10 = 17 pieces!', { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. Lights & Cicadas */
  const cLights = mthCard(d.fg, '**Flashing float lights:** red every **8 s**, green every **12 s**\n→ Next together: **LCM(8, 12) = 24 seconds**\n**Periodical cicadas:** emerge every **13** or **17 years** (primes!)\n→ One idea: a huge LCM helps them dodge predators!', { w: 720, size: 27, stroke: MTH.amber, tab: 'REPEATING CYCLES (LCM)', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Showpiece 2: Kitchen floor 270 cm x 210 cm tiled with 9x7 = 63 square 30 cm tiles */
  const floorG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, floorG);
  T(floorG, 0, -152, 'KITCHEN FLOOR:  270 cm × 210 cm  (NO CUTTING)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  const fx0 = -280, fy0 = -102, ts = 30;
  E('rect', { x: fx0, y: fy0, width: 9 * ts, height: 7 * ts, fill: '#1E3A5F', stroke: '#FFFFFF', 'stroke-width': 3 }, floorG);
  const tilesArr = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) {
    tilesArr.push(E('rect', { x: fx0 + c * ts + 2, y: fy0 + r * ts + 2, width: ts - 4, height: ts - 4, rx: 3, fill: (r + c) % 2 ? '#14B8A6' : '#0D9488', stroke: '#99F6E4', 'stroke-width': 1 }, floorG));
  }
  T(floorG, fx0 + 135, fy0 - 12, '270 ÷ 30 = 9 tiles', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(floorG, fx0 - 18, fy0 + 112, '7', { size: 24, weight: 800, anchor: 'end', fill: '#FDE047' });
  // Right summary panel inside floorG
  T(floorG, 168, -68, '270 = 2 × 3³ × 5', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(floorG, 168, -32, '210 = 2 × 3 × 5 × 7', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(floorG, 168, 22, 'HCF = 30 cm', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(floorG, 168, 76, '9 × 7 = 63 tiles!', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(floorG, 0, 164, 'Largest square tile = HCF(length, width)', { size: 23, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  /* 6. Burgers & Buns (answer the question asked) */
  const cBurg = mthCard(d.fg, '**HABIT 1: ANSWER THE QUESTION ASKED!**\nBurgers in packs of **6** · Buns in packs of **8**\nLCM(6, 8) = 24 items  →  ✗ Answer is NOT “24”!\n✓  24 ÷ 6 = **4 packs** burgers  ·  24 ÷ 8 = **3 packs** buns', { w: 720, size: 27, stroke: '#EF4444', tab: 'WATCH THE FINAL STEP', tabCol: '#DC2626', boldFill: '#56D69B' });

  /* 7. Sense check size */
  const cSense = mthCard(d.fg, '**HABIT 2: SENSE-CHECK THE SIZE!**\n• **HCF** is a factor  →  **at most** the smaller number\n• **LCM** is a multiple  →  **at least** the larger number', { w: 700, size: 29, stroke: MTH.sky, tab: 'SANITY CHECK', tabCol: '#0284C7', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('bus') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('ribbon') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('lights') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '24 s' } } })
    .shot(at('tiles') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 500, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('burgers') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'annoyed', spark: 0.8 } } })
    .shot(at('sense') - 0.05, { set: 'room', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'smug', screen: 'CHECK' } } });

  d.pop(decG, at('decide') + 0.06, end('decide') + 0.2, 765, 380);
  d.pop(busG, at('bus') + 0.06, end('bus') + 0.2, 765, 380);
  d.pop(ribG, at('ribbon') + 0.06, end('ribbon') + 0.2, 765, 380);
  d.pop(cLights, at('lights') + 0.06, end('lights') + 0.2, 765, 375);
  d.pop(floorG, at('tiles') + 0.06, end('tiles') + 0.2, 765, 380);
  d.pop(cBurg, at('burgers') + 0.06, end('burgers') + 0.2, 775, 380);
  d.pop(cSense, at('sense') + 0.06, end('sense') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    op(decL, P(t, mid('decide', 0.3), 0.3, linear));
    op(decH, P(t, mid('decide', 0.62), 0.3, linear));
    busADots.forEach((g, i) => op(g, P(t, mid('bus', 0.06 + i * 0.06), 0.2, linear)));
    busBDots.forEach((g, i) => op(g, P(t, mid('bus', 0.24 + i * 0.07), 0.2, linear)));
    mBars.forEach(b => op(b, P(t, mid('bus', 0.62), 0.3, linear)));
    op(busFoot, P(t, mid('bus', 0.68), 0.3, linear));
    op(r84, P(t, mid('ribbon', 0.22), 0.3, linear));
    op(r120, P(t, mid('ribbon', 0.45), 0.3, linear));
    op(ribFoot, P(t, mid('ribbon', 0.68), 0.3, linear));
    const tp = P(t, mid('tiles', 0.22), 1.6, linear);
    tilesArr.forEach((el, i) => op(el, tp * tilesArr.length > i ? 1 : 0));
  };
});
