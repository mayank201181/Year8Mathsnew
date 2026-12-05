/* Scene 6: Stretch — Cylinders.
   A4 paper tall-thin vs short-fat tube comparison (1042 vs 1474 cm^3),
   circular prism volume V = pi r^2 h (r=3, h=10 -> 90 pi ~ 282.7 cm^3),
   SHOWPIECE 8: Animated curved label unrolling into 2 pi r x h rectangle (78 pi ~ 245.0 cm^2),
   and diameter-vs-radius drinks can trap (d=7 -> r=3.5 -> 147 pi ~ 462 ml). */
scene('cylinders', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* 1. A4 paper tube discovery (a4) */
  const a4G = pavPanel(d.fg, 710, 430, 'STRETCH: SAME A4 PAPER — WHICH HOLDS MORE?', MTH.amber);
  // Left: Tall thin tube
  E('path', { d: 'M-215,-90 L-215,65 A45,14 0 0 0 -125,65 L-125,-90 Z', fill: 'rgba(99,102,241,0.42)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, a4G);
  E('ellipse', { cx: -170, cy: -90, rx: 45, ry: 14, fill: 'rgba(129,140,248,0.65)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, a4G);
  T(a4G, -170, 108, 'Tall & thin', { size: 24, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  T(a4G, -170, 140, '≈ 1042 cm³', { size: 26, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  // Right: Short fat tube (winner!)
  E('path', { d: 'M85,-42 L85,65 A82,20 0 0 0 249,65 L249,-42 Z', fill: 'rgba(86,214,155,0.45)', stroke: '#56D69B', 'stroke-width': 4 }, a4G);
  E('ellipse', { cx: 167, cy: -42, rx: 82, ry: 20, fill: 'rgba(86,214,155,0.7)', stroke: '#56D69B', 'stroke-width': 4 }, a4G);
  T(a4G, 167, -80, 'WINNER!', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(a4G, 167, 108, 'Short & fat', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(a4G, 167, 140, '≈ 1474 cm³', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(a4G, 0, 184, 'Volume depends on RADIUS SQUARED (r²) — width beats height!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 2. Cylinder volume worked example (cylvol) */
  const cvG = pavPanel(d.fg, 710, 430, 'CYLINDER VOLUME:  V = π r² h', MTH.sky);
  // Left cylinder r=3, h=10
  E('path', { d: 'M-255,-75 L-255,70 A68,20 0 0 0 -119,70 L-119,-75 Z', fill: 'rgba(56,189,248,0.38)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, cvG);
  E('ellipse', { cx: -187, cy: -75, rx: 68, ry: 20, fill: 'rgba(250,204,21,0.55)', stroke: '#FFE45C', 'stroke-width': 4 }, cvG);
  E('line', { x1: -187, y1: -75, x2: -119, y2: -75, stroke: '#0F1E34', 'stroke-width': 3.5 }, cvG);
  E('circle', { cx: -187, cy: -75, r: 4, fill: '#0F1E34' }, cvG);
  T(cvG, -152, -104, 'r = 3', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cvG, -94, 8, 'h = 10', { size: 23, weight: 800, fill: '#FFE45C' });
  T(cvG, -187, 118, 'Circular cross-section', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  // Right calculation box
  E('rect', { x: 10, y: -115, width: 315, height: 225, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, cvG);
  T(cvG, 168, -74, 'End area = π × 3² = 9π', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cvG, 168, -28, 'V = 9π × 10', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cvG, 168, 16, '= 90π cm³  (exact!)', { size: 26, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cvG, 168, 66, '≈ 282.7 cm³  (1 d.p.)', { size: 25, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cvG, 0, 174, 'Use the π button on your calculator — round only at the end!', { size: 22, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });

  /* 3. SHOWPIECE 8: Unrolling cylinder label (cylsa) */
  const csG = pavPanel(d.fg, 710, 440, 'SURFACE AREA: UNROLL THE LABEL!', MTH.gold);
  // Left small cylinder
  E('path', { d: 'M-295,-58 L-295,62 A46,14 0 0 0 -203,62 L-203,-58 Z', fill: 'rgba(56,189,248,0.45)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, csG);
  E('ellipse', { cx: -249, cy: -58, rx: 46, ry: 14, fill: 'rgba(129,140,248,0.6)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, csG);
  T(csG, -249, 102, 'r=3, h=10', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Arrow
  T(csG, -155, 8, '→', { size: 40, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Unrolled net group (width animates open!)
  const unrollG = G(csG);
  const labelRect = E('rect', { x: -115, y: -42, width: 220, height: 100, fill: 'rgba(56,189,248,0.45)', stroke: '#38BDF8', 'stroke-width': 4 }, unrollG);
  const labelW = T(unrollG, -5, -8, 'width = 2πr', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const labelTxt = T(unrollG, -5, 30, '2πr × h = 60π', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Two circular ends above & below
  E('circle', { cx: -5, cy: -82, r: 30, fill: 'rgba(129,140,248,0.58)', stroke: '#A5B4FC', 'stroke-width': 3.5 }, unrollG);
  T(unrollG, -5, -74, '9π', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('circle', { cx: -5, cy: 98, r: 30, fill: 'rgba(129,140,248,0.58)', stroke: '#A5B4FC', 'stroke-width': 3.5 }, unrollG);
  T(unrollG, -5, 106, '9π', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Total summary right
  E('rect', { x: 128, y: -102, width: 200, height: 205, rx: 14, fill: 'rgba(18,36,64,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, csG);
  T(csG, 228, -62, '2 ends:', { size: 21, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  T(csG, 228, -32, '2 × 9π = 18π', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(csG, 228, 12, 'Label: 60π', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(csG, 228, 56, 'Total = 78π', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(csG, 228, 88, '≈ 245.0 cm²', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(csG, 0, 178, 'Closed cylinder:  SA = 2πr² + 2πrh   (open top: 1 end)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. Diameter trap drinks can (diam) */
  const dmG = pavPanel(d.fg, 710, 420, 'THE DIAMETER TRAP: HALVE IT FIRST!', '#EF4444');
  // Drinks can left
  E('path', { d: 'M-265,-65 L-265,65 A58,18 0 0 0 -149,65 L-149,-65 Z', fill: 'rgba(240,106,138,0.42)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, dmG);
  E('ellipse', { cx: -207, cy: -65, rx: 58, ry: 18, fill: 'rgba(250,204,21,0.52)', stroke: '#FFE45C', 'stroke-width': 3.5 }, dmG);
  E('line', { x1: -265, y1: -65, x2: -149, y2: -65, stroke: '#EF4444', 'stroke-width': 4 }, dmG);
  T(dmG, -207, -96, 'd = 7 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#F87171' });
  T(dmG, -124, 10, 'h = 12', { size: 23, weight: 800, fill: '#E2F1FF' });
  T(dmG, -207, 110, 'r = 7 ÷ 2 = 3.5 cm ✓', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Calculation right
  E('rect', { x: -5, y: -110, width: 330, height: 220, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#EF4444', 'stroke-width': 3 }, dmG);
  T(dmG, 160, -68, 'Using d in πr² → 4× TOO BIG!', { size: 22, weight: 800, anchor: 'middle', fill: '#F87171' });
  T(dmG, 160, -20, 'r = 3.5 cm  ⇒  r² = 12.25', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dmG, 160, 24, 'V = π × 12.25 × 12 = 147π', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dmG, 160, 72, '≈ 461.8 cm³ ≈ 462 ml ✓', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dmG, 0, 168, 'Always check: did the question give RADIUS or DIAMETER?', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cylvol') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('cylsa') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'smug', screen: '2 PI R' } } })
    .shot(at('diam') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.04, mood: 'shock', spark: 0.8 } } });

  d.pop(a4G, at('a4') + 0.06, end('a4') + 0.2, 765, 375);
  d.pop(cvG, at('cylvol') + 0.06, end('cylvol') + 0.2, 765, 375);
  d.pop(csG, at('cylsa') + 0.06, end('cylsa') + 0.2, 765, 375);
  d.pop(dmG, at('diam') + 0.06, end('diam') + 0.2, 780, 375);

  return t => {
    d.upd(t);
    // Showpiece 8: unroll rectangle width smoothly during cylsa
    if (t >= at('cylsa') - 0.1 && t <= end('cylsa') + 0.3) {
      const pR = P(t, at('cylsa') + 0.12, 1.3, ease);
      const w = lerp(32, 220, pR);
      attr(labelRect, 'width', w);
      op(labelW, clamp((pR - 0.45) * 2.5));
      op(labelTxt, clamp((pR - 0.45) * 2.5));
    }
  };
});
