/* Scene 6: Simultaneous equations (stretch). Bubble-tea stall discovery (2t + w = 11 & t + w = 7),
   definition & SSS elimination rule, same signs subtract (3x + y = 14, x + y = 6), opposite signs add
   (2x + 3y = 13, 5x - 3y = 1), scaling to match coefficients (x + 2y = 8, 3x + y = 9), and animated graph. */
scene('simultaneous', S => {
  const { at, end, mid } = S;
  const d = mthDirector(S);

  d.add('room', mthClassroom(d.bg));
  d.add('lab', mthLab(d.bg));
  d.who('nadia'); d.who('mrs_tan'); d.who('minus'); d.who('cal');

  const cBoba = mthCard(d.fg, '**Order 1:**  2 teas + 1 waffle = **$11**   (2t + w = 11)\n**Order 2:**  1 tea  + 1 waffle =  **$7**   (t + w = 7)\nSubtract orders → waffle vanishes:  **t = $4**,  **w = $3** ✓', { w: 700, size: 29, stroke: MTH.amber, tab: 'BUBBLE-TEA STALL', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cDef = mthCard(d.fg, '**Simultaneous equations:** true **at the same time**\nSolution = a **pair** (x, y) making BOTH true!\n**Elimination:**  **SSS — Same Signs Subtract**  ·  Opposite? **Add**!', { w: 710, size: 29, stroke: '#56D69B', tab: 'ELIMINATION · SSS', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cSub = mthCard(d.fg, '**Same signs (+y and +y)  ⇒  SUBTRACT:**\n(3x + y) − (x + y) = 14 − 6   →   **2x = 8**   →   **x = 4**\nSubstitute in x + y = 6:  **y = 2**   (Check: 3×4 + 2 = 14 ✓)', { w: 710, size: 29, stroke: MTH.sky, tab: 'SAME SIGNS SUBTRACT', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cAdd = mthCard(d.fg, '**Opposite signs (+3y and −3y)  ⇒  ADD:**\n(2x + 3y) + (5x − 3y) = 13 + 1   →   **7x = 14**   →   **x = 2**\nSubstitute:  4 + 3y = 13  →  **y = 3**   (Check: 10 − 9 = 1 ✓)', { w: 710, size: 29, stroke: MTH.rose, tab: 'OPPOSITE SIGNS ADD', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const cScale = mthCard(d.fg, '**Match coefficients first:**  x + 2y = 8  &  3x + y = 9\nMultiply 1st by 3:  **3x + 6y = 24**\nSubtract 3x + y = 9:  **5y = 15**  →  **y = 3**,  **x = 2** ✓', { w: 700, size: 29, stroke: MTH.violet, tab: 'SCALE FIRST', tabCol: '#6D28D9', boldFill: '#56D69B' });
  const graph = eqSimGraph(d.fg);

  d.shot(0, { set: 'lab', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('def') - 0.05, { set: 'room', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } })
    .shot(at('sub') - 0.05, { set: 'lab', cast: { nadia: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('add') - 0.05, { conf: 'minus', cast: { minus: { x: 255, y: 440, s: 1.04, mood: 'smug', spark: 0.7 } } })
    .shot(at('scale') - 0.05, { set: 'lab', cast: { cal: { x: 215, y: 485, s: 0.95, mood: 'deadpan', screen: '(2, 3)' } } })
    .shot(at('graph') - 0.05, { set: 'lab', cast: { mrs_tan: { x: 205, y: 495, s: 0.94, mood: 'happy', ruler: 1 } } });

  d.pop(cBoba, at('boba') + 0.08, end('boba') + 0.2, 760, 370);
  d.pop(cDef, at('def') + 0.08, end('def') + 0.2, 760, 370);
  d.pop(cSub, at('sub') + 0.08, end('sub') + 0.2, 760, 370);
  d.pop(cAdd, at('add') + 0.08, end('add') + 0.2, 780, 375);
  d.pop(cScale, at('scale') + 0.08, end('scale') + 0.2, 760, 370);
  d.pop(graph, at('graph') + 0.06, end('graph') + 0.25, 760, 380);

  return t => {
    d.upd(t);
    graph.set(P(t, at('graph') + 0.1, 2.0, linear));
  };
});
