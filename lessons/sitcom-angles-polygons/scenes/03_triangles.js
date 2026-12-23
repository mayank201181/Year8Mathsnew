/* Scene 3: Angles in triangles. Showpiece 1: Parallel-line proof of a + b + c = 180° (alternate copies slide to top),
   4 special triangles with tick marks, isosceles apex 40° example, Minus two-cases trap (50°), Showpiece 2: Exterior
   angle d = a + b + algebra example (117°, x, 2x -> 39°, 78°, 63°), and bridge truss real-world link. */
scene('triangles', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  // Showpiece 1: Parallel-line triangle angle sum proof
  const prfG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, prfG);
  T(prfG, 0, -168, 'PROOF: ANGLES IN ANY TRIANGLE ADD TO 180°', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Triangle vertices: A(-200, 100), B(200, 100), C(30, -90)
  const Ax = -200, Ay = 100, Bx = 200, By = 100, Cx = 30, Cy = -90;
  const angAC = Math.atan2(Cy - Ay, Cx - Ax) * 180 / Math.PI; // ~ -39.6°
  const angBC = Math.atan2(Cy - By, Cx - Bx) * 180 / Math.PI; // ~ -131.8°
  // Base angles a, b and top angle c
  angWedge(prfG, Ax, Ay, 48, angAC, 0, 'rgba(99,102,241,0.48)', '#818CF8');
  angWedge(prfG, Bx, By, 48, -180, angBC, 'rgba(250,204,21,0.48)', '#FFE45C');
  angWedge(prfG, Cx, Cy, 48, 180 + angBC, 180 + angAC, 'rgba(86,214,155,0.45)', '#56D69B');
  // Alternate copies at top corner (revealed)
  const topA = angWedge(prfG, Cx, Cy, 48, 180 + angAC, 180, 'rgba(99,102,241,0.52)', '#818CF8');
  const topB = angWedge(prfG, Cx, Cy, 48, 0, 180 + angBC, 'rgba(250,204,21,0.52)', '#FFE45C');
  const dashPar = E('line', { x1: -260, y1: Cy, x2: 260, y2: Cy, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '10 7' }, prfG);
  const parTop = angParMark(prfG, 200, Cy, 0, '#FFE45C', 1);
  E('polygon', { points: `${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, prfG);
  angParMark(prfG, 0, Ay, 0, '#FFE45C', 1);
  T(prfG, Ax + 64, Ay - 14, 'a', { size: 28, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  T(prfG, Bx - 64, By - 14, 'b', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prfG, Cx - 2, Cy + 72, 'c', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const topLabA = T(prfG, Cx - 68, Cy + 24, 'a', { size: 28, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  const topLabB = T(prfG, Cx + 68, Cy + 24, 'b', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const prfEq = T(prfG, 0, 168, 'Alternate angles fill a straight line:  a + b + c = 180°', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4 special triangles 2x2 grid (types)
  const spG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, spG);
  T(spG, 0, -174, 'FOUR SPECIAL TRIANGLES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const spCells = [
    { x: -172, y: -62, title: 'Equilateral', desc: '3 equal sides · all 60°', col: '#56D69B', pts: [[-54, 24], [54, 24], [0, -60]], ticks: [0, 1, 2], right: false },
    { x: 172, y: -62, title: 'Isosceles', desc: '2 equal · equal base angles', col: '#FFE45C', pts: [[-48, 24], [48, 24], [0, -64]], ticks: [1, 2], right: false },
    { x: -172, y: 112, title: 'Scalene', desc: 'All sides & angles different', col: '#F06A8A', pts: [[-64, 24], [58, 24], [-18, -56]], ticks: [], right: false },
    { x: 172, y: 112, title: 'Right-angled', desc: 'One 90° · other two add to 90°', col: '#38BDF8', pts: [[-52, 24], [58, 24], [-52, -56]], ticks: [], right: true },
  ].map(cfg => {
    const cg = G(spG); tr(cg, cfg.x, cfg.y);
    E('rect', { x: -162, y: -82, width: 324, height: 160, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: cfg.col, 'stroke-width': 3 }, cg);
    const tri = G(cg); tr(tri, -86, 12);
    E('polygon', { points: angPolyStr(cfg.pts), fill: cfg.col + '22', stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, tri);
    cfg.ticks.forEach(idx => {
      const p0 = cfg.pts[idx], p1 = cfg.pts[(idx + 1) % 3];
      const deg = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
      angTick(tri, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, deg, 1, cfg.col);
    });
    if (cfg.right) angRight(tri, -52, 24, 16, -90, '#38BDF8');
    T(cg, 62, -22, cfg.title, { size: 25, weight: 800, anchor: 'middle', fill: cfg.col });
    const descLines = mthWrap(cfg.desc, 20, 175, FB, 700);
    descLines.forEach((ln, k) => T(cg, 62, 16 + k * 26, ln, { size: 20, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB }));
    return cg;
  });

  const cIso = mthCard(d.fg, '**Isosceles triangle — apex angle = 40°:**\nRemaining sum:  180° − 40° = **140°**\nEach base angle:  140° ÷ 2 = **70°**   (40 + 70 + 70 = 180 ✓)\n**Base angle known?**  Apex = **180° − 2 × base angle**', { w: 700, size: 27, stroke: MTH.amber, tab: 'ISOSCELES', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cCases = mthCard(d.fg, '**One angle of an isosceles triangle is 50° — TWO ANSWERS!**\n**Case 1 (50° is a base angle):**  other two are **50° and 80°**\n**Case 2 (50° is the apex):**  (180° − 50°) ÷ 2 = **65° and 65°**\nAlways **split into cases** when it isn’t labelled!', { w: 700, size: 27, stroke: '#EF4444', tab: 'SPLIT INTO CASES', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // Showpiece 2: Exterior angle d = a + b + algebra example (extdef & extex)
  const extG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, extG);
  T(extG, 0, -168, 'EXTERIOR ANGLE OF A TRIANGLE', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const eAx = -240, eAy = 54, eBx = 70, eBy = 54, eCx = -50, eCy = -104;
  const eAngA = Math.atan2(eCy - eAy, eCx - eAx) * 180 / Math.PI;
  const eAngC1 = Math.atan2(eBy - eCy, eBx - eCx) * 180 / Math.PI;
  const eAngC2 = Math.atan2(eAy - eCy, eAx - eCx) * 180 / Math.PI;
  const eAngB = Math.atan2(eCy - eBy, eCx - eBx) * 180 / Math.PI;
  angWedge(extG, eAx, eAy, 46, eAngA, 0, 'rgba(99,102,241,0.48)', '#818CF8');
  angWedge(extG, eCx, eCy, 44, eAngC1, eAngC2, 'rgba(250,204,21,0.48)', '#FFE45C');
  angWedge(extG, eBx, eBy, 54, eAngB, 0, 'rgba(86,214,155,0.48)', '#56D69B');
  E('polygon', { points: `${eAx},${eAy} ${eBx},${eBy} ${eCx},${eCy}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, extG);
  E('line', { x1: eBx, y1: eBy, x2: 260, y2: eBy, stroke: '#56D69B', 'stroke-width': 4.5 }, extG);
  const extLabA = T(extG, eAx + 66, eAy - 14, 'a', { size: 28, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  const extLabB = T(extG, eCx + 4, eCy + 68, 'b', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const extLabD = T(extG, eBx + 72, eBy - 38, 'd', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const extRule = T(extG, 0, 118, 'd = a + b   (sum of the two interior opposite angles)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const extEx = T(extG, 0, 168, 'x + 2x = 117° → 3x = 117 → x = 39°, 2x = 78°, 3rd = 63°', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bridge truss visual (truss)
  const trsG = G(d.fg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, trsG);
  T(trsG, 0, -148, 'REAL WORLD: RIGID BRIDGE TRUSSES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const tPts = [[-260, 48], [-130, 48], [0, 48], [130, 48], [260, 48], [-195, -66], [-65, -66], [65, -66], [195, -66]];
  const tSegs = [[0, 4], [5, 8], [0, 5], [5, 1], [1, 6], [6, 2], [2, 7], [7, 3], [3, 8], [8, 4]];
  tSegs.forEach(([a, b]) => E('line', { x1: tPts[a][0], y1: tPts[a][1], x2: tPts[b][0], y2: tPts[b][1], stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, trsG));
  tPts.forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 8, fill: '#FFE45C', stroke: '#0F1E34', 'stroke-width': 2.5 }, trsG));
  T(trsG, 0, 110, 'Triangles cannot flex without changing a side length —', { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  T(trsG, 0, 148, 'and 180° locks the third angle!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('types') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('iso') - 0.05, { set: 'room', cast: { cal: { x: 200, y: 485, s: 0.94, mood: 'deadpan', screen: '70 deg' } } })
    .shot(at('cases') - 0.05, { conf: 'minus', cast: { minus: { x: 260, y: 440, s: 1.05, mood: 'smug', spark: 0.8 } } })
    .shot(at('extdef') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('extex') - 0.05, { set: 'lab', cast: { indi: { x: 200, y: 465, s: 0.94, mood: 'happy', num: '39' } } })
    .shot(at('truss') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(prfG, at('proof') + 0.06, end('proof') + 0.25, 765, 380);
  d.pop(spG, at('types') + 0.06, end('types') + 0.2, 765, 385);
  d.pop(cIso, at('iso') + 0.08, end('iso') + 0.2, 765, 375);
  d.pop(cCases, at('cases') + 0.08, end('cases') + 0.2, 785, 380);
  d.pop(extG, at('extdef') + 0.06, end('extex') + 0.25, 765, 380);
  d.pop(trsG, at('truss') + 0.06, end('truss') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    op(dashPar, P(t, mid('proof', 0.22), 0.35, linear));
    op(parTop, P(t, mid('proof', 0.26), 0.3, linear));
    op(topA, P(t, mid('proof', 0.44), 0.3, pop));
    op(topLabA, P(t, mid('proof', 0.46), 0.3, linear));
    op(topB, P(t, mid('proof', 0.56), 0.3, pop));
    op(topLabB, P(t, mid('proof', 0.58), 0.3, linear));
    op(prfEq, P(t, mid('proof', 0.76), 0.3, pop));

    spCells.forEach((c, i) => op(c, P(t, mid('types', 0.08 + i * 0.20), 0.3, pop)));

    const onEx = t >= at('extex') - 0.05;
    setText(extLabA, onEx ? 'x' : 'a');
    setText(extLabB, onEx ? '2x' : 'b');
    setText(extLabD, onEx ? '117°' : 'd');
    op(extRule, P(t, mid('extdef', 0.45), 0.3, linear));
    op(extEx, P(t, mid('extex', 0.25), 0.35, linear));
  };
});
