/* Scene 5: Factorising into brackets.
   Three students factorising 12x+18 (only Mei takes HCF 6 -> fully factorised),
   bespoke animated reverse area model for 6x^2+9x = 3x(2x+3), 4-step HCF method,
   two-letter example 14a^2b - 21ab^2 = 7ab(2a - 3b), Zara's missing-1 error spotter. */
scene('factor', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi');

  // 1. Three students discovery
  const cThree = mthCard(d.fg, '**Factorise:  12x + 18**   (reverse of expanding!)\n•  Wei Ling:   2(6x + 9)    — still shares 3!\n•  Jun:        3(4x + 6)    — still shares 2!\n•  **Mei:      6(2x + 3)    — HCF = 6!  ✓**', { w: 710, size: 28, stroke: MTH.sky, tab: 'WHO WINS?', tabCol: '#0284C7', boldFill: '#56D69B' });

  // 2. Fully factorised definition
  const cHcf = mthCard(d.fg, '**FULLY FACTORISED:**\nTake out the **highest common factor (HCF)**.\nNothing except **1** should divide every term left inside the bracket!\nCheck by expanding:   **6(2x + 3) = 12x + 18  ✓**', { w: 710, size: 28, stroke: '#56D69B', tab: 'HCF RULE', tabCol: '#15803D', boldFill: '#FFE45C' });

  // 3. SHOWPIECE: Reverse area model 6x^2 + 9x = 3x(2x + 3)
  const revG = G(d.fg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, revG);
  T(revG, 0, -145, 'REVERSE AREA MODEL:   FIND THE SIDE LENGTHS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Rectangles with known areas
  E('rect', { x: -245, y: -74, width: 155, height: 185, rx: 6, fill: 'rgba(99,102,241,0.45)', stroke: '#A5B4FC', 'stroke-width': 3.5 }, revG);
  E('rect', { x: -90, y: -74, width: 92, height: 185, rx: 6, fill: 'rgba(250,204,21,0.35)', stroke: '#FFE45C', 'stroke-width': 3.5 }, revG);
  T(revG, -167, 28, '6x²', { size: 40, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(revG, -44, 28, '9x', { size: 38, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Animated revealed dimensions
  const hLab = T(revG, -285, 28, '3x', { size: 34, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const wLab1 = T(revG, -167, -92, '2x', { size: 32, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const wLab2 = T(revG, -44, -92, '+3', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Steps on right
  T(revG, 175, -62, 'Known areas: 6x² & 9x', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(revG, 175, -18, 'Shared height = HCF = 3x', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(revG, 175, 28, '6x² ÷ 3x = 2x', { size: 25, weight: 700, anchor: 'middle', fill: '#38BDF8' });
  T(revG, 175, 68, '9x ÷ 3x = 3', { size: 25, weight: 700, anchor: 'middle', fill: '#FFE45C' });
  T(revG, 0, 152, '6x² + 9x  =  3x(2x + 3)', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Four steps + examples
  const cSteps = mthCard(d.fg, '**HCF = (number HCF) × (lowest power of each shared letter)**\n•  **8x² + 20x**:  HCF = 4x  ⇒  **4x(2x + 5)**\n•  **4y³ + 2y²**:  HCF = 2y²  ⇒  **2y²(2y + 1)**\nAlways check by expanding your bracket!', { w: 710, size: 27, stroke: MTH.violet, tab: '4-STEP METHOD', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // 5. Two letters
  const cTwo = mthCard(d.fg, '**TWO LETTERS:**   14a²b − 21ab²\n•  Number HCF of 14 and 21 = **7**\n•  Both terms contain **a** and **b**  ⇒  HCF = **7ab**\n•  Divide:  2a and −3b  ⇒  **7ab(2a − 3b)**', { w: 710, size: 28, stroke: MTH.sky, tab: 'TWO LETTERS', tabCol: '#0284C7', boldFill: '#56D69B' });

  // 6. Zara's error spotter
  const zaraG = G(d.fg);
  E('rect', { x: -355, y: -180, width: 710, height: 360, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, zaraG);
  T(zaraG, 0, -132, 'NEVER LEAVE A GAP — LEAVE THE 1!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(zaraG, 0, -76, 'Zara wrote:   12y² − 4y  =  4y(3y)   ✗', { size: 30, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(zaraG, 0, -28, 'Check by expanding:  4y × 3y = 12y²  (−4y vanished!)', { size: 23, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const fixBox = G(zaraG);
  E('rect', { x: -295, y: 4, width: 590, height: 84, rx: 14, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3.5 }, fixBox);
  T(fixBox, 0, 42, '−4y ÷ 4y = −1   ⇒   4y(3y − 1)  ✓', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fixBox, 0, 74, 'Check:  4y × 3y − 4y × 1 = 12y² − 4y', { size: 21, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(zaraG, 0, 138, 'Same rule:   5x + 5  =  5(x + 1)', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('hcf') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('revarea') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('steps') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 470, s: 0.96, mood: 'happy', num: '2' } } })
    .shot(at('twolet') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('zara') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 435, s: 1.05, mood: 'annoyed', spark: 1 } } });

  d.pop(cThree, at('three') + 0.06, end('three') + 0.2, 765, 375);
  d.pop(cHcf, at('hcf') + 0.06, end('hcf') + 0.2, 765, 375);
  d.pop(revG, at('revarea') + 0.06, end('revarea') + 0.2, 765, 380);
  d.pop(cSteps, at('steps') + 0.06, end('steps') + 0.2, 765, 375);
  d.pop(cTwo, at('twolet') + 0.06, end('twolet') + 0.2, 765, 375);
  d.pop(zaraG, at('zara') + 0.06, end('zara') + 0.25, 775, 380);

  return t => {
    d.upd(t);
    op(hLab, P(t, mid('revarea', 0.25), 0.35, linear));
    op(wLab1, P(t, mid('revarea', 0.52), 0.35, linear));
    op(wLab2, P(t, mid('revarea', 0.65), 0.35, linear));
    op(fixBox, P(t, mid('zara', 0.42), 0.35, linear));
  };
});
