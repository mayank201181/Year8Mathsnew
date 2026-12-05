/* Scene 1: Mean, median, mode & range.
   Showpiece: 5 linking-cube towers (2, 7, 3, 5, 8) levelling out to mean = 5,
   plus even-n median (5.5), Seoul negative temps (range = 9 C), and Ethan's flattering mode (12.8 s). */
scene('measures', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('indi'); d.who('cal');

  const cDef = mthCard(d.fg, '**Data:** a collection of values.\n**Average** (typical value): **mean**, **median**, or **mode**.\n**Range:** measures **spread** — not an average!', { w: 700, size: 29, stroke: MTH.sky, tab: 'VOCABULARY', tabCol: '#0284C7', boldFill: '#FFE45C' });

  /* Showpiece: animated 5 linking-cube towers (2, 7, 3, 5, 8) -> level 5 */
  const cubeG = G(d.fg);
  E('rect', { x: -340, y: -230, width: 680, height: 460, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.gold, 'stroke-width': 4 }, cubeG);
  T(cubeG, 0, -184, 'MEAN = FAIR-SHARE HEIGHT  (25 ÷ 5 = 5)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const heights = [2, 7, 3, 5, 8];
  const cw = 64, ch = 34, baseY = 148;
  const colX = i => -220 + i * 110;
  // Base line
  E('line', { x1: -290, y1: baseY, x2: 290, y2: baseY, stroke: '#E2F1FF', 'stroke-width': 3 }, cubeG);
  // Static blue base cubes (up to min(h, 5))
  heights.forEach((h, i) => {
    const x = colX(i) - cw / 2;
    const baseCount = Math.min(h, 5);
    for (let k = 0; k < baseCount; k++) {
      E('rect', { x, y: baseY - (k + 1) * ch, width: cw, height: ch - 3, rx: 5, fill: '#60A5FA', stroke: '#1E3A8A', 'stroke-width': 2.5 }, cubeG);
    }
    T(cubeG, colX(i), baseY + 34, String(h), { size: 28, weight: 800, anchor: 'middle', fill: '#E2F1FF' });
  });
  // Green dashed gap slots below height 5 (tower 0 needs 3, tower 2 needs 2)
  const targets = [
    [0, 2], [0, 3], [0, 4],
    [2, 3], [2, 4],
  ];
  targets.forEach(([ti, lv]) => {
    E('rect', { x: colX(ti) - cw / 2, y: baseY - (lv + 1) * ch, width: cw, height: ch - 3, rx: 5, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, cubeG);
  });
  // 5 movable red surplus cubes above height 5 (tower 1 has 2, tower 4 has 3)
  const sources = [
    [1, 6], [1, 5],
    [4, 7], [4, 6], [4, 5],
  ];
  const movers = sources.map(([si, lv], idx) => {
    const [ti, tlv] = targets[idx];
    const x0 = colX(si) - cw / 2, y0 = baseY - (lv + 1) * ch;
    const x1 = colX(ti) - cw / 2, y1 = baseY - (tlv + 1) * ch;
    const r = E('rect', { x: x0, y: y0, width: cw, height: ch - 3, rx: 5, fill: '#F87171', stroke: '#7F1D1D', 'stroke-width': 2.5 }, cubeG);
    return { r, x0, y0, x1, y1 };
  });
  // Dashed mean line at height 5
  const meanY = baseY - 5 * ch - 1;
  E('line', { x1: -295, y1: meanY, x2: 295, y2: meanY, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }, cubeG);
  T(cubeG, -290, meanY - 12, 'mean = 5', { size: 25, weight: 800, fill: '#FFE45C' });
  T(cubeG, 0, 212, '5 red cubes above = 5 green gaps below', { size: 23, weight: 700, anchor: 'middle', fill: '#A8D0EC', font: FB });

  const cDefs = mthCard(d.fg, '**Median:** put in order, take the **(n + 1) ÷ 2**th value.\n**Mode:** most common (one, two = **bimodal**, or none).\n**Range:** **largest − smallest** (one number, ≥ 0).', { w: 700, size: 28, stroke: MTH.amber, tab: 'THE FOUR MEASURES', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Even-n ordered tiles panel
  const evenG = G(d.fg);
  E('rect', { x: -345, y: -215, width: 690, height: 430, rx: 22, fill: 'rgba(12,24,42,0.96)', stroke: MTH.sky, 'stroke-width': 4 }, evenG);
  T(evenG, 0, -165, 'EVEN NUMBER OF VALUES  (n = 6)', { size: 26, weight: 800, anchor: 'middle', fill: MTH.sky });
  T(evenG, 0, -120, 'Raw:  7,  3,  9,  4,  3,  10     →     Total = 36,  Mean = 6', { size: 25, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  const sorted = [3, 3, 4, 7, 9, 10];
  sorted.forEach((v, i) => {
    const x = -250 + i * 100, isMid = i === 2 || i === 3;
    E('rect', { x: x - 38, y: -72, width: 76, height: 76, rx: 14, fill: isMid ? '#1E3A5F' : '#14263E', stroke: isMid ? '#FFE45C' : '#64748B', 'stroke-width': isMid ? 4.5 : 2.5 }, evenG);
    T(evenG, x, -22, String(v), { size: 36, weight: 800, anchor: 'middle', fill: isMid ? '#FFE45C' : '#FFFFFF' });
    T(evenG, x, 28, (i + 1) + (i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'), { size: 20, weight: 700, anchor: 'middle', fill: isMid ? '#FFE45C' : '#94A3B8', font: FB });
  });
  const evenMid = T(evenG, 0, 100, 'Median = (4 + 7) ÷ 2 = **5.5**', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });
  const evenRest = T(evenG, 0, 165, 'Mode = **3**     ·     Range = 10 − 3 = **7**', { size: 30, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C' });

  const cSeoul = mthCard(d.fg, '**Seoul lows (°C):** −5, −3, −3, −2, 0, 2, 4\nTotal = 6 + (−13) = −7  →  **Mean = −1 °C**\n**Median = −2 °C**  ·  **Mode = −3 °C**\n**Range = 4 − (−5) = 4 + 5 = 9 °C**', { w: 690, size: 29, stroke: '#EF4444', tab: 'NEGATIVES', tabCol: '#DC2626', boldFill: '#56D69B' });

  const cEthan = mthCard(d.fg, '**Ethan’s 100 m times (ordered):**\n12.8,  12.8,  13.2,  13.6,  14.1 s\n**Mean 13.3 s**  ·  **Median 13.2 s**  ·  **Range 1.3 s**\n**Mode = 12.8 s**  →  smallest = fastest, flatters him!', { w: 700, size: 28, stroke: MTH.violet, tab: 'WHICH FLATTERS?', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const stFlat = mthStamp(d.fg, 'MODE = 12.8 s', '#56D69B');

  /* shots */
  d.shot(0, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'happy', ruler: 1 } } })
    .shot(at('cubes') - 0.05, { set: 'lab', cast: { nadia: { x: 210, y: 500, s: 0.94, mood: 'happy' } } })
    .shot(at('defs') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 490, s: 0.96, mood: 'neutral', ruler: 1 } } })
    .shot(at('even') - 0.05, { set: 'lab', cast: { cal: { x: 210, y: 490, s: 0.95, mood: 'deadpan', screen: '5.5' } } })
    .shot(at('seoul') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.05, mood: 'annoyed', spark: 1 } } })
    .shot(at('ethan') - 0.05, { set: 'room', cast: { indi: { x: 215, y: 480, s: 0.94, mood: 'smug', num: 'M' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 765, 360);
  d.pop(cubeG, at('cubes') + 0.06, end('cubes') + 0.25, 770, 380);
  d.pop(cDefs, at('defs') + 0.06, end('defs') + 0.2, 765, 365);
  d.pop(evenG, at('even') + 0.06, end('even') + 0.25, 770, 380);
  d.pop(cSeoul, at('seoul') + 0.06, end('seoul') + 0.2, 780, 375);
  d.pop(cEthan, at('ethan') + 0.06, end('ethan') + 0.25, 770, 325);

  return t => {
    d.upd(t);
    // Animate surplus red cubes gliding into the green gaps during 'cubes'
    const pMove = P(t, mid('cubes', 0.32), 2.4, ease);
    movers.forEach((m, idx) => {
      const pm = clamp((pMove * 1.4) - idx * 0.09);
      const q = ease(pm);
      const x = lerp(m.x0, m.x1, q);
      const y = lerp(m.y0, m.y1, q) - Math.sin(q * Math.PI) * 34;
      attr(m.r, 'x', x);
      attr(m.r, 'y', y);
      attr(m.r, 'fill', q > 0.85 ? '#56D69B' : '#F87171');
    });
    // Reveal median & mode/range on even panel
    op(evenMid, P(t, mid('even', 0.45), 0.35, linear));
    op(evenRest, P(t, mid('even', 0.72), 0.35, linear));
    // Stamp on Ethan
    const pSt = P(t, mid('ethan', 0.72), 0.4, linear);
    if (t >= mid('ethan', 0.72) && t <= end('ethan') + 0.3) {
      tr(stFlat, 770, 565, 0.85);
      stFlat.set(pSt);
    } else op(stFlat, 0);
  };
});
