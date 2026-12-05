/* Scene 4: Two-way tables & Venn diagrams. Animated 80-customer hawker two-way table (grand total 80 vs child row 40),
   completing the Year 7/8 travel table, Badminton & Chess paradox, Showpiece animated Venn diagram filling from
   overlap outwards (10 -> 8, 5, 7), reading conditional & union probabilities, and P(A or B) = P(A) + P(B) - P(A and B). */
scene('venn', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('mrs_tan'); d.who('cal'); d.who('nadia'); d.who('minus');

  /* Showpiece 1: 80-customer Hawker Centre Two-Way Table (twoway .. cond) */
  const tblG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -182, 'HAWKER CENTRE — TWO-WAY TABLE (80 CUSTOMERS)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.sky, ls: 1 });
  const cols = ['', 'Hot drink', 'Cold drink', 'Total'];
  const rows = [
    ['Adult', '22', '18', '40'],
    ['Child', '6', '34', '40'],
    ['Total', '28', '52', '80'],
  ];
  const cw = [155, 165, 165, 155], cx0 = -320, ry0 = -142, rh = 58;
  // Header row
  let xcur = cx0;
  cols.forEach((h, j) => {
    E('rect', { x: xcur, y: ry0, width: cw[j], height: rh, fill: '#1E3A5F', stroke: '#475569', 'stroke-width': 2 }, tblG);
    T(tblG, xcur + cw[j] / 2, ry0 + 38, h, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    xcur += cw[j];
  });
  const tblCells = [];
  rows.forEach((row, i) => {
    let xc = cx0;
    const yy = ry0 + (i + 1) * rh;
    row.forEach((val, j) => {
      const isTot = i === 2 || j === 3;
      const rct = E('rect', { x: xc, y: yy, width: cw[j], height: rh, fill: isTot ? '#162840' : '#0F1E34', stroke: '#475569', 'stroke-width': 2 }, tblG);
      const txt = T(tblG, xc + cw[j] / 2, yy + 39, val, { size: 27, weight: isTot || j === 0 ? 800 : 700, anchor: 'middle', fill: j === 0 ? '#93C5FD' : '#FFFFFF' });
      tblCells.push({ i, j, rct, txt });
      xc += cw[j];
    });
  });
  const tblNote1 = T(tblG, 0, 126, 'From all 80:  P(child & cold) = 34/80 = 17/40', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tblNote2 = T(tblG, 0, 174, 'Pick a CHILD (only 40!):  P(cold) = 34/40 = 17/20', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cFill = mthCard(d.fg, '**Travel to school (60 students):**\nYear 7 (30 total): 12 MRT + 9 Bus + **? Walk**\nMissing walkers = 30 − 12 − 9 = **9**  (Year 8 MRT = 16)\n**P(Year 7 and walks) = 9/60 = 3/20**', { w: 710, size: 28, tab: 'COMPLETE TABLE', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#56D69B' });

  /* Showpiece 2: Animated Venn Diagram (venndisc .. readv) */
  const vennG = G(d.fg);
  E('rect', { x: -375, y: -235, width: 750, height: 470, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, vennG);
  const vHead = T(vennG, 0, -194, 'CLASS OF 30: BADMINTON (18) & CHESS (15)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  // Universal set rectangle
  E('rect', { x: -330, y: -162, width: 660, height: 292, rx: 14, fill: 'rgba(15,30,52,0.85)', stroke: '#64748B', 'stroke-width': 3 }, vennG);
  T(vennG, -310, 110, 'ξ = 30', { size: 25, weight: 800, fill: '#93C5FD' });
  // Two overlapping circles
  E('circle', { cx: -75, cy: -14, r: 118, fill: 'rgba(99,102,241,0.34)', stroke: '#818CF8', 'stroke-width': 4 }, vennG);
  E('circle', { cx: 75, cy: -14, r: 118, fill: 'rgba(245,183,49,0.30)', stroke: '#FACC15', 'stroke-width': 4 }, vennG);
  T(vennG, -155, -138, 'Badminton (18)', { size: 22, weight: 800, anchor: 'middle', fill: '#C7D2FE' });
  T(vennG, 155, -138, 'Chess (15)', { size: 22, weight: 800, anchor: 'middle', fill: '#FEF08A' });

  const vBoth = G(vennG);
  T(vBoth, 0, -6, '10', { size: 44, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vBoth, 0, 26, 'both', { size: 20, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  const vBadOnly = G(vennG);
  T(vBadOnly, -124, -6, '8', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(vBadOnly, -124, 26, 'only', { size: 20, weight: 700, anchor: 'middle', fill: '#C7D2FE', font: FB });

  const vChOnly = G(vennG);
  T(vChOnly, 124, -6, '5', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(vChOnly, 124, 26, 'only', { size: 20, weight: 700, anchor: 'middle', fill: '#FEF08A', font: FB });

  const vNeith = G(vennG);
  T(vNeith, 274, 62, '7', { size: 40, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(vNeith, 274, 94, 'neither', { size: 20, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  const vFoot1 = T(vennG, 0, 170, '', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vFoot2 = T(vennG, 0, 208, '', { size: 24, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const cForm = mthCard(d.fg, '**P(A or B) = P(A) + P(B) − P(A and B)**\n**A ∩ B** = intersection (and)  ·  **A ∪ B** = union (or)\n1–20, even & mult of 3 share {6, 12, 18}:\n**P(A ∩ B) = 3/20**  ·  **P(A ∪ B) = 13/20**', { w: 720, size: 28, tab: 'OVERLAP RULE', tabCol: '#BE123C', stroke: MTH.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 180, y: 510, s: 0.86, mood: 'happy', ruler: 1 } } })
    .shot(at('cond') - 0.05, { set: 'lab', cast: { cal: { x: 180, y: 505, s: 0.86, mood: 'smug', screen: '17/20' } } })
    .shot(at('filltbl') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('venndisc') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 180, y: 510, s: 0.86, mood: 'shock', ruler: 1 } } })
    .shot(at('overlap') - 0.05, { set: 'lab', cast: { nadia: { x: 180, y: 510, s: 0.86, mood: 'happy' } } })
    .shot(at('readv') - 0.05, { set: 'lab', cast: { cal: { x: 180, y: 505, s: 0.86, mood: 'deadpan', screen: '5/9' } } })
    .shot(at('formula') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'smug', spark: 0.9 } } });

  d.pop(tblG, at('twoway') + 0.06, end('cond') + 0.2, 755, 385);
  d.pop(cFill, at('filltbl') + 0.08, end('filltbl') + 0.2, 760, 360);
  d.pop(vennG, at('venndisc') + 0.06, end('readv') + 0.2, 755, 390);
  d.pop(cForm, at('formula') + 0.08, end('formula') + 0.2, 780, 375);

  return t => {
    d.upd(t);
    // Highlight two-way table cells for cond (all 80 -> child row 40)
    const inCond = t >= at('cond') - 0.05, childOnly = t >= mid('cond', 0.48);
    tblCells.forEach(({ i, j, rct }) => {
      let fill = (i === 2 || j === 3) ? '#162840' : '#0F1E34';
      let sw = 2, strk = '#475569';
      if (inCond && !childOnly) {
        if ((i === 1 && j === 2) || (i === 2 && j === 3)) { fill = '#854D0E'; strk = '#FFE45C'; sw = 4; }
      } else if (childOnly) {
        if (i === 1 && j >= 1) { fill = j === 2 ? '#14532D' : '#1E3A5F'; strk = '#56D69B'; sw = 3.5; }
      }
      attr(rct, 'fill', fill); attr(rct, 'stroke', strk); attr(rct, 'stroke-width', sw);
    });
    op(tblNote1, P(t, mid('cond', 0.12), 0.3, linear));
    op(tblNote2, P(t, mid('cond', 0.52), 0.3, linear));

    // Venn diagram fill from overlap outwards
    op(vBoth, P(t, mid('overlap', 0.26), 0.3, pop));
    op(vBadOnly, P(t, mid('overlap', 0.52), 0.3, pop));
    op(vChOnly, P(t, mid('overlap', 0.68), 0.3, pop));
    op(vNeith, P(t, mid('overlap', 0.80), 0.3, pop));

    if (t < at('overlap') - 0.05) {
      setText(vHead, 'CLASS OF 30: 18 BADMINTON + 15 CHESS = 33?!');
      setText(vFoot1, '7 do neither  →  18 + 15 = 33 > 30!');
      setText(vFoot2, 'Why is the sum larger than the whole class?');
    } else if (t < at('readv') - 0.05) {
      setText(vHead, 'FILL A VENN DIAGRAM FROM THE MIDDLE OUTWARDS');
      setText(vFoot1, '30 − 7 = 23 play ≥ 1   →   Overlap = 33 − 23 = 10');
      setText(vFoot2, 'Check: 8 + 10 + 5 + 7 = 30 ✓');
    } else {
      setText(vHead, 'READING PROBABILITIES FROM THE VENN DIAGRAM');
      setText(vFoot1, 'Exactly one: (8+5)/30 = 13/30   ·   Or: 23/30');
      setText(vFoot2, 'Given badminton player (18):  P(chess) = 10/18 = 5/9');
    }
  };
});
