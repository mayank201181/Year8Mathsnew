/* Scene 2: Angles in parallel lines. Railway tracks & sliding transversal (115° / 65°), Showpiece 1: 3-panel F/Z/C
   Corresponding/Alternate/Co-interior diagram, Proper names & arrows trap, co-interior + algebra examples, and
   Showpiece 2: Arrowhead B-E-D unlocked by a dashed golden parallel construction line (40° + 35° = 75°). */
scene('parallel', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // Railway tracks + sliding crossing (tracks & slide)
  const trkG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, trkG);
  T(trkG, 0, -168, 'TRANSVERSAL CROSSING PARALLEL TRACKS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Parallel lines at y = -68 and y = 62, transversal slope dx=-70, dy=130 (angle ~118.3° -> acute 65° / obtuse 115°)
  const yTop = -68, yBot = 62, xTop = 30, xBot = -30;
  E('line', { x1: -280, y1: yTop, x2: 280, y2: yTop, stroke: '#E2F1FF', 'stroke-width': 4.5 }, trkG);
  E('line', { x1: -280, y1: yBot, x2: 280, y2: yBot, stroke: '#E2F1FF', 'stroke-width': 4.5 }, trkG);
  angParMark(trkG, -210, yTop, 0, '#FFE45C', 1);
  angParMark(trkG, -210, yBot, 0, '#FFE45C', 1);
  E('line', { x1: 68, y1: -148, x2: -68, y2: 142, stroke: '#38BDF8', 'stroke-width': 5 }, trkG);
  T(trkG, 185, -104, 'transversal', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Crossing angle cluster at top crossing (0,0 relative)
  const makeCluster = (parent, showAll) => {
    const cg = G(parent);
    // Transversal goes down-left at angle 115° (from +x axis) and up-right at -65°
    angWedge(cg, 0, 0, 42, -180, -65, 'rgba(240,106,138,0.45)', '#F06A8A'); // 115°
    angWedge(cg, 0, 0, 36, -65, 0, 'rgba(250,204,21,0.45)', '#FFE45C');     // 65°
    if (showAll) {
      angWedge(cg, 0, 0, 42, 0, 115, 'rgba(240,106,138,0.45)', '#F06A8A');  // 115°
      angWedge(cg, 0, 0, 36, 115, 180, 'rgba(250,204,21,0.45)', '#FFE45C'); // 65°
    }
    T(cg, -54, -22, '115°', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
    T(cg, 54, -18, '65°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    if (showAll) {
      T(cg, 52, 36, '115°', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
      T(cg, -54, 34, '65°', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    }
    return cg;
  };
  const topClust = makeCluster(trkG, true); tr(topClust, xTop, yTop);
  const slideClust = makeCluster(trkG, true); tr(slideClust, xTop, yTop);
  const trkSub = T(trkG, 0, 178, 'Only TWO sizes among all 8 angles:  115° and 65°!', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Showpiece 1: 3-panel F / Z / C parallel-lines diagram
  const fzcG = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, fzcG);
  T(fzcG, 0, -174, 'THREE SPECIAL PAIRS IN PARALLEL LINES', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });

  const fzcPanels = [
    { x: -232, title: 'Corresponding', letter: 'F', rule: 'EQUAL (65° = 65°)', col: '#38BDF8', mode: 'F' },
    { x: 0, title: 'Alternate', letter: 'Z', rule: 'EQUAL (65° = 65°)', col: '#FFE45C', mode: 'Z' },
    { x: 232, title: 'Co-interior', letter: 'C', rule: 'SUM TO 180°', col: '#56D69B', mode: 'C' },
  ].map(cfg => {
    const pg = G(fzcG); tr(pg, cfg.x, -10);
    E('rect', { x: -108, y: -135, width: 216, height: 270, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: cfg.col, 'stroke-width': 3 }, pg);
    T(pg, 0, -102, `${cfg.title} (${cfg.letter})`, { size: 19, weight: 800, anchor: 'middle', fill: cfg.col });
    // mini parallel lines at y = -40 and y = 40; transversal passes through (14,-40) and (-24,40) (angle -65° / 115°)
    const y1 = -40, y2 = 40, x1 = 16, x2 = -22;
    // Highlighted letter path behind lines
    let lPath = '';
    if (cfg.mode === 'F') lPath = `M82,${y1} L${x1},${y1} L${x2 - 14},${y2 + 30} M${x2},${y2} L46,${y2}`;
    else if (cfg.mode === 'Z') lPath = `M-46,${y1} L${x1},${y1} L${x2},${y2} L48,${y2}`;
    else lPath = `M78,${y1} L${x1},${y1} L${x2},${y2} L48,${y2}`;
    E('path', { d: lPath, fill: 'none', stroke: cfg.col, 'stroke-width': 11, 'stroke-opacity': 0.35, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, pg);
    // Wedges
    if (cfg.mode === 'F') {
      angWedge(pg, x1, y1, 28, -65, 0, 'rgba(250,204,21,0.55)', '#FFE45C');
      angWedge(pg, x2, y2, 28, -65, 0, 'rgba(250,204,21,0.55)', '#FFE45C');
      T(pg, x1 + 48, y1 - 18, '65°', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(pg, x2 + 48, y2 - 18, '65°', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    } else if (cfg.mode === 'Z') {
      angWedge(pg, x1, y1, 28, 115, 180, 'rgba(250,204,21,0.55)', '#FFE45C');
      angWedge(pg, x2, y2, 28, -65, 0, 'rgba(250,204,21,0.55)', '#FFE45C');
      T(pg, x1 - 48, y1 + 26, '65°', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      T(pg, x2 + 48, y2 - 18, '65°', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    } else {
      angWedge(pg, x1, y1, 28, 0, 115, 'rgba(86,214,155,0.5)', '#56D69B');
      angWedge(pg, x2, y2, 28, -65, 0, 'rgba(250,204,21,0.55)', '#FFE45C');
      T(pg, x1 + 48, y1 + 32, '115°', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
      T(pg, x2 + 48, y2 - 18, '65°', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    }
    E('line', { x1: -88, y1, x2: 88, y2: y1, stroke: '#E2F1FF', 'stroke-width': 3 }, pg);
    E('line', { x1: -88, y1: y2, x2: 88, y2, stroke: '#E2F1FF', 'stroke-width': 3 }, pg);
    angParMark(pg, -66, y1, 0, '#FFE45C', 1);
    angParMark(pg, -66, y2, 0, '#FFE45C', 1);
    E('line', { x1: x1 + 17, y1: y1 - 36, x2: x2 - 17, y2: y2 + 36, stroke: '#FFFFFF', 'stroke-width': 3 }, pg);
    T(pg, 0, 112, cfg.rule, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return pg;
  });
  const fzcHook = chip(fzcG, 'F and Z are equal  ·  C Completes 180!', { size: 24, fill: '#122E4A', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(fzcHook, 0, 174);

  const cNames = mthCard(d.fg, '✗  NEVER write “Z angles” or “F angles”!\n✓  Write **alternate angles are equal** or **corresponding angles are equal**.\n• Check for **parallel arrows** — works backwards too (car-park bays)!', { w: 690, size: 27, stroke: '#EF4444', tab: 'PROPER REASONS', tabCol: '#DC2626', boldFill: '#56D69B' });

  const cCoAlg = mthCard(d.fg, '**Co-interior:**  128° and p  →  p = 180° − 128° = **52°**\n(co-interior angles add to 180°)\n**Corresponding:**  3x + 15 = 5x − 25  →  40 = 2x  →  **x = 20**\nEach angle = 3(20) + 15 = **75°**  (check: 5(20) − 25 = 75 ✓)', { w: 710, size: 26, stroke: MTH.sky, tab: 'WORKED EXAMPLES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Showpiece 2: Arrowhead B-E-D with dashed construction line through E (chain & construct)
  const arrG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, arrG);
  T(arrG, 0, -168, 'CONSTRUCTION LINE: ARROWHEAD ∠BED', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  const aTop = -92, aBot = 92, aMid = 4;
  // B = (-130, -92), D = (-110, 92), E = (80, 4) -> BE slope ~24°/40° visual, DE slope ~-35° visual
  const Bx = -130, By = aTop, Dx = -110, Dy = aBot, Ex = 80, Ey = aMid;
  // Angle of BE from +x: atan2(Ey-By, Ex-Bx) = atan2(96, 210) ≈ 24.6°; DE from +x: atan2(Ey-Dy, Ex-Dx) = atan2(-88, 190) ≈ -24.8°
  const bDeg = Math.atan2(Ey - By, Ex - Bx) * 180 / Math.PI;
  const dDeg = Math.atan2(Ey - Dy, Ex - Dx) * 180 / Math.PI;
  // Given wedges at B and D
  angWedge(arrG, Bx, By, 48, 0, bDeg, 'rgba(56,189,248,0.45)', '#38BDF8');
  angWedge(arrG, Dx, Dy, 48, dDeg, 0, 'rgba(86,214,155,0.45)', '#56D69B');
  // Alternate wedges at E (revealed during construct)
  const eW1 = angWedge(arrG, Ex, Ey, 52, 180, 180 + bDeg, 'rgba(56,189,248,0.52)', '#38BDF8');
  const eW2 = angWedge(arrG, Ex, Ey, 52, 180 + dDeg, 180, 'rgba(86,214,155,0.52)', '#56D69B');
  // Construction line through E (animated)
  const conLine = E('line', { x1: -260, y1: Ey, x2: 260, y2: Ey, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '10 7', pathLength: 1 }, arrG);
  const conArrow = angParMark(arrG, -220, Ey, 0, '#FFE45C', 1);
  // Top & bottom parallel lines + arrowhead segments
  E('line', { x1: -260, y1: aTop, x2: 260, y2: aTop, stroke: '#E2F1FF', 'stroke-width': 4.5 }, arrG);
  E('line', { x1: -260, y1: aBot, x2: 260, y2: aBot, stroke: '#E2F1FF', 'stroke-width': 4.5 }, arrG);
  angParMark(arrG, -220, aTop, 0, '#FFE45C', 1);
  angParMark(arrG, -220, aBot, 0, '#FFE45C', 1);
  E('line', { x1: Bx, y1: By, x2: Ex, y2: Ey, stroke: '#FFFFFF', 'stroke-width': 4.5 }, arrG);
  E('line', { x1: Dx, y1: Dy, x2: Ex, y2: Ey, stroke: '#FFFFFF', 'stroke-width': 4.5 }, arrG);
  T(arrG, Bx, By - 18, 'B', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(arrG, Dx, Dy + 30, 'D', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(arrG, Ex + 26, Ey + 8, 'E', { size: 26, weight: 800, fill: '#FFE45C' });
  T(arrG, Bx + 76, By + 24, '40°', { size: 24, weight: 800, fill: '#7DD3FC' });
  T(arrG, Dx + 76, Dy - 10, '35°', { size: 24, weight: 800, fill: '#56D69B' });
  const eLab1 = T(arrG, Ex - 82, Ey - 14, '40°', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const eLab2 = T(arrG, Ex - 82, Ey + 30, '35°', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const arrAns = T(arrG, 0, 174, 'Alternate angles:  ∠BED = 40° + 35° = 75°  ✓', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('slide') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('fzc') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 190, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('names') - 0.05, { conf: 'cal', cast: { cal: { x: 260, y: 440, s: 1.06, mood: 'deadpan', screen: 'NOT Z!' } } })
    .shot(at('coalg') - 0.05, { set: 'room', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { set: 'lab', cast: { minus: { x: 195, y: 475, s: 0.92, mood: 'shock', spark: 0.7 } } })
    .shot(at('construct') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(trkG, at('tracks') + 0.06, end('slide') + 0.25, 765, 380);
  d.pop(fzcG, at('fzc') + 0.06, end('fzc') + 0.25, 765, 385);
  d.pop(cNames, at('names') + 0.08, end('names') + 0.2, 785, 380);
  d.pop(cCoAlg, at('coalg') + 0.08, end('coalg') + 0.2, 765, 380);
  d.pop(arrG, at('chain') + 0.06, end('construct') + 0.25, 765, 380);

  return t => {
    d.upd(t);
    // Sliding copy of top crossing down to bottom crossing during slide
    const sp = P(t, mid('slide', 0.15), 1.3, ease);
    op(slideClust, t >= at('slide') ? clamp(sp * 3) : 0);
    tr(slideClust, lerp(xTop, xBot, sp), lerp(yTop, yBot, sp));
    op(trkSub, P(t, mid('slide', 0.45), 0.3, linear));

    fzcPanels.forEach((p, i) => op(p, P(t, mid('fzc', 0.06 + i * 0.22), 0.32, pop)));
    op(fzcHook, P(t, mid('fzc', 0.76), 0.3, pop));

    // Construction line draws across E during construct
    const cp = P(t, mid('construct', 0.12), 0.7, ease);
    op(conLine, cp > 0.01 ? 1 : 0);
    op(conArrow, cp > 0.6 ? 1 : 0);
    op(eW1, P(t, mid('construct', 0.38), 0.3, linear));
    op(eLab1, P(t, mid('construct', 0.40), 0.3, linear));
    op(eW2, P(t, mid('construct', 0.58), 0.3, linear));
    op(eLab2, P(t, mid('construct', 0.60), 0.3, linear));
    op(arrAns, P(t, mid('construct', 0.78), 0.3, pop));
  };
});
