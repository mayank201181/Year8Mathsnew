/* Scene 2: Finding & comparing percentages. Showpiece 1: 10-block $80 bar model (35% of $80 = $28 = 80% of $35)
   & swap trick; mental 10-5-1 chunks (15% of $64, 17.5% of 360 kg); calculator decimal (37% of $260 = $96.20,
   38% of 1250 = 475); Showpiece 2: Wei Ling (18/24 = 75%) vs Arjun (21/30 = 70%) rescaling bars; same units first! */
scene('amounts', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // Showpiece 1: 10-block $80 bar model for 35%
  const barG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, barG);
  T(barG, 0, -145, '35% OF $80   —   TEN 10% BLOCKS OF $8', { size: 26, weight: 800, anchor: 'middle', fill: MTH.gold });
  const blkShade = [];
  for (let i = 0; i < 10; i++) {
    const bx = -320 + i * 64;
    E('rect', { x: bx, y: -80, width: 64, height: 74, fill: '#172C45', stroke: '#64748B', 'stroke-width': 2 }, barG);
    T(barG, bx + 32, -94, '10%', { size: 19, weight: 700, anchor: 'middle', fill: '#93C5FD' });
    if (i < 3) {
      const sh = E('rect', { x: bx + 2, y: -78, width: 60, height: 70, fill: '#6366F1' }, barG);
      blkShade.push(sh);
    } else if (i === 3) {
      const sh = E('rect', { x: bx + 2, y: -78, width: 30, height: 70, fill: '#F59E0B' }, barG);
      blkShade.push(sh);
      E('line', { x1: bx + 32, y1: -80, x2: bx + 32, y2: -6, stroke: '#FFFFFF', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, barG);
    }
    T(barG, bx + (i === 3 ? 16 : 32), -35, i === 3 ? '$4' : '$8', { size: i === 3 ? 17 : 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    if (i === 3) T(barG, bx + 48, -35, '$4', { size: 17, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  }
  const barSum = T(barG, 0, 52, '35% of $80  =  $8 + $8 + $8 + $4  =  $28', { size: 31, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const barFlip = T(barG, 0, 114, 'AND  80% of $35  =  $28  TOO!', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(barG, 0, 158, '100% = $80', { size: 24, weight: 700, anchor: 'middle', fill: '#93C5FD' });

  const cWhy = mthEq(d.fg, 'x% of y  =  y% of x', { w: 660, size: 48, sub: 'Both = x × y ÷ 100  ·  4% of 25 = 25% of 4 = 1!', stroke: '#56D69B', tab: 'SWAP TRICK', tabCol: '#15803D' });

  const cChunks = mthCard(d.fg, '**Mental chunks (10 – 5 – 1):**  10% (÷10) · 5% (half) · 1% (÷100)\n**15% of $64:**  $6.40 + $3.20  =  **$9.60**\n**17.5% of 360 kg:**  36 + 18 + 9  =  **63 kg**', { w: 710, size: 29, stroke: MTH.sky, tab: 'NO CALCULATOR', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cCalc = mthCard(d.fg, '**Calculator decimal multiplier:**\n37% of $260 = 0.37 × 260 = **$96.20**  (2 d.p. for money!)\n**Estimate first:**  38% of 1250 ≈ 500  →  0.38 × 1250 = **475**', { w: 710, size: 28, stroke: MTH.amber, tab: 'WITH CALCULATOR', tabCol: '#B45309', boldFill: '#56D69B' });

  // Showpiece 2: Wei Ling (18/24 = 75%) vs Arjun (21/30 = 70%) rescaling comparison
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -162, 'COMPARING TESTS:  PART ÷ WHOLE × 100', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(cmpG, -320, -114, 'Raw marks (different totals):', { size: 22, weight: 700, fill: '#94A3B8' });
  // Wei Ling raw 18/24 (total bar width 288 -> 12px/mark, 18*12=216)
  T(cmpG, -320, -70, 'Wei Ling 18/24', { size: 24, weight: 800, fill: '#E2F1FF' });
  E('rect', { x: -120, y: -92, width: 288, height: 32, rx: 7, fill: '#172C45', stroke: '#94A3B8', 'stroke-width': 2 }, cmpG);
  E('rect', { x: -120, y: -92, width: 216, height: 32, rx: 7, fill: '#818CF8' }, cmpG);
  // Arjun raw 21/30 (total bar width 360 -> 12px/mark, 21*12=252)
  T(cmpG, -320, -20, 'Arjun 21/30', { size: 24, weight: 800, fill: '#E2F1FF' });
  E('rect', { x: -120, y: -42, width: 360, height: 32, rx: 7, fill: '#172C45', stroke: '#94A3B8', 'stroke-width': 2 }, cmpG);
  E('rect', { x: -120, y: -42, width: 252, height: 32, rx: 7, fill: '#FBBF24' }, cmpG);

  const resGrp = G(cmpG);
  T(resGrp, -320, 34, 'Rescaled out of 100% (same bar length!):', { size: 22, weight: 800, fill: '#56D69B' });
  // Both out of 360px
  T(resGrp, -320, 78, 'Wei Ling', { size: 24, weight: 800, fill: '#FFFFFF' });
  E('rect', { x: -120, y: 56, width: 360, height: 32, rx: 7, fill: '#172C45', stroke: '#56D69B', 'stroke-width': 2 }, resGrp);
  const wlRes = E('rect', { x: -120, y: 56, width: 0, height: 32, rx: 7, fill: '#56D69B' }, resGrp);
  T(resGrp, 256, 80, '75% ★', { size: 26, weight: 800, fill: '#56D69B' });
  T(resGrp, -320, 128, 'Arjun', { size: 24, weight: 800, fill: '#FFFFFF' });
  E('rect', { x: -120, y: 106, width: 360, height: 32, rx: 7, fill: '#172C45', stroke: '#94A3B8', 'stroke-width': 2 }, resGrp);
  const arRes = E('rect', { x: -120, y: 106, width: 0, height: 32, rx: 7, fill: '#FBBF24' }, resGrp);
  T(resGrp, 256, 130, '70%', { size: 26, weight: 800, fill: '#FBBF24' });
  const sitiT = T(resGrp, 0, 178, 'Siti’s quiz:  27/40 × 100  =  67.5%', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cUnits = mthCard(d.fg, '**SAME UNITS FIRST!**\n45 cm of 1.5 m  =  45/150 × 100  =  **30%**\n45¢ of $2  =  45/200 × 100  =  **22.5%**  (✗ NOT 45/2!)\nGroups: 12/32 (**37.5%**) < 10/25 (**40%**)  ·  $36 of $24 = **150%**', { w: 720, size: 27, stroke: '#EF4444', tab: 'SAME UNITS!', tabCol: '#DC2626', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('why') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('chunks') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('calc') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '$96.20' } } })
    .shot(at('scores') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('form') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('units') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.02, mood: 'annoyed', spark: 1 } } });

  d.pop(barG, at('swap') + 0.06, end('swap') + 0.2, 760, 385);
  d.pop(cWhy, at('why') + 0.08, end('why') + 0.2, 760, 360);
  d.pop(cChunks, at('chunks') + 0.08, end('chunks') + 0.2, 760, 375);
  d.pop(cCalc, at('calc') + 0.08, end('calc') + 0.2, 760, 375);
  d.pop(cmpG, at('scores') + 0.06, end('form') + 0.2, 760, 385);
  d.pop(cUnits, at('units') + 0.08, end('units') + 0.25, 780, 385);

  return t => {
    d.upd(t);
    blkShade.forEach((sh, i) => op(sh, P(t, mid('swap', 0.14 + i * 0.12), 0.25, linear)));
    op(barSum, P(t, mid('swap', 0.45), 0.3, linear));
    op(barFlip, P(t, mid('swap', 0.65), 0.3, pop));
    const showRes = P(t, at('form') - 0.05, 0.4, linear);
    op(resGrp, showRes);
    const rp = P(t, at('form') + 0.05, 0.8, ease);
    attr(wlRes, 'width', 360 * 0.75 * rp);
    attr(arRes, 'width', 360 * 0.70 * rp);
    op(sitiT, P(t, mid('form', 0.62), 0.35, linear));
  };
});
