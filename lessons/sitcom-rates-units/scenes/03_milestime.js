/* Scene 3: Miles, km & time calculations. Non-decimal rebels -> Double number line (5 miles ≈ 8 km) +
   Fibonacci friends -> Miles/km worked examples -> 24-hour clock -> Overnight bus midnight jump line
   (22:45 -> 07:20) -> Clock subtraction trap -> Decimal hours -> Singapore to London time-zone flight. */
scene('milestime', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  const cBridge = mthCard(d.fg,
    '**Two non-decimal systems:**\n• **Imperial units** (UK & US): miles, inches, pounds, pints\n• **Clocks:** base 60 (60 s = 1 min, 60 min = 1 h)',
    { w: 720, size: 29, stroke: MTH.amber, tab: 'BEYOND TENS', tabCol: '#B45309', boldFill: '#FFE45C' });

  /* Showpiece 1: Double Number Line (5 miles ≈ 8 km) */
  const dnlG = G(d.fg);
  E('rect', { x: -360, y: -210, width: 720, height: 420, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, dnlG);
  T(dnlG, 0, -162, 'DOUBLE NUMBER LINE:  5 miles  ≈  8 km', { size: 27, weight: 800, anchor: 'middle', fill: MTH.gold });
  // Highlight band for 0..5 miles <-> 0..8 km
  const band = E('rect', { x: -290, y: -76, width: 102, height: 120, rx: 8, fill: 'rgba(250,204,21,0.22)', stroke: '#FACC15', 'stroke-width': 2 }, dnlG);
  // Top line (miles) and bottom line (km)
  E('line', { x1: -290, y1: -66, x2: 220, y2: -66, stroke: '#E2F1FF', 'stroke-width': 3.5 }, dnlG);
  E('line', { x1: -290, y1: 34, x2: 220, y2: 34, stroke: '#56D69B', 'stroke-width': 3.5 }, dnlG);
  T(dnlG, 240, -58, 'miles', { size: 24, weight: 800, fill: '#E2F1FF' });
  T(dnlG, 240, 42, 'km', { size: 24, weight: 800, fill: '#56D69B' });
  const mMarks = [0, 5, 10, 15, 20, 25];
  const kMarks = [0, 8, 16, 24, 32, 40];
  mMarks.forEach((m, i) => {
    const x = -290 + i * 102;
    E('line', { x1: x, y1: -60, x2: x, y2: 28, stroke: '#64748B', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, dnlG);
    E('line', { x1: x, y1: -76, x2: x, y2: -56, stroke: '#E2F1FF', 'stroke-width': 3 }, dnlG);
    E('line', { x1: x, y1: 24, x2: x, y2: 44, stroke: '#56D69B', 'stroke-width': 3 }, dnlG);
    T(dnlG, x, -90, String(m), { size: 24, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
    T(dnlG, x, 74, String(kMarks[i]), { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  });
  // Orange mark at 1 mile ≈ 1.6 km
  const x1m = -290 + 102 * 0.2;
  E('line', { x1: x1m, y1: -74, x2: x1m, y2: -58, stroke: '#FB923C', 'stroke-width': 3.5 }, dnlG);
  E('line', { x1: x1m, y1: 26, x2: x1m, y2: 42, stroke: '#FB923C', 'stroke-width': 3.5 }, dnlG);
  T(dnlG, 0, 126, '1 mile ≈ 1.6 km   ·   km number is ALWAYS bigger!', { size: 24, weight: 800, anchor: 'middle', fill: '#FB923C' });
  const fibLine = T(dnlG, 0, 168, 'Fibonacci friends:  5 → 8,   8 → 13,   13 → 21', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cMwork = mthCard(d.fg,
    '**Miles → km (× 1.6):**  30 miles = **48 km**  ·  70 mph = **112 km/h**\n**Km → miles (÷ 1.6):**  350 km ≈ **220 miles** (Singapore–KL)\nOther facts usually given: 1 in ≈ 2.5 cm · 1 UK gal ≈ 4.5 l',
    { w: 730, size: 27, stroke: MTH.sky, tab: 'MILES WORKED', tabCol: '#0284C7', boldFill: '#56D69B' });

  const cClock = mthCard(d.fg,
    '**24-hour clock (00 to 23 · four digits · no a.m./p.m.):**\n• Midnight → **00:00**   ·   12:05 a.m. → **00:05**\n• Noon → **12:00**   ·   From 1 p.m., **add 12**: 3:15 p.m. → **15:15**',
    { w: 730, size: 28, stroke: MTH.violet, tab: '24-HOUR CLOCK', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  /* Showpiece 2: Midnight-Crossing Time Jump Line (22:45 -> 07:20) */
  const busG = G(d.fg);
  E('rect', { x: -365, y: -200, width: 730, height: 400, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, busG);
  T(busG, 0, -152, 'OVERNIGHT BUS: COUNT ON IN FRIENDLY JUMPS', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -315, y1: 30, x2: 315, y2: 30, stroke: '#E2F1FF', 'stroke-width': 4 }, busG);
  const pts = [
    [-290, '22:45', ''],
    [-175, '23:00', ''],
    [-50, '00:00', 'midnight'],
    [175, '07:00', ''],
    [290, '07:20', ''],
  ];
  pts.forEach(([x, tm, sub]) => {
    E('circle', { cx: x, cy: 30, r: 7, fill: sub ? '#FFE45C' : '#56D69B', stroke: '#0F1E34', 'stroke-width': 2.5 }, busG);
    T(busG, x, 68, tm, { size: 23, weight: 800, anchor: 'middle', fill: sub ? '#FFE45C' : '#FFFFFF' });
    if (sub) T(busG, x, 94, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  });
  const jumps = [
    [-290, -175, -52, '+15 min', '#38BDF8'],
    [-175, -50, -68, '+1 h', '#A78BFA'],
    [-50, 175, -108, '+7 h', '#FFE45C'],
    [175, 290, -52, '+20 min', '#56D69B'],
  ].map(([x1, x2, py, lab, col]) => {
    const jg = G(busG);
    const xm = (x1 + x2) / 2;
    E('path', { d: `M${x1},22 Q${xm},${py} ${x2},22`, fill: 'none', stroke: col, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, jg);
    T(jg, xm, py * 0.52 - 14, lab, { size: 23, weight: 800, anchor: 'middle', fill: col });
    return jg;
  });
  const busTot = T(busG, 0, 152, 'Total:  15 min + 1 h + 7 h + 20 min  =  8 h 35 min', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cSub = mthCard(d.fg,
    '✗  14:10 − 13:45 = 65 min  (borrows 100, not 60!)\n✓  Count on: 13:45 → 14:00 (+15) → 14:10 (+10) = **25 min**\n✓  14:35 → 16:20:  25 min + 1 h + 20 min = **1 h 45 min**',
    { w: 710, size: 27, stroke: MTH.rose, tab: 'CLOCK TRAP', tabCol: '#C62828', boldFill: '#56D69B' });

  const cDec = mthCard(d.fg,
    '**Minutes → hours (÷ 60):**  48 ÷ 60 = 0.8  ⇒  **3 h 48 min = 3.8 h**\n**Decimal → minutes (× 60):**  0.4 × 60 = 24  ⇒  **2.4 h = 2 h 24 min**\n**TRAP:**  **1.25 h = 1 h 15 min**,  NOT 1 h 25 min!',
    { w: 730, size: 27, stroke: MTH.amber, tab: 'DECIMAL HOURS', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cFlight = mthCard(d.fg,
    '**Singapore → London flight:**\nLeaves **23:35**  +  **13 h 50 min**  →  **13:25 Singapore** (next day)\nLondon is **7 h behind:**  13:25 − 7 h  =  **06:25 London time**',
    { w: 730, size: 28, stroke: MTH.sky, tab: 'TIME ZONES', tabCol: '#0284C7', boldFill: '#56D69B' });

  /* shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('miles') - 0.05, { set: 'lab', cast: { nadia: { x: 200, y: 500, s: 0.92, mood: 'happy' } } })
    .shot(at('mwork') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '× 1.6' } } })
    .shot(at('clock24') - 0.05, { set: 'room', cast: { nadia: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bus') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 195, y: 495, s: 0.92, mood: 'happy', ruler: 1 } } })
    .shot(at('subtrap') - 0.05, { conf: 'minus', cast: { minus: { x: 240, y: 445, s: 0.98, mood: 'annoyed', spark: 0.8 } } })
    .shot(at('dechour') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'neutral', ruler: 1 } } })
    .shot(at('flight') - 0.05, { set: 'lab', cast: { cal: { x: 205, y: 485, s: 0.94, mood: 'deadpan', screen: '06:25' } } });

  d.pop(cBridge, at('bridge') + 0.08, end('bridge') + 0.2, 765, 355);
  d.pop(dnlG, at('miles') + 0.06, end('miles') + 0.2, 770, 385);
  d.pop(cMwork, at('mwork') + 0.08, end('mwork') + 0.2, 765, 360);
  d.pop(cClock, at('clock24') + 0.08, end('clock24') + 0.2, 765, 360);
  d.pop(busG, at('bus') + 0.06, end('bus') + 0.2, 770, 385);
  d.pop(cSub, at('subtrap') + 0.08, end('subtrap') + 0.2, 785, 375);
  d.pop(cDec, at('dechour') + 0.08, end('dechour') + 0.2, 765, 360);
  d.pop(cFlight, at('flight') + 0.08, end('flight') + 0.2, 765, 365);

  return t => {
    d.upd(t);
    op(band, 0.7 + 0.3 * wave(t, 1.4));
    op(fibLine, P(t, mid('miles', 0.62), 0.3, linear));
    jumps.forEach((jg, i) => op(jg, P(t, mid('bus', 0.14 + i * 0.17), 0.28, linear)));
    op(busTot, P(t, mid('bus', 0.78), 0.3, linear));
  };
});
