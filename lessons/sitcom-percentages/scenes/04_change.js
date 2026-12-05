/* Scene 4: Percentage change vs absolute change. Showpiece: Kaya toast ($4->$5, +$1 = +25%) vs
   Bicycle ($250->$251, +$1 = +0.4%) 100% comparison bars; formula "New minus Old, over Old";
   coding club & phone worked examples; 64<->80 asymmetry (+25% vs -20%); otter +300% headline;
   and stretch percentage points (2%->3% = +1 percentage point = +50% relative). */
scene('change', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  // Showpiece: Kaya toast vs Bicycle (+$1 same absolute, huge % difference)
  const toastG = G(d.fg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.amber, 'stroke-width': 4 }, toastG);
  T(toastG, 0, -145, 'SAME +$1 RISE  —  DRAWN AGAINST 100% ORIGINAL', { size: 25, weight: 800, anchor: 'middle', fill: MTH.gold });
  // 100% reference line at x = 100 (bar start -190, width 290)
  E('line', { x1: 100, y1: -112, x2: 100, y2: 102, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, toastG);
  T(toastG, 100, 128, '100% original', { size: 21, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  // Kaya toast
  T(toastG, -335, -62, 'Kaya toast', { size: 23, weight: 800, fill: '#FFFFFF' });
  T(toastG, -335, -34, '$4 → $5', { size: 21, weight: 700, fill: '#FFE45C' });
  E('rect', { x: -190, y: -84, width: 290, height: 48, rx: 8, fill: '#6366F1', stroke: '#FFFFFF', 'stroke-width': 2 }, toastG);
  T(toastG, -45, -52, '$4  =  100%', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const toastExt = E('rect', { x: 100, y: -84, width: 0, height: 48, rx: 8, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2 }, toastG);
  const toastLab = T(toastG, 184, -52, '+$1 = +25%', { size: 23, weight: 800, anchor: 'start', fill: '#56D69B' });
  // Bicycle
  T(toastG, -335, 38, 'Bicycle', { size: 23, weight: 800, fill: '#FFFFFF' });
  T(toastG, -335, 66, '$250 → $251', { size: 21, weight: 700, fill: '#93C5FD' });
  E('rect', { x: -190, y: 16, width: 290, height: 48, rx: 8, fill: '#6366F1', stroke: '#FFFFFF', 'stroke-width': 2 }, toastG);
  T(toastG, -45, 48, '$250  =  100%', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const bikeExt = E('rect', { x: 100, y: 16, width: 0, height: 48, rx: 2, fill: '#22C55E' }, toastG);
  const bikeLab = T(toastG, 114, 48, '+$1 = +0.4%', { size: 23, weight: 800, anchor: 'start', fill: '#FFE45C' });
  const absNote = T(toastG, 0, 170, 'Absolute change = +$1 (units)   ·   % change compares with ORIGINAL', { size: 21, weight: 700, anchor: 'middle', fill: '#E2F1FF' });

  const cRule = mthEq(d.fg, '% change  =  change ÷ original × 100', { w: 710, size: 36, sub: '“New minus Old, over Old”  —  NEVER divide by the new value!', stroke: '#56D69B', tab: 'GOLDEN FORMULA', tabCol: '#15803D' });

  const cWork = mthCard(d.fg, '**Coding club (40 → 52):**\nChange = 12  →  12/40 × 100  =  **+30% increase**\n**Phone ($750 → $630):**\nChange = $120  →  120/750 × 100  =  **−16% decrease**  (630/750 = 0.84)', { w: 720, size: 27, stroke: MTH.sky, tab: 'WORKED EXAMPLES', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cAsym = mthCard(d.fg, '**Shortcut:  new ÷ original  gives the multiplier!**\n64 → 80:   80 ÷ 64 = **1.25**  ⇒  **+25%**\n80 → 64:   64 ÷ 80 = **0.80**  ⇒  **−20%**\nUp & back down are DIFFERENT % — starting values differ!', { w: 710, size: 27, stroke: MTH.amber, tab: 'ASYMMETRY', tabCol: '#B45309', boldFill: '#56D69B' });

  const cNews = mthCard(d.fg, '**Headline:**  “Otter sightings up **300%**!”\nLast year: 5   →   100% + 300% = **400%** (**× 4**) = **20** (+15 only!)\nWatch out: “up **200%**” means **300%** (**triple**, NOT double!)', { w: 710, size: 27, stroke: '#EF4444', tab: 'SNEAKY HEADLINES', tabCol: '#DC2626', boldFill: '#FFE45C' });

  const cPts = mthCard(d.fg, '**Interest rate rises 2% → 3%:**\n• Difference = **+1 percentage point** (gap between two %)\n• Relative change = 1/2 × 100 = **+50% increase**!', { w: 700, size: 29, stroke: MTH.violet, tab: 'STRETCH · % POINTS', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.93, mood: 'happy' } } })
    .shot(at('rel') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.93, mood: 'happy', ruler: 1 } } })
    .shot(at('rule') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } })
    .shot(at('work') - 0.05, { set: 'lab', cast: { nadia: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('asym') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '0.80' } } })
    .shot(at('news') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'shock', spark: 1 } } })
    .shot(at('pts') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.95, mood: 'happy', ruler: 1 } } });

  d.pop(toastG, at('toast') + 0.06, end('rel') + 0.2, 760, 385);
  d.pop(cRule, at('rule') + 0.08, end('rule') + 0.2, 760, 360);
  d.pop(cWork, at('work') + 0.08, end('work') + 0.2, 760, 380);
  d.pop(cAsym, at('asym') + 0.08, end('asym') + 0.2, 760, 380);
  d.pop(cNews, at('news') + 0.08, end('news') + 0.2, 780, 380);
  d.pop(cPts, at('pts') + 0.08, end('pts') + 0.25, 760, 370);

  return t => {
    d.upd(t);
    const ep = P(t, mid('toast', 0.45), 0.7, ease);
    attr(toastExt, 'width', 74 * ep);
    attr(bikeExt, 'width', 4 * ep);
    op(toastLab, P(t, at('rel') + 0.15, 0.35, linear));
    op(bikeLab, P(t, mid('rel', 0.45), 0.35, linear));
    op(absNote, P(t, at('rel') + 0.05, 0.35, linear));
  };
});
