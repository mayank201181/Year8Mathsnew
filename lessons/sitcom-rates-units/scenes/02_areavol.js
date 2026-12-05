/* Scene 2: Area & volume units. Arjun's 100-tile mistake -> 1 m^2 = 10 000 cm^2 tiled grid ->
   Square for area / Cube for volume table + hectare -> Isometric 10 cm litre cube (1000 cm^3 = 1 l) ->
   Convert lengths first (rug & 3.5 m^2) -> Water tank 160 l -> Cuboid tank 800 bottles. */
scene('areavol', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* Arjun mistake card + stamp */
  const cArj = mthCard(d.fg,
    '**Arjun’s floor:** 1 m × 1 m covered in 1 cm × 1 cm tiles\n“1 m = 100 cm, so I need **100 tiles**?”',
    { w: 660, size: 30, stroke: MTH.rose, tab: 'THE TRAP', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const stWrong = mthStamp(d.fg, 'NOT 100!', '#EF4444');

  /* Showpiece 1: 1 m^2 = 10 000 cm^2 Tiled Square */
  const gridG = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -178, 'WHY 1 m²  =  10 000 cm²', { size: 28, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  // 10x10 visual grid on left (each cell = 10 cm x 10 cm = 100 cm^2)
  const gx0 = -295, gy0 = -135, gs = 250;
  E('rect', { x: gx0, y: gy0, width: gs, height: gs, fill: '#1E3A5F', stroke: '#93C5FD', 'stroke-width': 3 }, gridG);
  const hiCell = E('rect', { x: gx0, y: gy0, width: 25, height: 25, fill: '#FACC15', stroke: '#FFFFFF', 'stroke-width': 2 }, gridG);
  let gd = '';
  for (let k = 1; k < 10; k++) {
    gd += `M${gx0 + k * 25},${gy0} L${gx0 + k * 25},${gy0 + gs} M${gx0},${gy0 + k * 25} L${gx0 + gs},${gy0 + k * 25} `;
  }
  E('path', { d: gd, stroke: '#60A5FA', 'stroke-width': 1.3, opacity: 0.75 }, gridG);
  T(gridG, gx0 + gs / 2, gy0 + gs + 34, '100 cm  =  1 m', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(gridG, gx0 + gs / 2, gy0 + gs + 66, 'Yellow cell = 10 × 10 = 100 cm²', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE047', font: FB });
  // Right-hand calculation steps
  const gSteps = [
    T(gridG, 165, -75, '100 tiles along edge', { size: 27, weight: 700, anchor: 'middle', fill: '#E2F1FF' }),
    T(gridG, 165, -18, '×  100 rows', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' }),
    T(gridG, 165, 50, '=  10 000 tiles!', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' }),
    T(gridG, 165, 118, '1 m² = 100² = 10 000 cm²', { size: 25, weight: 800, anchor: 'middle', fill: '#C4B5FD' }),
  ];

  /* Square for area / Cube for volume table */
  const tblG = G(d.fg);
  E('rect', { x: -365, y: -200, width: 730, height: 400, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -152, 'SQUARE FOR AREA  ·  CUBE FOR VOLUME', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const tRows = [
    ['1 cm = 10 mm', '1 cm² = 100 mm²', '1 cm³ = 1000 mm³'],
    ['1 m = 100 cm', '1 m² = 10 000 cm²', '1 m³ = 1 000 000 cm³'],
    ['1 km = 1000 m', '1 km² = 1 000 000 m²', '1 ha = 10 000 m²'],
  ];
  const tEls = tRows.map((cols, i) => {
    const y = -82 + i * 76;
    const rg = G(tblG);
    E('rect', { x: -340, y: y - 30, width: 680, height: 58, rx: 12, fill: i % 2 ? 'rgba(30,58,95,0.65)' : 'rgba(20,42,72,0.85)' }, rg);
    T(rg, -230, y + 8, cols[0], { size: 23, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
    T(rg, -10, y + 8, cols[1], { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(rg, 222, y + 8, cols[2], { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return rg;
  });
  T(tblG, 0, 166, '1 hectare (ha) = a 100 m × 100 m square = 10 000 m²', { size: 23, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  /* Showpiece 2: Isometric 10 cm Litre Cube (1000 cm^3 = 1 litre) */
  const cubeG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, cubeG);
  T(cubeG, 0, -168, 'VOLUME MEETS LIQUID CAPACITY', { size: 27, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Isometric 10 cm cube on left
  const cb = G(cubeG); tr(cb, -170, 15);
  E('polygon', { points: '-85,-65 -25,-125 115,-125 55,-65', fill: '#BAE6FD', stroke: '#0284C7', 'stroke-width': 3 }, cb);
  E('polygon', { points: '55,-65 115,-125 115,15 55,75', fill: '#38BDF8', stroke: '#0284C7', 'stroke-width': 3 }, cb);
  E('rect', { x: -85, y: -65, width: 140, height: 140, fill: '#7DD3FC', stroke: '#0284C7', 'stroke-width': 3 }, cb);
  // tiny 1 cm cube highlighted in corner
  const mlCube = E('rect', { x: -85, y: 55, width: 20, height: 20, fill: '#FACC15', stroke: '#713F12', 'stroke-width': 2.5 }, cb);
  T(cb, -15, 108, '10 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(cb, -100, 10, '10 cm', { size: 22, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  T(cb, 104, 62, '10 cm', { size: 22, weight: 800, fill: '#E2F1FF' });
  // Three facts stacked on right
  const cFacts = [
    mthCard(cubeG, '**1 cm³ = 1 ml**\n(tiny yellow cube)', { w: 320, size: 25, stroke: '#FACC15', boldFill: '#FFE45C' }),
    mthCard(cubeG, '**1000 cm³ = 1 litre**\n(10 × 10 × 10 cube)', { w: 320, size: 25, stroke: '#38BDF8', boldFill: '#7DD3FC' }),
    mthCard(cubeG, '**1 m³ = 1000 litres**', { w: 320, size: 26, stroke: '#56D69B', boldFill: '#56D69B' }),
  ];
  tr(cFacts[0], 165, -80); tr(cFacts[1], 165, 32); tr(cFacts[2], 165, 134);

  /* Worked examples */
  const cRug = mthCard(d.fg,
    '**Safest habit: convert lengths first!**\nRug 2 m × 1.5 m = **200 cm × 150 cm = 30 000 cm²**\nArea scale: **3.5 m² × 10 000 = 35 000 cm²**',
    { w: 710, size: 29, stroke: '#56D69B', tab: 'AREA WORKED', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cTank = mthCard(d.fg,
    '**Water tank:** 80 cm × 50 cm × 40 cm\nVolume = **160 000 cm³**\n160 000 ÷ 1000 = **160 litres**',
    { w: 660, size: 31, stroke: MTH.sky, tab: 'TANK TO LITRES', tabCol: '#0284C7', boldFill: '#56D69B' });
  const cBot = mthCard(d.fg,
    '**Cuboid tank:** 1.5 m × 1 m × 0.8 m = **1.2 m³**\n1.2 × 1000 = **1200 litres**\nInto 1.5-litre bottles: 1200 ÷ 1.5 = **800 bottles**',
    { w: 700, size: 30, stroke: MTH.amber, tab: 'CUBIC METRES', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { conf: 'minus', cast: { minus: { x: 250, y: 445, s: 1.02, mood: 'annoyed', spark: 0.6 } } })
    .shot(at('grid') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 465, s: 0.96, mood: 'happy', num: '2' } } })
    .shot(at('table') - 0.05, { set: 'lab', cast: { indi: { x: 200, y: 465, s: 0.94, mood: 'smug', num: '3' } } })
    .shot(at('cube') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('rug') - 0.05, { set: 'room', cast: { mrs_tan: { x: 210, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('tank') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 485, s: 0.96, mood: 'deadpan', screen: '160 L' } } })
    .shot(at('bottles') - 0.05, { set: 'room', cast: { nadia: { x: 215, y: 495, s: 0.96, mood: 'happy' } } });

  d.pop(cArj, at('arjun') + 0.08, end('arjun') + 0.2, 780, 340);
  d.pop(gridG, at('grid') + 0.06, end('grid') + 0.2, 770, 385);
  d.pop(tblG, at('table') + 0.06, end('table') + 0.2, 765, 380);
  d.pop(cubeG, at('cube') + 0.06, end('cube') + 0.2, 770, 385);
  d.pop(cRug, at('rug') + 0.08, end('rug') + 0.2, 765, 360);
  d.pop(cTank, at('tank') + 0.08, end('tank') + 0.2, 765, 360);
  d.pop(cBot, at('bottles') + 0.08, end('bottles') + 0.2, 765, 360);

  return t => {
    d.upd(t);
    const stOn = t >= mid('arjun', 0.65) && t < end('arjun') + 0.2;
    tr(stWrong, 780, 500);
    stWrong.set(stOn ? P(t, mid('arjun', 0.65), 0.35, linear) : 0);
    gSteps.forEach((el, i) => op(el, P(t, mid('grid', 0.1 + i * 0.22), 0.28, linear)));
    op(hiCell, 0.75 + 0.25 * wave(t, 1.2));
    tEls.forEach((el, i) => op(el, P(t, mid('table', 0.08 + i * 0.24), 0.28, linear)));
    cFacts.forEach((el, i) => op(el, P(t, mid('cube', 0.08 + i * 0.28), 0.3, linear)));
    op(mlCube, 0.7 + 0.3 * wave(t, 1.0));
  };
});
