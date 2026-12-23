/* Scene 4: Stem-and-leaf diagram with glowing KEY badge (15 quiz marks: median 34, mode 31, range 26) ->
   Decimals & back-to-back (8A vs 8B) -> Venn & Carroll diagrams (1..20) -> Overlap trap (30 pupils badminton/swim) ->
   Working backwards to the overlap (32 pupils French/Mandarin). */
scene('stemvenn', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  /* 1. SHOWPIECE: Ordered Stem-and-Leaf Diagram + Glowing KEY Badge */
  const slG = G(d.fg);
  E('rect', { x: -365, y: -220, width: 730, height: 440, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, slG);
  T(slG, -330, -174, 'ORDERED STEM-AND-LEAF (15 QUIZ MARKS)', { size: 24, weight: 800, fill: '#FFE45C' });
  // Glowing KEY badge top-right
  const keyBadge = G(slG); tr(keyBadge, 198, -114);
  E('rect', { x: -144, y: -40, width: 288, height: 80, rx: 16, fill: '#422006', stroke: '#FFE45C', 'stroke-width': 4 }, keyBadge);
  T(keyBadge, 0, -8, 'KEY (NEVER FORGET!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(keyBadge, 0, 24, '3 | 4  means  34 marks', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Stem & Leaves table
  T(slG, -268, -104, 'Stem', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(slG, -196, -104, 'Leaves (ordered)', { size: 22, weight: 700, fill: '#7DD3FC' });
  E('line', { x1: -222, y1: -88, x2: -222, y2: 112, stroke: '#E2F1FF', 'stroke-width': 4 }, slG);
  const rows = [
    ['2', [2, 6, 7, 9]],
    ['3', [1, 1, 3, 4, 5, 6, 8, 9]],
    ['4', [1, 5, 8]],
  ];
  rows.forEach(([st, lvs], r) => {
    const yy = -42 + r * 66;
    // Sideways bar highlight behind leaves
    E('rect', { x: -206, y: yy - 24, width: lvs.length * 46 + 16, height: 46, rx: 10, fill: 'rgba(90,180,224,0.18)', stroke: '#3B82F6', 'stroke-width': 1.5 }, slG);
    T(slG, -268, yy + 10, st, { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    lvs.forEach((lv, c) => {
      T(slG, -176 + c * 46, yy + 10, String(lv), { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    });
  });
  // Median circle on 8th value = stem 3, leaf index 3 (4) => x = -176 + 3*46 = -38, y = 24
  const medHL = G(slG);
  E('circle', { cx: -38, cy: 23, r: 22, fill: 'none', stroke: '#FF6070', 'stroke-width': 4.5 }, medHL);
  E('path', { d: 'M-22,40 L34,88 L56,88', fill: 'none', stroke: '#FF6070', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, medHL);
  T(medHL, 194, 96, '8th leaf = Median 34', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Mode underline on 3 | 1 1 => x = -176 and -130
  const modeHL = G(slG);
  E('line', { x1: -194, y1: 48, x2: -112, y2: 48, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, modeHL);
  // Bottom summary strip
  const slStats = G(slG);
  E('rect', { x: -335, y: 132, width: 670, height: 66, rx: 14, fill: '#0E2238', stroke: '#56D69B', 'stroke-width': 3 }, slStats);
  T(slStats, 0, 174, 'Median = 34 (8th)   ·   Mode = 31   ·   Range = 48 − 22 = 26', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const keyNote = T(slG, 0, 174, 'Without a key, 3 | 4 could mean 34, 3.4, or 340!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Decimals + Back-to-Back Stem-and-Leaf (8A vs 8B) */
  const b2bG = G(d.fg);
  E('rect', { x: -360, y: -220, width: 720, height: 440, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, b2bG);
  T(b2bG, 0, -176, 'DECIMALS & BACK-TO-BACK STEM-AND-LEAF', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Top decimal strip
  E('rect', { x: -332, y: -152, width: 664, height: 54, rx: 12, fill: '#10253E', stroke: '#5AB4E0', 'stroke-width': 2.5 }, b2bG);
  T(b2bG, 0, -116, 'Key 8 | 2 = 8.2 s  ⇒  Median 8.2 s  ·  Range = 9.6 − 7.4 = 2.2 s', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Back-to-back table
  T(b2bG, -175, -62, '← Class 8A (read outwards)', { size: 21, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  T(b2bG, 0, -62, 'Stem', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(b2bG, 175, -62, 'Class 8B (read outwards) →', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -34, y1: -46, x2: -34, y2: 108, stroke: '#E2F1FF', 'stroke-width': 3.5 }, b2bG);
  E('line', { x1: 34, y1: -46, x2: 34, y2: 108, stroke: '#E2F1FF', 'stroke-width': 3.5 }, b2bG);
  const b2bRows = [
    [['9', '8', '5'], '2', ['4', '7']],
    [['7', '6', '4', '2', '1'], '3', ['0', '3', '5', '8', '8', '9']],
    [['3', '0'], '4', ['1', '2', '6']],
  ];
  b2bRows.forEach(([lArr, st, rArr], i) => {
    const yy = -8 + i * 48;
    // Left leaves aligned right-to-left outwards from stem
    lArr.forEach((dg, k) => {
      const fromStem = lArr.length - 1 - k;
      T(b2bG, -64 - fromStem * 34, yy, dg, { size: 28, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
    });
    T(b2bG, 0, yy, st, { size: 29, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    rArr.forEach((dg, k) => {
      T(b2bG, 64 + k * 34, yy, dg, { size: 28, weight: 800, anchor: 'middle', fill: '#86EFAC' });
    });
  });
  T(b2bG, 0, 142, 'Key:  5 | 2 | 4  means 25 (8A) and 24 (8B)', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(b2bG, 0, 184, '8B median 38 > 8A 33 (higher)  ·  8B range 22 > 18 (less consistent)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 3. Venn & Carroll Side-by-Side (ξ = 1..20) */
  const vcG = G(d.fg);
  E('rect', { x: -365, y: -215, width: 730, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, vcG);
  T(vcG, 0, -172, 'VENN DIAGRAM  &  CARROLL DIAGRAM  (1 to 20)', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left: Venn box
  E('rect', { x: -340, y: -140, width: 350, height: 292, rx: 14, fill: '#0A192A', stroke: '#94A3B8', 'stroke-width': 2.5 }, vcG);
  T(vcG, -328, -114, 'ξ = 1 to 20', { size: 19, weight: 800, fill: '#94A3B8' });
  E('circle', { cx: -212, cy: -8, r: 86, fill: 'rgba(90,180,224,0.28)', stroke: '#5AB4E0', 'stroke-width': 3.5 }, vcG);
  E('circle', { cx: -116, cy: -8, r: 86, fill: 'rgba(245,183,49,0.26)', stroke: '#F5B731', 'stroke-width': 3.5 }, vcG);
  T(vcG, -214, -104, '×3', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(vcG, -90, -102, 'Even', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vcG, -248, -2, '3, 9\n15', { size: 21, weight: 800, anchor: 'middle', fill: '#E0F2FE', lh: 26 });
  T(vcG, -164, -14, '6\n12\n18', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 25 });
  T(vcG, -78, -22, '2, 4, 8\n10, 14\n16, 20', { size: 19, weight: 800, anchor: 'middle', fill: '#FEF3C7', lh: 24 });
  T(vcG, -165, 132, 'Neither: 1, 5, 7, 11, 13, 17, 19', { size: 19, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  // Right: Carroll 2x2 counts grid
  E('rect', { x: 35, y: -140, width: 305, height: 292, rx: 14, fill: '#0E2238', stroke: '#56D69B', 'stroke-width': 3 }, vcG);
  T(vcG, 188, -108, 'Carroll Grid (counts)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 148, y1: -88, x2: 148, y2: 130, stroke: '#334155', 'stroke-width': 2.5 }, vcG);
  E('line', { x1: 245, y1: -88, x2: 245, y2: 130, stroke: '#334155', 'stroke-width': 2.5 }, vcG);
  E('line', { x1: 45, y1: -44, x2: 330, y2: -44, stroke: '#334155', 'stroke-width': 2.5 }, vcG);
  E('line', { x1: 45, y1: 42, x2: 330, y2: 42, stroke: '#334155', 'stroke-width': 2.5 }, vcG);
  T(vcG, 196, -60, 'Even', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vcG, 288, -60, 'Odd', { size: 20, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(vcG, 96, 4, 'Mult of 3', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(vcG, 96, 90, 'Not ×3', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(vcG, 196, 8, '3', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vcG, 288, 8, '3', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(vcG, 196, 94, '7', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(vcG, 288, 94, '7', { size: 32, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(vcG, 0, 186, 'Overlap = BOTH  ·  Outside circles = NEITHER  ·  3 + 3 + 7 + 7 = 20 ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 4. SHOWPIECE: Overlap Trap Venn ("Middle first, then outwards": 30 pupils, 18 badm, 12 swim, 5 both) */
  const ovG = G(d.fg);
  E('rect', { x: -360, y: -215, width: 720, height: 430, rx: 24, fill: 'rgba(12,24,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, ovG);
  T(ovG, 0, -170, 'MIDDLE FIRST, THEN OUTWARDS  (30 PUPILS)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -135, width: 640, height: 265, rx: 16, fill: '#0A192A', stroke: '#94A3B8', 'stroke-width': 3 }, ovG);
  T(ovG, -296, 108, 'ξ: 30 pupils', { size: 23, weight: 800, fill: '#94A3B8' });
  E('circle', { cx: -82, cy: 2, r: 104, fill: 'rgba(90,180,224,0.28)', stroke: '#5AB4E0', 'stroke-width': 4 }, ovG);
  E('circle', { cx: 82, cy: 2, r: 104, fill: 'rgba(245,183,49,0.26)', stroke: '#F5B731', 'stroke-width': 4 }, ovG);
  T(ovG, -192, -106, 'Badminton (18)', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(ovG, 192, -106, 'Swim (12)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ovMid = T(ovG, 0, 14, '5', { size: 48, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ovL = T(ovG, -124, 10, '18 − 5\n= 13', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 32 });
  const ovR = T(ovG, 124, 10, '12 − 5\n= 7', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 32 });
  const ovOut = T(ovG, 250, 108, 'Neither: 5', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ovG, 0, 174, '13 + 5 + 7 = 25 inside (NOT 18 + 12 = 30!)  ·  30 − 25 = 5 neither', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  /* 5. Working Backwards to the Overlap (32 pupils, 20 French, 15 Mandarin, 4 neither -> 7 both) */
  const cVb = mthCard(d.fg, '**Working backwards to the overlap (32 pupils):**\nFrench = **20**  ·  Mandarin = **15**  ·  Neither = **4**\nInside circles = 32 − 4 = **28**\n20 + 15 = **35** overshoots by 35 − 28 = **7 study BOTH!**', { w: 710, size: 30, stroke: MTH.violet, tab: 'FIND THE OVERLAP', tabCol: '#7C3AED', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('stemread') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('stemdec') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 480, s: 0.94, mood: 'deadpan', screen: '8.2 s' } } })
    .shot(at('venn1') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('venntrap') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.02, mood: 'annoyed', spark: 0.9 } } })
    .shot(at('vennback') - 0.05, { set: 'lab', cast: { indi: { x: 205, y: 475, s: 0.92, mood: 'happy', num: '7' } } });

  d.pop(slG, at('stem1') + 0.08, end('stemread') + 0.25, 785, 380);
  d.pop(b2bG, at('stemdec') + 0.08, end('stemdec') + 0.2, 785, 380);
  d.pop(vcG, at('venn1') + 0.08, end('venn1') + 0.2, 785, 380);
  d.pop(ovG, at('venntrap') + 0.08, end('venntrap') + 0.2, 785, 380);
  d.pop(cVb, at('vennback') + 0.08, end('vennback') + 0.25, 785, 375);

  return t => {
    d.upd(t);
    const inRead = t >= at('stemread') - 0.05;
    op(keyNote, inRead ? 0 : P(t, mid('stem1', 0.45), 0.3, linear));
    op(slStats, inRead ? P(t, mid('stemread', 0.2), 0.3, linear) : 0);
    op(medHL, inRead ? P(t, mid('stemread', 0.25), 0.3, linear) : 0);
    op(modeHL, inRead ? P(t, mid('stemread', 0.6), 0.3, linear) : 0);
    // Overlap trap step-by-step pop
    op(ovMid, P(t, mid('venntrap', 0.35), 0.25, linear));
    op(ovL, P(t, mid('venntrap', 0.55), 0.25, linear));
    op(ovR, P(t, mid('venntrap', 0.68), 0.25, linear));
    op(ovOut, P(t, mid('venntrap', 0.82), 0.25, linear));
  };
});
