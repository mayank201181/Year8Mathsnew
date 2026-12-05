/* Scene 3: Standard form for large numbers.
   Earth vs Neptune (30x further) -> Definition A x 10^n (1 <= A < 10) ->
   Showpiece animated 6-hop diagram for 4 500 000 = 4.5 x 10^6 ->
   Indi trap: don't count zeros (45 000 = 4.5 x 10^4) -> Converting back (Moon 384 000 km) ->
   Repairing impostors (34 x 10^2, 0.34 x 10^4) -> 256 GB phone (2.56 x 10^11 bytes). */
scene('large', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  /* Space comparison visual */
  const spG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: '#081526', stroke: MTH.sky, 'stroke-width': 4 }, spG);
  T(spG, 0, -128, 'DISTANCES FROM THE SUN', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 1 });
  // Sun on left
  E('circle', { cx: -292, cy: -16, r: 38, fill: glow('#FACC15') }, spG);
  E('circle', { cx: -292, cy: -16, r: 22, fill: '#FACC15', stroke: '#FEF08A', 'stroke-width': 3 }, spG);
  // Earth row
  E('line', { x1: -264, y1: -50, x2: -206, y2: -50, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, spG);
  E('circle', { cx: -192, cy: -50, r: 13, fill: ball('#38BDF8', '#1D4ED8') }, spG);
  T(spG, -166, -42, 'Earth: 150 000 000 km = **1.5 × 10⁸ km**', { size: 22, weight: 700, fill: '#E0F2FE', boldFill: '#38BDF8' });
  // Neptune row
  E('line', { x1: -264, y1: 18, x2: -206, y2: 18, stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, spG);
  E('circle', { cx: -192, cy: 18, r: 16, fill: ball('#818CF8', '#4338CA') }, spG);
  T(spG, -166, 26, 'Neptune: 4 500 000 000 = **4.5 × 10⁹ km**', { size: 22, weight: 700, fill: '#E0F2FE', boldFill: '#C4B5FD' });
  const spBadge = chip(spG, '10⁹ ÷ 10⁸ = 10  ·  4.5 ÷ 1.5 = 3  ⇒  30× FURTHER!', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#86EFAC' });
  tr(spBadge, 0, 108);

  const cDef = mthCard(d.fg, '**STANDARD FORM**  (scientific notation)\n**A × 10ⁿ**   where   **1 ≤ A < 10**   and  **n** is an integer\n**A** holds the digits  (“one digit, then the point”)\n**10ⁿ** holds the size   (n positive for numbers ≥ 10)', { w: 710, size: 28, stroke: MTH.gold, tab: 'THE GOLDEN RULE', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Showpiece: Animated 6-hop diagram for 4 500 000 = 4.5 x 10^6 */
  const hopG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, hopG);
  T(hopG, 0, -138, 'COUNT THE PLACES AFTER THE FIRST DIGIT', { size: 25, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const hDigs = ['4', '5', '0', '0', '0', '0', '0'];
  const bx = k => -240 + k * 80;
  hDigs.forEach((ch, k) => {
    E('rect', { x: bx(k) - 34, y: -44, width: 68, height: 74, rx: 10, fill: k === 0 ? '#854D0E' : (k === 1 ? '#1E3A8A' : '#111E33'), stroke: k < 2 ? '#FFE45C' : '#64748B', 'stroke-width': 3 }, hopG);
    T(hopG, bx(k), 10, ch, { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  const hopArcs = [];
  for (let h = 0; h < 6; h++) {
    // hop 0 goes from right of index 6 (bx(6)+40) to between 5 & 6 (bx(5)+40)
    const xR = bx(6 - h) + 40, xL = bx(5 - h) + 40;
    const a = G(hopG);
    E('path', { d: `M${xR},-50 Q${(xR + xL) / 2},-106 ${xL},-50`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, a);
    T(a, (xR + xL) / 2, -96, String(h + 1), { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    hopArcs.push(a);
  }
  const hopDot = E('circle', { cx: bx(6) + 40, cy: 36, r: 9, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, hopG);
  T(hopG, 0, 92, '4 500 000  =  4.5 × 10⁶   (6 places)', { size: 33, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hopG, 0, 142, '72 000 000 = 7.2 × 10⁷   ·   45 000 000 = 4.5 × 10⁷', { size: 25, weight: 700, anchor: 'middle', fill: '#FFE45C' });

  const cTrap0 = mthCard(d.fg, '✗  45 000 = 4.5 × 10³   (counting 3 zeros!)\n✓  **45 000 = 4.5 × 10⁴**   (4 digits after the 4!)\nEarth population: **8.2 × 10⁹**  ·  1 TB: **1 × 10¹² bytes**', { w: 710, size: 29, stroke: '#EF4444', tab: 'COUNT PLACES, NOT ZEROS', tabCol: '#DC2626', boldFill: '#56D69B' });

  const cBack = mthCard(d.fg, '**Converting back to ordinary numbers:**\n**3.06 × 10⁵** → move 5 places left → **306 000**\nMoon distance: **3.84 × 10⁵ km** → **384 000 km**\nAlways check by converting back! ✓', { w: 700, size: 29, stroke: MTH.sky, tab: 'CONVERTING BACK', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cRep = mthCard(d.fg, '**Repair numbers NOT in standard form:**\nA too big:  **34 × 10²** = 3.4 × 10 × 10² = **3.4 × 10³**\n   (divide A by 10, **+1** to power)\nA too small:  **0.34 × 10⁴** = **3.4 × 10³**  (×10, **−1** power)', { w: 710, size: 28, stroke: MTH.amber, tab: 'REPAIR IMPOSTORS', tabCol: '#B45309', boldFill: '#56D69B' });

  const cPhone = mthCard(d.fg, '**256 GB phone storage**  (1 GB = 10⁹ bytes)\nStart:  **256 × 10⁹ bytes**   (256 is not between 1 and 10!)\nRewrite 256 = **2.56 × 10²**\n**2.56 × 10² × 10⁹  =  2.56 × 10¹¹ bytes** ✓', { w: 700, size: 29, stroke: '#56D69B', tab: 'WORKED EXAMPLE', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('hops') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.93, mood: 'happy', ruler: 1 } } })
    .shot(at('trap0') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'annoyed', num: '4' } } })
    .shot(at('back') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('repair') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('phone') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 485, s: 0.94, mood: 'deadpan', screen: '2.56E11' } } });

  d.shake(at('trap0') + 0.08, 8);
  d.pop(spG, at('space') + 0.06, end('space') + 0.05, 765, 380);
  d.pop(cDef, at('def') + 0.08, end('def') + 0.05, 765, 375);
  d.pop(hopG, at('hops') + 0.06, end('hops') + 0.05, 765, 380);
  d.pop(cTrap0, at('trap0') + 0.08, end('trap0') + 0.05, 780, 375);
  d.pop(cBack, at('back') + 0.08, end('back') + 0.05, 765, 375);
  d.pop(cRep, at('repair') + 0.08, end('repair') + 0.05, 765, 375);
  d.pop(cPhone, at('phone') + 0.08, Infinity, 765, 375);

  return t => {
    d.upd(t);
    const t0 = at('hops') + 0.5, dur = Math.max(1, (end('hops') - t0) * 0.72);
    const prog = clamp((t - t0) / dur);
    hopArcs.forEach((a, i) => op(a, clamp((prog * 6 - i) * 2)));
    attr(hopDot, 'cx', lerp(bx(6) + 40, bx(0) + 40, ease(prog)));
  };
});
