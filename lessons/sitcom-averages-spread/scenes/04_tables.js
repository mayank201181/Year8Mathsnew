/* Scene 4: Averages from frequency tables.
   Showpiece: Live animated HDB flat fx column builder + running totals (cumulative frequency),
   plus sigma formula, mode/range warnings, and 30-pupil shoe-size split median (5.5). */
scene('tables', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cTraps = mthCard(d.fg, '**20 HDB flats surveyed (people per flat):**\n✗ Aisha: (1+2+3+4+5) ÷ 5 = 3  (ignored frequencies!)\n✗ Marcus: (3+6+5+4+2) ÷ 5 = 4  (mean flats per row!)\nA **frequency table** is shorthand for **20 numbers**.', { w: 710, size: 26, stroke: '#EF4444', tab: 'DON’T DO THIS!', tabCol: '#DC2626', boldFill: '#FFE45C' });

  /* Showpiece: Live fx & cumulative-frequency table builder (persists across fx, sigma, med) */
  const tbl = G(d.fg);
  E('rect', { x: -355, y: -235, width: 710, height: 470, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, tbl);
  T(tbl, 0, -190, 'HDB FREQUENCY TABLE  (20 FLATS)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Column headers: x | f | fx | running total
  const cols = [
    [-255, 'People, x', '#93C5FD'],
    [-105, 'Flats, f', '#CBD5E1'],
    [55, 'fx (x × f)', '#FFE45C'],
    [230, 'Running f', '#56D69B'],
  ];
  E('rect', { x: -335, y: -164, width: 670, height: 46, rx: 10, fill: '#1E3A5F' }, tbl);
  cols.forEach(([x, lbl, col]) => T(tbl, x, -133, lbl, { size: 22, weight: 800, anchor: 'middle', fill: col }));

  const data = [
    [1, 3, 3, '1–3  (3)'],
    [2, 6, 12, '4–9  (9)'],
    [3, 5, 15, '10–14  (14)'],
    [4, 4, 16, '15–18  (18)'],
    [5, 2, 10, '19–20  (20)'],
  ];
  const fxEls = [], cfEls = [];
  let row3Hi = null;
  data.forEach(([x, f, fx, cf], i) => {
    const y = -82 + i * 48;
    if (i === 2) row3Hi = E('rect', { x: -335, y: y - 30, width: 670, height: 42, rx: 8, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 2.5 }, tbl);
    E('line', { x1: -335, y1: y + 14, x2: 335, y2: y + 14, stroke: '#1E3A5F', 'stroke-width': 2 }, tbl);
    T(tbl, -255, y, String(x), { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(tbl, -105, y, String(f), { size: 27, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
    const fxe = T(tbl, 55, y, `${x}×${f} = ${fx}`, { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const cfe = T(tbl, 230, y, cf, { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
    fxEls.push(fxe);
    cfEls.push(cfe);
  });
  // Total row
  E('rect', { x: -335, y: 134, width: 670, height: 46, rx: 10, fill: '#172A45', stroke: MTH.sky, 'stroke-width': 2.5 }, tbl);
  T(tbl, -255, 166, 'Total', { size: 24, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(tbl, -105, 166, 'Σf = 20', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const totFx = T(tbl, 55, 166, 'Σfx = 56', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tblFoot = T(tbl, 0, 214, 'Mean = Σfx ÷ Σf = 56 ÷ 20 = 2.8 people/flat', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const eqSigma = mthEq(d.fg, 'mean  =  Σfx ÷ Σf', { w: 620, size: 48, sub: 'Σ (sigma) = add them up · divide by Σf, NOT rows!', stroke: MTH.gold, tab: 'FORMULA', tabCol: '#0284C7' });

  const cMod = mthCard(d.fg, '**Mode:** value with highest f = **2 people** (NOT 6!)\n**Range:** largest x − smallest x = **5 − 1 = 4** (use **x**, not f!)\nAnd **never skip a zero row** (e.g. 0 goals still counts in Σf)!', { w: 700, size: 27, stroke: MTH.rose, tab: 'CLASSIC TRAPS', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cShoe = mthCard(d.fg, '**30 pupils’ shoe sizes (running totals):**\nSize 3 → 2 · Size 4 → 8 · **Size 5 → 15** · **Size 6 → 24**\n15.5th splits between **5** (15th) and **6** (16th)\n**Median = 5.5**   ·   **Mode = size 6** (9 pupils)', { w: 700, size: 27, stroke: MTH.violet, tab: 'SPLIT MEDIAN', tabCol: '#6D28D9', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'annoyed' } } })
    .shot(at('fx') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'deadpan', screen: '2.8' } } })
    .shot(at('sigma') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('med') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 490, s: 0.94, mood: 'smug', screen: 'MED=3' } } })
    .shot(at('modran') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('shoe') - 0.05, { set: 'room', cast: { indi: { x: 215, y: 480, s: 0.94, mood: 'happy', num: '6' } } });

  d.pop(cTraps, at('traps') + 0.06, end('traps') + 0.2, 770, 365);
  d.pop(eqSigma, at('sigma') + 0.06, end('sigma') + 0.2, 765, 345);
  d.pop(cMod, at('modran') + 0.06, end('modran') + 0.2, 780, 375);
  d.pop(cShoe, at('shoe') + 0.06, end('shoe') + 0.2, 770, 365);

  return t => {
    d.upd(t);
    // Show table during 'fx' and again during 'med'
    const onFx = win(t, at('fx') - 0.04, end('fx') + 0.22, 0.2);
    const onMed = win(t, at('med') - 0.04, end('med') + 0.22, 0.2);
    const showTbl = Math.max(onFx, onMed);
    op(tbl, showTbl);
    if (showTbl > 0) {
      tr(tbl, 775, 380, 0.98);
      // Reveal fx column rows progressively during 'fx' (and keep visible during 'med')
      fxEls.forEach((el, i) => op(el, t >= at('med') ? 1 : P(t, mid('fx', 0.14 + i * 0.1), 0.25, linear)));
      op(totFx, t >= at('med') ? 1 : P(t, mid('fx', 0.66), 0.25, linear));
      // Reveal running totals only during 'med'
      cfEls.forEach((el, i) => op(el, t < at('med') ? 0 : P(t, mid('med', 0.22 + i * 0.1), 0.25, linear)));
      op(row3Hi, t < at('med') ? 0 : P(t, mid('med', 0.56), 0.25, linear));
      setText(tblFoot, t < at('med') ? 'Mean = Σfx ÷ Σf = 56 ÷ 20 = 2.8 people/flat' : '10.5th value (10th & 11th) → Row 3 → Median = 3');
      op(tblFoot, t < at('med') ? P(t, mid('fx', 0.72), 0.25, linear) : P(t, mid('med', 0.62), 0.25, linear));
    }
  };
});
