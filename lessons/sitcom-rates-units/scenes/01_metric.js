/* Scene 1: Metric conversions. Base units & prefixes, animated 3-row Metric Conversion Ladder
   (Length, Mass, Capacity), 1 kg rice grain discovery, single-step examples, Siti's ribbon bar,
   mixed-unit ordering bar chart, and sensible units. */
scene('metric', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* Base units & prefixes card */
  const cBase = mthCard(d.fg,
    '**Base units:** metre (m) · gram (g) · litre (l, capacity)\n**kilo- (k):** × 1000   ·   **centi- (c):** 1/100   ·   **milli- (m):** 1/1000',
    { w: 730, size: 29, stroke: MTH.sky, tab: 'METRIC PREFIXES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* Showpiece: Animated 3-Row Metric Conversion Ladder */
  const ladG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -184, 'METRIC CONVERSION LADDERS', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });

  const ladderRows = [
    { name: 'Length', col: '#6366F1', bg: '#C7D2FE', units: ['km', 'm', 'cm', 'mm'], mults: ['1000', '100', '10'], y: -115 },
    { name: 'Mass', col: '#F59E0B', bg: '#FDE68A', units: ['t', 'kg', 'g', 'mg'], mults: ['1000', '1000', '1000'], y: -10 },
    { name: 'Capacity', col: '#0EA5E9', bg: '#BAE6FD', units: ['l', 'cl', 'ml'], mults: ['100', '10'], y: 95 },
  ];
  const bx = [-205, -35, 135, 305];
  const rowGs = ladderRows.map(rw => {
    const rg = G(ladG);
    T(rg, -356, rw.y + 8, rw.name, { size: 21, weight: 800, fill: rw.bg });
    rw.units.forEach((u, i) => {
      E('rect', { x: bx[i] - 34, y: rw.y - 22, width: 68, height: 44, rx: 10, fill: rw.bg, stroke: rw.col, 'stroke-width': 3 }, rg);
      T(rg, bx[i], rw.y + 9, u, { size: 24, weight: 800, anchor: 'middle', fill: '#0F1E34' });
      if (i < rw.mults.length) {
        const x1 = bx[i] + 38, x2 = bx[i + 1] - 38, xm = (x1 + x2) / 2;
        E('line', { x1, y1: rw.y - 9, x2: x2 - 8, y2: rw.y - 9, stroke: '#56D69B', 'stroke-width': 3 }, rg);
        E('polygon', { points: `${x2},${rw.y - 9} ${x2 - 11},${rw.y - 15} ${x2 - 11},${rw.y - 3}`, fill: '#56D69B' }, rg);
        T(rg, xm, rw.y - 18, '× ' + rw.mults[i], { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
        E('line', { x1: x2, y1: rw.y + 10, x2: x1 + 8, y2: rw.y + 10, stroke: '#F06A8A', 'stroke-width': 3 }, rg);
        E('polygon', { points: `${x1},${rw.y + 10} ${x1 + 11},${rw.y + 4} ${x1 + 11},${rw.y + 16}`, fill: '#F06A8A' }, rg);
        T(rg, xm, rw.y + 34, '÷ ' + rw.mults[i], { size: 19, weight: 800, anchor: 'middle', fill: '#F06A8A' });
      }
    });
    if (rw.units.length === 3) {
      T(rg, 272, rw.y + 8, '(1 l = 1000 ml)', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    }
    return rg;
  });
  T(ladG, 0, 175, '→ Smaller unit: MULTIPLY (×)    ·    ← Bigger unit: DIVIDE (÷)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ladG, 0, 210, 'King Henry Died By Drinking Chocolate Milk', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Rice discovery card */
  const cRice = mthCard(d.fg,
    '**1 kg rice = 50 000 grains**\n1 kg = 1000 g = **1 000 000 mg**\n1 000 000 ÷ 50 000 = **20 mg per grain**',
    { w: 690, size: 30, stroke: MTH.amber, tab: 'DISCOVERY', tabCol: '#B45309', boldFill: '#56D69B' });

  /* Single steps card */
  const cSingle = mthCard(d.fg,
    '**Smaller unit (×):**  3.6 km = **3600 m**  ·  75 cl = **750 ml**\n**Bigger unit (÷):**  450 g = **0.45 kg**  ·  680 ml = **0.68 l**',
    { w: 720, size: 29, stroke: MTH.sky, tab: 'SINGLE STEPS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* Siti's ribbon segmented visual */
  const ribG = G(d.fg);
  E('rect', { x: -350, y: -175, width: 700, height: 350, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.teal, 'stroke-width': 4 }, ribG);
  T(ribG, 0, -124, 'SITI’S RIBBON  (MATCH UNITS FIRST)', { size: 26, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(ribG, 0, -76, '2.4 m  =  2.4 × 100  =  240 cm', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const segs = [];
  for (let i = 0; i < 16; i++) {
    const r = E('rect', { x: -312 + i * 39, y: -32, width: 35, height: 56, rx: 6, fill: i % 2 ? '#14B8A6' : '#2DD4BF', stroke: '#0F1E34', 'stroke-width': 2.5 }, ribG);
    segs.push(r);
  }
  T(ribG, 0, 62, 'Each bookmark = 15 cm', { size: 25, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  const ribAns = T(ribG, 0, 126, '240 ÷ 15  =  16 bookmarks', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Ordering mixed units bar comparison */
  const ordG = G(d.fg);
  E('rect', { x: -345, y: -200, width: 690, height: 400, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, ordG);
  T(ordG, 0, -152, 'CONVERT ALL TO METRES TO ORDER', { size: 26, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const ordData = [
    ['79 500 mm', '79.5 m', 40, '#F06A8A'],
    ['750 m', '750 m', 308, '#5AB4E0'],
    ['0.8 km', '800 m', 330, '#56D69B'],
    ['81 000 cm', '810 m', 336, '#FFE45C'],
  ];
  const ordBars = ordData.map(([raw, mVal, bw, col], i) => {
    const y = -92 + i * 68;
    T(ordG, -320, y + 24, raw, { size: 25, weight: 800, fill: '#FFFFFF' });
    const bar = E('rect', { x: -145, y, width: 0, height: 34, rx: 8, fill: col }, ordG);
    const lab = T(ordG, -135 + bw, y + 24, mVal, { size: 24, weight: 800, fill: col });
    return { bar, lab, bw };
  });
  T(ordG, 0, 174, '79 500 mm looks huge — yet it is the SHORTEST!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Sensible units card */
  const cSens = mthCard(d.fg,
    '**Sensible units:**\n• Phone thickness → **mm**   ·   Jurong to Changi → **km**\n• Durian → **kg**   ·   Spoon of syrup → **ml**\nAlways convert to the **same unit** first!',
    { w: 710, size: 29, stroke: '#56D69B', tab: 'SENSIBLE UNITS', tabCol: '#15803D', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('ladder') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('rice') - 0.05, { set: 'room', cast: { nadia: { x: 215, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('single') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 485, s: 0.95, mood: 'deadpan', screen: '3600m' } } })
    .shot(at('ribbon') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('order') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.0, mood: 'shock', spark: 0.8 } } })
    .shot(at('sensible') - 0.05, { set: 'room', cast: { mrs_tan: { x: 210, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } });

  d.pop(cBase, at('base') + 0.08, end('base') + 0.2, 765, 345);
  d.pop(ladG, at('ladder') + 0.06, end('ladder') + 0.25, 765, 385);
  d.pop(cRice, at('rice') + 0.08, end('rice') + 0.2, 765, 355);
  d.pop(cSingle, at('single') + 0.08, end('single') + 0.2, 765, 360);
  d.pop(ribG, at('ribbon') + 0.06, end('ribbon') + 0.2, 765, 380);
  d.pop(ordG, at('order') + 0.06, end('order') + 0.2, 790, 380);
  d.pop(cSens, at('sensible') + 0.08, end('sensible') + 0.2, 765, 360);

  return t => {
    d.upd(t);
    rowGs.forEach((rg, i) => op(rg, P(t, mid('ladder', 0.05 + i * 0.22), 0.35, linear)));
    segs.forEach((r, i) => op(r, P(t, mid('ribbon', 0.18 + i * 0.03), 0.2, linear)));
    op(ribAns, P(t, mid('ribbon', 0.65), 0.3, linear));
    ordBars.forEach(({ bar, lab, bw }, i) => {
      const p = P(t, mid('order', 0.08 + i * 0.13), 0.4, easeOut);
      attr(bar, 'width', bw * p);
      op(lab, P(t, mid('order', 0.14 + i * 0.13), 0.25, linear));
    });
  };
});
