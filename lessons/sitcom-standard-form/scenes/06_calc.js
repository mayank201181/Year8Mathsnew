/* Scene 6: Stretch: Calculating in standard form.
   Showpiece animated split & re-normalise flow diagram for sunlight (3 x 10^8) x (5 x 10^2) -> 1.5 x 10^11 m ->
   Multiplying (4 x 10^3) x (6 x 10^5) = 2.4 x 10^9 ->
   Dividing with negative power (1.2 x 10^3) / (4 x 10^-2) = 3 x 10^4 (NOT 3 x 10^6!) ->
   Adding warning (never add powers) -> City population addition (6.65 x 10^5) -> Cal's x10^x key tip. */
scene('calc', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  /* Showpiece: Animated Split & Re-normalise Flow Diagram */
  const flG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, flG);
  T(flG, 0, -148, 'SUNLIGHT TO EARTH:   (3 × 10⁸ m/s) × (5 × 10² s)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const flLeft = G(flG), flRight = G(flG), flMid = G(flG), flFin = G(flG);
  // Left box: numbers
  E('rect', { x: -315, y: -112, width: 270, height: 92, rx: 14, fill: '#1E3A8A', stroke: '#60A5FA', 'stroke-width': 3 }, flLeft);
  T(flLeft, -180, -78, 'Multiply the A parts', { size: 20, weight: 700, anchor: 'middle', fill: '#BFDBFE' });
  T(flLeft, -180, -38, '3 × 5  =  15', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Right box: powers
  E('rect', { x: 45, y: -112, width: 270, height: 92, rx: 14, fill: '#581C87', stroke: '#C084FC', 'stroke-width': 3 }, flRight);
  T(flRight, 180, -78, 'Add the powers', { size: 20, weight: 700, anchor: 'middle', fill: '#E9D5FF' });
  T(flRight, 180, -38, '10⁸ × 10²  =  10¹⁰', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Combined un-normalised
  E('rect', { x: -305, y: 24, width: 230, height: 74, rx: 14, fill: '#7C2D12', stroke: '#FB923C', 'stroke-width': 3 }, flMid);
  T(flMid, -190, 72, '15 × 10¹⁰', { size: 34, weight: 800, anchor: 'middle', fill: '#FED7AA' });
  // Arrow + re-normalise + final box
  const flArr = arrow(flFin, -66, 61, 46, 61, { color: '#56D69B', width: 6 });
  T(flFin, -14, 42, 're-normalise', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  E('rect', { x: 56, y: 24, width: 256, height: 74, rx: 14, fill: '#14532D', stroke: '#56D69B', 'stroke-width': 3.5 }, flFin);
  T(flFin, 184, 72, '1.5 × 10¹¹ m', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flFin, 0, 146, '15 = 1.5 × 10¹  ⇒  1.5 × 10¹¹ m  =  150 000 000 km! ✓', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const cMul = mthCard(d.fg, '**Multiply: multiply A, add powers, re-normalise!**\nWork out  **(4 × 10³) × (6 × 10⁵)**:\n• Numbers:  4 × 6 = **24**   ·   Powers:  10³ × 10⁵ = **10⁸**\n• Re-normalise **24 × 10⁸**:  24 = 2.4 × 10¹  ⇒  **2.4 × 10⁹** ✓', { w: 710, size: 28, stroke: MTH.violet, tab: 'MULTIPLYING (STRETCH)', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cDiv = mthCard(d.fg, '**Divide: divide A, subtract powers, re-normalise!**\nWork out  **(1.2 × 10³) ÷ (4 × 10⁻²)**:\n• 1.2 ÷ 4 = **0.3**   ·   3 − (−2) = **5**   ⇒   **0.3 × 10⁵**\n• Write 0.3 = 3 × 10⁻¹  ⇒  **3 × 10⁴**   (✗ NOT 3 × 10⁶!)', { w: 710, size: 28, stroke: MTH.sky, tab: 'DIVIDING (STRETCH)', tabCol: '#0284C7', boldFill: '#56D69B' });

  const cAddW = mthCard(d.fg, '**ADDING & SUBTRACTING: NEVER ADD POWERS!**\n✗  2 × 10³ + 3 × 10³  ≠  5 × 10⁶\n✓  **2000 + 3000  =  5000  =  5 × 10³**\nConvert to ordinary numbers (or match powers) first!', { w: 710, size: 29, stroke: '#EF4444', tab: 'BIG WARNING', tabCol: '#DC2626', boldFill: '#56D69B' });

  const cCity = mthCard(d.fg, '**City population:**  **6.2 × 10⁵  +  4.5 × 10⁴**\n1) Convert:  **620 000 + 45 000  =  665 000**\n2) Back to standard form:  **6.65 × 10⁵** ✓\nOr match powers:  6.2 × 10⁵ + 0.45 × 10⁵ = **6.65 × 10⁵**', { w: 710, size: 28, stroke: '#56D69B', tab: 'ADDING EXAMPLE', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cKey = mthCard(d.fg, '**On a scientific calculator:**\nUse the **×10ˣ** key  (labelled **EXP** or **EE** on some models)\n• Type  **3.2  [×10ˣ]  5**   for   **3.2 × 10⁵**\n• Always write answers cleanly as **A × 10ⁿ** (never E)!', { w: 700, size: 29, stroke: MTH.gold, tab: 'CALCULATOR TIP', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 500, s: 0.93, mood: 'happy' } } })
    .shot(at('mul') - 0.05, { set: 'lab', cast: { indi: { x: 210, y: 470, s: 0.96, mood: 'smug', num: '9' } } })
    .shot(at('div') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('addwarn') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'annoyed', ruler: 1 } } })
    .shot(at('city') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('key') - 0.05, { set: 'room', cast: { cal: { x: 210, y: 485, s: 0.95, mood: 'smug', screen: '×10^x' } } });

  d.shake(at('addwarn') + 0.08, 7);
  d.pop(flG, at('light') + 0.06, end('light') + 0.05, 765, 380);
  d.pop(cMul, at('mul') + 0.08, end('mul') + 0.05, 765, 375);
  d.pop(cDiv, at('div') + 0.08, end('div') + 0.05, 765, 375);
  d.pop(cAddW, at('addwarn') + 0.08, end('addwarn') + 0.05, 765, 375);
  d.pop(cCity, at('city') + 0.08, end('city') + 0.05, 765, 375);
  d.pop(cKey, at('key') + 0.08, Infinity, 765, 375);

  return t => {
    d.upd(t);
    op(flLeft, P(t, mid('light', 0.25), 0.35, linear));
    op(flRight, P(t, mid('light', 0.35), 0.35, linear));
    op(flMid, P(t, mid('light', 0.50), 0.35, linear));
    const pf = P(t, mid('light', 0.65), 0.45, linear);
    op(flFin, pf);
    flArr.set(pf);
  };
});
