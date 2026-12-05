/* Scene 2: Parallelograms, trapezia & compound shapes.
   SHOWPIECE 2: Animated parallelogram cut-and-slide -> rectangle (A = b h).
   Slant frame squash warning (9x4 = 36 vs 9x5).
   SHOWPIECE 3: Two trapezia flip-and-snap -> parallelogram (A = 1/2(a+b)h).
   Trapezium worked examples (40 cm^2 & backwards h = 8 m).
   Compound rectilinear shapes + SHOWPIECE 4: L-shape inner edges push outwards (P stays 36 m).
   Missing sides (12x10 -> 7 & 6) + U-notch adding 2 inside walls (+6 -> 38 cm). */
scene('quads', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* 1. SHOWPIECE 2: Parallelogram cut-and-slide (parcut) */
  const pcG = pavPanel(d.fg, 710, 430, 'PARALLELOGRAM: CUT & SLIDE → RECTANGLE', MTH.gold);
  // Base runs x=-210..110 (w=320), slant offset +90, y=75..-85 (h=160)
  // Right trapezoid remains fixed: (-120,75) (110,75) (200,-85) (-120,-85)
  E('polygon', { points: '-120,75 110,75 200,-85 -120,-85', fill: 'rgba(99,102,241,0.38)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, pcG);
  // Left cut triangle slides from dx=0 to dx=+320: (-210,75) (-120,75) (-120,-85)
  const slideTri = G(pcG);
  E('polygon', { points: '-210,75 -120,75 -120,-85', fill: 'rgba(240,106,138,0.65)', stroke: '#FFE45C', 'stroke-width': 4, 'stroke-linejoin': 'round' }, slideTri);
  // Ghost destination outline on right: (110,75) (200,75) (200,-85)
  E('polygon', { points: '110,75 200,75 200,-85', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.8, 'stroke-dasharray': '7 6' }, pcG);
  pavDash(pcG, -120, -85, -120, 75, '#FFE45C', 3.5);
  pavRight(pcG, -120, 75, 16, 1, -1, '#FFE45C');
  pavParArrow(pcG, 0, -85, 0, '#56D69B', 1);
  pavParArrow(pcG, -20, 75, 0, '#56D69B', 1);
  T(pcG, -100, 0, 'h', { size: 28, weight: 800, fill: '#FFE45C' });
  T(pcG, 0, 114, 'base b', { size: 26, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(pcG, 0, 174, 'Same area as a b × h rectangle  ⇒  A = b h', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 2. Slant trap (slant) */
  const slG = pavPanel(d.fg, 710, 420, 'IGNORE THE SLOPING SIDE!', '#EF4444');
  // Main parallelogram 9 x 4 (slant 5)
  E('polygon', { points: '-240,65 80,65 160,-75 -160,-75', fill: 'rgba(99,102,241,0.34)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, slG);
  // Squashed ghost frame with same slant
  const squashPoly = E('polygon', { points: '-240,65 80,65 225,5 -95,5', fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, slG);
  pavDash(slG, -160, -75, -160, 65, '#56D69B', 3.5);
  pavRight(slG, -160, 65, 16, 1, -1, '#56D69B');
  T(slG, -80, 102, 'base = 9 cm', { size: 25, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(slG, -138, 0, 'h = 4 ✓', { size: 25, weight: 800, fill: '#56D69B' });
  T(slG, -225, -18, '5 cm ✗', { size: 24, weight: 800, anchor: 'middle', fill: '#F87171' });
  T(slG, 0, 152, 'A = 9 × 4 = 36 cm²   (NOT 9 × 5 = 45!)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(slG, 0, 186, 'Squash it flatter → area shrinks while 5 cm sides stay fixed!', { size: 21, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  /* 3. SHOWPIECE 3: Two trapezia -> parallelogram (trapcut) */
  const trG = pavPanel(d.fg, 710, 430, 'TRAPEZIUM: DOUBLE IT → PARALLELOGRAM', MTH.gold);
  // Trapezium 1: bottom b=7 (width 210: -260..-50), top a=3 (width 90: -210..-120), h=4 (y=65..-65)
  E('polygon', { points: '-260,65 -50,65 -120,-65 -210,-65', fill: 'rgba(99,102,241,0.52)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, trG);
  pavDash(trG, -210, -65, -210, 65, '#FFE45C', 3);
  pavRight(trG, -210, 65, 15, 1, -1, '#FFE45C');
  T(trG, -165, -82, 'a = 3', { size: 24, weight: 800, anchor: 'middle', fill: '#A5B4FC' });
  T(trG, -155, 98, 'b = 7', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(trG, -192, 10, 'h = 4', { size: 22, weight: 800, fill: '#FFE45C' });
  // Second flipped copy slides in smoothly from right to touch (-50,65) and (-120,-65)
  // Flipped vertices matching shared edge (-50,65)-(-120,-65):
  // bottom: (-50,65) to (40,65) [width a=3 -> 90]; top: (-120,-65) to (90,-65) [width b=7 -> 210]
  const trap2 = G(trG);
  E('polygon', { points: '-50,65 40,65 90,-65 -120,-65', fill: 'rgba(86,214,155,0.48)', stroke: '#56D69B', 'stroke-width': 4, 'stroke-linejoin': 'round' }, trap2);
  T(trap2, -5, 98, 'a = 3', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(trap2, -15, -82, 'b = 7', { size: 24, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  // Summary text right side + bottom
  T(trG, 215, -20, '2 copies:', { size: 23, weight: 800, anchor: 'middle', fill: '#A8D0EC' });
  T(trG, 215, 16, '(3+7) × 4 = 40', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trG, 215, 56, '1 copy = 20 cm²', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(trG, 0, 174, 'A = ½ (a + b) h   —   add parallel pair, halve, × h', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* 4. Trapezium worked examples (trapex) */
  const te1 = mthCard(d.fg, '**Find area:**  parallel sides **6 cm** & **10 cm**, height **5 cm**\nA = ½ × (6 + 10) × 5 = 8 × 5 = **40 cm²**  (average width 8 × 5)', { w: 690, size: 28, tab: 'TRAPEZIUM', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#56D69B' });
  const te2 = mthCard(d.fg, '**Working backwards:**  area **52 m²**, parallel sides **5 m** & **8 m**\n52 = ½ × (5 + 8) × h = **6.5h**  ⇒  h = 52 ÷ 6.5 = **8 m**  ✓', { w: 690, size: 28, tab: 'BACKWARDS', tabCol: '#B45309', stroke: MTH.amber, boldFill: '#FFE45C' });

  /* 5. Compound shape definitions (compdef) */
  const cdG = pavPanel(d.fg, 710, 400, 'COMPOUND & RECTILINEAR SHAPES', MTH.sky);
  // L, T, U mini silhouettes
  E('polygon', { points: '-270,-90 -210,-90 -210,-20 -140,-20 -140,35 -270,35', fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 3.5 }, cdG);
  E('polygon', { points: '-85,-90 65,-90 65,-42 15,-42 15,35 -35,35 -35,-42 -85,-42', fill: 'rgba(167,139,250,0.32)', stroke: '#A78BFA', 'stroke-width': 3.5 }, cdG);
  E('polygon', { points: '125,-90 175,-90 175,-15 225,-15 225,-90 275,-90 275,35 125,35', fill: 'rgba(86,214,155,0.32)', stroke: '#56D69B', 'stroke-width': 3.5 }, cdG);
  T(cdG, -205, 68, 'L-shape', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(cdG, -10, 68, 'T-shape', { size: 22, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(cdG, 200, 68, 'U-shape', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  pavBadge(cdG, -165, 132, 'Method 1: Split & add', { size: 25, stroke: '#56D69B', color: '#56D69B' });
  pavBadge(cdG, 165, 132, 'Method 2: Big − missing', { size: 25, stroke: '#FFE45C', color: '#FFE45C' });

  /* 6. SHOWPIECE 4: L-shape inner edges push out (lshape) */
  const lsG = pavPanel(d.fg, 710, 440, 'L-SHAPED ROOM: AREA DROPS, PERIMETER STAYS!', MTH.gold);
  // 10m x 8m scaled x26 -> 260 x 208. Top-left (-280, -105) to (-20, 103).
  // Cut-out 4m x 3m -> 104 x 78 at top-right: x=-124..-20, y=-105..-27
  E('rect', { x: -124, y: -105, width: 104, height: 78, fill: 'rgba(239,68,68,0.14)', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, lsG);
  E('polygon', { points: '-280,-105 -124,-105 -124,-27 -20,-27 -20,103 -280,103', fill: 'rgba(99,102,241,0.42)', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linejoin': 'round' }, lsG);
  pavDash(lsG, -280, -27, -124, -27, '#A8D0EC', 2.5);
  // Labels on L-shape
  T(lsG, -202, -116, '6 m', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(lsG, -150, 134, '10 m', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(lsG, -308, 6, '8 m', { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(lsG, 8, 46, '5 m', { size: 22, weight: 800, fill: '#E2F1FF' });
  T(lsG, -202, -58, '18 m²', { size: 21, weight: 800, anchor: 'middle', fill: '#C7D2FE' });
  T(lsG, -150, 48, '50 m²', { size: 23, weight: 800, anchor: 'middle', fill: '#C7D2FE' });
  // Animated glowing inner walls pushing outwards!
  const pushH = E('line', { x1: -124, y1: -27, x2: -20, y2: -27, stroke: '#56D69B', 'stroke-width': 7, 'stroke-linecap': 'round' }, lsG);
  const pushV = E('line', { x1: -124, y1: -105, x2: -124, y2: -27, stroke: '#FFE45C', 'stroke-width': 7, 'stroke-linecap': 'round' }, lsG);
  const lab4 = T(lsG, -72, -36, '4 m', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lab3 = T(lsG, -104, -60, '3 m', { size: 21, weight: 800, fill: '#FFE45C' });
  // Calculations panel on right
  E('rect', { x: 64, y: -115, width: 266, height: 220, rx: 16, fill: 'rgba(18,36,64,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, lsG);
  T(lsG, 197, -75, 'AREA (2 ways):', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lsG, 197, -38, '80 − 12 = 68 m²', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lsG, 197, -4, '18 + 50 = 68 m² ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lsG, 197, 46, 'PERIMETER:', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(lsG, 197, 84, '2 × (10+8) = 36 m', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lsG, 0, 180, 'Push inner walls out → exact full 10 m × 8 m boundary!', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 7. Missing sides + U-notch contrast (miss) */
  const msG = pavPanel(d.fg, 710, 430, 'MISSING SIDES  &  NOTCHES ADD PERIMETER', MTH.rose);
  // Left: 12x10 L-shape
  E('polygon', { points: '-305,-100 -215,-100 -215,-20 -95,-20 -95,55 -305,55', fill: 'rgba(56,189,248,0.28)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, msG);
  T(msG, -260, -110, '5', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(msG, -200, 82, '12 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(msG, -326, -15, '10', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(msG, -76, 26, '4', { size: 22, weight: 800, fill: '#E2F1FF' });
  T(msG, -152, -30, '12−5 = 7', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(msG, -202, -66, '10−4 = 6', { size: 20, weight: 800, fill: '#FFE45C' });
  T(msG, -200, 118, 'Hidden: 7 & 6 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(msG, -200, 150, 'Never count split line!', { size: 20, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });
  // Right: 10x6 U-shape with 4x3 notch
  E('polygon', { points: '45,-90 117,-90 117,-20 213,-20 213,-90 285,-90 285,55 45,55', fill: 'rgba(240,106,138,0.28)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, msG);
  // Highlight two extra 3 cm inside walls
  E('line', { x1: 117, y1: -90, x2: 117, y2: -20, stroke: '#FFE45C', 'stroke-width': 7 }, msG);
  E('line', { x1: 213, y1: -90, x2: 213, y2: -20, stroke: '#FFE45C', 'stroke-width': 7 }, msG);
  T(msG, 165, 82, '10 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(msG, 304, -12, '6', { size: 22, weight: 800, fill: '#E2F1FF' });
  T(msG, 165, -30, '4', { size: 21, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  T(msG, 100, -50, '3', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(msG, 232, -50, '3', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(msG, 165, 118, 'P = 32 + 2×3 = 38 cm!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(msG, 165, 150, 'Notch adds 2 inside walls (A = 48 cm²)', { size: 19, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  /* Shots */
  d.shot(0, { set: 'lab', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('slant') - 0.05, { conf: 'minus', cast: { minus: { x: 245, y: 445, s: 1.04, mood: 'shock', spark: 0.8 } } })
    .shot(at('trapcut') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('trapex') - 0.05, { set: 'room', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '40 CM2' } } })
    .shot(at('compdef') - 0.05, { set: 'room', cast: { mrs_tan: { x: 200, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('lshape') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('miss') - 0.05, { set: 'lab', cast: { minus: { x: 200, y: 480, s: 0.92, mood: 'happy' } } });

  d.pop(pcG, at('parcut') + 0.06, end('parcut') + 0.2, 765, 375);
  d.pop(slG, at('slant') + 0.06, end('slant') + 0.2, 780, 375);
  d.pop(trG, at('trapcut') + 0.06, end('trapcut') + 0.2, 765, 375);
  d.pop(te1, at('trapex') + 0.06, end('trapex') + 0.25, 765, 255);
  d.pop(te2, mid('trapex', 0.48), end('trapex') + 0.25, 765, 485);
  d.pop(cdG, at('compdef') + 0.06, end('compdef') + 0.2, 765, 375);
  d.pop(lsG, at('lshape') + 0.06, end('lshape') + 0.2, 765, 375);
  d.pop(msG, at('miss') + 0.06, end('miss') + 0.2, 765, 375);

  return t => {
    d.upd(t);
    // Showpiece 2: slide parallelogram triangle smoothly across
    if (t >= at('parcut') - 0.1 && t <= end('parcut') + 0.3) {
      const pSlide = P(t, mid('parcut', 0.38), 1.6, ease);
      tr(slideTri, pSlide * 320, 0);
    }
    // Slant frame gentle pulse
    if (t >= at('slant') - 0.1 && t <= end('slant') + 0.3) {
      op(squashPoly, P(t, mid('slant', 0.45), 0.5, linear));
    }
    // Showpiece 3: second trapezium slides snugly into place
    if (t >= at('trapcut') - 0.1 && t <= end('trapcut') + 0.3) {
      const pTrap = P(t, mid('trapcut', 0.28), 1.2, ease);
      tr(trap2, lerp(130, 0, pTrap), lerp(-30, 0, pTrap));
      op(trap2, clamp(pTrap * 2));
    }
    // Showpiece 4: L-shape inner walls push outwards smoothly
    if (t >= at('lshape') - 0.1 && t <= end('lshape') + 0.3) {
      const pPush = P(t, mid('lshape', 0.55), 1.5, ease);
      const yH = lerp(-27, -105, pPush);
      const xV = lerp(-124, -20, pPush);
      attr(pushH, 'y1', yH); attr(pushH, 'y2', yH);
      attr(pushV, 'x1', xV); attr(pushV, 'x2', xV);
      attr(lab4, 'y', yH - 12);
      attr(lab3, 'x', xV + 18);
    }
  };
});
