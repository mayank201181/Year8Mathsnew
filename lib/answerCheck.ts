// ---------------------------------------------------------------------------
// Auto-marking for typed maths answers.
//
//   correct   — right value in an acceptable form
//   close     — right value but wrong form (e.g. not simplified), or a
//               near-miss worth a retry; does NOT count as a wrong answer
//   incorrect — wrong
//   invalid   — could not read the input as the expected kind of answer;
//               does not count as an attempt
// ---------------------------------------------------------------------------

import type { AnswerSpec } from "./types.ts";
import {
  bracketFactors,
  completedSquareConstant,
  countTerms,
  dropZeroTerms,
  evalExpr,
  exprEquivalent,
  exprVars,
  extractNumbers,
  fractionDegrees,
  gcd,
  hasCommonFactorInBracket,
  hasGroup,
  hasLooseGroup,
  hasUncombinedTerm,
  hasUnsimplifiedSurd,
  isFactorised,
  normalizeInput,
  parseExpr,
  parseNumberAnswer,
  readMagnitude,
  sharedNumberFactor,
  stripValueLabel,
  type Expr,
} from "./mathParse.ts";

export type CheckStatus = "correct" | "close" | "incorrect" | "invalid";

export interface CheckResult {
  status: CheckStatus;
  /** Short, kind feedback for the learner. */
  feedback?: string;
}

const EPS = 1e-9;

function near(a: number, b: number, tol?: number): boolean {
  const scale = Math.max(Math.abs(a), Math.abs(b));
  const small = scale > 0 && scale < 1e-6;
  const floor = small ? 1e-12 * scale : 1e-12;
  const t = tol ?? EPS * (small ? scale : Math.max(1, scale));
  return Math.abs(a - b) <= t + floor;
}

function fmt(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(parseFloat(n.toPrecision(10)));
}

/** Canonical display string for an answer spec (may contain {{ }} maths markup). */
export function displayAnswer(spec: AnswerSpec): string {
  if (spec.display) return spec.display;
  switch (spec.type) {
    case "number":
      return fmt(spec.value).replace(/^-/, "−");
    case "fraction": {
      const neg = spec.n * spec.d < 0;
      const n = Math.abs(spec.n), d = Math.abs(spec.d);
      if (spec.form === "mixed" && n > d) {
        const w = Math.floor(n / d), r = n % d;
        return `{{${neg ? "-" : ""}${w}${r ? ` ${r}/${d}` : ""}}}`;
      }
      return `{{${neg ? "-" : ""}${n}/${d}}}`;
    }
    case "list":
      return spec.values.map(fmt).join(spec.ordered ? ", " : ", ").replace(/-/g, "−");
    case "ratio":
      return spec.parts.map(fmt).join(" : ");
    case "expression":
      return `{{${spec.expr}}}`;
    case "text":
      return spec.accept[0] ?? "";
  }
}

/** Normalise free text for comparison. */
export function normText(s: string): string {
  return normalizeInput(s)
    .toLowerCase()
    .replace(/(\d)\s+(?=\d+\/\d)/g, "$1_") // "2 1/2" is not "21/2"
    .replace(/\s+/g, "")
    .replace(/=>/g, ">=").replace(/=</g, "<=")
    .replace(/\.$/, "")
    .replace(/[“”"'‘’′]/g, "");
}

export function checkAnswer(spec: AnswerSpec, raw: string): CheckResult {
  const input = (raw ?? "").trim();
  if (!input) return { status: "invalid", feedback: "Type an answer first." };
  try {
    switch (spec.type) {
      case "number":
        return noLetter(checkNumber(spec, input), input);
      case "fraction":
        return noLetter(checkFraction(spec, input), input);
      case "list":
        return checkList(spec, input);
      case "ratio":
        return checkRatio(spec, input);
      case "expression":
        return checkExpression(spec, input);
      case "text":
        return checkSentence(spec, input);
    }
  } catch {
    return { status: "invalid", feedback: "I couldn't read that — try writing it another way." };
  }
}

/** `e` with π (parsed as the number Math.PI) replaced by an approximation such as 3.14. */
function withPi(e: Expr, pi: number): Expr {
  switch (e.t) {
    case "num": return e.v === Math.PI ? { t: "num", v: pi } : e;
    case "var": return e;
    case "neg": case "group": case "fn": return { ...e, a: withPi(e.a, pi) };
    default: return { ...e, a: withPi(e.a, pi), b: withPi(e.b, pi) };
  }
}

/**
 * The values of a number typed with π, like "12π" or "x = 12π cm", using the π button,
 * π = 3.14 and π = 22/7 (questions use all three); null if there's no π in it.
 */
function piNumberValues(input: string): number[] | null {
  const s = stripEquation(input);
  if (!input.includes("π") && !/(?<![a-z])pi(?![a-z])/i.test(s)) return null;
  for (const text of [s, stripTrailingUnit(s, new Set())]) {
    const e = text === null ? null : parseExpr(text);
    if (e && exprVars(e).size === 0) return [Math.PI, 3.14, 22 / 7].map((pi) => evalExpr(withPi(e, pi), {}));
  }
  return null; // "6 pieces", "17 pupils" — not π after all
}

/** True if `v` rounds to `target` at the accuracy `target` is written to (37.699 → 37.7). */
function roundsTo(v: number, target: number): boolean {
  const text = String(target);
  if (text.includes("e")) return false;
  const dp = text.split(".")[1]?.length ?? 0;
  return Math.abs(v - target) <= 0.5 * 10 ** -dp + 1e-9;
}

/**
 * Answers with a size word. "68 thousand" is right for 68 000. An answer kept in the unit it is shown in
 * (4.8, shown as "4.8 billion") is "close" written out in full, and wrong as "4.8 million".
 */
function checkMagnitude(spec: Extract<AnswerSpec, { type: "number" }>, input: string): CheckResult | null {
  const typed = readMagnitude(input);
  const shown = spec.display ? readMagnitude(spec.display) : null;
  const unit = shown && near(shown.value, spec.value, Math.max(spec.tolerance ?? 0, 0.05 * Math.abs(spec.value))) ? shown.mult : 1;
  if (!typed) {
    const p = unit === 1 ? null : parseNumberAnswer(input);
    if (!p || !near(p.value / unit, spec.value, spec.tolerance)) return null;
    const word = unit === 1e3 ? "thousands" : unit === 1e6 ? "millions" : unit === 1e9 ? "billions" : "the unit asked for";
    return { status: "close", feedback: `Right value — now write it in ${word}.` };
  }
  if (near((typed.value * typed.mult) / unit, spec.value, spec.tolerance)) return { status: "correct" };
  if (unit !== 1 && typed.mult !== unit && near(typed.value, spec.value, spec.tolerance)) {
    return { status: "incorrect", feedback: "Right digits, wrong size — is it thousands, millions or billions?" };
  }
  return null;
}

/** An answer shown as a three-figure bearing with a leading zero: "057°". */
const BEARING_WITH_ZERO = /^0\d{1,2}(?:\.\d+)?°/;

/** "-5x" typed for the gradient −5, or "3x" for "3 times": the right number, with a letter that isn't part of it. */
function noLetter(r: CheckResult, input: string): CheckResult {
  return r.status === "correct" && /\d\s*[xyzn]$/.test(input) ? { status: "close", feedback: "Right number — now write it without the letter." } : r;
}

const PREFIX: Record<string, number> = { p: 1e-12, n: 1e-9, μ: 1e-6, u: 1e-6, m: 1e-3, c: 1e-2, d: 1e-1, "": 1, k: 1e3, M: 1e6, G: 1e9 };

/** The unit after a number, split into its prefix and the rest: "9.5 kJ" → k + J, "3 cm²" → c + m^2. Only properly written SI units. */
function unitOf(text: string): { prefix: string; base: string; power: number; rest: string; text: string } | null {
  const tail = normalizeInput(text.replace(/\{\{|\}\}/g, "")).replace(/μ|µ/g, "μ").match(/^[^a-zμΩ]*?[\d.)]\s*([a-zμΩ].*?)\.?$/i)?.[1];
  const m = tail?.match(/^(p|n|μ|u|m|c|d|k|M|G)?(Pa|Hz|eV|Wh|mol|Ω|[mgsNJWVACFT])(?:\^?([23]))?(?![a-zA-Z])(.*)$/);
  return tail && m ? { prefix: m[1] ?? "", base: m[2], power: Number(m[3] ?? 1), rest: m[4].replace(/\s+/g, ""), text: tail } : null;
}

/** "9.5 kJ" for 9500 J is the right amount in another unit; "9500 kJ" is the right number with the wrong one. */
function checkOtherUnit(spec: Extract<AnswerSpec, { type: "number" }>, input: string, value: number): CheckResult | null {
  const want = spec.display ? unitOf(spec.display) : null, got = want && unitOf(input);
  if (!want || !got || got.base !== want.base || got.power !== want.power || got.rest !== want.rest || got.prefix === want.prefix) return null;
  const scale = (PREFIX[got.prefix] / PREFIX[want.prefix]) ** got.power;
  if (near(value * scale, spec.value, Math.max(spec.tolerance ?? 0, 1e-9 * Math.abs(spec.value)))) return { status: "close", feedback: `Right amount — now give it in ${want.text}.` };
  if (near(value, spec.value, spec.tolerance)) return { status: "close", feedback: `Right number, but check the unit: it should be ${want.text}, not ${got.text}.` };
  return null;
}

/** A sum left unworked, such as (ln 5)/0.18, √2 or 3 × 4 → its value; null if it isn't one. */
function sumValue(input: string): number | null {
  const s = stripEquation(input)
    .replace(/\b(ln|log)\s*(?:\(\s*(\d+(?:\.\d+)?)\s*\)|(\d+(?:\.\d+)?))/gi, (_m, f: string, x: string, y: string) => `(${(/^ln$/i.test(f) ? Math.log : Math.log10)(Number(x ?? y))})`);
  const e = parseExpr(s);
  const v = e && exprVars(e).size === 0 ? evalExpr(e, {}) : NaN;
  return Number.isFinite(v) ? v : null;
}

/** 19 for 19.2, 8.9 for 8.94, 1300 for 1298: the right value, rounded further than asked. */
function roundedTooFar(typed: number, target: number): boolean {
  if (typed === 0 || (Number.isInteger(target) && Math.abs(target) < 1000)) return false;
  return [2, 3, 4, 5].some((k) => near(typed, Number(target.toPrecision(k)))) && !near(typed, target);
}

function checkNumber(spec: Extract<AnswerSpec, { type: "number" }>, input: string): CheckResult {
  // "minus 1" and "plus 7" are the same numbers in words.
  const said = input
    .replace(/^\s*(?:minus|negative)\s+(?=[\d.])/i, "-")
    .replace(/^\s*(?:plus|positive)\s+(?=[\d.])/i, "");
  if (said !== input) return checkNumber(spec, said);
  // "±0.3" for an uncertainty of 0.3, "16% decrease" for 16: the right number with something added.
  const twoToOne = input.match(/^\s*(\d+(?:\.\d+)?)\s*:\s*1\s*$/); // "2 : 1" for a ratio of 2
  if (twoToOne) return checkNumber(spec, twoToOne[1]);
  const plain = input.replace(/^\s*(?:±|\+\s*\/?\s*[-−–])\s*(?=[\d.])/, "").replace(/%\s*(?:decrease|increase|drop|fall|rise|loss|profit|gain|more|less|off|discount|reduction)\.?\s*$/i, "%");
  if (plain !== input.trim() && plain !== input) {
    const r = checkNumber(spec, plain);
    return r.status === "correct" ? { status: "close", feedback: "Right number — now type just the number, on its own." } : r;
  }
  const sized = checkMagnitude(spec, input);
  if (sized) {
    return spec.standardForm && sized.status === "correct"
      ? { status: "close", feedback: "Right value — now write it in standard form, A × 10^n with 1 ≤ A < 10." }
      : sized;
  }
  const pi = piNumberValues(input);
  if (pi !== null) {
    if (pi.some((v) => near(v, spec.value, spec.tolerance) || roundsTo(v, spec.value))) {
      return { status: "close", feedback: "That's the exact value in terms of π — now work it out as a decimal, rounded as the question asks." };
    }
    return { status: "incorrect" };
  }
  const p = parseNumberAnswer(input);
  if (!p) {
    const sum = sumValue(input);
    if (sum !== null && (near(sum, spec.value, spec.tolerance) || roundsTo(sum, spec.value))) {
      return { status: "close", feedback: "Right value — now work it out and type the number, rounded as the question asks." };
    }
    // "4.8 x 10-4": the power sign is missing.
    if (/(?:[x×*]|\be)\s*10\s*[-−–]\s*\d+/i.test(input)) return { status: "invalid", feedback: "Type powers with ^, like 4.8 × 10^-4." };
    // Maybe they wrote a list or an expression.
    return { status: "invalid", feedback: "Type a single number, like 12, −3.5 or 3/4." };
  }
  const other = checkOtherUnit(spec, input, p.value);
  if (other) return other;
  const allowFraction = spec.allowFraction !== false;
  // standardForm: false marks a "write it as an ordinary number" question, where 5.3 × 10^4 isn't an answer.
  if (spec.standardForm === false && p.standardForm && near(p.value, spec.value, spec.tolerance)) {
    return { status: "close", feedback: "Right value — now write it as an ordinary number." };
  }
  // "−56 ÷ 8" typed for −7: the sum, not its answer.
  if (p.kind === "fraction" && (input.includes("÷") || Number.isInteger(p.value)) && near(p.value, spec.value, spec.tolerance)) {
    return { status: "close", feedback: "Right calculation — now work it out." };
  }
  if (!allowFraction && p.frac) {
    if (near(p.value, spec.value, spec.tolerance)) {
      return { status: "close", feedback: "Right value — now write it as a decimal." };
    }
    return { status: "incorrect" };
  }
  if (spec.standardForm) {
    const tol = spec.tolerance ?? EPS * Math.abs(spec.value);
    if (near(p.value, spec.value, tol)) {
      const m = p.standardForm ? Math.abs(p.standardForm.mantissa) : NaN;
      if (!(m >= 1 && m < 10)) {
        return { status: "close", feedback: "Right value — now write it in standard form, A × 10^n with 1 ≤ A < 10." };
      }
      return { status: "correct" };
    }
    if (spec.value !== 0 && near(p.value, -spec.value, tol)) {
      return { status: "incorrect", feedback: "Check the sign (+ or −)." };
    }
    if (spec.value !== 0 && Math.abs(p.value - spec.value) <= 0.01 * Math.abs(spec.value)) {
      return { status: "close", feedback: "Very close — check your rounding or the accuracy asked for." };
    }
    return { status: "incorrect" };
  }
  if (near(p.value, spec.value, spec.tolerance)) {
    if (BEARING_WITH_ZERO.test(spec.display ?? "") && !/^\D*\d{3}(?!\d)/.test(input)) {
      return { status: "close", feedback: "Right direction — but a bearing needs three figures, so put a zero in front." };
    }
    return { status: "correct" };
  }
  if (/%\s*$/.test(input) && Math.abs(spec.value) < 10 && !/%/.test(spec.display ?? "") && near(p.value / 100, spec.value, spec.tolerance)) {
    return { status: "close", feedback: "Right value — now write it as a decimal or a fraction, not a percentage." };
  }
  if (spec.value !== 0 && near(p.value, -spec.value, spec.tolerance)) {
    return { status: "incorrect", feedback: "Check the sign (+ or −)." };
  }
  // Rounding near-miss: within 1% (but not equal) — likely a rounding slip.
  // Only when decimals are involved: 99 for 100 is simply wrong, not a rounding issue.
  if (roundedTooFar(p.value, spec.value)) {
    return { status: "close", feedback: "That's rounded too far — give it to the accuracy asked for." };
  }
  // One step out in the last figure: 7.5 for 7.4.
  const step = 10 ** -(String(spec.value).split(".")[1]?.length ?? 0);
  if (!Number.isInteger(spec.value) && Math.abs(p.value - spec.value) <= 1.05 * step && Math.abs(p.value - spec.value) <= 0.025 * Math.abs(spec.value)) {
    return { status: "close", feedback: "Very close — check your rounding or the accuracy asked for." };
  }
  const bothWhole = Number.isInteger(spec.value) && Number.isInteger(p.value);
  if (!bothWhole && spec.value !== 0 && Math.abs(p.value - spec.value) <= 0.01 * Math.abs(spec.value)) {
    return { status: "close", feedback: "Very close — check your rounding or the accuracy asked for." };
  }
  return { status: "incorrect" };
}

function checkFraction(spec: Extract<AnswerSpec, { type: "fraction" }>, input: string): CheckResult {
  const target = spec.n / spec.d;
  const p = parseNumberAnswer(input);
  if (!p) return { status: "invalid", feedback: "Type a fraction like 3/4 or a mixed number like 1 1/2." };
  if (!p.frac) {
    // Integer or decimal typed.
    if (p.kind === "integer" && Number.isInteger(target) && near(p.value, target)) return { status: "correct" };
    if (near(p.value, target, 1e-9)) {
      if (spec.allowDecimal) return { status: "correct" };
      return { status: "close", feedback: "Right value — now write it as a fraction." };
    }
    if (/%\s*$/.test(input) && near(p.value / 100, target, 1e-9)) {
      return { status: "close", feedback: "Right value — now write it as a fraction." };
    }
    const dp = input.match(/\.(\d+)/)?.[1].length ?? 0;
    if (spec.allowDecimal && dp >= 2 && Math.abs(p.value - target) <= 0.5 * 10 ** -dp + 1e-12) {
      return { status: "close", feedback: "That's a rounded decimal — now give the exact fraction." };
    }
    return { status: "incorrect" };
  }
  // Exact rational comparison: (whole*d + n)/d with sign.
  const f = p.frac;
  const num = (f.whole * f.d + f.n) * (f.negative ? -1 : 1);
  const den = f.d;
  const equal = num * spec.d === spec.n * den;
  if (!equal) {
    if (spec.n !== 0 && num * spec.n === spec.d * den) {
      return { status: "incorrect", feedback: "That's the reciprocal — is it upside down?" };
    }
    if (num * spec.d === -spec.n * den && spec.n !== 0) {
      return { status: "incorrect", feedback: "Check the sign (+ or −)." };
    }
    return { status: "incorrect" };
  }
  if (spec.form === "mixed" && Math.abs(num) > den && p.kind !== "mixed") {
    return { status: "close", feedback: "Right value — now write it as a mixed number." };
  }
  if (spec.form === "improper" && p.kind === "mixed") {
    return { status: "close", feedback: "Right value — now write it as an improper (top-heavy) fraction." };
  }
  if (spec.simplest && gcd(f.n, f.d) !== 1) {
    return { status: "close", feedback: "Equivalent — but simplify it fully." };
  }
  if (spec.simplest && p.kind === "mixed" && f.n >= f.d) {
    return { status: "close", feedback: "Equivalent — tidy the mixed number (the fraction part should be less than 1)." };
  }
  return { status: "correct" };
}

function isPrimeInt(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

/** "2^3 × 3 × 5" (or "360 = 2³ × 3 × 5") → [2, 2, 2, 3, 5]; null if it isn't a product of powers. */
function expandPowerProduct(input: string): number[] | null {
  const s = normalizeInput(input)
    .replace(/^\d+\s*=\s*/, "")
    .replace(/(\d)\s*[xX]\s*(?=\d)/g, "$1*");
  if (s.includes(",") || !/[*^]/.test(s)) return null;
  const out: number[] = [];
  for (const part of s.split("*")) {
    const m = part.trim().match(/^(\d+)(?:\s*\^\s*\(?\s*(\d+)\s*\)?)?$/);
    if (!m) return null;
    const e = m[2] === undefined ? 1 : Number(m[2]);
    if (e < 1 || e > 30) return null;
    for (let i = 0; i < e; i++) out.push(Number(m[1]));
  }
  return out;
}

/** "1) 603 2) 302" or "1. 603, 2. 302" → "603, 302": the question's own part numbers typed with the answers. */
function dropPartNumbers(input: string, n: number): string | null {
  let s = normalizeInput(input);
  const out: string[] = [];
  const label = (i: number) => String.raw`\(?${i}(?:\)|[.:](?=\s))\s*`;
  for (let i = 1; i <= n; i++) {
    const m = s.match(new RegExp(`^[\\s,;]*${label(i)}`));
    if (!m) return null;
    s = s.slice(m[0].length);
    const next = i < n ? s.search(new RegExp(`[\\s,;]${label(i + 1)}`)) : s.length;
    if (next < 0) return null;
    out.push(s.slice(0, next));
    s = s.slice(next);
  }
  return out.join(", ");
}

function checkList(spec: Extract<AnswerSpec, { type: "list" }>, typedIn: string): CheckResult {
  // "y = −2, x = 3" names its values, so read it as (3, −2).
  const yx = spec.ordered && spec.values.length === 2 ? typedIn.match(/^\s*y\s*=\s*([^,;=]+?)\s*(?:,|;|\band\b|\s)\s*x\s*=\s*([^,;=]+)$/i) : null;
  const input = yx ? `${yx[2]}, ${yx[1]}` : typedIn;
  // A list of prime factors may be typed as a product in index form.
  const product = !spec.ordered && spec.values.length > 1 && spec.values.every(isPrimeInt) ? expandPowerProduct(input) : null;
  let got = product ?? extractNumbers(input);
  if (!product && got?.length !== spec.values.length) {
    // "1,400" or "7 560" may be one number with thousands separators, not two values.
    const alt = extractNumbers(input, true);
    if (alt?.length === spec.values.length) got = alt;
  }
  if (got?.length !== spec.values.length && spec.values.length > 1) {
    const bare = dropPartNumbers(input, spec.values.length);
    const alt = bare === null ? null : extractNumbers(bare);
    if (alt?.length === spec.values.length) got = alt;
  }
  if (!got) return { status: "invalid", feedback: "Separate your answers with commas, e.g. 28, 35." };
  if (got.length !== spec.values.length) {
    const feedback = `I was expecting ${spec.values.length} value${spec.values.length === 1 ? "" : "s"}.`;
    // Too few values is only "almost" when every value given is one of the answers.
    const pool = [...spec.values];
    const partRight = got.length < spec.values.length && got.every((g) => {
      const i = pool.findIndex((v) => near(g, v, spec.tolerance));
      if (i >= 0) pool.splice(i, 1);
      return i >= 0;
    });
    return { status: partRight ? "close" : "incorrect", feedback };
  }
  if (spec.ordered) {
    const ok = spec.values.every((v, i) => near(got[i], v, spec.tolerance));
    if (ok) return { status: "correct" };
    const reversed = spec.values.every((v, i) => near(got[got.length - 1 - i], v, spec.tolerance));
    if (reversed && spec.values.length === 2) {
      // "(3, −2)" is a coordinate pair; "(a) 12, (b) 5" is two separate answers.
      const coords = /^[\s{]*\((?!\s*[a-z]\s*\))/i.test(spec.display ?? "");
      return {
        status: "incorrect",
        feedback: coords
          ? "Right numbers, wrong order — (x, y): across first, then up/down."
          : "Right numbers, wrong order. Give them in the order the question asks for.",
      };
    }
    return { status: "incorrect" };
  }
  const remaining = [...got];
  for (const v of spec.values) {
    const i = remaining.findIndex((g) => near(g, v, spec.tolerance));
    if (i < 0) return { status: "incorrect" };
    remaining.splice(i, 1);
  }
  return { status: "correct" };
}

function checkRatio(spec: Extract<AnswerSpec, { type: "ratio" }>, input: string): CheckResult {
  const s = normalizeInput(input).replace(/\bto\b/gi, ":").replace(/^[^\d=]*=\s*/, "").replace(/^(?:the\s+)?ratio\s*(?:is\s*)?/i, "");
  const parts = s.split(":").map((x) => parseNumberAnswer(x.trim()));
  if (parts.length < 2 || parts.some((x) => !x)) {
    return { status: "invalid", feedback: "Write a ratio with colons, like 3 : 4." };
  }
  const got = parts.map((x) => x!.value);
  if (got.length !== spec.parts.length) return { status: "incorrect", feedback: `This ratio has ${spec.parts.length} parts.` };
  const exact = got.every((g, i) => near(g, spec.parts[i]));
  if (exact) return { status: "correct" };
  // Proportional?
  const k = got[0] / spec.parts[0];
  const proportional = Number.isFinite(k) && k !== 0 && got.every((g, i) => near(g, spec.parts[i] * k, 1e-9 * Math.max(1, Math.abs(g))));
  if (proportional) {
    if (spec.simplest) return { status: "close", feedback: "Equivalent — but simplify it fully." };
    return { status: "correct" };
  }
  const reversed = [...got].reverse();
  if (reversed.every((g, i) => near(g, spec.parts[i]))) {
    return { status: "incorrect", feedback: "Right numbers, wrong order — keep the order the question uses." };
  }
  return { status: "incorrect" };
}

/** Names a learner may put before an expression: y, OP, |OP|, uₙ, Sₙ, nth term, f(x), f′(x), f⁻¹(x), gf(x), dy/dx, d²y/dx². */
const LHS_LABEL =
  /^(?:[a-zθ]|\|?[A-Z]{2}\|?|(?:the\s+)?n\s*th\s+term|[suvat]_?[a-z0-9]+|[suvat]\([a-z]\)|mx\s*\+\s*c|d(?:\^2)?\s?[a-z]\s*\/\s*d[a-z](?:\^2)?|[fgh]['′’]{1,2}\s*(?:\([a-z]\))?|[fgh]\s*\^?\s*[({]?\s*-\s*1\s*[)}]?\s*(?:\([a-z]\))?|[fgh]{1,2}\s*\([a-z]\))$/i;
/** "Area = 24π", "curved surface area = …". */
const QUANTITY_LABEL = /^(?:(?:total|curved|sector|segment|exact|minor|major)\s+)*(?:surface\s+)?(?:area|volume|perimeter|length|arc(?:\s+length)?|answer|height|radius|gradient|derivative|expression)$/i;

/** arg(z), |z|, (f∘g)(x), f(g(x)), R(x), Δy: other names for the thing being worked out. */
const NAME_LABEL = /^(?:\|[^|=]{1,8}\||(?:arg|mod|Re|Im|[a-zα-ωΑ-Ω]{1,2}(?:_?[a-z0-9]{1,3})?|\(\s*[a-z]\s*[∘o.]\s*[a-z]\s*\))['′’]{0,2}(?:\s*\(\s*-?[a-z0-9]+(?:\s*\(\s*-?[a-z0-9]+\s*\))?\s*\)|\s+[a-z])?)$/i;

function stripEquation(input: string): string {
  const s = normalizeInput(input).replace(/\s*\+\s*\.{2,}$/, "");
  if (!s.includes("=")) return s;
  const sides = s.split("=");
  if (sides.length !== 2) return s;
  const [l, r] = sides.map((x) => x.trim());
  if (!l || LHS_LABEL.test(l) || QUANTITY_LABEL.test(l) || NAME_LABEL.test(l)) return r;
  if (LHS_LABEL.test(r)) return l;
  if (/^[a-z]{3,}(?: [a-z]{2,}){0,4}$/i.test(l)) return r; // "seats = 4n + 2", "number of sticks = 3n + 1"
  return s;
}

/** "60 + 9π m²" → "60 + 9π" when the unit's letters aren't variables of the answer. */
function stripTrailingUnit(input: string, vars: Set<string>): string | null {
  const text = normalizeInput(input);
  const m = text.match(/^(.*?\S)\s*(?:\b(?:square|sq|cubic)\.?\s+)?(mm|cms?|km|m|ml|l|kg|g|units?|(?:centi|milli|kilo)?met(?:re|er)s?|degrees|°)(\s*\^?\s*[23]|\s+squared|\s+cubed)?\.?$/i);
  if (!m) {
    // "4n + 2 seats": a plain word after the answer isn't part of the algebra.
    const w = text.match(/^(.*[^a-z\s])\s*\s([a-z]{3,}(?:\s+[a-z]{2,}){0,2})\.?$/i) ?? text.match(/^(.*\S)\s([a-z]{4,}(?:\s+[a-z]{2,}){0,2})\.?$/i);
    return w ? w[1] : null;
  }
  if (m[2].length <= 2) for (const ch of m[2].toLowerCase()) if (vars.has(ch)) return null;
  return m[1];
}

function checkExpression(spec: Extract<AnswerSpec, { type: "expression" }>, input: string): CheckResult {
  const expected = parseExpr(stripEquation(spec.expr));
  if (!expected) return { status: "invalid", feedback: "This question's answer couldn't be checked automatically." };
  let got = parseExpr(stripEquation(input));
  if (!got || !exprEquivalent(expected, got)) {
    // Allow a unit typed after the answer, e.g. "60 + 9π m²".
    const unitless = stripTrailingUnit(input, exprVars(expected));
    const retry = unitless === null ? null : parseExpr(stripEquation(unitless));
    if (retry && exprEquivalent(expected, retry)) got = retry;
  }
  // "16 cm + 2π cm", "(16 + 2π) cm": a unit on every term.
  if ((!got || !exprEquivalent(expected, got)) && exprVars(expected).size === 0) {
    const bare = parseExpr(stripEquation(input.replace(/(?<![a-z])(?:mm|cm|km|m)(?:\s*(?:\^\s*)?[23]|[²³])?(?![a-z])/gi, " ")));
    if (bare && exprEquivalent(expected, bare)) got = bare;
  }
  while (got && got.t === "group") got = got.a;
  if (got) got = dropZeroTerms(got); // "12 + 0i"
  // "5 x (n + 7)": the letter x typed for × when the answer has no x in it.
  if (got && !exprEquivalent(expected, got) && !exprVars(expected).has("x") && exprVars(got).has("x")) {
    const times = parseExpr(stripEquation(stripTrailingUnit(input, exprVars(expected)) ?? input).replace(/x/gi, "*"));
    if (times && exprEquivalent(expected, times)) got = times;
  }
  // "6a squared" → 6a^2
  if (/[a-z)\d]\s+(?:squared|cubed)\b/i.test(input) && !(got && exprEquivalent(expected, got))) {
    const said = parseExpr(stripEquation(input).replace(/\s+squared\b/gi, "^2").replace(/\s+cubed\b/gi, "^3"));
    if (said && exprEquivalent(expected, said)) got = said;
  }
  if (!got) {
    return { status: "invalid", feedback: "I couldn't read that expression. Use * or nothing for ×, ^ for powers, e.g. 3x^2 + 2(x − 1)." };
  }
  // Exact surd or π expected, decimal approximation typed.
  if (/sqrt|pi/i.test(normalizeInput(spec.expr)) && !/sqrt|pi/i.test(normalizeInput(input)) && exprVars(expected).size === 0 && exprVars(got).size === 0) {
    const ev = evalExpr(expected, {});
    const gv = evalExpr(got, {});
    if (Number.isFinite(ev) && Number.isFinite(gv) && Math.abs(ev - gv) <= 0.01 * Math.max(1, Math.abs(ev))) {
      return { status: "close", feedback: /pi/i.test(normalizeInput(spec.expr)) ? "Close decimal — but leave your answer in terms of π." : "Close decimal — but leave your answer in exact surd form using √ or sqrt(...)." };
    }
  }
  if (!exprEquivalent(expected, got)) {
    // "10a5" typed for 10a⁵: if reading the digits as powers is right, ask for the ^ instead of marking it wrong.
    const typed = normalizeInput(input);
    const powered = typed.replace(/([a-z)])\s?(\d+)/gi, "$1^$2");
    if (powered !== typed && normalizeInput(spec.expr).includes("^")) {
      const p = parseExpr(stripEquation(powered));
      if (p && exprEquivalent(expected, p)) {
        return { status: "close", feedback: "That looks right — but type powers with ^, so a⁵ is a^5." };
      }
    }
    // "3x^-1/2" typed for 3x^(-1/2).
    const bracketed = typed.replace(/\^\s*(-?\s*\d+)\s*\/\s*(\d+)/g, "^($1/$2)");
    if (bracketed !== typed) {
      const p = parseExpr(stripEquation(bracketed));
      if (p && exprEquivalent(expected, p)) return { status: "close", feedback: "That looks right — but put a fractional power in brackets, like x^(1/2)." };
    }
    // "(3x − 11)/(x + 3)(x − 2)" or "3x − 6/x + 3": the right fraction with its brackets left off.
    const sides = stripEquation(input).split("/");
    const whole = sides.length === 2 ? parseExpr(`(${sides[0]})/(${sides[1]})`) : null;
    if (whole && exprEquivalent(expected, whole)) {
      return { status: "close", feedback: "Nearly — put brackets round the whole top and the whole bottom of your fraction, so we read it as one fraction." };
    }
    return { status: "incorrect" };
  }
  // "In terms of π": a calculator decimal has the right value but not the asked-for form.
  if (/pi/i.test(normalizeInput(spec.expr)) && !/pi/i.test(normalizeInput(input))) {
    return { status: "close", feedback: "Right value — but leave your answer in terms of π (keep π as a symbol)." };
  }
  const form = spec.form ?? "any";
  if (form === "factorised" && !isFactorised(got)) {
    return { status: "close", feedback: "That's equivalent — but it isn't factorised. Take out the common factor into a bracket." };
  }
  if (form === "factorised" && hasCommonFactorInBracket(got) && !hasCommonFactorInBracket(expected)) {
    return { status: "close", feedback: "Equivalent and factorised — but not fully. There's still a common factor inside the bracket." };
  }
  if (form === "factorised" && bracketFactors(got) < bracketFactors(expected)) {
    return { status: "close", feedback: "Equivalent — but not fully factorised. Look inside the bracket: can it be factorised again?" };
  }
  if (form === "expanded" && hasGroup(got)) {
    return { status: "close", feedback: "That's equivalent — now multiply out the brackets." };
  }
  if (form === "expanded" && countTerms(got) > countTerms(expected)) {
    return { status: "close", feedback: "That's equivalent — but collect the like terms to simplify fully." };
  }
  // "Write in the form a(x + p)² + q": the question retyped, or 3((x + 2)² − 4) + 5, has the right value but isn't finished.
  const square = form === "any" || form === "simplified" ? completedSquareConstant(expected) : null;
  if (square !== null) {
    const typedSquare = completedSquareConstant(got);
    if (typedSquare === null || !near(typedSquare, square) || countTerms(got) > countTerms(expected)) {
      return { status: "close", feedback: "That's equivalent — but it isn't finished completed-square form yet: one squared bracket (the only place the letter appears) and one number." };
    }
  }
  if (form === "simplified") {
    const want = fractionDegrees(expected), have = fractionDegrees(got);
    if (want && have && have[1] > 0 && (have[0] > want[0] || have[1] > want[1])) {
      return { status: "close", feedback: "That's equivalent — but the top and bottom still share a factor. Factorise them and cancel it." };
    }
    if (sharedNumberFactor(got) > 1 && sharedNumberFactor(expected) === 1) {
      return { status: "close", feedback: `That's equivalent — but ${sharedNumberFactor(got)} still divides the whole top and the whole bottom.` };
    }
    if (hasLooseGroup(got) && !hasGroup(expected)) {
      return { status: "close", feedback: "That's equivalent — now remove the brackets and simplify." };
    }
    if (hasUnsimplifiedSurd(got) && !hasUnsimplifiedSurd(expected)) {
      return { status: "close", feedback: "Right value — now simplify the surd fully, with no surd in the denominator." };
    }
    if (countTerms(got) > countTerms(expected)) {
      return { status: "close", feedback: expected.t === "div" ? "That's equivalent — but write it as one fraction." : "That's equivalent — but collect the like terms to simplify fully." };
    }
  }
  if ((form === "simplified" || form === "expanded") && hasUncombinedTerm(got) && !hasUncombinedTerm(expected)) {
    return { status: "close", feedback: "That's equivalent — now finish each term: multiply or cancel the numbers, and combine powers of the same letter." };
  }
  return { status: "correct" };
}

/** The two sides of an equation of a line, as left − right; null if it isn't one equation in x and y. */
function equationExpr(s: string): Expr | null {
  if (/[<>!≠]/.test(s)) return null;
  const sides = normalizeInput(s).split("=");
  const [l, r] = sides.length === 2 ? sides.map((x) => parseExpr(x)) : [null, null];
  const e: Expr | null = l && r ? { t: "sub", a: l, b: r } : null;
  return e && [...exprVars(e)].every((v) => v === "x" || v === "y") ? e : null;
}

/** "y = −x + 0", "2y = −2x" and "x + y = 0" are all the line y = −x: one side minus the other is always the same multiple. */
function sameLine(a: Expr, b: Expr): boolean {
  let k: number | null = null;
  for (const [x, y] of [[1.37, 2.21], [-0.73, 3.17], [2.9, -1.93], [-2.41, -0.46], [0.61, 5.3]]) {
    const va = evalExpr(a, { x, y }), vb = evalExpr(b, { x, y });
    if (!Number.isFinite(va) || !Number.isFinite(vb) || Math.abs(vb) < 1e-9) return false;
    if (k === null) k = va / vb;
    if (Math.abs(k) < 1e-9 || Math.abs(va - k * vb) > 1e-7 * Math.max(1, Math.abs(va))) return false;
  }
  return k !== null;
}

/** Number of single-letter changes between two words (stops counting at 3). */
function letterSlips(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let before: number[] = [];
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      // Two letters swapped ("paralell") count once.
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    before = row;
    row = next;
  }
  return Math.min(row[b.length], 3);
}

/** What is left of a whole-sentence answer: "It is a triangular prism" → "triangular prism", "The mirror line is y = −x" → "y = −x". */
function keyWords(s: string): string {
  return normalizeInput(s)
    .replace(/^(?:it|this|that|the answer|answer)(?:\s*['’]s|\s+is|\s*[:=])\s+/i, "")
    .replace(/^(?:(?:the|an?)\s+)?(?:(?:equation|mirror|line|of|the|is)\b[\s:]*)+(?=[a-z\d(-]+.*=)/i, "")
    .replace(/^(?:an?|the)\s+/i, "");
}

/** Other ways to type a listed answer: "Mercury (Hg)", "on the y-axis", "T, A, C, G", "the bearing is 052°", "5 = x", "x = 5.0". */
function otherWording(spec: Extract<AnswerSpec, { type: "text" }>, input: string): boolean {
  const list = spec.display ? [...spec.accept, spec.display] : spec.accept;
  const plain = (t: string) => normText(t).replace(/(?<=[a-z])-(?=[a-z])/g, ""); // "y-axis" and "y axis"
  const has = (t: string) => list.some((a) => plain(a) === plain(t));
  const typed = normalizeInput(input).replace(/\.$/, "");
  if (/[a-z]-[a-z]|[a-z] [a-z]/i.test(typed) && has(typed)) return true;
  const named = input.trim().match(/^(.+?)\s*\(\s*([^()\s]{1,12})\s*\)\.?$/);
  if (named && has(named[1]) && (has(named[2]) || /^[A-Z][A-Za-z0-9₀-₉⁰¹²³⁴-⁹⁺⁻+-]*$/.test(named[2]))) return true;
  const place = typed.replace(/^(?:on|in|at|to|by|from)\s+(?:the\s+)?/i, "");
  if (place !== typed && has(place)) return true;
  const bases = (t: string) => t.toUpperCase().replace(/[\s,;|/.-]+/g, "");
  if (list.some((a) => (a === a.toUpperCase() || bases(a).length >= 5) && /^[ACGTU]{3,}$/.test(bases(a)) && bases(a) === bases(typed))) return true;
  const bearing = (t: string) => normalizeInput(t).match(/^(?:=\s*)?(?:(?:the\s+)?bearing\s*(?:is|of|=|:)?\s*|it\s+is\s+)?(\d{3}(?:\.\d+)?)\s*(?:°|deg(?:ree)?s?)?\.?$/i)?.[1];
  const b = bearing(typed);
  if (b && list.some((a) => /^\d{3}(?:\.\d+)?\s*°?$/.test(a.trim()) && bearing(a) === b)) return true;
  const line = (t: string) => {
    const m = normalizeInput(t).match(/^(?:([a-z])\s*=\s*(-?\d+(?:\.\d+)?)|(-?\d+(?:\.\d+)?)\s*=\s*([a-z]))$/i);
    return m ? `${(m[1] ?? m[4]).toLowerCase()}=${Number(m[2] ?? m[3])}` : null;
  };
  const l = line(typed);
  return l !== null && list.some((a) => line(a) === l);
}

/** If the whole sentence isn't accepted, mark the answer inside it. */
function checkSentence(spec: Extract<AnswerSpec, { type: "text" }>, input: string): CheckResult {
  const r = checkText(spec, input);
  if (r.status !== "correct" && !(spec as { exact?: boolean }).exact && otherWording(spec, input)) return { status: "correct" };
  const again = r.status === "correct" ? r : checkText(spec, keyWords(input));
  return again.status === "incorrect" ? r : again;
}

function checkText(spec: Extract<AnswerSpec, { type: "text" }>, input: string): CheckResult {
  const n = normText(input);
  if (spec.accept.some((a) => normText(a) === n)) return { status: "correct" };
  const line = equationExpr(input);
  if (line && spec.accept.some((a) => { const e = equationExpr(a); return e !== null && sameLine(line, e); })) return { status: "correct" };
  // A slip in spelling a word ("isoceles") isn't a maths mistake: ask for another look, don't take a try.
  if (/^[a-z]{5,}$/.test(n)) {
    const slip = spec.accept.map(normText).some((a) => /^[a-z]{5,}$/.test(a) && a[0] === n[0] && letterSlips(n, a) <= (a.length >= 10 ? 2 : 1));
    if (slip) return { status: "close", feedback: "Very nearly — check your spelling." };
  }
  return { status: "incorrect" };
}

/** Check an answer, then (if wrong) look for a matching trap to give targeted feedback. */
export function checkWithTraps(spec: AnswerSpec, raw: string, traps?: { spec: AnswerSpec; feedback: string }[]): CheckResult {
  let r = checkAnswer(spec, raw);
  // "sector" typed for "vector" is a different word, not a slip, when a trap expects it.
  if (r.status === "close" && spec.type === "text" && traps?.some((t) => checkAnswer(t.spec, raw).status === "correct")) r = { status: "incorrect" };
  if ((r.status !== "incorrect" && r.status !== "close") || !traps?.length) return r;
  // A predicted wrong answer within 1% of the right one is still wrong. An answer that is only unfinished keeps its "almost".
  const status = r.status === "close" && !/^Very close/.test(r.feedback ?? "") ? "close" : "incorrect";
  // "24 thousand" where the answer is shown as "54 thousand tonnes": the trap is written as 24.
  const size = readMagnitude(raw);
  const bare = size && spec.type === "number" && readMagnitude(spec.display ?? "")?.mult === size.mult ? String(size.value) : raw;
  for (const t of traps) {
    try {
      if (checkAnswer(t.spec, bare).status === "correct") return { status, feedback: t.feedback };
    } catch {
      /* ignore bad trap */
    }
  }
  return r;
}

/** A canonical typed string that should satisfy the spec (used by validators). */
export function specSample(spec: AnswerSpec): string {
  switch (spec.type) {
    case "number": {
      if (spec.standardForm) {
        const e = Math.floor(Math.log10(Math.abs(spec.value)));
        return `${parseFloat((spec.value / Math.pow(10, e)).toPrecision(12))} x 10^${e}`;
      }
      if (BEARING_WITH_ZERO.test(spec.display ?? "")) return spec.display!;
      return String(spec.value);
    }
    case "fraction": {
      const g = gcd(spec.n, spec.d) || 1;
      const n = spec.n / g, d = spec.d / g;
      const neg = n * d < 0 ? "-" : "";
      const an = Math.abs(n), ad = Math.abs(d);
      if (spec.form === "mixed" && an > ad) {
        const w = Math.trunc(an / ad), r = an % ad;
        return `${neg}${w}${r ? ` ${r}/${ad}` : ""}`;
      }
      return `${neg}${an}/${ad}`;
    }
    case "list": return spec.values.join(", ");
    case "ratio": return spec.parts.join(":");
    case "expression": return spec.expr;
    case "text": return spec.accept[0] ?? "";
  }
}

/** Self-check used by tests and the content validator: does the canonical answer pass its own spec? */
export function specSelfCheck(spec: AnswerSpec): CheckResult {
  return checkAnswer(spec, specSample(spec));
}
