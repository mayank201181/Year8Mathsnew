/* Scene 2: Choosing an average & outliers.
   Showpiece: Bubble-tea bar chart tug-of-war (Owner $12,200 pulls Mean to $4,000 while Median stays at $2,600),
   plus real-vs-mistake outliers, Jun's spelling shift (+1.8 vs +0.5), average selector, and range consistency. */
scene('outliers', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  /* Showpiece: Bubble-tea pay bar chart (6 workers + Owner $12,200) */
  const chart = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, chart);
  T(chart, 0, -184, 'OUTLIER TUG-OF-WAR · MONTHLY PAY', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const axL = -245, axR = 230, axB = 148, axT = -132; // height 280 px = $12,800
  const yOf = val => axB - (val / 12800) * (axB - axT);
  E('line', { x1: axL, y1: axT, x2: axL, y2: axB, stroke: '#94A3B8', 'stroke-width': 3 }, chart);
  E('line', { x1: axL, y1: axB, x2: axR + 20, y2: axB, stroke: '#94A3B8', 'stroke-width': 3 }, chart);
  [[0, '$0'], [4000, '$4k'], [8000, '$8k'], [12000, '$12k']].forEach(([v, lbl]) => {
    const yy = yOf(v);
    E('line', { x1: axL - 7, y1: yy, x2: axL, y2: yy, stroke: '#94A3B8', 'stroke-width': 2.5 }, chart);
    T(chart, axL - 14, yy + 7, lbl, { size: 20, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });
  const pays = [2400, 2500, 2500, 2600, 2800, 3000, 12200];
  const labels = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'Owner'];
  let ownerBar = null;
  pays.forEach((p, i) => {
    const x = axL + 18 + i * 64, w = 44, top = yOf(p), h = axB - top;
    const isO = i === 6;
    const r = E('rect', { x, y: top, width: w, height: h, rx: 6, fill: isO ? '#F59E0B' : '#60A5FA', stroke: isO ? '#FEF08A' : '#1E3A8A', 'stroke-width': 2.5 }, chart);
    if (isO) ownerBar = r;
    T(chart, x + w / 2, axB + 28, labels[i], { size: isO ? 19 : 21, weight: 800, anchor: 'middle', fill: isO ? '#FFE45C' : '#CBD5E1', font: FB });
  });
  // Green median line stays calmly at $2,600
  const medY = yOf(2600);
  const medG = G(chart);
  E('line', { x1: axL, y1: medY, x2: axR + 14, y2: medY, stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, medG);
  T(medG, axR + 18, medY + 18, 'Median', { size: 20, weight: 800, fill: '#56D69B' });
  T(medG, axR + 18, medY + 42, '$2,600', { size: 21, weight: 800, fill: '#56D69B' });
  // Red mean line starts at workers' mean ($2,633) and gets tugged up to $4,000!
  const meanG = G(chart);
  const meanLine = E('line', { x1: axL, y1: yOf(4000), x2: axR + 14, y2: yOf(4000), stroke: '#F87171', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, meanG);
  const meanT1 = T(meanG, axR + 18, yOf(4000) - 24, 'Mean', { size: 20, weight: 800, fill: '#F87171' });
  const meanT2 = T(meanG, axR + 18, yOf(4000) - 1, '$4,000!', { size: 21, weight: 800, fill: '#F87171' });
  T(chart, 0, 206, 'Owner’s outlier pulls Mean above ALL 6 workers!', { size: 23, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  const cWhat = mthCard(d.fg, '**Outlier:** a value far from the rest.\n• **Genuine:** pro athlete in a school race → keep, use **median**.\n• **Mistake:** 1,500 cm typed for 150 cm → correct or remove.\nAlways **investigate why** before deleting!', { w: 700, size: 27, stroke: MTH.amber, tab: 'INVESTIGATE FIRST', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Jun's spelling test comparison card
  const junG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, junG);
  T(junG, 0, -158, 'JUN’S SPELLING SCORES (OUT OF 20)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(junG, 0, -112, '**3** (ill),  14,  15,  15,  16,  17,  18', { size: 30, weight: 800, anchor: 'middle', fill: '#E2F1FF', boldFill: '#F87171' });
  // Left box: with 3
  E('rect', { x: -315, y: -68, width: 295, height: 175, rx: 16, fill: '#172A45', stroke: '#F87171', 'stroke-width': 3 }, junG);
  T(junG, -168, -28, 'WITH JUN (7 pupils)', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(junG, -168, 22, 'Mean = **14**', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F87171' });
  T(junG, -168, 72, 'Median = **15**', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  // Right box: without 3
  const junR = G(junG);
  E('rect', { x: 20, y: -68, width: 295, height: 175, rx: 16, fill: '#172A45', stroke: '#56D69B', 'stroke-width': 3 }, junR);
  T(junR, 168, -28, 'WITHOUT JUN (6)', { size: 22, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(junR, 168, 22, 'Mean ≈ **15.8**', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F87171' });
  T(junR, 168, 72, 'Median = **15.5**', { size: 30, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  const junFoot = T(junG, 0, 162, 'Mean jumped **+1.8**   ·   Median nudged only **+0.5**!', { size: 26, weight: 800, anchor: 'middle', fill: '#E2F1FF', boldFill: '#FFE45C' });

  const cPick = mthCard(d.fg, '**Mean:** no outliers (uses every value).\n**Median:** outliers or **skewed** data (salaries, HDB prices).\n**Mode:** **categorical** data or most popular (shoe sizes — size 5.37 doesn’t exist!).', { w: 710, size: 27, stroke: '#56D69B', tab: 'WHICH AVERAGE?', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cRange = mthCard(d.fg, '**Range = Consistency**\n• **Small range** → values close together (**consistent**)\n• **Large range** → values vary widely (**variable**)\nOne outlier stretches the range too!', { w: 680, size: 28, stroke: MTH.rose, tab: 'SPREAD CHECK', tabCol: '#BE123C', boldFill: '#FFE45C' });

  /* shots */
  d.shot(0, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'neutral' } } })
    .shot(at('what') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'neutral', ruler: 1 } } })
    .shot(at('jun') - 0.05, { set: 'lab', cast: { nadia: { x: 205, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('pick') - 0.05, { set: 'room', cast: { cal: { x: 210, y: 490, s: 0.95, mood: 'deadpan', screen: 'MODE' } } })
    .shot(at('range') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'smug', spark: 0.8 } } });

  d.pop(chart, at('bar') + 0.06, end('bar') + 0.25, 775, 380);
  d.pop(cWhat, at('what') + 0.06, end('what') + 0.2, 765, 365);
  d.pop(junG, at('jun') + 0.06, end('jun') + 0.25, 770, 380);
  d.pop(cPick, at('pick') + 0.06, end('pick') + 0.2, 770, 365);
  d.pop(cRange, at('range') + 0.06, end('range') + 0.2, 780, 375);

  return t => {
    d.upd(t);
    // Animate Owner bar growing and tugging the red Mean line from $2,633 up to $4,000
    const pGrow = P(t, mid('bar', 0.12), 1.6, ease);
    const curPay = lerp(2800, 12200, pGrow);
    const top = yOf(curPay);
    attr(ownerBar, 'y', top);
    attr(ownerBar, 'height', axB - top);
    const curMeanY = lerp(yOf(2633), yOf(4000), pGrow);
    attr(meanLine, 'y1', curMeanY);
    attr(meanLine, 'y2', curMeanY);
    attr(meanT1, 'y', curMeanY - 24);
    attr(meanT2, 'y', curMeanY - 1);
    op(medG, P(t, mid('bar', 0.55), 0.4, linear));

    op(junR, P(t, mid('jun', 0.45), 0.35, linear));
    op(junFoot, P(t, mid('jun', 0.65), 0.35, linear));
  };
});
