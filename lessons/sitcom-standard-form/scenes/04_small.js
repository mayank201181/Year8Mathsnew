/* Scene 4: Standard form for small numbers.
   Red blood cell (8 x 10^-6 m) -> Converting 0.000 52 = 5.2 x 10^-4 (4 leading zeros) ->
   Showpiece animated Powers-of-10 Zoom Scale (ladybird to atom + ms & ns) ->
   Pollen grain (3.08 x 10^-5 = 0.000 030 8 m) -> Repair 0.45 x 10^-3 = 4.5 x 10^-4 ->
   Minus confessional: power sign (big/tiny) vs A sign (+ / -). */
scene('small', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi');

  /* Red blood cell discovery panel */
  const rbcG = G(d.fg);
  E('rect', { x: -350, y: -168, width: 700, height: 336, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.rose, 'stroke-width': 4 }, rbcG);
  T(rbcG, 0, -122, 'RED BLOOD CELL WIDTH', { size: 26, weight: 800, anchor: 'middle', fill: '#FDA4AF', ls: 1 });
  // stylistic red blood cell disc
  const cell = G(rbcG); tr(cell, -210, -12);
  E('ellipse', { rx: 68, ry: 44, fill: ball('#EF4444', '#991B1B'), stroke: '#FCA5A5', 'stroke-width': 3 }, cell);
  E('ellipse', { rx: 32, ry: 17, fill: '#7F1D1D', opacity: 0.7 }, cell);
  T(rbcG, 95, -40, '0.000 008 m  =  8 ÷ 1 000 000', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rbcG, 95, 16, '=  8 ÷ 10⁶  =  **8 × 10⁻⁶ m**', { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(rbcG, 0, 108, 'Numbers between 0 and 1 always use **negative** powers!', { size: 27, weight: 700, anchor: 'middle', fill: '#E2F1FF', boldFill: '#56D69B' });

  const cConv = mthCard(d.fg, '**Convert 0.000 52 to standard form:**\n1) Point after first non-zero digit:  **A = 5.2**\n2) Point moves **4 places right**  ⇒  **n = −4**\nQuick check: **4 zeros** in front (including 0 before point)!\n**0.000 52  =  5.2 × 10⁻⁴** ✓', { w: 710, size: 28, stroke: MTH.gold, tab: 'SMALL → STANDARD', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Showpiece: Powers-of-10 Zoom Scale (10^0 down to 10^-10 m) */
  const zmG = G(d.fg);
  E('rect', { x: -365, y: -195, width: 730, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, zmG);
  T(zmG, 0, -152, 'POWERS-OF-10 ZOOM SCALE  (EACH STEP = 10× SMALLER)', { size: 23, weight: 800, anchor: 'middle', fill: MTH.sky });
  const zx = k => -310 + k * 62; // k = 0..10 for 10^0 .. 10^-10
  E('line', { x1: -322, y1: 12, x2: 328, y2: 12, stroke: '#E2F1FF', 'stroke-width': 4 }, zmG);
  for (let k = 0; k <= 10; k++) {
    const x = zx(k);
    E('line', { x1: x, y1: 4, x2: x, y2: 20, stroke: '#94A3B8', 'stroke-width': 2.5 }, zmG);
    if (k % 2 === 0 || k === 3 || k === 5 || k === 7) {
      const sup = k === 0 ? '⁰' : '⁻' + (k === 10 ? '¹⁰' : ['','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹'][k]);
      T(zmG, x, 46, '10' + sup, { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
    }
  }
  const items = [
    { x: zx(2.3), y: -96, name: 'Ladybird', val: '5 × 10⁻³ m', col: '#FCA5A5', side: -1 },
    { x: zx(4.1), y: -38, name: 'Hair', val: '8 × 10⁻⁵ m', col: '#FDE047', side: -1 },
    { x: zx(5.1), y: -96, name: 'Blood cell', val: '8 × 10⁻⁶ m', col: '#F87171', side: -1 },
    { x: zx(7.0), y: -38, name: 'Virus', val: '1 × 10⁻⁷ m', col: '#86EFAC', side: -1 },
    { x: zx(10.0) - 24, dotX: zx(10.0), y: -96, name: 'Atom', val: '1 × 10⁻¹⁰ m', col: '#7DD3FC', side: -1 },
  ];
  const zmNodes = items.map(it => {
    const dx = it.dotX ?? it.x;
    const g = G(zmG);
    E('line', { x1: dx, y1: it.y + 20, x2: dx, y2: 6, stroke: it.col, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g);
    E('circle', { cx: dx, cy: 12, r: 6.5, fill: it.col, stroke: '#0F1E34', 'stroke-width': 2 }, g);
    T(g, it.x, it.y - 4, it.name, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, it.x, it.y + 18, it.val, { size: 18, weight: 700, anchor: 'middle', fill: it.col });
    return g;
  });
  const zmTime = G(zmG);
  E('rect', { x: -335, y: 76, width: 670, height: 96, rx: 14, fill: '#122842', stroke: MTH.amber, 'stroke-width': 2.5 }, zmTime);
  T(zmTime, 0, 114, 'Camera flash:  **1 millisecond = 1 × 10⁻³ s**  (one thousandth)', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF', boldFill: '#FFE45C' });
  T(zmTime, 0, 152, 'Light across 30 cm:  **1 nanosecond = 1 × 10⁻⁹ s**  (one billionth)', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF', boldFill: '#86EFAC' });

  const cPol = mthCard(d.fg, '**Converting back to ordinary numbers:**\n**2.6 × 10⁻³** = 2.6 ÷ 1000 = **0.0026**\nPollen grain: **3.08 × 10⁻⁵ m**  (5 places right)\n⇒  **0.000 030 8 m**   (keep the place-holder 0 after 3!)', { w: 710, size: 28, stroke: '#56D69B', tab: 'KEEP PLACE-HOLDER ZEROS', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cFix = mthCard(d.fg, '**Repair  0.45 × 10⁻³**  (A is too small!)\n1) Write  **0.45 = 4.5 × 10⁻¹**\n2) Add indices:  **−1 + (−3) = −4**\n⇒  **4.5 × 10⁻⁴**   (Check: 0.45 ÷ 1000 = 0.000 45 ✓)', { w: 700, size: 29, stroke: MTH.violet, tab: 'REPAIR SMALL A', tabCol: '#6D28D9', boldFill: '#56D69B' });

  const cSigns = mthCard(d.fg, '**TWO DIFFERENT SIGNS — TWO DIFFERENT JOBS!**\n• Sign of the **power** ⇒ **big (+)** or **tiny (−)**\n• Sign of **A** ⇒ **positive** or **negative**\n**3 × 10⁻² = +0.03**   vs   **−3 × 10⁻² = −0.03**', { w: 710, size: 29, stroke: MTH.rose, tab: 'SIGN RULE', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('conv') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('zoom') - 0.05, { set: 'lab', cast: { nadia: { x: 190, y: 505, s: 0.90, mood: 'happy' } } })
    .shot(at('pollen') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('fixsmall') - 0.05, { set: 'lab', cast: { indi: { x: 210, y: 470, s: 0.96, mood: 'smug', num: '-4' } } })
    .shot(at('signs') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'smug', spark: 1 } } });

  d.pop(rbcG, at('rbc') + 0.06, end('rbc') + 0.05, 765, 380);
  d.pop(cConv, at('conv') + 0.08, end('conv') + 0.05, 765, 375);
  d.pop(zmG, at('zoom') + 0.06, end('zoom') + 0.05, 770, 385);
  d.pop(cPol, at('pollen') + 0.08, end('pollen') + 0.05, 765, 375);
  d.pop(cFix, at('fixsmall') + 0.08, end('fixsmall') + 0.05, 765, 375);
  d.pop(cSigns, at('signs') + 0.08, Infinity, 780, 375);

  return t => {
    d.upd(t);
    const t0 = at('zoom'), dur = Math.max(1, end('zoom') - t0);
    zmNodes.forEach((n, i) => op(n, P(t, t0 + (0.08 + i * 0.11) * dur, 0.35, linear)));
    op(zmTime, P(t, mid('zoom', 0.68), 0.35, linear));
  };
});
