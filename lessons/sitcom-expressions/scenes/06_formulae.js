/* Scene 6: Writing expressions, formulae & changing the subject.
   Aisha vs Ethan order card, bespoke animated sticker bar model (n & 2n+3 -> 3n+3) + Priya's 3/4p - 3,
   formula builder (taxi & CCA trip, subject C), bespoke animated forward/backward function machine
   for F=(9/5)C+32 <-> C=(5/9)(F-32), balance-view rearrangements, stretch A=pi*r^2 + Siti's trap. */
scene('formulae', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal'); d.who('indi');

  // 1. Order matters: Aisha vs Ethan + subtraction words
  const cOrd = mthCard(d.fg, '**ORDER MATTERS — BRACKETS SHOW IT!**\n•  Aisha (halve, then +5):  **n/2 + 5**   →  at 12: **11**\n•  Ethan (+5, then halve):  **(n + 5)/2**  →  at 12: **8.5**\n•  5 less than n = **n − 5**    ·    n less than 5 = **5 − n**', { w: 710, size: 27, stroke: MTH.sky, tab: 'WORDS → ALGEBRA', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 2. SHOWPIECE 1: Sticker bar model (Siti n, Jun 2n + 3 -> 3n + 3) + Priya's fraction
  const barG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -145, 'BAR MODEL:   WORDS INTO EXPRESSIONS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Siti bar
  T(barG, -278, -68, 'Siti', { size: 26, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  E('rect', { x: -255, y: -102, width: 140, height: 48, rx: 8, fill: 'rgba(99,102,241,0.55)', stroke: '#A5B4FC', 'stroke-width': 3 }, barG);
  T(barG, -185, -69, 'n', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Jun bar (2n + 3)
  const junG = G(barG);
  T(junG, -278, 8, 'Jun', { size: 26, weight: 800, anchor: 'end', fill: '#E2F1FF' });
  E('rect', { x: -255, y: -26, width: 140, height: 48, rx: 8, fill: 'rgba(99,102,241,0.55)', stroke: '#A5B4FC', 'stroke-width': 3 }, junG);
  E('rect', { x: -115, y: -26, width: 140, height: 48, rx: 8, fill: 'rgba(99,102,241,0.55)', stroke: '#A5B4FC', 'stroke-width': 3 }, junG);
  E('rect', { x: 25, y: -26, width: 66, height: 48, rx: 8, fill: 'rgba(250,204,21,0.45)', stroke: '#FFE45C', 'stroke-width': 3 }, junG);
  T(junG, -185, 7, 'n', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(junG, -45, 7, 'n', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(junG, 58, 7, '3', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(junG, 185, 7, '2n + 3', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(barG, 0, 74, 'Together:   n + 2n + 3  =  3n + 3', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -290, y1: 102, x2: 290, y2: 102, stroke: '#334155', 'stroke-width': 2 }, barG);
  T(barG, 0, 144, 'Priya’s money:  p − (1/4)p − 3  =  (3/4)p − 3', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Building a formula from context
  const cBuild = mthCard(d.fg, '**BUILD A FORMULA: TRY A NUMBER FIRST!**\n•  Taxi ($4 + $0.70/km):   **C = 4 + 0.7d**\n•  CCA trip ($240 coach ÷ n, + $15):   **C = 240/n + 15**\n   Check n = 30:  240 ÷ 30 + 15 = **$23**  ✓\n•  The letter alone on one side (**C**) is the **subject**.', { w: 710, size: 26, stroke: MTH.sky, tab: 'WRITING FORMULAE', tabCol: '#0284C7', boldFill: '#56D69B' });

  // 4. SHOWPIECE 2: Forward & Backward Function Machine (F <-> C)
  const macG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, macG);
  T(macG, 0, -152, 'FUNCTION MACHINE:   SOCKS & SHOES IN REVERSE!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Forward row
  T(macG, 0, -112, 'Forwards (°C → °F):', { size: 22, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(macG, -278, -56, 'C', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -185, y: -92, width: 145, height: 56, rx: 12, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, macG);
  T(macG, -112, -55, '× 9/5', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 40, y: -92, width: 145, height: 56, rx: 12, fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, macG);
  T(macG, 112, -55, '+ 32', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(macG, 278, -56, 'F', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(macG, -248, -64, -190, -64, { color: '#38BDF8', width: 4 });
  arrow(macG, -34, -64, 34, -64, { color: '#38BDF8', width: 4 });
  arrow(macG, 190, -64, 248, -64, { color: '#38BDF8', width: 4 });

  // Backward row (animated)
  const backG = G(macG);
  T(backG, 0, 8, 'Backwards — undo in reverse order (86 °F → 30 °C):', { size: 22, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(backG, -278, 66, 'C', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -185, y: 28, width: 145, height: 56, rx: 12, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 3 }, backG);
  T(backG, -112, 65, '× 5/9', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 40, y: 28, width: 145, height: 56, rx: 12, fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 3 }, backG);
  T(backG, 112, 65, '− 32', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(backG, 278, 66, 'F', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(backG, 248, 56, 190, 56, { color: '#56D69B', width: 4 });
  arrow(backG, 34, 56, -34, 56, { color: '#56D69B', width: 4 });
  arrow(backG, -190, 56, -248, 56, { color: '#56D69B', width: 4 });
  T(macG, 0, 152, 'C  =  (5/9)(F − 32)', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5. Balance view 3 formulae
  const cBal = mthCard(d.fg, '**BALANCE VIEW — DO THE SAME TO BOTH SIDES:**\n•  y = 4x − 7   →   +7, ÷4   ⇒   **x = (y + 7) / 4**\n•  v = u + at   →   −u, ÷a   ⇒   **t = (v − u) / a**\n•  P = 2(l + w) →   ÷2, −l   ⇒   **w = P/2 − l**', { w: 710, size: 28, stroke: MTH.gold, tab: 'BALANCE METHOD', tabCol: '#B45309', boldFill: '#56D69B' });

  // 6. Stretch A = pi r^2 + Siti's trap
  const cStr = mthCard(d.fg, '**STRETCH (squared subject):**  A = πr²\n÷ π  ⇒  r² = A/π  ⇒  **r = √(A / π)**   (A = 50 cm² → **3.99 cm**)\n**WATCH SITI’S TRAP:**   y = 3x + 6\n✗  x = y/3 − 6      ✓  **x = (y − 6) / 3**  (undo +6 first!)', { w: 710, size: 27, stroke: MTH.violet, tab: 'STRETCH & TRAP', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bar') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('build') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.95, mood: 'deadpan', screen: '$23' } } })
    .shot(at('machine') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('balance') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stretch') - 0.05, { conf: 'indi', cast: { indi: { x: 255, y: 435, s: 1.05, mood: 'smug', num: '2' } } });

  d.pop(cOrd, at('order') + 0.06, end('order') + 0.2, 765, 375);
  d.pop(barG, at('bar') + 0.06, end('bar') + 0.2, 765, 380);
  d.pop(cBuild, at('build') + 0.06, end('build') + 0.2, 765, 375);
  d.pop(macG, at('machine') + 0.06, end('machine') + 0.2, 765, 385);
  d.pop(cBal, at('balance') + 0.06, end('balance') + 0.2, 765, 375);
  d.pop(cStr, at('stretch') + 0.06, end('stretch') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(junG, P(t, mid('bar', 0.25), 0.35, linear));
    op(backG, P(t, mid('machine', 0.35), 0.4, linear));
  };
});
