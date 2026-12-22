// ---------------------------------------------------------------------------
// Tiny "maths markup" → MathML converter for {{ … }} spans in content.
// Native MathML is rendered by all modern browsers (Chrome 109+, Safari,
// Firefox) — no fonts or libraries needed.
//
//   {{3/4}}  {{2 1/3}}  {{x^2}}  {{10^(-3)}}  {{sqrt(49)}}  {{cbrt(27)}}
//   {{(2x+1)/3}}  {{a_1}}  {{3 * 4}}  {{x <= 5}}  {{pi r^2}}  {{"area"}}
//
// A run like 2x or 3ab is one term (so {{2x/3}} = two-x over three).
// Brackets around a numerator / denominator / exponent are dropped in display.
// Any parse failure falls back to the escaped raw text.
// ---------------------------------------------------------------------------

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

type T =
  | { k: "num"; v: string }
  | { k: "word"; v: string }
  | { k: "text"; v: string }
  | { k: "op"; v: string }
  | { k: "lp"; v: string }
  | { k: "rp"; v: string }
  | { k: "unit"; v: string }
  | { k: "sp" };

const FUNCS = new Set([
  "sin", "cos", "tan", "log", "ln", "max", "min", "mod", "HCF", "LCM", "hcf", "lcm",
  "cot", "csc", "cosec", "arcsin", "arccos", "arctan", "sinh", "cosh", "tanh", "exp", "lim",
]);
/** Functions that take the thing straight after them: sin 35°, ln(x), log_a(x), sin^2 θ. */
const APPLY = new Set([
  "sin", "cos", "tan", "sec", "csc", "cosec", "cot", "arcsin", "arccos", "arctan", "sinh", "cosh", "tanh", "log", "ln", "exp",
]);
const UNITS = new Set([
  "cm", "mm", "km", "kg", "ml", "mph", "kmh", "min", "hr", "hrs", "sec", "km/h", "m/s",
  "cm2", "cm3", "m2", "m3", "litres", "litre", "days", "day", "hours", "hour", "mins", "secs",
]);

/** Units that are printed upright, with a gap, when they follow a number and a space: {{9.8 m s^(-2)}}, {{250 mA}}, {{1 J/C}}. */
const SI = new Set(
  ("m s g kg mg μg mA μA nA kA mV μV kV MV mW kW MW GW kJ MJ GJ kN MN Hz kHz MHz GHz kΩ MΩ mΩ Pa kPa MPa mol mmol dm cm mm μm nm pm fm km " +
    "min ms μs ns rev ly yr eV keV MeV GeV kWh Wb mWb Bq kBq MBq rad mT μT nT μC nC pC mC μF pF mF nF mN mJ ppm atm bar dB").split(" "),
);
/** Two single-letter units that really are written side by side. */
const UNIT_PAIRS = new Set(["N m", "N s", "A s", "V s", "A h", "J s", "W h", "W s", "C m", "T m", "V m", "N m s"]);
/** Short words that would otherwise be set as products of letters: x = p or x = q. */
const SMALL_WORDS = new Set(["or", "and", "if", "for", "so", "not", "when", "then", "per", "to", "is", "at", "of", "by", "from", "with"]);

/** Set as a word, not as a product of letters. */
const REAL_WORD = /^[A-Za-z]{4,}$/;

const OPS2: Record<string, string> = {
  "<=": "≤", ">=": "≥", "!=": "≠", "+-": "±", "-+": "∓", "<<": "≪", ">>": "≫", "->": "→", "~=": "≈", "=>": "⇒", "<-": "←",
};
const OPS1: Record<string, string> = {
  "+": "+", "-": "−", "*": "×", "=": "=", "<": "&lt;", ">": "&gt;", ",": ",", ":": "∶",
  "!": "!", "%": "%", "°": "°", "×": "×", "÷": "÷", "−": "−", "±": "±", "≤": "≤", "≥": "≥",
  "≠": "≠", "≈": "≈", "→": "→", "|": "|", "'": "′", ";": ";", "∠": "∠", "△": "△", "⊥": "⊥",
  "∥": "∥", "∞": "∞", "·": "·", "…": "…", ".": ".", "≡": "≡", "∴": "∴", "∪": "∪", "∩": "∩",
  "∈": "∈", "?": "?", "£": "£", "$": "$", "#": "#", "~": "~", "&": "&amp;",
};

function lex(src: string): T[] | null {
  const out: T[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) {
      while (i < src.length && /\s/.test(src[i])) i++;
      out.push({ k: "sp" });
      continue;
    }
    if (c === '"') {
      const j = src.indexOf('"', i + 1);
      if (j < 0) return null;
      out.push({ k: "text", v: src.slice(i + 1, j) });
      i = j + 1;
      continue;
    }
    if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] ?? ""))) {
      // "24 000" and "45,000" are one number, so 24 000 / 60 000 is one fraction.
      const m = src.slice(i).match(/^(?:\d{1,3}(?:,\d{3})+(?![\d,])(?:\.\d+)?|\d{1,3}(?: \d{3})+(?!\d)(?:\.\d+)?|\d+(?:\.\d+)?|\.\d+)(?:\.\.\.|…)?/)!;
      let v = m[0].replace(/ /g, "\u202f");
      i += m[0].length;
      // Recurring decimals: a combining dot belongs to the digit before it, and more digits may follow (0.4\u03075\u0307).
      while (src[i] === "\u0307") {
        v += "\u0307";
        i++;
        const more = src.slice(i).match(/^\d+/)?.[0] ?? "";
        v += more;
        i += more.length;
      }
      out.push({ k: "num", v });
      continue;
    }
    if (/[A-Za-zα-ωΑ-Ωθπ]/.test(c)) {
      const m = src.slice(i).match(/^[A-Za-zα-ωΑ-Ωθπ]+/)!;
      out.push({ k: "word", v: m[0] });
      i += m[0].length;
      continue;
    }
    if (c === "(" || c === "[" || c === "{") { out.push({ k: "lp", v: c }); i++; continue; }
    if (c === ")" || c === "]" || c === "}") { out.push({ k: "rp", v: c }); i++; continue; }
    if (src.startsWith("<=>", i)) { out.push({ k: "op", v: "⇔" }); i += 3; continue; }
    if (src.startsWith("<->", i)) { out.push({ k: "op", v: "↔" }); i += 3; continue; }
    const two = src.slice(i, i + 2);
    // AB || CD is parallel; |u||v| is two pairs of bars.
    if (two === "||" && /\s/.test(src[i - 1] ?? "") && /\s/.test(src[i + 2] ?? "")) { out.push({ k: "op", v: "∥" }); i += 2; continue; }
    if (OPS2[two]) { out.push({ k: "op", v: two }); i += 2; continue; }
    if (c === "/" || c === "^" || c === "_") { out.push({ k: "op", v: c }); i++; continue; }
    if (c in OPS1) { out.push({ k: "op", v: c }); i++; continue; }
    // Superscript digits typed directly (x²) become powers.
    if ("²³".includes(c)) { out.push({ k: "op", v: "^" }); out.push({ k: "num", v: c === "²" ? "2" : "3" }); i++; continue; }
    // Anything else: pass through as an operator glyph.
    out.push({ k: "op", v: c });
    i++;
  }
  return out;
}

interface Node {
  ml: string;
  /** For bracket groups: the inner MathML without the brackets. */
  inner?: string;
}

function mi(letter: string): string {
  if (letter === "π") return "<mi>π</mi>";
  return `<mi>${esc(letter)}</mi>`;
}

/** Greek letters written out as words. ("xi" is left alone: it is −x·i in complex-number answers.) */
const GREEK: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", theta: "θ", lambda: "λ", mu: "μ", rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", psi: "ψ", omega: "ω",
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω", infinity: "∞",
};

/** A number; digits that recur carry a dot. */
function numML(v: string): string {
  if (!v.includes("\u0307")) return `<mn>${esc(v)}</mn>`;
  const parts = v.split(/(\d\u0307)/).filter(Boolean);
  return `<mrow>${parts.map((p) => (p.endsWith("\u0307") ? `<mover accent="true"><mn>${p[0]}</mn><mo>˙</mo></mover>` : `<mn>${esc(p)}</mn>`)).join("")}</mrow>`;
}

function wordML(w: string): string {
  if (w === "pi") return "<mi>π</mi>";
  if (GREEK[w]) return `<mi>${GREEK[w]}</mi>`;
  if (w === "int") return "<mo>∫</mo>";
  if (w === "sum") return "<mtext>sum\u00a0</mtext>";
  if (FUNCS.has(w) || UNITS.has(w)) return `<mi mathvariant="normal">${esc(w)}</mi>`;
  if (w.length > 3 && /^[a-z]+$/i.test(w)) return `<mtext>${esc(w)}</mtext>`; // a real word
  return w.split("").map(mi).join("");
}

/**
 * Turn the words in "9.8 m s^(-2)" or "250 mA" into units. A letter is left as a variable when the same letter is
 * used as one elsewhere in the formula (m g − 0.4 m g), when another variable follows it (2 g R), or in "m g".
 */
function markUnits(t: T[]): void {
  const at = (i: number) => t[i];
  const word = (i: number) => { const x = at(i); return x?.k === "word" ? x.v : null; };
  const op = (i: number, v: string) => { const x = at(i); return x?.k === "op" && x.v === v; };
  /** Does a number, or a power of ten, end at i? */
  const numberAt = (i: number): boolean => {
    // A power counts only on a number: 10^8 m is metres, r^2 h is not hours. The 1 in m_1 g is part of a name.
    if (at(i)?.k === "num") return !op(i - 1, "_") && (!op(i - 1, "^") || at(i - 2)?.k === "num");
    if (word(i) === "π" || word(i) === "pi") return at(i - 1)?.k !== "op" || !(op(i - 1, "^") || op(i - 1, "_")); // 16π rad
    if (at(i)?.k !== "rp") return false;
    let j = i, depth = 0;
    for (; j >= 0; j--) { if (at(j).k === "rp") depth++; else if (at(j).k === "lp" && --depth === 0) break; }
    if (isRoot(i)) return true; // 5 sqrt(3) cm
    return op(j - 1, "^") && at(j - 2)?.k === "num";
  };
  /** Does the root of a plain number, sqrt(3), end at i? */
  const isRoot = (i: number): boolean => at(i)?.k === "rp" && at(i - 1)?.k === "num" && at(i - 2)?.k === "lp" && (word(i - 3) === "sqrt" || word(i - 3) === "cbrt");
  /** Index after an optional power at i. */
  const afterPower = (i: number): number => {
    if (!op(i, "^")) return i;
    let j = i + 1;
    if (op(j, "-") || op(j, "+")) return j + 2;
    if (at(j)?.k !== "lp") return j + 1;
    let depth = 0;
    for (; j < t.length; j++) { if (at(j).k === "lp") depth++; else if (at(j).k === "rp" && --depth === 0) return j + 1; }
    return j;
  };
  // {{dm^3 min^(-1)}}: a formula that is only a unit.
  const words = t.flatMap((x, i) => (x.k === "word" ? [i] : []));
  if (words.length > 1 && words.every((i) => SI.has(word(i) as string) && !op(i - 1, "^") && !op(i - 1, "_")) &&
    t.every((x, i) => x.k === "word" || x.k === "sp" || x.k === "lp" || x.k === "rp" || (x.k === "num" && (op(i - 1, "^") || op(i - 1, "-"))) || (x.k === "op" && "^-·".includes(x.v))) &&
    t.some((x, i) => x.k === "op" && x.v === "-" && (op(i - 1, "^") || at(i - 1)?.k === "lp"))) {
    for (const i of words) t[i] = { k: "unit", v: word(i) as string };
    return;
  }
  const chains: number[][] = [];
  const inChain = new Set<number>();
  for (let i = 2; i < t.length; i++) {
    const w = word(i);
    if (w === null || !SI.has(w) || at(i - 1).k !== "sp" || !numberAt(i - 2)) continue;
    const members = [i];
    let e = afterPower(i + 1);
    for (;;) {
      let j = e;
      while (at(j)?.k === "sp") j++;
      const joined = op(j, "/") || op(j, "*") || op(j, "·");
      if (joined) { j++; while (at(j)?.k === "sp") j++; }
      const n = word(j);
      if (n === null || !SI.has(n) || (!joined && j === e)) break;
      members.push(j);
      e = afterPower(j + 1);
    }
    const next = at(e)?.k === "sp" ? at(e + 1) : at(e);
    const variableNext = next?.k === "word" && next.v.length <= 3 && !SMALL_WORDS.has(next.v) && !FUNCS.has(next.v);
    const names = members.map((k) => word(k));
    let f = e;
    while (at(f)?.k === "sp") f++;
    // 48 000 J / 16 s and 20 ms / 12 are amounts divided; 4 m / (2e) is four masses divided.
    let g = f + 1;
    while (at(g)?.k === "sp") g++;
    const over = op(f, "^") || (op(f, "/") && !(at(g)?.k === "num" && (names.some((n) => (n as string).length > 1) || (at(g + 1)?.k === "sp" && SI.has(word(g + 2) ?? "")))));
    // 2 T cos θ is a tension, 5 N sin 30° is newtons.
    const beforeFunction = next?.k === "word" && APPLY.has(next.v) && names.length === 1 && (names[0] as string).length === 1 && !"NJ".includes(names[0] as string) &&
      at(at(e)?.k === "sp" ? e + 3 : e + 2)?.k !== "num";
    // 2 g h and 3 V A are products of letters; N m, A s and kg m are units.
    const bare = members.length > 1 && names.every((n) => (n as string).length === 1) && t.slice(i, e).every((x) => x.k === "word" || x.k === "sp") && !UNIT_PAIRS.has(names.join(" "));
    // 10π m and 72 × π m^3 are amounts; π L^2, 4π L^2 and sqrt(2) T hold letters.
    const single = (names[0] as string).length === 1;
    let b = i - 3;
    while (at(b)?.k === "sp" || op(b, "*")) b--;
    const afterPi = (word(i - 2) === "π" || word(i - 2) === "pi") && single && !((names.length > 1 || "ms".includes(names[0] as string)) && (at(b)?.k === "num" || at(b)?.k === "rp"));
    const afterRoot = isRoot(i - 2) && names.length === 1 && single && names[0] !== "m";
    const highPower = members.some((k) => op(k + 1, "^") && at(k + 2)?.k === "num" && Number((at(k + 2) as { v: string }).v) > 4);
    if (variableNext || over || beforeFunction || bare || afterPi || afterRoot || highPower || at(e)?.k === "lp" || (names[0] === "m" && names[1] === "g") || op(e, "_")) continue;
    chains.push(members);
    members.forEach((k) => inChain.add(k));
    i = e - 1;
  }
  // "x = p or x = q", "10, 11, or 12" hold words; "u + at" and "ax + by" hold letters.
  t.forEach((x, i) => {
    if (x.k !== "word" || !SMALL_WORDS.has(x.v)) return;
    const before = at(i - 1), after = at(i + 1);
    if ((before && before.k !== "sp") || after?.k !== "sp") return;
    const p = at(i - 2), n = at(i + 2);
    const signed = n?.k === "op" && n.v === "-" && at(i + 3)?.k === "num";
    if ((p?.k === "op" && p.v !== ",") || !n || (n.k === "op" && !signed)) return;
    t[i] = { k: "text", v: x.v };
  });
  const letters = new Set<string>();
  t.forEach((x, i) => {
    if (x.k !== "word" || inChain.has(i) || GREEK[x.v] || FUNCS.has(x.v) || SMALL_WORDS.has(x.v)) return;
    if (x.v.length <= 3) for (const c of x.v) letters.add(c);
  });
  for (const c of chains) {
    if (c.some((k) => { const w = word(k) as string; return w.length === 1 && letters.has(w); })) continue;
    for (const k of c) t[k] = { k: "unit", v: word(k) as string };
  }
}

class P {
  i = 0;
  t: T[];
  constructor(t: T[]) {
    this.t = t;
  }
  peek(): T | undefined { return this.t[this.i]; }
  skipSp() { while (this.peek()?.k === "sp") this.i++; }

  seq(stopAtRp: boolean): string {
    const parts: string[] = [];
    let spaced = false;
    for (;;) {
      const t = this.peek();
      if (!t) break;
      if (t.k === "rp") {
        if (stopAtRp) break;
        this.i++;
        parts.push(`<mo>${esc(t.v)}</mo>`);
        spaced = false;
        continue;
      }
      if (t.k === "sp") { this.i++; spaced = true; continue; }
      const ml = this.frac().ml;
      // Keep the gap between two words ("average speed"), which MathML would otherwise close up.
      const prev = parts[parts.length - 1] ?? "";
      if (spaced && prev && t.k === "unit") parts.push('<mspace width="0.2em"/>');
      else
      if (spaced && /°<\/mo>(?:<\/mrow>)*$/.test(prev) && /^(?:<mrow>)*<mtext>/.test(ml)) parts.push('<mspace width="0.3em"/>');
      else if (spaced && prev && !/<\/mo>(?:<\/mrow>)*$/.test(prev) && !/^(?:<mrow>)*<mo>/.test(ml)) {
        // "angle PQR", "2nd difference", "R_A then R_B" keep a word gap; "2bc cos A", "ab sin C" keep a thin one.
        if (/<\/mtext>(?:<\/mrow>)*$/.test(prev) || /^(?:<mrow>)*<mtext>/.test(ml)) parts.push('<mspace width="0.3em"/>');
        else if (/^(?:<mrow>|<msup>)*<mi mathvariant="normal">(?:sin|cos|tan|sec|cosec|cot|arcsin|arccos|arctan|log|ln)</.test(ml)) parts.push('<mspace width="0.17em"/>');
      }
      parts.push(ml);
      spaced = false;
    }
    return parts.join("");
  }

  /** 136°, 32% and 2! are one quantity each, so 136° / 2, 32% / 2, n!/(r!(n - r)!) and x^2/2! are single fractions. */
  suffixed(n: Node): Node {
    for (let t = this.peek(); t?.k === "op" && (t.v === "°" || t.v === "%" || (t.v === "!" && !this.nextIs("="))); t = this.peek()) {
      this.i++;
      n = { ml: `<mrow>${n.ml}<mo>${t.v}</mo></mrow>` };
    }
    return n;
  }
  nextIs(v: string): boolean {
    const n = this.t[this.i + 1];
    return n?.k === "op" && n.v === v;
  }

  /**
   * Several factors with a spaced slash after them: G M m / r^2, 48 000 J / 16 s, total energy / time.
   * Returns how many factors go on top (0 when there is only one, or when a fraction or a sum comes in between).
   */
  factorsOnTop(): number {
    let n = 0, depth = 0, start = this.i, numbers = 0;
    // A limit or a sum acts on the whole fraction, unless it is one sum over another: Σ f x / Σ f.
    const sign = this.peek();
    const whole = sign?.k === "word" && /^(?:lim|int|sum|Σ)$/.test(sign.v) ? sign.v : "";
    for (let j = this.i; j < this.t.length; j++) {
      const x = this.t[j];
      if (x.k === "lp") { if (depth++ === 0 && j === start) n++; continue; }
      if (x.k === "rp") { if (--depth < 0) return 0; continue; }
      if (depth > 0) { if (n === 1 && x.k === "op" && x.v === "/") return 0; continue; }
      if (x.k === "sp") { start = j + 1; continue; }
      if (x.k === "op") {
        if (x.v === "/") {
          const below = this.t[j + 1]?.k === "sp" ? this.t[j + 2] : this.t[j + 1];
          if (whole && !(below?.k === "word" && below.v === whole)) return 0;
          return this.t[j - 1]?.k === "sp" && n > 1 && numbers === 0 ? n : 0;
        }
        if (x.v === "^" || x.v === "_") {
          // Step over the power: x^2, x^-1, 0^+, x^(n + 1).
          if (this.t[j + 1]?.k === "op") j++;
          if (this.t[j + 1]?.k === "num" || this.t[j + 1]?.k === "word") j++;
          continue;
        }
        if (x.v === "'" || x.v === "°" || x.v === "!") continue;
        return 0;
      }
      if (x.k === "text" || (x.k === "word" && SMALL_WORDS.has(x.v))) return 0;
      if (j === start) { n++; if (x.k === "num" && n > 1) numbers++; }
    }
    return 0;
  }

  frac(): Node {
    const first = this.peek();
    let left: Node;
    const together = first && first.k !== "op" ? this.factorsOnTop() : 0;
    let amount = first?.k === "unit";
    if (together) {
      const from = this.i;
      let ml = "";
      while (this.peek() && this.peek()?.k !== "rp" && !(this.peek()?.k === "sp" && this.t[this.i + 1]?.k === "op" && (this.t[this.i + 1] as { v: string }).v === "/")) {
        const gap = this.peek()?.k === "sp";
        if (gap) this.skipSp();
        const next = this.peek();
        const part = this.suffixed(this.powered()).ml;
        const isWord = /^(?:<mrow>)*<mtext>/.test(part), isFunction = next?.k === "word" && APPLY.has(next.v);
        ml += (gap && ml ? (next?.k === "unit" ? '<mspace width="0.2em"/>' : isWord ? '<mspace width="0.3em"/>' : isFunction ? '<mspace width="0.17em"/>' : "") : "") + part;
      }
      amount = this.t.slice(from, this.i).some((x) => x.k === "unit");
      left = { ml: `<mrow>${ml}</mrow>` };
    } else left = this.suffixed(this.powered());
    // 14(3 + sqrt(2))/7, n(n + 1)(n + 2)/3: every bracket typed straight before the slash is on top.
    while (first && first.k !== "op" && this.peek()?.k === "lp" && this.bracketsThenSlash()) left = this.suffixed({ ml: `<mrow>${left.ml}${this.powered().ml}</mrow>` });
    for (;;) {
      const save = this.i;
      this.skipSpNoMixed();
      const t = this.peek();
      if (t && t.k === "op" && t.v === "/") {
        this.i++;
        this.skipSp();
        if (first?.k === "unit" && this.peek()?.k === "unit") {
          left = { ml: `<mrow>${left.ml}<mo>/</mo>${this.powered().ml}</mrow>` };
          continue;
        }
        const u = this.t[this.i + 1];
        const subscripted = this.peek()?.k === "word" && u?.k === "op" && u.v === "_";
        const under = this.peek();
        // 5 / -2: the sign goes under the line with its number.
        const signed = under?.k === "op" && (under.v === "-" || under.v === "−") && this.t[this.i + 1]?.k !== "sp";
        if (signed) this.i++;
        let right = this.suffixed(this.powered());
        if (signed) right = { ml: `<mrow><mo>−</mo>${right.ml}</mrow>` };
        // Σ takes the term after it: N^2 / Σ n^2, N(N − 1) / Σ n(n − 1).
        if (under?.k === "word" && (under.v === "Σ" || under.v === "sum")) {
          this.skipSp();
          right = { ml: `<mrow>${right.ml}${this.suffixed(this.powered()).ml}` };
          while (this.peek()?.k === "lp") right.ml += this.powered().ml;
          right.ml += "</mrow>";
        }
        // 48 000 J / 16 s, 6 V / 2 Ω: both amounts keep their units.
        if (amount && under?.k === "num") {
          while (this.peek()?.k === "sp" && this.t[this.i + 1]?.k === "unit") {
            this.skipSp();
            right = { ml: `<mrow>${right.ml}<mspace width="0.2em"/>${this.powered().ml}</mrow>` };
          }
        }
        // total distance / total time: words under the line stay together.
        while (under?.k === "word" && REAL_WORD.test(under.v) && this.peek()?.k === "sp" && REAL_WORD.test((this.t[this.i + 1] as { v?: string })?.v ?? "") && this.t[this.i + 1]?.k === "word") {
          this.skipSp();
          right = { ml: `<mrow>${right.ml}<mspace width="0.3em"/>${this.powered().ml}</mrow>` };
        }
        // E_k(X)/E_k(Y), λ_max(N)/λ_max(M): a name with a subscript keeps its bracket.
        if (subscripted && this.peek()?.k === "lp") right = { ml: `<mrow>${right.ml}${this.powered().ml}</mrow>` };
        left = { ml: `<mfrac><mrow>${left.inner ?? left.ml}</mrow><mrow>${right.inner ?? right.ml}</mrow></mfrac>` };
      } else {
        this.i = save;
        return left;
      }
    }
  }

  /** Is the bracket here followed, perhaps after more brackets, powers and !, by a slash? */
  bracketsThenSlash(): boolean {
    let j = this.i, depth = 0;
    for (; j < this.t.length; j++) {
      const x = this.t[j];
      if (x.k === "lp") depth++;
      else if (x.k === "rp") { if (--depth < 0) return false; }
      else if (depth === 0) {
        if (x.k === "op" && x.v === "^") { j++; continue; }
        if (x.k === "op" && x.v === "!") continue;
        if (x.k === "sp") continue;
        return x.k === "op" && x.v === "/";
      }
    }
    return false;
  }

  // Allow "a / b" with spaces around the slash.
  skipSpNoMixed() {
    if (this.peek()?.k === "sp" && this.t[this.i + 1]?.k === "op" && (this.t[this.i + 1] as { v: string }).v === "/") this.i++;
  }

  script(): string {
    const t = this.peek();
    if (t && t.k === "op" && (t.v === "-" || t.v === "+")) {
      this.i++;
      const sign = `<mo>${t.v === "-" ? "−" : "+"}</mo>`;
      // A bare sign: H^+, e^-, x → 0^+.
      const next = this.peek();
      const inside = this.t[this.i + 1];
      const state = next?.k === "lp" && inside?.k === "word" && /^(?:aq|g|l|s)$/.test(inside.v) && this.t[this.i + 2]?.k === "rp"; // Cl^-(aq)
      if (state || (next?.k !== "num" && next?.k !== "word" && next?.k !== "lp")) return `<mrow>${sign}</mrow>`;
      const n = this.base();
      return `<mrow>${sign}${n.inner ?? n.ml}</mrow>`;
    }
    // C_nH_(2n+2): the small letters are the subscript, the capital starts the next element.
    if (t?.k === "word") {
      const cut = t.v.match(/^([a-z]{1,2})([A-Z].*)$/);
      if (cut && this.t[this.i - 1]?.k === "op" && (this.t[this.i - 1] as { v: string }).v === "_") {
        this.t.splice(this.i, 1, { k: "word", v: cut[1] }, { k: "word", v: cut[2] });
      }
    }
    // F_s,max and λ_X-ray: the comma or hyphen belongs to the name.
    const mark = this.t[this.i + 1], tail = this.t[this.i + 2];
    const named = t?.k === "word" && (this.t[this.i - 1] as { v?: string })?.v === "_" && mark?.k === "op" && tail?.k === "word" &&
      ((mark.v === "," && /^(?:max|min|avg|net|total|rms)$/.test(tail.v)) || (mark.v === "-" && /^(?:ray|rays|axis)$/.test(tail.v)));
    if (named) {
      this.i += 3;
      return `<mrow>${wordML(t.v)}<mtext>${mark.v}${tail.v}</mtext></mrow>`;
    }
    const n = this.base(true);
    return `<mrow>${n.inner ?? n.ml}</mrow>`;
  }

  powered(): Node {
    const first = this.peek();
    // ^4_2 He, ^(12)C: a nucleus, with its numbers in front of the symbol.
    if (first?.k === "op" && first.v === "^" && this.i === 0) {
      this.i++;
      const sup = this.script();
      let sub = "<mrow></mrow>";
      const under = this.peek();
      if (under?.k === "op" && under.v === "_") { this.i++; sub = this.script(); }
      this.skipSp();
      return { ml: `<mrow><msubsup><mrow></mrow>${sub}${sup}</msubsup>${this.peek()?.k === "word" ? this.powered().ml : ""}</mrow>` };
    }
    // Δt, δs: the sign belongs to the quantity after it, so Δd / Δt is one fraction.
    if (first?.k === "word" && /^(?:[Dd]elta|[Δδ])$/.test(first.v)) {
      const save = this.i;
      this.i++;
      this.skipSp();
      const q = this.peek();
      if (q?.k === "word" || q?.k === "lp" || q?.k === "text") return { ml: `<mrow>${wordML(first.v)}${this.powered().ml}</mrow>` };
      this.i = save;
    }
    let b = this.base();
    // f'(x), y'': the dashes belong to the letter.
    let dashes = "";
    for (let d = this.peek(); first?.k === "word" && d?.k === "op" && d.v === "'"; d = this.peek()) { dashes += "′"; this.i++; }
    if (dashes) b = { ml: `<mrow>${b.ml}<mo>${dashes}</mo></mrow>` };
    // Keep a function and its bracket together: 1/f(x), P(A ∩ B)/P(B), P(x)/Q(x).
    if (first?.k === "word" && !APPLY.has(first.v) && !/^d[a-zθ]$/i.test(first.v) && this.peek()?.k === "lp") {
      const oneName = this.t[this.i + 1]?.k === "word" && this.t[this.i + 2]?.k === "rp";
      if (dashes || oneName || /^(?:[fgh]{1,2}|[PnN])$/.test(first.v)) b = { ml: `<mrow>${b.ml}${this.base().ml}</mrow>` };
    }
    for (;;) {
      const t = this.peek();
      if (t && t.k === "op" && (t.v === "^" || t.v === "_")) {
        this.i++;
        // f^(n)(0) is the nth derivative, and keeps its bracket; f^(-1)(x) is the inverse.
        const nth = t.v === "^" && first?.k === "word" && /^[fghy]$/.test(first.v) && this.peek()?.k === "lp" && this.t[this.i + 1]?.k !== "op" && this.t[this.i + 1]?.k !== "lp" && this.nthDerivative();
        const s = nth ? `<mrow>${this.base().ml}</mrow>` : this.script();
        // Superscript on a bracket group keeps the brackets: (x+1)^2.
        const baseMl = b.ml;
        b = { ml: t.v === "^" ? `<msup><mrow>${baseMl}</mrow>${s}</msup>` : `<msub><mrow>${baseMl}</mrow>${s}</msub>` };
      } else break;
    }
    // sin 35°, ln(x), log_a(x): function and argument are one unit, so 11 / sin(33°) is a single fraction.
    if (first?.k === "word" && APPLY.has(first.v)) {
      const save = this.i;
      this.skipSp();
      const n = this.peek();
      if (n?.k === "lp" || n?.k === "num" || n?.k === "word" || n?.k === "text" || (n?.k === "op" && n.v === "|")) {
        const arg = this.powered().ml;
        const deg = this.peek();
        const isDeg = deg?.k === "op" && deg.v === "°";
        if (isDeg) this.i++;
        b = { ml: `<mrow>${b.ml}${n.k === "lp" ? "" : '<mspace width="0.17em"/>'}${arg}${isDeg ? "<mo>°</mo>" : ""}</mrow>` };
      } else this.i = save;
    }
    return b;
  }

  /** Is the bracketed power here followed straight away by another bracket, as in f^(4)(x)? */
  nthDerivative(): boolean {
    let j = this.i, depth = 0;
    for (; j < this.t.length; j++) {
      if (this.t[j].k === "lp") depth++;
      else if (this.t[j].k === "rp" && --depth === 0) return this.t[j + 1]?.k === "lp";
    }
    return false;
  }

  base(single = false): Node {
    const t = this.peek();
    if (!t) return { ml: "" };
    if (t.k === "lp") {
      this.i++;
      const inner = this.seq(true);
      const close = this.peek();
      if (close?.k === "rp") this.i++;
      const open = t.v === "{" ? "" : t.v;
      const shut = close?.k === "rp" ? (close.v === "}" ? "" : close.v) : "";
      return {
        ml: `<mrow>${open ? `<mo>${open}</mo>` : ""}${inner}${shut ? `<mo>${shut}</mo>` : ""}</mrow>`,
        // Square brackets stay in a fraction: [HA] is a concentration.
        inner: t.v === "[" ? undefined : `<mrow>${inner}</mrow>`,
      };
    }
    if (t.k === "text") { this.i++; return { ml: `<mtext>${esc(t.v)}</mtext>` }; }
    if (t.k === "unit") { this.i++; return { ml: `<mi mathvariant="normal" class="unit">${esc(t.v)}</mi>` }; }
    if (t.k === "num") {
      this.i++;
      let ml = numML(t.v);
      if (single) return { ml };
      // Glue a following word (2x, 3ab) into one term.
      const n = this.peek();
      if (n && n.k === "word" && !FUNCS.has(n.v) && n.v !== "sqrt" && n.v !== "cbrt" && !UNITS.has(n.v)) {
        this.i++;
        ml += this.wordWithPowers(n.v);
      }
      return { ml: `<mrow>${ml}</mrow>` };
    }
    if (t.k === "word") {
      this.i++;
      // {{col(4, -3)}}: a column vector, 4 above −3 in tall brackets.
      if (t.v === "col" && this.peek()?.k === "lp") {
        this.i++;
        const rows: T[][] = [[]];
        for (let c = this.peek(), depth = 0; c && !(c.k === "rp" && depth === 0); c = this.peek()) {
          if (c.k === "lp") depth++;
          else if (c.k === "rp") depth--;
          if (c.k === "op" && c.v === "," && depth === 0) rows.push([]);
          else rows[rows.length - 1].push(c);
          this.i++;
        }
        this.i++;
        const cells = rows.map((r) => `<mtr><mtd>${new P(r).seq(false)}</mtd></mtr>`).join("");
        return { ml: `<mrow><mo>(</mo><mtable class="colvec">${cells}</mtable><mo>)</mo></mrow>` };
      }
      if (t.v === "sqrt" || t.v === "cbrt") {
        this.skipSp();
        const arg = this.base();
        const inner = arg.inner ?? arg.ml;
        return { ml: t.v === "sqrt" ? `<msqrt>${inner}</msqrt>` : `<mroot><mrow>${inner}</mrow><mn>3</mn></mroot>` };
      }
      if (single) return { ml: wordML(t.v) };
      return { ml: `<mrow>${this.wordWithPowers(t.v)}</mrow>` };
    }
    if (t.k === "op" && t.v === "|") {
      const bars = this.bars();
      if (bars) return { ml: bars };
    }
    if (t.k === "op") {
      this.i++;
      const glyph = OPS2[t.v] ?? OPS1[t.v] ?? esc(t.v);
      return { ml: `<mo>${glyph}</mo>` };
    }
    if (t.k === "sp") { this.i++; return { ml: "" }; }
    this.i++;
    return { ml: "" };
  }

  /** |x − 3| as one unit, so |u|/|v| is a single fraction. A bar with a space after it, as in P(A | B), stays a separator. */
  bars(): string | null {
    const prev = this.t[this.i - 1], next = this.t[this.i + 1];
    if (!next || next.k === "sp" || next.k === "rp" || (prev && ["word", "rp", "text"].includes(prev.k) && !(prev.k === "word" && APPLY.has(prev.v)))) return null;
    let depth = 0, end = -1;
    for (let j = this.i + 1; j < this.t.length && end < 0; j++) {
      const x = this.t[j];
      if (x.k === "lp") depth++;
      else if (x.k === "rp" && --depth < 0) return null;
      else if (x.k === "op" && x.v === "|" && depth === 0 && j > this.i + 1) end = j;
    }
    if (end < 0) return null;
    this.i++;
    let inner = "";
    while (this.i < end) inner += this.frac().ml;
    if (this.i !== end) throw new Error("bars");
    this.i++;
    return `<mrow><mo stretchy="false">|</mo>${inner}<mo stretchy="false">|</mo></mrow>`;
  }

  /** A word, where a ^ directly after it applies to its last letter only (handled by powered()). */
  wordWithPowers(w: string): string {
    return wordML(w);
  }
}

/**
 * Preview a learner's typed answer (already passed through normalizeInput).
 * The marker (parseExpr in lib/mathParse.ts) divides by the single factor straight
 * after a "/", so "A/2h" is (A/2)·h and "1/2x" is ½x. Content markup glues 2h or bh
 * into one term, which would show A over 2h — the opposite of how the answer is
 * marked — so split that first factor off before rendering.
 *
 * Only `algebra` answers (type "expression") are marked by parseExpr. Number, list and
 * ratio answers read the letters after a "/" as one unit (60 km/hr, £3.50/kg, 2.7 g/cm³),
 * so those previews keep the content grouping.
 */
export function typedToMathML(normalized: string, algebra = true): string {
  let s = normalized.replace(/\bsqrt\s*\(/g, "sqrt(").replace(/\*/g, " * ");
  if (algebra) s = s.replace(/\/\s*(?!sqrt|cbrt)(\d+(?:\.\d+)?|\.\d+|pi|(?!pi)[a-z])(?=[a-z(])/gi, "/$1 ");
  return toMathML(s);
}

/** Convert maths markup (the inside of {{ }}) to a MathML string. */
export function toMathML(src: string): string {
  try {
    // d^2y/dx^2 is one fraction, and 6*sqrt(2) is written 6√2.
    const toks = lex(src.trim().replace(/d\^2\s?([A-Za-zθ])\s*\/\s*d([A-Za-zθ])\^2/g, "(d^2 $1)/(d$2^2)").replace(/([0-9A-Za-zπ])\*(?=(?:sqrt|cbrt)\()/g, "$1 "));
    if (!toks) throw new Error("lex");
    markUnits(toks);
    const p = new P(toks);
    const body = p.seq(false);
    if (p.i < toks.length) throw new Error("trailing");
    return `<math displaystyle="true">${body}</math>`;
  } catch {
    return `<span class="math-raw">${esc(src)}</span>`;
  }
}
