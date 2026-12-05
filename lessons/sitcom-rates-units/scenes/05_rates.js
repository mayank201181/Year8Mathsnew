/* Scene 5: Unit pricing & density. Everyday rates -> Basmati rice best buy -> Mango juice trap ->
   Feathers vs rice puzzle -> MDV Formula Triangle -> Animated Density Bar Chart (floats vs sinks) ->
   Aluminium block density -> Ice vs water volume expansion. */
scene('rates', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  const cRate = mthCard(d.fg,
    '**A rate uses “per” (= divide):**\n• Tap: 24 l ÷ 4 min = **6 l/min**  (45 l in 7.5 min)\n• Fuel: 450 km ÷ 30 l = **15 km/l**   ·   Pay: $72 ÷ 6 h = **$12/h**',
    { w: 730, size: 28, stroke: MTH.sky, tab: 'EVERYDAY RATES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cRice = mthCard(d.fg,
    '**Basmati rice — lowest unit price wins:**\n• 2 kg for $6.80 → 6.80 ÷ 2 = **$3.40 / kg**\n• 5 kg for $16.50 → 16.50 ÷ 5 = **$3.30 / kg**  ✓ Best buy!',
    { w: 720, size: 29, stroke: '#56D69B', tab: 'UNIT PRICING', tabCol: '#15803D', boldFill: '#56D69B' });

  const cJuice = mthCard(d.fg,
    '**Bigger is NOT always cheaper!**\n• 1.5 l for $3.90 → 3.90 ÷ 1.5 = **$2.60 / l**  ✓ Best buy!\n• 2 l for $5.40 → 5.40 ÷ 2 = **$2.70 / l**',
    { w: 710, size: 29, stroke: MTH.amber, tab: 'BEST-BUY TRAP', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cFeath = mthCard(d.fg,
    '**1 kg of feathers  vs  1 kg of rice**\nExact same mass — yet feathers need far more volume!\nWhy? Feathers have a much lower **density**.',
    { w: 710, size: 29, stroke: MTH.violet, tab: 'DENSITY PUZZLE', tabCol: '#6D28D9', boldFill: '#C4B5FD' });

  /* Showpiece 1: MDV Formula Triangle */
  const mdvG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, mdvG);
  T(mdvG, 0, -162, 'DENSITY, MASS & VOLUME TRIANGLE', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const tri = G(mdvG); tr(tri, -155, 22);
  E('polygon', { points: '0,-130 -130,108 130,108', fill: 'rgba(30,58,95,0.88)', stroke: MTH.gold, 'stroke-width': 5, 'stroke-linejoin': 'round' }, tri);
  E('line', { x1: -66, y1: -8, x2: 66, y2: -8, stroke: MTH.gold, 'stroke-width': 4 }, tri);
  E('line', { x1: 0, y1: -8, x2: 0, y2: 108, stroke: MTH.gold, 'stroke-width': 4 }, tri);
  T(tri, 0, -34, 'M', { size: 56, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tri, -54, 76, 'D', { size: 54, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tri, 54, 76, 'V', { size: 54, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tri, 0, 146, 'Units: g/cm³ or kg/m³', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  const mdvForms = [
    mthCard(mdvG, '**D = M ÷ V**  (density)', { w: 325, size: 25, stroke: '#38BDF8', boldFill: '#38BDF8' }),
    mthCard(mdvG, '**M = D × V**  (mass)', { w: 325, size: 25, stroke: '#FFE45C', boldFill: '#FFE45C' }),
    mthCard(mdvG, '**V = M ÷ D**  (volume)', { w: 325, size: 25, stroke: '#56D69B', boldFill: '#56D69B' }),
  ];
  tr(mdvForms[0], 172, -76); tr(mdvForms[1], 172, 26); tr(mdvForms[2], 172, 128);

  /* Showpiece 2: Animated Density Float/Sink Bar Chart */
  const barG = G(d.fg);
  E('rect', { x: -365, y: -225, width: 730, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, barG);
  T(barG, 0, -180, 'MASS OF 1 cm³: FLOATS vs SINKS IN WATER', { size: 25, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const bx0 = -175, scaleX = 17.5; // 19.3 * 17.5 = 338 px (leaves plenty of right padding for label)
  const wX = bx0 + 1 * scaleX;
  const mats = [
    ['Cork', 0.24, '#FDE68A', 'floats'],
    ['Ice', 0.92, '#7DD3FC', 'floats'],
    ['Water', 1.0, '#38BDF8', '1 g/cm³'],
    ['Aluminium', 2.7, '#C7D2FE', 'sinks'],
    ['Iron', 7.9, '#FCA5A5', 'sinks'],
    ['Gold', 19.3, '#FACC15', 'sinks'],
  ];
  const dBars = mats.map(([name, val, col], i) => {
    const y = -132 + i * 50;
    const bw = Math.max(8, val * scaleX);
    T(barG, bx0 - 16, y + 25, name, { size: 23, weight: 800, anchor: 'end', fill: '#FFFFFF' });
    const rect = E('rect', { x: bx0, y, width: 0, height: 34, rx: 7, fill: col }, barG);
    const labX = Math.max(bx0 + bw + 12, wX + 12);
    const lab = T(barG, labX, y + 25, `${val} g/cm³`, { size: 22, weight: 800, fill: col });
    return { rect, lab, bw };
  });
  // Water reference dashed vertical line
  E('line', { x1: wX, y1: -144, x2: wX, y2: 164, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, barG);
  T(barG, 0, 200, '< 1 g/cm³: FLOATS in water   ·   > 1 g/cm³: SINKS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cAlum = mthCard(d.fg,
    '**Aluminium block:** 5 cm × 4 cm × 2 cm  (mass 108 g)\nVolume = 5 × 4 × 2 = **40 cm³**\nDensity = 108 ÷ 40 = **2.7 g/cm³**',
    { w: 710, size: 29, stroke: MTH.indigo, tab: 'FINDING DENSITY', tabCol: '#4338CA', boldFill: '#56D69B' });

  const cIce = mthCard(d.fg,
    '**460 g of ice (0.92 g/cm³) vs water (1 g/cm³):**\n• Ice volume = 460 ÷ 0.92 = **500 cm³**\n• Water volume = 460 ÷ 1 = **460 cm³**\nExpands by **40 cm³** on freezing → **ice floats!**',
    { w: 720, size: 28, stroke: MTH.sky, tab: 'REARRANGING', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('ricebuy') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('juice') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'smug', screen: '$2.60/L' } } })
    .shot(at('feather') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.96, mood: 'neutral' } } })
    .shot(at('mdv') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('bars') - 0.05, { set: 'lab', cast: { indi: { x: 195, y: 465, s: 0.92, mood: 'happy', num: '3' } } })
    .shot(at('alum') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '2.7' } } })
    .shot(at('ice') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(cRate, at('rate') + 0.08, end('rate') + 0.2, 765, 360);
  d.pop(cRice, at('ricebuy') + 0.08, end('ricebuy') + 0.2, 765, 360);
  d.pop(cJuice, at('juice') + 0.08, end('juice') + 0.2, 765, 360);
  d.pop(cFeath, at('feather') + 0.08, end('feather') + 0.2, 765, 360);
  d.pop(mdvG, at('mdv') + 0.06, end('mdv') + 0.2, 770, 385);
  d.pop(barG, at('bars') + 0.06, end('bars') + 0.2, 770, 385);
  d.pop(cAlum, at('alum') + 0.08, end('alum') + 0.2, 765, 360);
  d.pop(cIce, at('ice') + 0.08, end('ice') + 0.2, 765, 365);

  return t => {
    d.upd(t);
    mdvForms.forEach((f, i) => op(f, P(t, mid('mdv', 0.22 + i * 0.24), 0.28, linear)));
    dBars.forEach(({ rect, lab, bw }, i) => {
      const p = P(t, mid('bars', 0.05 + i * 0.10), 0.35, easeOut);
      attr(rect, 'width', bw * p);
      op(lab, P(t, mid('bars', 0.10 + i * 0.10), 0.25, linear));
    });
  };
});
