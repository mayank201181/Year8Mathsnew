/* Scene 1: Ratio notation, simplifying & 1 : n. Paint discovery (Priya 12:18, Marcus 10:15, Ethan 14:20),
   Showpiece: 6 equal groups of counters (12 blue : 18 yellow = 2 : 3) + 3-part ratio, 3 tidy-up rules
   (same units, no decimals, no fractions), form 1 : n (Cordial A vs B), and combining ratios via LCM. */
scene('basics', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  // Paint comparison card (active during paint & hcf)
  const paintG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, paintG);
  T(paintG, 0, -145, 'BLUE : YELLOW PAINT — WHICH TWO MATCH?', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const mixes = [
    ['Priya', '12 : 18', 12 / 30, '÷ 6  →  2 : 3  ★', '#56D69B', -72],
    ['Marcus', '10 : 15', 10 / 25, '÷ 5  →  2 : 3  ★', '#56D69B', 14],
    ['Ethan', '14 : 20', 14 / 34, '÷ 2  →  7 : 10', '#FCA5A5', 100],
  ].map(([name, raw, blueFrac, simp, col, y]) => {
    T(paintG, -325, y + 8, name, { size: 25, weight: 800, fill: '#FFFFFF' });
    T(paintG, -220, y + 8, raw, { size: 25, weight: 800, fill: '#E2F1FF' });
    // visual paint bar (210px wide split blue + yellow)
    const bw = Math.round(210 * blueFrac);
    E('rect', { x: -115, y: y - 18, width: bw, height: 34, rx: 6, fill: '#38BDF8', stroke: '#0F1E34', 'stroke-width': 2 }, paintG);
    E('rect', { x: -115 + bw, y: y - 18, width: 210 - bw, height: 34, rx: 6, fill: '#FACC15', stroke: '#0F1E34', 'stroke-width': 2 }, paintG);
    const sLab = T(paintG, 115, y + 8, simp, { size: 24, weight: 800, fill: col });
    return { sLab };
  });
  const paintFoot = T(paintG, 0, 164, 'Divide by HCF (highest common factor) → Priya & Marcus match!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cDef = mthCard(d.fg, '**Ratio** compares same-kind quantities: **blue : yellow**\n**Order matters:**  2 : 3  ≠  3 : 2\n**Equivalent ratios:** multiply or divide EVERY part by the same number', { w: 710, size: 28, stroke: MTH.sky, tab: 'DEFINITION', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Showpiece: 6 equal groups of counters (12 blue + 18 yellow = 6 groups of 2 blue + 3 yellow)
  const cntG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -168, '12 BLUE : 18 YELLOW  =  6 IDENTICAL GROUPS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.sky });
  const grpBoxes = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const gx = -315 + col * 220, gy = -132 + row * 102;
      const box = E('rect', { x: gx, y: gy, width: 192, height: 78, rx: 14, fill: 'rgba(30,58,95,0.55)', stroke: '#93C5FD', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, cntG);
      grpBoxes.push(box);
      for (let k = 0; k < 5; k++) {
        E('circle', { cx: gx + 24 + k * 36, cy: gy + 39, r: 13, fill: k < 2 ? '#38BDF8' : '#FACC15', stroke: '#0F1E34', 'stroke-width': 2.5 }, cntG);
      }
    }
  }
  T(cntG, 0, 108, '12 : 18   (÷ 6)   →   2 : 3   (each group = 2 blue + 3 yellow)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const threeT = T(cntG, 0, 162, 'Three-part ratio:   24 : 36 : 60   (÷ 12)   →   2 : 3 : 5', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cUnits = mthCard(d.fg, '**Rule 1 — Same units first, then drop them!**\n50 cm : 2 m  =  50 : 200  (÷ 50)  =  **1 : 4**   (✗ NOT 50 : 2!)\n45 cm : 1.2 m  =  45 : 120  (÷ 15)  =  **3 : 8**', { w: 710, size: 28, stroke: '#EF4444', tab: 'SAME UNITS', tabCol: '#DC2626', boldFill: '#FFE45C' });

  const cDecFrac = mthCard(d.fg, '**Rule 2 — No decimals (× 10):**\n1.5 : 2.5 = 15 : 25 = **3 : 5**   ·   0.6 : 1.5 = 6 : 15 = **2 : 5**\n**Rule 3 — No fractions (× LCM of denominators):**\n3/4 : 5/6   (× 12)   →   **9 : 10**', { w: 710, size: 27, stroke: MTH.violet, tab: 'DECIMALS & FRACTIONS', tabCol: '#6D28D9', boldFill: '#56D69B' });

  // Form 1 : n cordial comparison visual
  const oneG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, oneG);
  T(oneG, 0, -145, 'THE FORM  1 : n  (DIVIDE BOTH BY FIRST PART)', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  T(oneG, 0, -96, '4 : 18   (÷ 4)   =   1 : 4.5    (decimals are expected!)', { size: 27, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  // Cordial A bar
  T(oneG, -325, -24, 'Cordial A (3 : 20)', { size: 24, weight: 800, fill: '#FFFFFF' });
  E('rect', { x: -85, y: -48, width: 42, height: 34, rx: 6, fill: '#F06A8A' }, oneG);
  const barA = E('rect', { x: -40, y: -48, width: 0, height: 34, rx: 6, fill: '#38BDF8' }, oneG);
  T(oneG, 240, -24, '1 : 6.67', { size: 25, weight: 800, fill: '#93C5FD' });
  // Cordial B bar
  T(oneG, -325, 48, 'Cordial B (5 : 32)', { size: 24, weight: 800, fill: '#FFFFFF' });
  E('rect', { x: -85, y: 24, width: 42, height: 34, rx: 6, fill: '#F06A8A' }, oneG);
  const barB = E('rect', { x: -40, y: 24, width: 0, height: 34, rx: 6, fill: '#56D69B' }, oneG);
  T(oneG, 240, 48, '1 : 6.4 ★', { size: 25, weight: 800, fill: '#56D69B' });
  const cordFoot = T(oneG, 0, 128, 'Less water per 1 part cordial  →  Cordial B is stronger!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cCombine = mthCard(d.fg, '**Match the shared part b using LCM(3, 4) = 12:**\na : b  =  2 : 3   (× 4)   →   **8 : 12**\nb : c  =  4 : 5   (× 3)   →   **12 : 15**\nCombined:   **a : b : c  =  8 : 12 : 15**', { w: 710, size: 28, stroke: '#56D69B', tab: 'STRETCH · COMBINE', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hcf') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('three') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('units') - 0.05, { set: 'lab', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'deadpan', screen: '1 : 4' } } })
    .shot(at('decfrac') - 0.05, { set: 'lab', cast: { indi: { x: 200, y: 465, s: 0.94, mood: 'happy', num: '×12' } } })
    .shot(at('onen') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('combine') - 0.05, { set: 'room', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } });

  op(paintG, 0);
  d.pop(cDef, at('def') + 0.08, end('def') + 0.18, 760, 365);
  d.pop(cntG, at('three') + 0.06, end('three') + 0.2, 760, 385);
  d.pop(cUnits, at('units') + 0.08, end('units') + 0.2, 760, 370);
  d.pop(cDecFrac, at('decfrac') + 0.08, end('decfrac') + 0.2, 760, 375);
  d.pop(oneG, at('onen') + 0.06, end('onen') + 0.2, 760, 385);
  d.pop(cCombine, at('combine') + 0.08, end('combine') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    // Show paintG cleanly on paint (raw) and hcf (with simplified badges revealed)
    const inPaint = t >= at('paint') + 0.04 && t < end('paint') + 0.35;
    const inHcf = t >= at('hcf') - 0.05 && t < end('hcf') + 0.35;
    if (inPaint) mthOut(paintG, t, at('paint') + 0.06, end('paint') + 0.12, 760, 385);
    else if (inHcf) mthOut(paintG, t, at('hcf') + 0.04, end('hcf') + 0.18, 760, 385);
    else op(paintG, 0);
    mixes.forEach((m, i) => op(m.sLab, inHcf ? P(t, mid('hcf', 0.22 + i * 0.16), 0.25, linear) : 0));
    op(paintFoot, inHcf ? P(t, mid('hcf', 0.65), 0.3, linear) : 0);

    grpBoxes.forEach((b, i) => op(b, P(t, mid('three', 0.1 + i * 0.06), 0.25, linear)));
    op(threeT, P(t, mid('three', 0.58), 0.3, linear));

    const cp = P(t, mid('onen', 0.35), 0.75, ease);
    attr(barA, 'width', 266 * cp);
    attr(barB, 'width', 255 * cp);
    op(cordFoot, P(t, mid('onen', 0.72), 0.3, linear));
  };
});
