/* Scene 4: Forming equations from words. Consecutive numbers summing to 96 (and why never 100),
   4-step routine & translations, rectangle perimeter diagram (2x + 3 by x, P = 36), animated straight-line
   angles diagram ((3x + 10)° + (2x + 20)° = 180°), Aisha & Jun ages puzzle, and checking against the story. */
scene('forming', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal');

  const cConsec = mthCard(d.fg, '**Three consecutive integers add to 96:**\nn + (n + 1) + (n + 2) = 96  →  **3n + 3 = 96**  →  **n = 31**\nNumbers: **31, 32, 33**  ·  3(n + 1) is always ×3, so never 100!', { w: 710, size: 28, stroke: '#56D69B', tab: 'CONSECUTIVE', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cRout = mthCard(d.fg, '**1. Define** “Let x be …” (with units)   **2. Express** the rest\n**3. Form** an equation   **4. Solve & answer** the question!\n“5 less than n” → **n − 5**  ·  Consecutive odd/even: **n, n+2, n+4**', { w: 710, size: 28, stroke: MTH.sky, tab: '4-STEP ROUTINE', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Custom rectangle perimeter diagram
  const perimG = G(d.fg);
  E('rect', { x: -350, y: -186, width: 700, height: 372, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, perimG);
  T(perimG, 0, -142, 'PERIMETER = 36 cm', { size: 26, weight: 800, anchor: 'middle', fill: MTH.amber });
  E('rect', { x: -195, y: -74, width: 390, height: 112, rx: 8, fill: 'rgba(59,130,246,0.24)', stroke: '#60A5FA', 'stroke-width': 4 }, perimG);
  T(perimG, 0, -88, '(2x + 3) cm', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(perimG, 212, -8, 'x cm', { size: 28, weight: 800, anchor: 'start', fill: '#93C5FD' });
  T(perimG, 0, -8, 'Length = 2×5 + 3 = 13 cm', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(perimG, 0, 96, '2(2x + 3) + 2x = 36   ⇒   6x + 6 = 36   ⇒   x = 5', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(perimG, 0, 144, 'Check:  2 × 13 + 2 × 5 = 26 + 10 = 36 cm ✓', { size: 24, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const angles = eqAngleLine(d.fg);
  const cAges = mthCard(d.fg, '**Ages puzzle:**  Jun = **j**,  Aisha = **3j**\nIn 6 years:  Jun = **j + 6**,  Aisha = **3j + 6**\n**3j + 6 = 2(j + 6)**  →  3j + 6 = 2j + 12  →  **j = 6** (Aisha **18**)', { w: 710, size: 29, stroke: MTH.violet, tab: 'AGES', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cFin = mthCard(d.fg, '**Check against the story:**\nIn 6 years: Jun is **12**, Aisha is **24**   (24 = 2 × 12 ✓)\nDon’t stop at **x** — answer what the question asks!', { w: 680, size: 30, stroke: '#56D69B', tab: 'STEPPING STONE', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('routine') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('perim') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: '13 cm' } } })
    .shot(at('angles') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('ages') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('finish') - 0.05, { conf: 'nadia', cast: { nadia: { x: 255, y: 455, s: 1.05, mood: 'happy' } } });

  d.pop(cConsec, at('consec') + 0.08, end('consec') + 0.2, 760, 370);
  d.pop(cRout, at('routine') + 0.08, end('routine') + 0.2, 760, 370);
  d.pop(perimG, at('perim') + 0.06, end('perim') + 0.2, 760, 380);
  d.pop(angles, at('angles') + 0.06, end('angles') + 0.2, 760, 380);
  d.pop(cAges, at('ages') + 0.08, end('ages') + 0.2, 760, 370);
  d.pop(cFin, at('finish') + 0.08, end('finish') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    angles.set(P(t, at('angles') + 0.1, 1.8, linear));
  };
});
