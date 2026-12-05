/* Scene 5: Scale factors, drawings & maps. Sentosa map 1:25,000 discovery (12 cm = 3 km, not 300 m),
   Showpiece 1: Sentosa Map Scale Bar + 1 km = 100,000 cm conversion ladder, Map<->Real examples,
   words & enlarging ant (30:1), Showpiece 2: Similar Triangles (3-4-5 x2 -> 6-8-10), and similar rectangles (k=2.5). */
scene('scales', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cSentosa = mthCard(d.fg, '**Sentosa map scale:  1 : 25,000**\nSiloso Beach → Tanjong Beach measures **12 cm** on the map.\nZara guesses **300 m** — right, or way off?', { w: 700, size: 28, stroke: MTH.sky, tab: 'MAP PUZZLE', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Showpiece 1: Sentosa Map Scale Bar + 12 cm -> 3 km
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, mapG);
  T(mapG, 0, -158, 'MAP SCALE  1 : 25,000   (NO UNITS — SAME BOTH SIDES)', { size: 23, weight: 800, anchor: 'middle', fill: MTH.gold });
  // alternating scale bar: 4 segments of 130px = 520px (-260..260)
  for (let i = 0; i < 4; i++) {
    E('rect', { x: -260 + i * 130, y: -92, width: 130, height: 26, fill: i % 2 === 0 ? '#38BDF8' : '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2 }, mapG);
  }
  const topLabs = [['0', -260], ['1 cm', -130], ['2 cm', 0], ['3 cm', 130], ['4 cm', 260]];
  const botLabs = [['0', -260], ['250 m', -130], ['500 m', 0], ['750 m', 130], ['1 km', 260]];
  topLabs.forEach(([txt, x]) => T(mapG, x, -106, txt, { size: 21, weight: 800, anchor: 'middle', fill: '#E2F1FF' }));
  botLabs.forEach(([txt, x]) => T(mapG, x, -36, txt, { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' }));
  const mStep1 = T(mapG, 0, 32, '12 cm × 25,000  =  300,000 cm', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const mStep2 = T(mapG, 0, 92, '÷ 100  →  3,000 m   →   ÷ 1,000  →  3 km!', { size: 29, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mStep3 = T(mapG, 0, 152, 'Ten times Zara’s 300 m guess!', { size: 25, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const cConv = mthCard(d.fg, '**Lifesaver conversions:**\n**1 m = 100 cm**     ·     **1 km = 1,000 m = 100,000 cm**\n**Real world is huge:** MULTIPLY (× n)\n**Map is tiny:** DIVIDE (÷ n)', { w: 710, size: 28, stroke: '#EF4444', tab: '1 km = 100,000 cm', tabCol: '#DC2626', boldFill: '#FFE45C' });

  const cBoth = mthCard(d.fg, '**Map → real (× n):**  scale **1 : 50,000**,  7 cm on map\n7 × 50,000 = 350,000 cm = **3.5 km**\n**Real → map (÷ n):**  6 km = **600,000 cm** on **1 : 40,000**\n600,000 ÷ 40,000 = **15 cm**', { w: 710, size: 27, stroke: MTH.sky, tab: 'BOTH DIRECTIONS', tabCol: '#0284C7', boldFill: '#56D69B' });

  const cWords = mthCard(d.fg, '**Words → 1 : n (match units first!):**\n“1 cm represents 2 km” = 1 cm : 200,000 cm = **1 : 200,000**\n**Enlarging scale (n : 1):**\n2 mm ant drawn 6 cm (**60 mm**) → 60 : 2 = **30 : 1**', { w: 710, size: 27, stroke: MTH.violet, tab: 'WORDS & ENLARGING', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // Showpiece 2: Similar Triangles (3-4-5 x2 -> 6-8-10)
  const triG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, triG);
  T(triG, 0, -162, 'SIMILAR SHAPES:  EQUAL ANGLES,  LENGTHS × k', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  // small 3-4-5 triangle (base 104px, height 78px)
  const smTri = G(triG);
  E('polygon', { points: '-275,92 -171,92 -275,14', fill: 'rgba(99,102,241,0.45)', stroke: '#818CF8', 'stroke-width': 3.5 }, smTri);
  E('path', { d: 'M-275,78 L-261,78 L-261,92', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, smTri);
  T(smTri, -223, 122, '4 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(smTri, -288, 60, '3 cm', { size: 22, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  T(smTri, -206, 42, '5 cm', { size: 22, weight: 800, fill: '#E2F1FF' });
  // scale factor arrow
  const sfArr = arrow(triG, -138, 36, -56, 36, { color: '#FFE45C', width: 5, head: 15 });
  const sfLab = G(triG);
  T(sfLab, -97, 14, '× 2', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sfLab, -97, 68, '(k = 2)', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC' });
  // large 6-8-10 triangle (base 208px, height 156px)
  const lgTri = G(triG);
  E('polygon', { points: '35,92 243,92 35,-64', fill: 'rgba(86,214,155,0.38)', stroke: '#56D69B', 'stroke-width': 3.5 }, lgTri);
  E('path', { d: 'M35,74 L53,74 L53,92', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, lgTri);
  T(lgTri, 139, 122, '8 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lgTri, 22, 20, '6 cm', { size: 23, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(lgTri, 152, 4, '10 cm', { size: 23, weight: 800, fill: '#56D69B' });
  T(triG, 0, 174, 'Scale factor  k  =  new length ÷ original length', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cRect = mthCard(d.fg, '**Similar rectangles — match corresponding sides!**\nSmall: **4 cm × 6 cm**   ·   Large long side: **15 cm**\nScale factor:  k = 15 ÷ 6 = **2.5**\nShort side:  4 × 2.5 = **10 cm**   (both simplify to **2 : 3 ✓**)', { w: 710, size: 27, stroke: MTH.amber, tab: 'CORRESPONDING SIDES', tabCol: '#B45309', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('maprule') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('conv') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'deadpan', screen: '100000' } } })
    .shot(at('both') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'deadpan', screen: '15 cm' } } })
    .shot(at('words') - 0.05, { set: 'lab', cast: { indi: { x: 200, y: 465, s: 0.94, mood: 'happy', num: '30' } } })
    .shot(at('similar') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('rect') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cSentosa, at('sentosa') + 0.08, end('sentosa') + 0.18, 760, 365);
  d.pop(mapG, at('maprule') + 0.06, end('maprule') + 0.2, 760, 385);
  d.pop(cConv, at('conv') + 0.08, end('conv') + 0.18, 760, 370);
  d.pop(cBoth, at('both') + 0.08, end('both') + 0.18, 760, 375);
  d.pop(cWords, at('words') + 0.08, end('words') + 0.18, 760, 370);
  d.pop(triG, at('similar') + 0.06, end('similar') + 0.2, 760, 385);
  d.pop(cRect, at('rect') + 0.08, end('rect') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    op(mStep1, P(t, mid('maprule', 0.35), 0.3, linear));
    op(mStep2, P(t, mid('maprule', 0.62), 0.3, linear));
    op(mStep3, P(t, mid('maprule', 0.80), 0.25, linear));

    const ap = P(t, mid('similar', 0.35), 0.5, ease);
    sfArr.set(ap); op(sfLab, clamp(ap * 2));
    op(lgTri, P(t, mid('similar', 0.52), 0.35, pop));
  };
});
