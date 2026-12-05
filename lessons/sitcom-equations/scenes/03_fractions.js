/* Scene 3: Equations with fractions. Bar model for x/3 + 2 = 7, invisible brackets on (2x - 1)/5 = 3,
   fractional coefficient (2/3)x = 8 & reciprocal 3/2, multiple denominators via LCM (x/2 + x/3 = 10),
   fractions on both sides ((x + 1)/2 = (x + 5)/3), and Cal's classic partial-multiply trap. */
scene('fractions', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  // Custom bar model for x/3 + 2 = 7 -> x/3 = 5 -> x = 15
  const barF = G(d.fg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, barF);
  T(barF, 0, -152, 'CLEAR THE FRACTION  ·  x/3 + 2 = 7', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  // Whole x bar split into 3 equal boxes
  T(barF, 0, -110, 'x   (= 3 × 5 = 15)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  for (let i = 0; i < 3; i++) {
    E('rect', { x: -240 + i * 160, y: -92, width: 160, height: 52, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, barF);
    T(barF, -160 + i * 160, -57, 'x ÷ 3', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  }
  // Lower bar: one third + 2 = 7
  E('rect', { x: -240, y: -10, width: 160, height: 52, fill: '#3B82F6', stroke: '#FFFFFF', 'stroke-width': 2.5 }, barF);
  T(barF, -160, 25, 'x ÷ 3', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -80, y: -10, width: 84, height: 52, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, barF);
  T(barF, -38, 25, '+ 2', { size: 26, weight: 800, anchor: 'middle', fill: '#0F1E34' });
  T(barF, 34, 25, '=  7', { size: 32, weight: 800, fill: '#FFE45C' });
  const fSol = T(barF, 0, 108, 'Subtract 2:  x/3 = 5   →   (× 3)   x = 15 ✓', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(barF, 0, 152, 'A fraction bar is division — undo it by multiplying!', { size: 22, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const cWhole = mthCard(d.fg, '**Whole side over a denominator = invisible brackets!**\n(2x − 1) / 5  =  3\n(× 5)  **2x − 1 = 15**   →   **2x = 16**   →   **x = 8** ✓', { w: 700, size: 30, stroke: '#56D69B', tab: 'INVISIBLE BRACKETS', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cRecip = mthCard(d.fg, '**Fractional coefficient:**   (2/3)x  =  8\nStep by step:  (× 3) **2x = 24**   →   (÷ 2) **x = 12**\nOr × the **reciprocal (3/2)** in one leap:  8 × 3/2 = **12** ✓', { w: 700, size: 29, stroke: MTH.violet, tab: 'RECIPROCAL', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cLcm = mthCard(d.fg, '**Multiple denominators → × EVERY term by LCM!**\nx/2 + x/3 = 10   (LCM of 2 and 3 is **6**)\n6(x/2) + 6(x/3) = 6 × 10  →  **3x + 2x = 60**  →  **x = 12** ✓', { w: 700, size: 29, stroke: MTH.amber, tab: 'USE THE LCM', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cBoth = mthCard(d.fg, '**Fractions on both sides:**   (x + 1)/2  =  (x + 5)/3\n(× 6)  **3(x + 1) = 2(x + 5)**\nExpand:  **3x + 3 = 2x + 10**   →   **x = 7**  (4 = 4 ✓)', { w: 700, size: 29, stroke: MTH.sky, tab: 'BOTH SIDES', tabCol: '#0284C7', boldFill: '#56D69B' });
  const cTrap = mthCard(d.fg, '**x/4 + 3  =  5**   (multiply by 4)\n✗  x + 3 = 20   (forgot to multiply the 3!)\n✓  **x + 12 = 20**   →   **x = 8**   (or −3 first: x/4 = 2)', { w: 690, size: 29, stroke: '#EF4444', tab: 'CLASSIC TRAP', tabCol: '#DC2626', boldFill: '#56D69B' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('whole') - 0.05, { set: 'room', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('recip') - 0.05, { set: 'lab', cast: { indi: { x: 215, y: 470, s: 0.95, mood: 'smug', num: '3/2' } } })
    .shot(at('lcm') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('bothf') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: 'x=7' } } })
    .shot(at('trap') - 0.05, { conf: 'cal', cast: { cal: { x: 255, y: 440, s: 1.05, mood: 'annoyed', screen: 'x+12=20' } } });

  d.pop(barF, at('clear') + 0.06, end('clear') + 0.2, 760, 380);
  d.pop(cWhole, at('whole') + 0.08, end('whole') + 0.2, 760, 370);
  d.pop(cRecip, at('recip') + 0.08, end('recip') + 0.2, 760, 370);
  d.pop(cLcm, at('lcm') + 0.08, end('lcm') + 0.2, 760, 370);
  d.pop(cBoth, at('bothf') + 0.08, end('bothf') + 0.2, 760, 370);
  d.pop(cTrap, at('trap') + 0.08, end('trap') + 0.25, 780, 375);

  return t => {
    d.upd(t);
    op(fSol, P(t, mid('clear', 0.42), 0.4, linear));
  };
});
