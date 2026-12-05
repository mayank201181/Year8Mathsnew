/* Scene 5: Volume of cuboids, prisms, capacity, squared/cubed unit conversions & k^2/k^3 scaling.
   5x4x3 cuboid layers (60) & diagonal wedge (30), SHOWPIECE 6: triangular prism cross-section
   extrusion (12 x 10 = 120 cm^3), 10 cm litre cube & Siti's fish tank (48 L),
   SHOWPIECE 7: 1 m^2 = 10 000 cm^2 & 1 m^3 = 1 000 000 cm^3, mixed-unit trapezium trough (300 L),
   and k / k^2 / k^3 scaling comparison. */
scene('volume', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('indi'); d.who('cal');

  /* 1. Cuboid layers & diagonal wedge (voldef) */
  const vdG = pavPanel(d.fg, 710, 430, 'VOLUME: STACK LAYERS  (V = l × w × h)', MTH.sky);
  // Left: 5x4x3 cuboid drawn in 3 stacked horizontal layers
  const layers = [0, 1, 2].map(k => {
    const lg = G(vdG);
    const y = 32 - k * 34;
    const fill = k === 2 ? 'rgba(250,204,21,0.55)' : (k === 1 ? 'rgba(56,189,248,0.48)' : 'rgba(99,102,241,0.48)');
    E('polygon', { points: `-285,${y} -125,${y} -70,${y - 34} -230,${y - 34}`, fill, stroke: '#FFFFFF', 'stroke-width': 2.5 }, lg);
    E('polygon', { points: `-285,${y} -125,${y} -125,${y + 34} -285,${y + 34}`, fill: 'rgba(56,189,248,0.35)', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lg);
    E('polygon', { points: `-125,${y} -70,${y - 34} -70,${y} -125,${y + 34}`, fill: 'rgba(37,99,235,0.45)', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lg);
    return lg;
  });
  T(vdG, -205, 102, '5 × 4 × 3 = 60 cm³', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vdG, -205, 134, '3 layers of 20 unit cubes', { size: 20, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  // Arrow + right diagonal wedge
  T(vdG, -10, 0, '÷ 2 →', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('polygon', { points: '85,-36 245,-36 300,-70', fill: 'rgba(86,214,155,0.55)', stroke: '#FFFFFF', 'stroke-width': 3 }, vdG);
  E('polygon', { points: '85,-36 245,-36 245,66 85,66', fill: 'rgba(86,214,155,0.38)', stroke: '#FFFFFF', 'stroke-width': 3 }, vdG);
  E('polygon', { points: '245,-36 300,-70 300,32 245,66', fill: 'rgba(20,184,166,0.42)', stroke: '#FFFFFF', 'stroke-width': 3 }, vdG);
  T(vdG, 192, 102, 'Wedge = 30 cm³', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vdG, 192, 134, 'Half of 60 = ½ × 20 × 3', { size: 20, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(vdG, 0, 180, 'Volume = 3D space inside, in cubic units (cm³, m³)', { size: 23, weight: 800, anchor: 'middle', fill: '#E2F1FF' });

  /* 2. SHOWPIECE 6: Animated triangular prism extrusion (prism) */
  const exG = pavPanel(d.fg, 710, 440, 'ANY PRISM:  V = CROSS-SECTION × LENGTH', MTH.gold);
  // Front triangle: (-285, 85), (-115, 85), (-200, -35) [base=170 -> 6cm, h=120 -> 4cm]
  const extBack = E('polygon', { points: '-285,85 -115,85 -200,-35', fill: 'rgba(56,189,248,0.22)', stroke: '#93C5FD', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, exG);
  const extTopR = E('polygon', { points: '-115,85 -200,-35 -200,-35 -115,85', fill: 'rgba(56,189,248,0.34)', stroke: '#FFFFFF', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, exG);
  const extEdgeL = pavDash(exG, -285, 85, -285, 85, '#94A3B8', 2.5);
  // Glowing front cross-section face
  E('polygon', { points: '-285,85 -115,85 -200,-35', fill: 'rgba(129,140,248,0.68)', stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, exG);
  pavDash(exG, -200, -35, -200, 85, '#FFE45C', 3);
  pavRight(exG, -200, 85, 14, 1, -1, '#FFE45C');
  T(exG, -200, 118, 'b = 6 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(exG, -193, 48, 'h = 4', { size: 20, weight: 800, fill: '#FFE45C' });
  const lenLab = T(exG, -18, 76, 'L = 10 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Calculation box right
  E('rect', { x: 85, y: -120, width: 245, height: 220, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, exG);
  T(exG, 208, -80, 'Cross-section A:', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(exG, 208, -46, '½ × 6 × 4 = 12 cm²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(exG, 208, 4, 'Extrude L = 10 cm:', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(exG, 208, 40, 'V = 12 × 10', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(exG, 208, 78, '= 120 cm³', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(exG, 0, 178, 'Watch h (triangle height = 4) vs L (prism length = 10)!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 3. Capacity, litres & Siti's fish tank (litres) */
  const liG = pavPanel(d.fg, 710, 430, 'CAPACITY:  10 cm CUBE = 1000 cm³ = 1 LITRE', MTH.teal);
  // Left: Conversion pills
  pavBadge(liG, -175, -80, '1 cm³  =  1 ml', { size: 25, stroke: '#38BDF8', color: '#7DD3FC' });
  pavBadge(liG, -175, -8, '1000 cm³  =  1 litre', { size: 25, stroke: '#56D69B', color: '#56D69B' });
  pavBadge(liG, -175, 64, '1 m³  =  1000 litres', { size: 25, stroke: '#FFE45C', color: '#FFE45C' });
  // Right: Fish tank (50 x 30 x 40, water level 32 cm)
  E('rect', { x: 45, y: -110, width: 255, height: 185, rx: 8, fill: 'rgba(15,30,52,0.7)', stroke: '#94A3B8', 'stroke-width': 3.5 }, liG);
  // Water fill (32/40 = 80% height -> 148 px from bottom)
  E('rect', { x: 49, y: -73, width: 247, height: 144, rx: 4, fill: 'rgba(56,189,248,0.42)', stroke: '#38BDF8', 'stroke-width': 2.5 }, liG);
  T(liG, 172, -14, '50 × 30 × 32', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(liG, 172, 24, '= 48 000 cm³', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(liG, 172, 58, '= 48 litres!', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(liG, 172, -88, 'rim 40 cm (water 32 cm!)', { size: 19, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  T(liG, 0, 152, 'Use water DEPTH (32 cm), not the empty tank height (40 cm)!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. SHOWPIECE 7: Squared & cubed unit conversions (units) */
  const unG = pavPanel(d.fg, 710, 430, 'SQUARE IT FOR AREA · CUBE IT FOR VOLUME', MTH.violet);
  // Left: 1 m^2 = 100 x 100
  E('rect', { x: -315, y: -115, width: 290, height: 245, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#A78BFA', 'stroke-width': 3 }, unG);
  T(unG, -170, -78, 'AREA  (2D → 100²)', { size: 23, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('rect', { x: -230, y: -56, width: 120, height: 100, fill: 'rgba(167,139,250,0.32)', stroke: '#FFE45C', 'stroke-width': 3 }, unG);
  T(unG, -170, -2, '100 × 100', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(unG, -170, 82, '1 m² = 10 000 cm²', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(unG, -170, 112, '(NOT 100 cm²!)', { size: 21, weight: 800, anchor: 'middle', fill: '#F87171' });
  // Right: 1 m^3 = 100^3
  E('rect', { x: 25, y: -115, width: 290, height: 245, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, unG);
  T(unG, 170, -78, 'VOLUME  (3D → 100³)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  pavIsoCube(unG, 170, -4, 42, ['#FDE68A', '#818CF8', '#4F46E5', '#0F1E34']);
  T(unG, 170, 82, '1 m³ = 1 000 000 cm³', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(unG, 170, 112, '100 × 100 × 100', { size: 21, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  T(unG, 0, 178, '1 m = 100 cm  ⇒  EVERY dimension gets converted!', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 5. Mixed-unit trapezium trough (trough) */
  const trCard = mthCard(d.fg,
    '**MIXED UNITS — CONVERT FIRST!**\nTrough length **2 m → 200 cm**  (match cm before multiplying!)\nTrapezium end:  ½(40 + 60) × 30 = **1500 cm²**\nVolume:  1500 × 200 = **300 000 cm³**  ÷ 1000 = **300 litres**',
    { w: 700, size: 27, tab: 'MIXED UNITS', tabCol: '#DC2626', stroke: MTH.gold, boldFill: '#56D69B' });

  /* 6. Scaling stretch k / k^2 / k^3 (scale) */
  const scG = pavPanel(d.fg, 710, 420, 'STRETCH: SCALE EVERY LENGTH BY k', MTH.gold);
  pavIsoCube(scG, -240, 12, 34, ['#FDE68A', '#60A5FA', '#2563EB', '#0F1E34']);
  T(scG, -240, 106, 'Original (×1)', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(scG, -120, 10, '× 2 →', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // 2x2x2 cube scaled double
  const ss = 23, sdx = ss * 0.866, sdy = ss * 0.5;
  for (let z = 0; z < 2; z++) {
    pavIsoCube(scG, 10, 8 - z * ss, ss, ['#FDE68A', '#56D69B', '#16A34A', '#0F1E34']);
    pavIsoCube(scG, 10 - sdx, 8 + sdy - z * ss, ss, ['#FDE68A', '#56D69B', '#16A34A', '#0F1E34']);
    pavIsoCube(scG, 10 + sdx, 8 + sdy - z * ss, ss, ['#FDE68A', '#56D69B', '#16A34A', '#0F1E34']);
    pavIsoCube(scG, 10, 8 + 2 * sdy - z * ss, ss, ['#FDE68A', '#56D69B', '#16A34A', '#0F1E34']);
  }
  T(scG, 10, 106, 'Double (k = 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Factor badges right
  pavBadge(scG, 224, -56, 'Length × k  (×2)', { size: 21, stroke: '#38BDF8', color: '#7DD3FC' });
  pavBadge(scG, 224, 8, 'Area × k²  (×4)', { size: 21, stroke: '#FFE45C', color: '#FFE45C' });
  pavBadge(scG, 224, 72, 'Volume × k³  (×8)', { size: 21, stroke: '#56D69B', color: '#56D69B' });
  T(scG, 0, 166, 'Double a box: 4× the cardboard, 8× the volume!', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Shots */
  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('prism') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('litres') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '48 L' } } })
    .shot(at('units') - 0.05, { conf: 'indi', cast: { indi: { x: 245, y: 445, s: 1.06, mood: 'happy', num: '3' } } })
    .shot(at('trough') - 0.05, { set: 'room', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(vdG, at('voldef') + 0.06, end('voldef') + 0.2, 765, 375);
  d.pop(exG, at('prism') + 0.06, end('prism') + 0.2, 765, 375);
  d.pop(liG, at('litres') + 0.06, end('litres') + 0.2, 765, 375);
  d.pop(unG, at('units') + 0.06, end('units') + 0.2, 780, 375);
  d.pop(trCard, at('trough') + 0.06, end('trough') + 0.2, 765, 370);
  d.pop(scG, at('scale') + 0.06, end('scale') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    // Stack 3 cuboid layers during voldef
    if (t >= at('voldef') - 0.1 && t <= end('voldef') + 0.3) {
      layers.forEach((lg, k) => {
        const p = P(t, at('voldef') + 0.15 + k * 0.4, 0.45, ease);
        op(lg, clamp(p * 2));
        tr(lg, 0, lerp(-35, 0, p));
      });
    }
    // Showpiece 6: extrude triangular prism smoothly backwards
    if (t >= at('prism') - 0.1 && t <= end('prism') + 0.3) {
      const pE = P(t, mid('prism', 0.22), 1.6, ease);
      const ex = 130 * pE, ey = -65 * pE;
      attr(extBack, 'points', `${(-285 + ex).toFixed(1)},${(85 + ey).toFixed(1)} ${(-115 + ex).toFixed(1)},${(85 + ey).toFixed(1)} ${(-200 + ex).toFixed(1)},${(-35 + ey).toFixed(1)}`);
      attr(extTopR, 'points', `-115,85 -200,-35 ${(-200 + ex).toFixed(1)},${(-35 + ey).toFixed(1)} ${(-115 + ex).toFixed(1)},${(85 + ey).toFixed(1)}`);
      attr(extEdgeL, 'x2', -285 + ex); attr(extEdgeL, 'y2', 85 + ey);
      op(lenLab, clamp((pE - 0.4) * 2.5));
    }
  };
});
