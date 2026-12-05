/* Maths kit: the recurring cast, sets and "Maths on screen" props of ZERO TO HERO, the Claude-inspired
   Sitcom for Year 8 Maths. Bundled after lib.js, kit.js and sitcom.js when META has "kit": ["sitcom", "maths"].
   Every top-level name here starts with `mth` or `MTH`. */

const MTH = {
  board: '#FAFCFD', boardFrame: '#98A8B8', ink: '#1E293B',
  blue: '#3B82F6', sky: '#5AB4E0', teal: '#14B8A6', emerald: '#22C55E',
  gold: '#F5B731', amber: '#FFB547', coral: '#EF4444', rose: '#F06A8A',
  violet: '#A78BFA', indigo: '#6366F1', slate: '#1E293B', navy: '#0F1E34',
};

const MTH_CAT = {
  rule: '#5AB4E0', sign: '#F06A8A', bidmas: '#FFB547',
  index: '#A78BFA', set: '#56D69B', stretch: '#FFD23F',
};

const MTH_CAST = {
  nadia: { name: 'NADIA LIM, 12', role: 'Year 8 · Bukit Timah International School.' },
  mrs_tan: { name: 'MRS TAN', role: 'Head of Year 8 Maths · 18 years · 1 golden metre ruler.' },
  minus: { name: 'MINUS', role: 'Directed-number sign · Sensitive · Often forgotten.' },
  indi: { name: 'INDI', role: 'Superscript index · Counts factors · Never multiplies the base.' },
  cal: { name: 'CAL', role: 'Scientific calculator · Literal · Obeys BIDMAS strictly.' },
};

const MTH_TINT = {
  nadia: ['#0F2940', '#1B4B6B'], mrs_tan: ['#15322C', '#24584E'],
  minus: ['#38101C', '#6B1D34'], indi: ['#2C1E42', '#523480'],
  cal: ['#14262B', '#22454D'], narr: ['#102033', '#1E3C5E'],
};

function mthConf(parent, who) { const c = MTH_TINT[who] || MTH_TINT.narr; return scConfessional(parent, c[0], c[1]); }
function mthLower(parent, kind) { const c = MTH_CAST[kind]; return scLowerThird(parent, c.name, c.role); }

/* ---------- scene helpers ---------- */
function mthOn(t, a, b) { return t >= a && t < b ? 1 : 0; }
function mthPop(el, t, t0, x, y, s, r) {
  const p = P(t, t0, 0.45, pop);
  op(el, clamp(p * 2.5)); tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return p;
}
function mthOut(el, t, t0, t1, x, y, s, r) {
  const p = P(t, t0, 0.45, pop), v = clamp(p * 2.5) * (1 - P(t, t1, 0.25, linear));
  op(el, v); if (v > 0) tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return v;
}
function mthView(el, k, fx, fy, sx, sy) {
  el.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${k.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);
}
function mthOutline(t, col, w) {
  t.setAttribute('stroke', col); t.setAttribute('stroke-width', w); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round');
  return t;
}
function mthShake(t, t0, amp) {
  const k = t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.5) * (amp || 10);
  return [Math.sin(t * 90) * k, Math.cos(t * 77) * k * 0.7];
}

/* ---------- text wrapping (preserves **bold** and explicit \n) ---------- */
function mthWrap(text, size, maxW, font, weight) {
  const out = [];
  String(text).split('\n').forEach(para => {
    const words = [];
    para.split(/(\*\*[^*]+\*\*)/).forEach(seg => {
      if (!seg) return;
      const bold = seg.startsWith('**');
      (bold ? seg.slice(2, -2) : seg).split(/\s+/).forEach((w, i) => {
        if (w) words.push({ w, bold, glue: !bold && i === 0 && !/^\s/.test(seg) && words.length > 0 });
      });
    });
    const str = ws => {
      let s = '', inB = false;
      ws.forEach((x, i) => {
        const sp = i === 0 || x.glue ? '' : ' ';
        if (x.bold && !inB) { s += sp + '**'; inB = true; s += x.w; }
        else if (!x.bold && inB) { s += '**' + sp + x.w; inB = false; }
        else s += sp + x.w;
      });
      return inB ? s + '**' : s;
    };
    let cur = [];
    words.forEach(x => {
      const tryL = cur.concat([x]);
      if (cur.length && textWidth(str(tryL), size, font || FD, weight || 700) > maxW && !x.glue) { out.push(str(cur)); cur = [x]; }
      else cur = tryL;
    });
    if (cur.length) out.push(str(cur));
  });
  return out;
}

/* ---------- recurring cast ---------- */
function mthCast(parent, kind, o) {
  o = o || {};
  const S = { s: o.s, mood: o.mood };
  let c;
  if (kind === 'nadia') {
    let hand = null;
    c = scMake(parent, Object.assign(S, { seed: 13, bob: 2,
      draw: g => {
        const skin = '#EBC09A', hair = '#1A1311';
        // high ponytail behind head
        E('path', { d: 'M48,-82 Q112,-76 106,12 Q96,42 74,40 Q80,-26 42,-58 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
        E('ellipse', { cx: 64, cy: -66, rx: 14, ry: 18, fill: '#22C5B8', stroke: SC_INK, 'stroke-width': 3, transform: 'rotate(24 64 -66)' }, g);
        // raised hand behind polo
        hand = G(g);
        E('path', { d: 'M64,96 Q98,40 104,-58', fill: 'none', stroke: '#1D3557', 'stroke-width': 30, 'stroke-linecap': 'round' }, hand);
        E('rect', { x: 88, y: -88, width: 32, height: 32, rx: 12, fill: skin, stroke: SC_INK, 'stroke-width': 3 }, hand);
        // navy polo with yellow stripe collar
        E('path', { d: 'M-100,140 Q-96,62 -40,52 L40,52 Q96,62 100,140 Z', fill: '#1D3557', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-36,52 L0,86 L36,52 L22,48 L0,68 L-22,48 Z', fill: '#FFD23F', stroke: SC_INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
        E('circle', { cx: 0, cy: 96, r: 4, fill: '#FFFFFF' }, g); E('circle', { cx: 0, cy: 114, r: 4, fill: '#FFFFFF' }, g);
        // BT school badge
        const crest = G(g); tr(crest, 52, 108);
        E('rect', { x: -18, y: -16, width: 36, height: 32, rx: 7, fill: '#5AB4E0', stroke: SC_INK, 'stroke-width': 2.5 }, crest);
        T(crest, 0, 7, 'BT', { size: 15, weight: 800, anchor: 'middle', fill: '#0F1E34' });
        // neck + face
        E('rect', { x: -18, y: 28, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -30, rx: 72, ry: 78, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        // hair crown + side-swept bangs
        E('path', { d: 'M-74,-34 Q-78,-112 0,-114 Q78,-112 74,-34 Q60,-72 28,-74 Q-16,-76 -64,-52 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
        E('ellipse', { cx: -46, cy: 4, rx: 11, ry: 6, fill: '#FF8FA0', opacity: 0.42 }, g);
        E('ellipse', { cx: 46, cy: 4, rx: 11, ry: 6, fill: '#FF8FA0', opacity: 0.42 }, g);
      },
      face: { x: 0, y: -22, eye: 14, gap: 50, mouthW: 34, mouthY: 32, lidCol: '#DDA980' },
      sweat: [[-70, -70], [72, -62]],
      upd: (t, g, st) => {
        const h = st.hand || 0;
        op(hand, h > 0.02 ? 1 : 0);
        if (h > 0.02) hand.setAttribute('transform', `translate(0 ${((1 - h) * 120).toFixed(1)})`);
      },
    }));
    const gl = G(c.firstChild); tr(gl, 0, -22);
    [-25, 25].forEach(x => E('rect', { x: x - 23, y: -17, width: 46, height: 34, rx: 9, fill: 'rgba(255,255,255,0.12)', stroke: '#2563EB', 'stroke-width': 4.5 }, gl));
    E('path', { d: 'M-2,-2 L2,-2 M-48,-3 L-70,-9 M48,-3 L70,-9', stroke: '#2563EB', 'stroke-width': 4 }, gl);
  } else if (kind === 'mrs_tan') {
    let ruler = null;
    c = scMake(parent, Object.assign(S, { seed: 7, bob: 1.5, mood: o.mood || 'neutral',
      draw: g => {
        const skin = '#EBC4A2', hair = '#262022';
        // bun + pencil stuck through it
        E('circle', { cx: 0, cy: -120, r: 30, fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('line', { x1: -56, y1: -108, x2: 56, y2: -134, stroke: '#F5B731', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
        E('circle', { cx: -56, cy: -108, r: 5, fill: '#F06A8A' }, g);
        // sage cardigan + blouse
        E('path', { d: 'M-104,140 Q-100,58 -42,48 L42,48 Q100,58 104,140 Z', fill: '#4E8A78', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-30,48 L0,140 L30,48 Z', fill: '#F8FAFC', stroke: SC_INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
        E('path', { d: 'M-34,50 L-52,126 M34,50 L52,126', stroke: '#0F766E', 'stroke-width': 5 }, g);
        E('rect', { x: 40, y: 112, width: 32, height: 24, rx: 4, fill: '#FFFFFF', stroke: SC_INK, 'stroke-width': 2.5 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -32, rx: 72, ry: 82, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-76,-110 0,-114 Q76,-110 74,-34 Q54,-76 0,-74 Q-54,-76 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        // golden metre ruler prop
        ruler = G(g);
        E('rect', { x: -10, y: -140, width: 20, height: 200, rx: 4, fill: '#F5C443', stroke: '#7A5410', 'stroke-width': 3 }, ruler);
        for (let k = -120; k <= 40; k += 18) E('line', { x1: -10, y1: k, x2: k % 36 === 0 ? 3 : -2, y2: k, stroke: '#7A5410', 'stroke-width': 2 }, ruler);
        op(ruler, 0);
      },
      face: { x: 0, y: -24, eye: 13.5, gap: 50, mouthW: 34, mouthY: 36, lidCol: '#DDA982' },
      sweat: [[-68, -76], [70, -70]],
      upd: (t, g, st) => {
        const r = st.ruler || 0; op(ruler, r);
        if (r > 0) tr(ruler, 108, 48 - 20 * r, 0.9, -14 + Math.sin(t * 3.5) * 4);
      },
    }));
    const gl = G(c.firstChild); tr(gl, 0, -18);
    [-25, 25].forEach(x => E('path', { d: `M${x - 21},-4 L${x + 21},-4 L${x + 19},10 Q${x},18 ${x - 19},10 Z`, fill: 'rgba(255,255,255,0.16)', stroke: '#3A2A20', 'stroke-width': 4 }, gl));
    E('line', { x1: -4, y1: -2, x2: 4, y2: -2, stroke: '#3A2A20', 'stroke-width': 4 }, gl);
  } else if (kind === 'minus') {
    let arms = [], halo = null;
    c = scMake(parent, Object.assign(S, { seed: 17, bob: 5, mood: o.mood || 'annoyed',
      draw: g => {
        halo = E('ellipse', { cx: 0, cy: 0, rx: 148, ry: 92, fill: glow('#FF6B8A'), opacity: 0.25 }, g);
        [-1, 1].forEach(sd => arms.push({ sd, a: E('path', { d: '', fill: 'none', stroke: SC_INK, 'stroke-width': 9, 'stroke-linecap': 'round' }, g) }));
        // big crimson minus slab
        E('rect', { x: -124, y: -62, width: 248, height: 124, rx: 36, fill: ball('#EF4444', '#991B1B'), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('rect', { x: -102, y: -48, width: 112, height: 14, rx: 7, fill: '#FFFFFF', opacity: 0.22 }, g);
        // snappy blue bow tie under the bar
        const bt = G(g); tr(bt, 0, 72);
        E('path', { d: 'M0,0 L-28,-16 L-28,16 Z M0,0 L28,-16 L28,16 Z', fill: '#38BDF8', stroke: SC_INK, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, bt);
        E('circle', { r: 8, fill: '#0284C7', stroke: SC_INK, 'stroke-width': 3 }, bt);
      },
      face: { x: 0, y: -14, eye: 17, gap: 68, mouthW: 40, mouthY: 40, lidCol: '#C92A38' },
      sweat: [[-106, -54], [108, -48]],
      upd: (t, g, st) => {
        attr(halo, 'opacity', 0.2 + 0.45 * (st.spark || 0));
        arms.forEach(({ sd, a }) => {
          const w = Math.sin(t * TAU * 1.5 + sd) * 10;
          a.setAttribute('d', `M${sd * 120},10 Q${sd * 146},30 ${sd * 150},${(54 + w).toFixed(1)}`);
        });
      },
    }));
  } else if (kind === 'indi') {
    let badgeT = null;
    c = scMake(parent, Object.assign(S, { seed: 29, bob: 9, mood: o.mood || 'happy',
      draw: g => {
        // floating purple velvet cushion
        E('ellipse', { cx: 0, cy: 102, rx: 92, ry: 26, fill: ball('#7C3AED', '#4C1D95'), stroke: SC_INK, 'stroke-width': 4 }, g);
        E('ellipse', { cx: 0, cy: 94, rx: 72, ry: 12, fill: '#C4B5FD', opacity: 0.35 }, g);
        // golden badge body
        E('rect', { x: -78, y: -92, width: 156, height: 174, rx: 40, fill: ball('#FACC15', '#CA8A04'), stroke: SC_INK, 'stroke-width': 5 }, g);
        // aviator goggles pushed up on forehead
        E('line', { x1: -76, y1: -66, x2: 76, y2: -66, stroke: '#5B21B6', 'stroke-width': 10 }, g);
        [-28, 28].forEach(x => E('circle', { cx: x, cy: -66, r: 20, fill: '#C4B5FD', stroke: '#4C1D95', 'stroke-width': 4 }, g));
        // superscript corner tag (above goggles so digit is never clipped)
        const tg = G(g); tr(tg, 70, -90);
        E('circle', { r: 28, fill: '#4C1D95', stroke: SC_INK, 'stroke-width': 3.5 }, tg);
        badgeT = T(tg, 0, 11, 'n', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      },
      face: { x: 0, y: -12, eye: 16, gap: 54, mouthW: 34, mouthY: 42, lidCol: '#D49E0F' },
      sweat: [[-74, -46], [76, -42]],
      upd: (t, g, st) => {
        if (st.num !== undefined && badgeT) setText(badgeT, String(st.num));
      },
    }));
  } else if (kind === 'cal') {
    let lcdT = null;
    c = scMake(parent, Object.assign(S, { seed: 31, bob: 2, mood: o.mood || 'deadpan',
      draw: g => {
        // chunky scientific calculator chassis
        E('rect', { x: -94, y: -136, width: 188, height: 272, rx: 22, fill: linGrad('#475569', '#1E293B', true), stroke: SC_INK, 'stroke-width': 5 }, g);
        // LCD readout strip at top
        E('rect', { x: -76, y: -116, width: 152, height: 48, rx: 8, fill: '#A7F3D0', stroke: SC_INK, 'stroke-width': 3.5 }, g);
        lcdT = T(g, 66, -82, 'BIDMAS', { size: 26, weight: 800, anchor: 'end', fill: '#064E3B' });
        // keypad rows at bottom
        const cols = ['#64748B', '#64748B', '#64748B', '#F59E0B'];
        for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
          E('rect', { x: -72 + k * 38, y: 54 + r * 24, width: 30, height: 18, rx: 5, fill: cols[k], stroke: SC_INK, 'stroke-width': 2 }, g);
        }
      },
      face: { x: 0, y: -24, eye: 15, gap: 56, mouthW: 36, mouthY: 44, lidCol: '#334155' },
      sweat: [[-88, -110], [88, -104]],
      upd: (t, g, st) => {
        if (st.screen !== undefined && lcdT) setText(lcdT, String(st.screen));
      },
    }));
  } else throw new Error('mthCast: unknown kind ' + kind);
  return c;
}

/* ---------- title card ---------- */
function mthTitle(parent, epLine) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#0C1E33', '#071220', true) }, g);
  // subtle graph-paper grid
  let gr = '';
  for (let x = 0; x <= 1200; x += 60) gr += `M${x},0 L${x},750 `;
  for (let y = 0; y <= 750; y += 60) gr += `M0,${y} L1200,${y} `;
  E('path', { d: gr, stroke: '#5AB4E0', 'stroke-width': 1.2, opacity: 0.14 }, g);
  // drifting maths symbols
  const syms = ['−', '+', '×', '÷', '√', 'x²', 'π', '±'];
  const sr = rng(42), flo = [];
  for (let k = 0; k < 14; k++) {
    const el = T(g, 80 + sr() * 1040, 80 + sr() * 590, syms[k % syms.length], { size: 42 + sr() * 26, weight: 800, anchor: 'middle', fill: '#5AB4E0' });
    el.setAttribute('opacity', '0.14');
    flo.push({ el, y0: +el.getAttribute('y'), ph: sr() * 6 });
  }
  const logo = G(g); tr(logo, 600, 290);
  const kTag = chip(logo, 'CLAUDE-INSPIRED SITCOM · YEAR 8 MATHS', { size: 25, fill: '#122E4A', stroke: '#56D69B', sw: 3, color: '#56D69B' });
  tr(kTag, 0, -112);
  const t1 = T(logo, 0, -10, 'ZERO TO HERO', { size: 102, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });
  mthOutline(t1, '#0F1E34', 14);
  const ep = T(logo, 0, 74, epLine || 'Episode 1', { size: 40, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  g.logo = logo; g.ep = ep;
  g.set = (p, t) => {
    const q = pop(clamp(p));
    op(logo, clamp(p * 2.5));
    tr(logo, 600, 280, Math.max(0.01, 0.72 + 0.28 * q));
    flo.forEach(f => f.el.setAttribute('y', (f.y0 + Math.sin((t || 0) * 1.4 + f.ph) * 12).toFixed(1)));
  };
  g.set(1, 0);
  return g;
}

/* ---------- sets ---------- */
function mthClassroom(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#E8EFF5', '#D2DFE9', true) }, g);
  E('rect', { x: 0, y: 590, width: 1200, height: 160, fill: '#B0A390' }, g);
  let fl = ''; for (let x = -200; x <= 1400; x += 100) fl += `M${x},590 L${x + (x - 600) * 0.45},750 `;
  E('path', { d: fl, stroke: '#968875', 'stroke-width': 2 }, g);
  E('rect', { x: 0, y: 582, width: 1200, height: 10, fill: '#7E715F' }, g);
  // window on right: Singapore palms & HDB block
  const w_ = G(g); tr(w_, 1010, 115);
  E('rect', { x: 0, y: 0, width: 165, height: 300, fill: linGrad('#7CCBFF', '#D9F1FF', true), stroke: '#FFFFFF', 'stroke-width': 10 }, w_);
  E('rect', { x: 70, y: 120, width: 85, height: 180, fill: '#EED6B8', stroke: '#8C9AA6', 'stroke-width': 2 }, w_);
  for (let y = 136; y < 290; y += 22) E('line', { x1: 78, y1: y, x2: 148, y2: y, stroke: '#8C9AA6', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, w_);
  E('path', { d: 'M28,300 Q34,200 24,140', stroke: '#8B5A2B', 'stroke-width': 9, fill: 'none' }, w_);
  [[-55, -10], [-18, -38], [28, -28], [56, 0]].forEach(([dx, dy]) => E('path', { d: `M24,140 Q${24 + dx * 0.5},${130 + dy} ${24 + dx},${150 + dy * 0.2}`, stroke: '#2C8C4C', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, w_));
  E('path', { d: 'M82,0 L82,300 M0,150 L165,150', stroke: '#FFFFFF', 'stroke-width': 7 }, w_);
  // ceiling fan
  const fan = G(g); tr(fan, 1088, 38);
  E('rect', { x: -4, y: -38, width: 8, height: 32, fill: '#8C9AA6' }, fan);
  const blades = G(fan), bl = G(blades);
  for (let k = 0; k < 3; k++) E('path', { d: 'M0,0 C20,-16 80,-22 90,-6 C80,8 20,10 0,0 Z', fill: '#F4F7FA', stroke: '#8C9AA6', 'stroke-width': 3, transform: `rotate(${k * 120})` }, bl);
  E('circle', { r: 13, fill: '#DCE4EA', stroke: '#8C9AA6', 'stroke-width': 3 }, fan);
  // whiteboard (grid-lined faintly)
  g.board = { x: 350, y: 108, w: 620, h: 334 };
  E('rect', { x: 340, y: 98, width: 640, height: 354, rx: 8, fill: '#9AA8B6', stroke: '#6B7A88', 'stroke-width': 4 }, g);
  E('rect', { x: 350, y: 108, width: 620, height: 334, rx: 4, fill: '#FBFCFD' }, g);
  let bgG = ''; for (let x = 390; x < 960; x += 40) bgG += `M${x},112 L${x},438 `; for (let y = 148; y < 438; y += 40) bgG += `M354,${y} L966,${y} `;
  E('path', { d: bgG, stroke: '#E2ECF4', 'stroke-width': 1.2 }, g);
  T(g, 945, 138, '8M', { size: 26, weight: 800, anchor: 'end', fill: '#94A3B8' });
  E('rect', { x: 430, y: 454, width: 460, height: 12, rx: 4, fill: '#94A3B8' }, g);
  [['#EF4444', 500], ['#2563EB', 532], ['#16A34A', 564]].forEach(([c, x]) => E('rect', { x, y: 442, width: 24, height: 10, rx: 3, fill: c }, g));
  // left wall posters
  const post = (x, y, w, h, col, lines) => {
    const p = G(g); tr(p, x, y, 1, -2);
    E('rect', { x: 0, y: 0, width: w, height: h, rx: 6, fill: col, stroke: SC_INK, 'stroke-width': 3 }, p);
    lines.forEach((l, k) => T(p, w / 2, 38 + k * 30, l, { size: 24, weight: 800, anchor: 'middle', fill: SC_INK }));
  };
  post(60, 150, 200, 110, '#FFE45C', ['ESTIMATE', 'FIRST!']);
  post(72, 295, 180, 140, '#C7D2FE', ['B · I', '(DM)', '(AS)']);
  // teacher desk
  const desk = G(g); tr(desk, 180, 560);
  E('rect', { x: -145, y: -20, width: 290, height: 26, rx: 4, fill: '#9C6B3E', stroke: '#6B4423', 'stroke-width': 4 }, desk);
  E('rect', { x: -135, y: 6, width: 270, height: 110, fill: '#8B5A2B', stroke: '#6B4423', 'stroke-width': 4 }, desk);
  g.upd = t => blades.setAttribute('transform', `scale(1 0.25) rotate(${((t * 220) % 360).toFixed(1)})`);
  g.upd(0);
  return g;
}

function mthLift(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#1F2D3D', '#101924', true) }, g);
  E('rect', { x: 0, y: 600, width: 1200, height: 150, fill: '#334155' }, g);
  // metallic lift doors (centre)
  E('rect', { x: 370, y: 125, width: 460, height: 475, rx: 8, fill: '#475569', stroke: '#94A3B8', 'stroke-width': 6 }, g);
  E('rect', { x: 386, y: 142, width: 210, height: 458, fill: linGrad('#CBD5E1', '#94A3B8', false), stroke: '#475569', 'stroke-width': 3 }, g);
  E('rect', { x: 604, y: 142, width: 210, height: 458, fill: linGrad('#CBD5E1', '#94A3B8', false), stroke: '#475569', 'stroke-width': 3 }, g);
  // digital floor display above doors
  E('rect', { x: 470, y: 38, width: 260, height: 72, rx: 12, fill: '#090F17', stroke: '#F5B731', 'stroke-width': 4 }, g);
  const floorT = T(g, 600, 88, 'B2  (−2)', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // button panel on right wall
  E('rect', { x: 875, y: 230, width: 92, height: 280, rx: 12, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, g);
  ['L3', 'L2', 'L1', 'B1', 'B2', 'B3'].forEach((b, k) => {
    const cy = 262 + k * 42;
    E('circle', { cx: 921, cy, r: 16, fill: k === 4 ? '#EF4444' : '#334155', stroke: '#CBD5E1', 'stroke-width': 2 }, g);
    T(g, 921, cy + 6, b, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });
  g.floor = txt => setText(floorT, txt);
  g.upd = () => {};
  return g;
}

function mthLab(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#0D2136', '#071320', true) }, g);
  let gr = '';
  for (let x = 0; x <= 1200; x += 60) gr += `M${x},0 L${x},750 `;
  for (let y = 0; y <= 750; y += 60) gr += `M0,${y} L1200,${y} `;
  E('path', { d: gr, stroke: '#5AB4E0', 'stroke-width': 1.2, opacity: 0.14 }, g);
  E('rect', { x: 0, y: 615, width: 1200, height: 135, fill: '#0A1726' }, g);
  E('line', { x1: 0, y1: 615, x2: 1200, y2: 615, stroke: '#234463', 'stroke-width': 3 }, g);
  g.upd = () => {};
  return g;
}

/* ---------- maths-on-screen props ---------- */
function mthCard(parent, text, o) {
  o = o || {};
  const w = o.w || 640, size = o.size || 32, padL = o.icon ? 86 : 38, padTop = o.tab ? 42 : 24;
  const lines = mthWrap(text, size, w - padL - 36, FD, 700);
  const h = Math.max(o.minH || 0, lines.length * size * 1.28 + padTop + 26);
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: o.fill || 'rgba(12,24,42,0.95)', stroke: o.stroke || MTH.gold, 'stroke-width': 4 }, g);
  lines.forEach((l, k) => T(g, -w / 2 + padL, -h / 2 + padTop + size * 0.92 + k * size * 1.28, l, { size, weight: 700, fill: o.color || '#FFFFFF', boldFill: o.boldFill || MTH.gold }));
  if (o.icon) tr(o.icon === 'tick' ? tick(g, 18) : cross(g, 15), -w / 2 + 46, 0);
  if (o.tab) { const tb = chip(g, o.tab, { size: 25, fill: o.tabCol || '#C62828', color: '#FFFFFF', stroke: '#FFFFFF', sw: 3 }); tr(tb, -w / 2 + 28 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function mthEq(parent, eq, o) {
  o = o || {};
  const size = o.size || 52;
  const subW = o.sub ? textWidth(o.sub, 25, FB, 700) + 76 : 0;
  const w = Math.max(o.w || 320, textWidth(eq, size, FD, 800) + 84, subW);
  const padTop = o.tab ? 14 : 0;
  const h = (o.sub ? size * 2.15 + 42 : size * 1.45 + 34) + padTop;
  const g = G(parent);
  E('rect', { x: -w / 2 + 6, y: -h / 2 + 8, width: w, height: h, rx: 20, fill: '#000000', opacity: 0.25 }, g);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 20, fill: o.fill || '#0F243D', stroke: o.stroke || MTH.gold, 'stroke-width': 4 }, g);
  const ty = o.sub ? -6 + padTop * 0.4 : size * 0.34 + padTop * 0.4;
  T(g, 0, ty, eq, { size, weight: 800, anchor: 'middle', fill: o.color || '#FFFFFF', boldFill: o.boldFill || '#FFE45C' });
  if (o.sub) T(g, 0, h / 2 - 22, o.sub, { size: 25, weight: 700, anchor: 'middle', fill: o.subCol || '#A8D0EC', font: FB });
  if (o.tab) { const tb = chip(g, o.tab, { size: 24, fill: o.tabCol || '#2563EB', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 }); tr(tb, -w / 2 + 24 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function mthStamp(parent, text, col) {
  col = col || '#EF4444';
  const g = G(parent), inner = G(g);
  const w = textWidth(text, 52, FD, 800) + 64;
  E('rect', { x: -w / 2, y: -44, width: w, height: 88, rx: 12, fill: 'rgba(10,20,35,0.65)', stroke: col, 'stroke-width': 8 }, inner);
  E('rect', { x: -w / 2 + 10, y: -34, width: w - 20, height: 68, rx: 8, fill: 'none', stroke: col, 'stroke-width': 3 }, inner);
  T(inner, 0, 18, text, { size: 52, weight: 800, anchor: 'middle', fill: col, ls: 2 });
  g.w = w;
  g.set = p => { p = clamp(p); op(g, p > 0 ? 1 : 0); const k = p < 0.6 ? lerp(2.1, 0.94, p / 0.6) : lerp(0.94, 1, (p - 0.6) / 0.4); tr(inner, 0, 0, k, -7); inner.style.opacity = clamp(p * 3).toFixed(3); };
  g.set(1);
  return g;
}

/* Interactive animated number line */
function mthNumLine(parent, o) {
  o = o || {};
  const min = o.min ?? -8, max = o.max ?? 8, step = o.step || 1, w = o.w || 880, h = 160;
  const g = G(parent);
  E('rect', { x: -w / 2 - 28, y: -96, width: w + 56, height: h + 32, rx: 22, fill: 'rgba(12,24,42,0.95)', stroke: '#3B82F6', 'stroke-width': 3.5 }, g);
  const xOf = v => -w / 2 + ((v - min) / (max - min)) * w;
  E('line', { x1: -w / 2 - 12, y1: 18, x2: w / 2 + 12, y2: 18, stroke: '#E2F1FF', 'stroke-width': 4 }, g);
  for (let v = min; v <= max; v += step) {
    const x = xOf(v), isZ = v === 0;
    E('line', { x1: x, y1: isZ ? 4 : 10, x2: x, y2: isZ ? 32 : 26, stroke: isZ ? '#FFE45C' : '#94A3B8', 'stroke-width': isZ ? 4 : 2.5 }, g);
    T(g, x, 62, v < 0 ? '−' + Math.abs(v) : String(v), { size: 26, weight: isZ ? 800 : 700, anchor: 'middle', fill: isZ ? '#FFE45C' : '#E2F1FF' });
  }
  const arc = E('path', { d: '', fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const head = E('polygon', { points: '0,0 -14,-8 -14,8', fill: '#56D69B' }, g);
  const jLab = T(g, 0, -54, '', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const dotA = E('circle', { cx: xOf(0), cy: 18, r: 9, fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 3 }, g);
  const dotB = E('circle', { cx: xOf(0), cy: 18, r: 10, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 3 }, g);
  op(head, 0); op(dotB, 0);
  g.xOf = xOf;
  g.jump = (from, to, label, p, col) => {
    p = clamp(p); col = col || '#56D69B';
    const x1 = xOf(from), x2 = xOf(to), cur = lerp(x1, x2, ease(p));
    const xm = (x1 + cur) / 2, peak = -42 - Math.min(28, Math.abs(cur - x1) * 0.08);
    attr(dotA, 'cx', x1);
    op(dotB, p > 0.02 ? 1 : 0); attr(dotB, 'cx', cur); attr(dotB, 'fill', col);
    attr(arc, 'd', p > 0.02 ? `M${x1.toFixed(1)},8 Q${xm.toFixed(1)},${peak.toFixed(1)} ${cur.toFixed(1)},8` : '');
    attr(arc, 'stroke', col);
    op(head, p > 0.08 ? 1 : 0); attr(head, 'fill', col);
    tr(head, cur, 8, 1, to >= from ? 24 : 156);
    setText(jLab, p > 0.15 ? label : ''); attr(jLab, 'x', (x1 + x2) / 2); attr(jLab, 'fill', col);
  };
  return g;
}

/* BIDMAS 4-tier ladder */
function mthBidmas(parent) {
  const g = G(parent);
  const rows = [
    ['1st', 'B', 'Brackets  ( ) · fraction bar · √', '#F06A8A'],
    ['2nd', 'I', 'Indices  powers (3²) & roots (√25)', '#A78BFA'],
    ['3rd', 'D M', 'Division & Multiplication  → left to right', '#FFB547'],
    ['4th', 'A S', 'Addition & Subtraction  → left to right', '#56D69B'],
  ];
  const els = [];
  rows.forEach(([rank, code, desc, col], i) => {
    const y = -135 + i * 90;
    const r = G(g); tr(r, 0, y);
    const bg = E('rect', { x: -340, y: -34, width: 680, height: 68, rx: 16, fill: 'rgba(15,30,52,0.95)', stroke: col, 'stroke-width': 3.5 }, r);
    const pill = E('rect', { x: -326, y: -24, width: 100, height: 48, rx: 12, fill: col }, r);
    T(r, -276, 10, code, { size: 30, weight: 800, anchor: 'middle', fill: '#0F1E34' });
    T(r, -206, 10, desc, { size: 28, weight: 700, fill: '#FFFFFF' });
    els.push({ r, bg, pill, col });
  });
  g.lit = idx => els.forEach((e, i) => {
    const active = idx === -1 || i === idx;
    op(e.r, active ? 1 : 0.32);
    attr(e.bg, 'stroke-width', i === idx ? 6 : 3.5);
  });
  g.lit(-1);
  return g;
}

/* Nested number-set Venn diagram (Natural ⊂ Integers ⊂ Rational + Irrational inside Real) */
function mthVenn(parent) {
  const g = G(parent);
  E('rect', { x: -400, y: -210, width: 800, height: 420, rx: 24, fill: 'rgba(10,24,42,0.96)', stroke: '#5AB4E0', 'stroke-width': 4 }, g);
  T(g, -372, -172, 'REAL NUMBERS', { size: 26, weight: 800, fill: '#93C5FD', ls: 1 });
  const rQ = G(g), rZ = G(g), rN = G(g), rI = G(g);
  // Rational Q
  E('ellipse', { cx: -75, cy: 20, rx: 292, ry: 168, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 4 }, rQ);
  T(rQ, -75, -112, 'Rational ℚ  (a/b)', { size: 26, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(rQ, 122, -26, '2/5,  0.75', { size: 23, weight: 700, anchor: 'middle', fill: '#E0F2FE' });
  T(rQ, 126, 36, '0.333…, −4.2', { size: 22, weight: 700, anchor: 'middle', fill: '#E0F2FE' });
  // Integers Z
  E('ellipse', { cx: -135, cy: 40, rx: 175, ry: 118, fill: 'rgba(74,222,128,0.18)', stroke: '#4ADE80', 'stroke-width': 4 }, rZ);
  T(rZ, -135, -42, 'Integers ℤ', { size: 26, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(rZ, -26, 52, '−3,  0', { size: 26, weight: 800, anchor: 'middle', fill: '#DCFCE7' });
  // Natural N
  E('ellipse', { cx: -196, cy: 62, rx: 98, ry: 66, fill: 'rgba(250,204,21,0.22)', stroke: '#FACC15', 'stroke-width': 4 }, rN);
  T(rN, -196, 42, 'Natural ℕ', { size: 24, weight: 800, anchor: 'middle', fill: '#FEF08A' });
  T(rN, -196, 82, '1, 7, √16', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Irrational box
  E('rect', { x: 232, y: -135, width: 146, height: 310, rx: 18, fill: 'rgba(248,113,113,0.18)', stroke: '#F87171', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, rI);
  T(rI, 305, -96, 'Irrational', { size: 26, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rI, 305, -24, '√2', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rI, 305, 48, 'π', { size: 42, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rI, 305, 118, '√5', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  g.step = n => { op(rN, clamp(n)); op(rZ, clamp(n - 1)); op(rQ, clamp(n - 2)); op(rI, clamp(n - 3)); };
  g.step(4);
  return g;
}

/* ---------- quick-fire quiz chapter ---------- */
function mthQuizScene(S, o) {
  o = o || {};
  const { at, end, mid } = S, root = S.root, lines = S.ch.lines;
  const strip = c => c.replace(/^\*\*[^*]+:\*\*\s*/, '');
  const has = id => lines.some(l => l.id === id);
  const Lbg = G(root), Lcast = G(root), Lfg = G(root);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#121E3A', '#080F20', true) }, Lbg);
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = i / 18 * TAU, a1 = a0 + TAU / 44; rays += `M0,0 L${(Math.cos(a0) * 1300).toFixed(0)},${(Math.sin(a0) * 1300).toFixed(0)} L${(Math.cos(a1) * 1300).toFixed(0)},${(Math.sin(a1) * 1300).toFixed(0)} Z `; }
  const rayP = E('path', { d: rays, fill: o.accent || MTH.sky, opacity: 0.1 }, Lbg);
  E('ellipse', { cx: 260, cy: 640, rx: 260, ry: 70, fill: glow('#FFE6A8'), opacity: 0.3 }, Lbg);
  E('rect', { x: 120, y: 600, width: 280, height: 40, rx: 10, fill: '#1B2E4E', stroke: MTH.gold, 'stroke-width': 4 }, Lbg);
  const headG = G(Lfg), head = T(headG, 0, 0, o.title || 'QUICK-FIRE QUIZ', { size: 70, weight: 800, anchor: 'middle', fill: MTH.gold });
  mthOutline(head, '#0C1830', 12);
  const sub = T(Lfg, 720, 410, 'Say each answer out loud before it appears.', { size: 30, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const counter = T(Lfg, 1150, 70, '', { size: 30, weight: 800, anchor: 'end', fill: MTH.gold });
  const mk = o.cast || ((p, who) => mthCast(p, who));
  const people = {};
  lines.forEach(l => { if (l.who && l.who !== 'narr' && !people[l.who]) { try { people[l.who] = mk(Lcast, l.who); } catch (e) {} } });
  const Q = [];
  for (let k = 1; k <= 9; k++) {
    if (!has('q' + k)) break;
    const ql = lines.find(l => l.id === 'q' + k), al = lines.find(l => l.id === 'a' + k);
    const qc = mthCard(Lfg, strip(ql.cap), { w: 690, size: 33, tab: 'QUESTION ' + k, tabCol: '#2563EB', stroke: MTH.sky });
    const ac = al ? mthCard(Lfg, strip(al.cap), { w: 690, size: 31, icon: 'tick', stroke: C.good, boldFill: C.good }) : null;
    const rg = ring(Lfg, 46, MTH.gold);
    Q.push({ k, qc, ac, rg });
  }
  const outroC = has('outro') ? mthCard(Lfg, strip(lines.find(l => l.id === 'outro').cap), { w: 700, size: 34, stroke: MTH.gold }) : null;
  return t => {
    tr(rayP, 600, 400, 1, (t * 4) % 360);
    const pIntro = P(t, at(lines[0].id), 0.5, pop);
    const qStart = Q.length ? at('q1') : 1e9;
    const small = t >= qStart - 0.05;
    op(headG, clamp(pIntro * 2)); tr(headG, small ? 760 : 720, small ? 140 : 325, small ? 0.6 : 0.9);
    op(sub, t < qStart ? P(t, mid(lines[0].id, 0.4), 0.4, linear) : 0);
    let who = '';
    for (const l of lines) if (t >= l.start - S.ch.start - 0.05) who = l.who || who;
    for (const k in people) {
      const on = k === who && k !== 'narr';
      op(people[k], on ? 1 : 0);
      if (on) { tr(people[k], 255, 465, 1.02); people[k].set({ t, talk: scTalk(S, t, k), mood: k === 'cal' ? 'deadpan' : 'happy', look: 0.5 }); }
    }
    let shown = '';
    Q.forEach(({ k, qc, ac, rg }) => {
      const qid = 'q' + k, aid = 'a' + k;
      const nextQ = has('q' + (k + 1)) ? at('q' + (k + 1)) : (has('outro') ? at('outro') : S.D + 5);
      const vis = t >= at(qid) - 0.05 && t < nextQ - 0.05;
      op(qc, 0); if (ac) op(ac, 0); op(rg, 0);
      if (!vis) return;
      shown = `${k} / ${Q.length}`;
      mthPop(qc, t, at(qid), 760, 320);
      const think0 = end(qid), think1 = ac ? at(aid) : think0 + 4;
      if (t >= think0 && t < think1 + 0.3) { op(rg, 1 - P(t, think1, 0.3, linear)); tr(rg, 760, 560); rg.set(clamp((t - think0) / Math.max(0.1, think1 - think0))); }
      if (ac && t >= at(aid) - 0.02) mthPop(ac, t, at(aid), 760, 535);
    });
    setText(counter, shown);
    if (outroC) {
      const outroEnd = has('sting1') ? at('sting1') - 0.05 : S.D + 5;
      if (t >= at('outro') - 0.05 && t < outroEnd) mthPop(outroC, t, at('outro'), 750, 395); else op(outroC, 0);
    }
    if (o.extra) o.extra(t);
  };
}

/* ---------- director ---------- */
function mthDirector(S) {
  const root = S.root;
  const world = G(root), bg = G(world), castL = G(world), fg = G(root), hud = G(root);
  const sets = {}, people = {}, shots = [], cues = [], lowers = [], pops = [], shakes = [], confs = {};
  const d = { world, bg, cast: castL, fg, hud, people };
  d.add = (name, g, upd) => { sets[name] = { g, upd }; op(g, 0); return g; };
  d.who = (kind, o) => {
    const mk = typeof cast === 'function' ? cast : mthCast;
    const g = mk(castL, kind, o || {}); people[kind] = g; op(g, 0); return g;
  };
  d.shot = (t0, spec) => { shots.push({ t0, spec }); shots.sort((a, b) => a.t0 - b.t0); return d; };
  d.mood = (who, t0, mood) => { cues.push({ who, t0, k: 'mood', v: mood }); return d; };
  d.look = (who, t0, look) => { cues.push({ who, t0, k: 'look', v: look }); return d; };
  d.x = (who, t0, extras) => { cues.push({ who, t0, k: 'x', v: extras }); return d; };
  d.lower = (who, t0, dur) => {
    const g = Array.isArray(who) ? scLowerThird(hud, who[0], who[1]) : mthLower(hud, who);
    lowers.push({ g, t0, dur: dur || 3.2 }); g.set(0); return g;
  };
  d.pop = (el, t0, t1, x, y, s, r) => { pops.push({ el, t0, t1: t1 === undefined ? Infinity : t1, x, y, s, r }); op(el, 0); return el; };
  d.shake = (t0, amp) => { shakes.push({ t0, amp }); return d; };
  const conf = who => { if (!confs[who]) { confs[who] = mthConf(bg, who); bg.insertBefore(confs[who], bg.firstChild); } return confs[who]; };
  d.upd = t => {
    let i = 0; shots.forEach((s, k) => { if (t >= s.t0) i = k; });
    const sh = shots[i] || { t0: 0, spec: {} }, spec = sh.spec, t1 = shots[i + 1] ? shots[i + 1].t0 : S.D + 2;
    for (const n in sets) { const on = n === spec.set; op(sets[n].g, on ? 1 : 0); if (on) { if (sets[n].upd) sets[n].upd(t, sets[n].g); else if (sets[n].g.upd) sets[n].g.upd(t); } }
    if (spec.conf) conf(spec.conf);
    for (const w in confs) confs[w].set(w === spec.conf ? 1 : 0, t);
    let k = 1, fx = 600, fy = 375;
    if (spec.cam) { const p = clamp((t - sh.t0) / Math.max(0.1, t1 - sh.t0)); k = lerp(spec.cam[0], spec.cam[1], ease(p)); fx = spec.cam[2] || 600; fy = spec.cam[3] || 375; }
    let sx = 0, sy = 0;
    shakes.forEach(({ t0, amp }) => { const v = mthShake(t, t0, amp); sx += v[0]; sy += v[1]; });
    mthView(world, k, fx, fy, fx + sx, fy + sy);
    const placed = spec.cast || (spec.conf ? { [spec.conf]: [320, 415, 1.35] } : {});
    const speaker = scWho(S, t), pos = {};
    for (const w in placed) { const v = placed[w]; pos[w] = Array.isArray(v) ? v[0] : v.x; }
    for (const w in people) {
      const g = people[w], v = placed[w];
      if (!v) { op(g, 0); continue; }
      op(g, 1);
      const o = Array.isArray(v) ? { x: v[0], y: v[1], s: v[2] } : v;
      tr(g, o.x, o.y, o.s || 1);
      const st = Object.assign({}, o, { t, talk: scTalk(S, t, w) });
      delete st.x; delete st.y; delete st.s;
      let look = null, mood = o.mood;
      cues.forEach(c => { if (c.who === w && t >= c.t0) { if (c.k === 'mood') mood = c.v === null ? o.mood : c.v; else if (c.k === 'look') look = c.v; else Object.assign(st, c.v); } });
      if (mood) st.mood = mood; else delete st.mood;
      if (look !== null) st.look = look;
      else if (o.look === undefined) st.look = speaker && speaker !== w && pos[speaker] !== undefined ? clamp((pos[speaker] - o.x) / 260, -1, 1) * 0.9 : 0;
      g.set(st);
    }
    lowers.forEach(({ g, t0, dur }) => g.set(win(t, t0, t0 + dur, 0.3)));
    pops.forEach(({ el, t0, t1, x, y, s, r }) => { if (t < t0 - 0.02 || t > t1 + 0.3) op(el, 0); else mthOut(el, t, t0, t1, x, y, s, r); });
    return { i, spec, t0: sh.t0, t1 };
  };
  return d;
}
