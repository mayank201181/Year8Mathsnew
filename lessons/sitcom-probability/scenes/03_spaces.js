/* Scene 3: Sample spaces & combined events. Hawker meal-deal product rule (4 × 3 × 2 = 24), two coins (HH/HT/TH/TT = 4),
   arrangements & locker codes, 2 × 6 coin-and-dice grid, Showpiece animated 6 × 6 two-dice sample space grid
   (corner 2, diagonal 7s, 8s, ≥10, and 5 × 5 no-six complement for 11/36), plus Spinner A × B product grid (8/12 = 2/3). */
scene('spaces', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('cal'); d.who('indi'); d.who('minus');

  const cHawker = mthCard(d.fg, '**Hawker Meal Deal:**  4 mains × 3 drinks × 2 desserts = **24 deals**\n**Product rule:** m ways then n ways → **m × n** ways!', { w: 710, size: 29, tab: 'PRODUCT RULE', tabCol: '#D97706', stroke: MTH.amber, boldFill: '#FFE45C' });

  /* Two coins 2×2 sample space */
  const cCoins = G(d.fg);
  E('rect', { x: -340, y: -195, width: 680, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, cCoins);
  T(cCoins, 0, -150, 'TWO COINS — ORDER MATTERS!  (4 OUTCOMES, NOT 3)', { size: 24, weight: 800, anchor: 'middle', fill: MTH.sky });
  const cCells = [['HH', '#1E3A5F', '#93C5FD'], ['HT', '#14532D', '#56D69B'], ['TH', '#14532D', '#56D69B'], ['TT', '#1E3A5F', '#93C5FD']];
  cCells.forEach(([txt, bg, fg], i) => {
    const cx = -210 + i * 140;
    E('rect', { x: cx - 56, y: -96, width: 112, height: 112, rx: 16, fill: bg, stroke: fg, 'stroke-width': 3.5 }, cCoins);
    T(cCoins, cx, -26, txt, { size: 42, weight: 800, anchor: 'middle', fill: fg });
  });
  T(cCoins, 0, 68, 'HT ≠ TH  —  two different equally likely outcomes!', { size: 26, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cCoins, 0, 122, 'P(one head, one tail)  =  2/4  =  1/2', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cCodes = mthCard(d.fg, '**Line up Aisha, Ben, Chen:**  3 × 2 × 1 = **6 orders**\n**Locker code (2 letters A–E + 1 digit 0–9):**\nRepeats allowed: 5 × 5 × 10 = **250**  ·  Different: 5 × 4 × 10 = **200**', { w: 710, size: 28, tab: 'COUNTING', tabCol: '#0284C7', stroke: MTH.sky, boldFill: '#FFE45C' });

  /* Showpiece 1: 6 × 6 Two-Dice Sample Space Grid (reused across grid1, dice7, dice8, atleast!) */
  const grid6G = G(d.fg);
  E('rect', { x: -395, y: -250, width: 790, height: 500, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, grid6G);
  const gTitle = T(grid6G, 0, -210, 'TWO FAIR DICE — 6 × 6 = 36 EQUALLY LIKELY CELLS', { size: 24, weight: 800, anchor: 'middle', fill: MTH.gold, ls: 1 });
  T(grid6G, -155, -172, 'Blue dice', { size: 21, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(grid6G, -356, 36, 'Red', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const cellSz = 54, gx0 = -316, gy0 = -132;
  for (let i = 1; i <= 6; i++) {
    T(grid6G, gx0 + (i - 0.5) * cellSz, gy0 - 10, String(i), { size: 21, weight: 800, anchor: 'middle', fill: '#93C5FD' });
    T(grid6G, gx0 - 18, gy0 + (i - 0.5) * cellSz + 8, String(i), { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  }
  const cells = [];
  for (let r = 1; r <= 6; r++) {
    for (let c = 1; c <= 6; c++) {
      const rx = gx0 + (c - 1) * cellSz, ry = gy0 + (r - 1) * cellSz;
      const rect = E('rect', { x: rx + 2, y: ry + 2, width: cellSz - 4, height: cellSz - 4, rx: 7, fill: '#162840', stroke: '#334155', 'stroke-width': 2 }, grid6G);
      const txt = T(grid6G, rx + cellSz / 2, ry + cellSz / 2 + 8, String(r + c), { size: 23, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
      cells.push({ r, c, sum: r + c, rect, txt });
    }
  }
  // Right-side info panel inside grid6G (x from +34 to +375 — clean room!)
  const legG = G(grid6G); tr(legG, 205, 10);
  const leg1 = T(legG, 0, -110, '', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const leg2 = T(legG, 0, -60, '', { size: 24, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB });
  const leg3 = T(legG, 0, 12, '', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const leg4 = T(legG, 0, 62, '', { size: 24, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });
  const leg5 = T(legG, 0, 134, '', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Showpiece 2: Spinner A (1–3) × Spinner B (1–4) Product Grid (spinmul) */
  const mulG = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.violet, 'stroke-width': 4 }, mulG);
  T(mulG, 0, -172, 'MULTIPLY TWO SPINNERS — 3 × 4 = 12 CELLS', { size: 25, weight: 800, anchor: 'middle', fill: MTH.violet, ls: 1 });
  T(mulG, -125, -138, 'Spinner B  (1, 2, 3, 4)', { size: 21, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(mulG, -328, 16, 'A', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mx0 = -285, my0 = -84, msz = 76;
  for (let b = 1; b <= 4; b++) T(mulG, mx0 + (b - 0.5) * msz, my0 - 10, String(b), { size: 23, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  for (let a = 1; a <= 3; a++) {
    T(mulG, mx0 - 20, my0 + (a - 0.5) * msz + 9, String(a), { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    for (let b = 1; b <= 4; b++) {
      const prod = a * b, even = prod % 2 === 0;
      const rx = mx0 + (b - 1) * msz, ry = my0 + (a - 1) * msz;
      E('rect', { x: rx + 3, y: ry + 3, width: msz - 6, height: msz - 6, rx: 10, fill: even ? 'rgba(34,197,94,0.28)' : 'rgba(245,183,49,0.22)', stroke: even ? '#22C55E' : '#F5B731', 'stroke-width': 3 }, mulG);
      T(mulG, rx + msz / 2, ry + msz / 2 + 10, String(prod), { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    }
  }
  T(mulG, 195, -56, 'Even: 8 cells', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mulG, 195, -4, 'P(even) = 8/12', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mulG, 195, 44, '= 2/3', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mulG, 195, 108, 'Odd: 2 × 2 = 4 cells', { size: 23, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(mulG, 195, 144, '1 − 4/12 = 8/12 ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#A8D0EC', font: FB });

  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('coins') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('codes') - 0.05, { set: 'room', cast: { cal: { x: 205, y: 490, s: 0.95, mood: 'deadpan', screen: '250' } } })
    .shot(at('grid1') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 175, y: 515, s: 0.84, mood: 'happy', ruler: 1 } } })
    .shot(at('dice7') - 0.05, { set: 'lab', cast: { nadia: { x: 175, y: 515, s: 0.84, mood: 'happy' } } })
    .shot(at('dice8') - 0.05, { set: 'lab', cast: { cal: { x: 175, y: 515, s: 0.84, mood: 'smug', screen: '5/36' } } })
    .shot(at('spinmul') - 0.05, { set: 'lab', cast: { indi: { x: 180, y: 505, s: 0.84, mood: 'happy', num: '12' } } })
    .shot(at('atleast') - 0.05, { set: 'lab', cast: { minus: { x: 175, y: 510, s: 0.80, mood: 'smug', spark: 0.9 } } });

  d.pop(cHawker, at('hawker') + 0.08, end('hawker') + 0.2, 760, 355);
  d.pop(cCoins, at('coins') + 0.06, end('coins') + 0.2, 760, 375);
  d.pop(cCodes, at('codes') + 0.08, end('codes') + 0.2, 760, 360);
  d.pop(grid6G, at('grid1') + 0.05, end('dice8') + 0.2, 755, 390);
  d.pop(mulG, at('spinmul') + 0.06, end('spinmul') + 0.2, 755, 385);

  return t => {
    d.upd(t);
    // Also show grid6G during atleast!
    if (t >= at('atleast') - 0.05) {
      mthPop(grid6G, t, at('atleast'), 755, 390);
    }
    const mode = t >= at('atleast') - 0.05 ? 'six'
      : t >= at('dice8') - 0.05 ? 'eight'
      : t >= at('dice7') - 0.05 ? 'seven' : 'intro';

    cells.forEach(({ r, c, sum, rect, txt }) => {
      let fill = '#162840', strk = '#334155', tc = '#E2F1FF';
      if (mode === 'seven') {
        if (sum === 2) { fill = '#7F1D1D'; strk = '#F87171'; tc = '#FCA5A5'; }
        else if (sum === 7 && t >= mid('dice7', 0.35)) { fill = '#854D0E'; strk = '#FACC15'; tc = '#FEF08A'; }
      } else if (mode === 'eight') {
        if (sum === 8) { fill = '#1E3A8A'; strk = '#60A5FA'; tc = '#DBEAFE'; }
        else if (sum >= 10 && t >= mid('dice8', 0.45)) { fill = '#14532D'; strk = '#4ADE80'; tc = '#DCFCE7'; }
      } else if (mode === 'six') {
        if (r === 6 || c === 6) { fill = r === 6 && c === 6 ? '#B91C1C' : '#854D0E'; strk = '#FFE45C'; tc = '#FFFFFF'; }
        else { fill = '#1E293B'; strk = '#475569'; tc = '#94A3B8'; }
      }
      attr(rect, 'fill', fill); attr(rect, 'stroke', strk); attr(txt, 'fill', tc);
    });

    if (mode === 'intro') {
      setText(gTitle, 'TWO FAIR DICE — 6 × 6 = 36 EQUALLY LIKELY CELLS');
      setText(leg1, 'Coin + Dice'); setText(leg2, '2 × 6 = 12 cells');
      setText(leg3, 'Two Dice'); setText(leg4, '6 × 6 = 36 pairs');
      setText(leg5, 'Each cell = 1/36');
    } else if (mode === 'seven') {
      setText(gTitle, 'TOTALS ARE NOT EQUALLY LIKELY!');
      setText(leg1, 'Total 2: 1 cell'); setText(leg2, '(1, 1) → 1/36');
      setText(leg3, 'Total 7: 6 cells'); setText(leg4, 'Whole diagonal!');
      setText(leg5, 'P(7) = 6/36 = 1/6');
    } else if (mode === 'eight') {
      setText(gTitle, 'READING EVENTS FROM THE 6 × 6 GRID');
      setText(leg1, 'Total 8: 5 cells'); setText(leg2, 'P(8) = 5/36');
      setText(leg3, 'Total ≥ 10: 6 cells'); setText(leg4, 'Bottom-right corner');
      setText(leg5, 'P(≥ 10) = 6/36 = 1/6');
    } else {
      setText(gTitle, '“AT LEAST ONE SIX” — COMPLEMENT SHORTCUT');
      setText(leg1, 'Row + Col − (6,6)'); setText(leg2, '6 + 6 − 1 = 11 cells');
      setText(leg3, 'No six: 5 × 5 = 25'); setText(leg4, '1 − 25/36');
      setText(leg5, 'P(≥ 1 six) = 11/36');
    }
  };
});
