// ---------------------------------------------------------------------------
// Parsing helpers for learner-typed maths answers.
// Pure functions, no imports — shared by the answer checker, the drills and
// the unit tests (run directly by `node --test`).
// ---------------------------------------------------------------------------

const UNICODE_FRACTIONS: Record<string, string> = {
  "½": "1/2", "⅓": "1/3", "⅔": "2/3", "¼": "1/4", "¾": "3/4", "⅕": "1/5",
  "⅖": "2/5", "⅗": "3/5", "⅘": "4/5", "⅙": "1/6", "⅚": "5/6", "⅐": "1/7",
  "⅛": "1/8", "⅜": "3/8", "⅝": "5/8", "⅞": "7/8", "⅑": "1/9", "⅒": "1/10",
};

const SUPERSCRIPTS: Record<string, string> = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6",
  "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+",
};

const SUBSCRIPTS: Record<string, string> = {
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6",
  "₇": "7", "₈": "8", "₉": "9",
};

/**
 * Normalise typed input: unicode minus/times/divide, superscript powers,
 * unicode fractions, fraction slash, non-breaking spaces, √ and π.
 */
export function normalizeInput(raw: string): string {
  // NFKC turns "½" into "1⁄2" (fraction slash) and "²" into "2" — so handle
  // superscripts and unicode fractions BEFORE normalising.
  let s = (raw ?? "")
    .replace(/[˚º]/g, "°") // the Mac keyboard's look-alikes
    // ⁹⁄₁₀ style vulgar fractions → 9/10
    .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)\s*[⁄∕/]\s*([₀₁₂₃₄₅₆₇₈₉]+)/g, (_m, a: string, b: string) =>
      " " + a.split("").map((c) => SUPERSCRIPTS[c]).join("") + "/" + b.split("").map((c) => SUBSCRIPTS[c]).join(""))
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => "^" + m.split("").map((c) => SUPERSCRIPTS[c]).join(""))
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (c) => SUBSCRIPTS[c])
    .replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞⅑⅒]/g, (c) => " " + UNICODE_FRACTIONS[c]);
  s = s.normalize("NFKC");
  s = s
    .replace(/[−–—‒﹣－]/g, "-") // minus & dashes
    .replace(/[×✕⋅·∙]/g, "*")
    .replace(/÷/g, "/")
    .replace(/[⁄∕]/g, "/") // fraction slash, division slash
    .replace(/[∶]/g, ":")
    .replace(/√/g, "sqrt")
    .replace(/(?<![a-z])cube\s*root\s*(?:of\s*)?(?=[\d(])/gi, "cbrt")
    .replace(/(?<![a-z])(?:square\s*)?root\s*(?:of\s*)?(?=[\d(])/gi, "sqrt") // "7 root 2", "4root2"
    .replace(/π/g, "pi")
    .replace(/[∠∡]\s*/g, "") // "∠ABC = 72°" is read as "ABC = 72°"
    .replace(/[     ​]/g, " ")
    .replace(/[≤⩽]/g, "<=")
    .replace(/[≥⩾]/g, ">=")
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

// ---------------------------------------------------------------------------
// Numbers
// ---------------------------------------------------------------------------

export interface ParsedNumber {
  value: number;
  /** Present when the learner typed a fraction or mixed number. */
  frac?: { whole: number; n: number; d: number; negative: boolean };
  /** Typed as a×10^n. */
  standardForm?: { mantissa: number; exponent: number };
  kind: "integer" | "decimal" | "fraction" | "mixed" | "standard";
}

/** A length unit squared or cubed: cm^2, cm2, m^3, units^2 (² and ³ are already ^2 and ^3). */
const POWER_UNIT = String.raw`(?:mm|cm|dm|m|km|units?)\s*\^?\s*[23]`;

/**
 * A trailing unit such as cm, cm^2, cm², m/s, km/h, g/cm³, %, °, degrees, litres.
 * A power digit is only allowed after a length unit, so "9 or 3" and "9 x 2" are not
 * read as 9 followed by a unit.
 */
const UNIT_TAIL = new RegExp(
  String.raw`^\s*(?:%|°\s*[a-z]?|(?:${POWER_UNIT}|[a-z]{1,12})(?:\s*\/\s*(?:${POWER_UNIT}|[a-z]{1,8}))?)?\s*$`,
  "i",
);

/** Words that change the number or ask for another one: "3 and a half", "5 or more", "2 thirds", "10 out of 12". */
const NUMBER_WORDS = new Set(
  ("or and to x by times plus minus point half halves third thirds quarter quarters fourths fifth fifths sixth sixths " +
    "seventh sevenths eighth eighths ninth ninths tenth tenths hundredths thousandths hundred hundreds thousand thousands million millions billion " +
    "billions trillion trillions dozen bn one two three four five six seven eight nine ten hundredth thousandth millionth millionths billionth billionths remainder rem r over out less more than not no between least most").split(" "),
);

/** A unit in several plain words: "6 square units", "408 square cm", "24 km per hour", "12 red counters". */
function wordyTail(tail: string): boolean {
  const words = tail.trim().toLowerCase().replace(/\.$/, "").split(/\s+/);
  return (
    words.length >= 2 &&
    words.length <= 5 &&
    words.every((w) => (/^[a-z]{1,14}$/.test(w) || /^(?:mm|cm|m|km|units?)\^?[23]$/.test(w)) && !NUMBER_WORDS.has(w))
  );
}

/** One unit in a compound unit: m, s, kg, N, Ω, kΩ, °C, mol… with a power that is written ^-2, -2 or (after m, cm, s…) just 2. */
const SI_UNIT = String.raw`(?:(?:[cdmk]?m|s)[234](?!\d)|(?:°\s*[cfk]?|%|[pnμmcdkg]?(?:m|g|s|n|j|w|v|a|c|f|t|k|l|pa|hz|wb|bq|ev|mol|Ω)|k?wh|ohms?|min|hr?s?|days?|yrs?|years?|rads?|atm|bar|mmhg)(?![a-z])(?:\s*\^\s*\(?\s*[-+]?\s*[1-6]\s*\)?|-[1-6](?!\d))?)`;
/** "m/s^2", "ms-2", "m s^-2", "m/s/s", "kg m/s", "J/(kg °C)", "kJ mol^-1", "W/m^2", "Ω m". */
const COMPOUND_UNIT = new RegExp(String.raw`^\s*\(?\s*${SI_UNIT}(?:(?:\s*(?:[*/.]|per)\s*|\s+|(?=°))\(?\s*${SI_UNIT}\s*\)?)*\s*\)?\.?\s*$`, "i");

/** "18/min", "130/mm²": so many per something. */
const PER_UNIT = new RegExp(String.raw`^\s*\/\s*(?:${POWER_UNIT}|min(?:ute)?s?|s(?:ec(?:ond)?s?)?|h(?:(?:ou)?rs?)?|days?|weeks?|months?|years?|kg|g|m?l|litres?|dm|[ckm]?m|mol|person|hectare)\.?\s*$`, "i");
/** Units run together: "Wm-2", "Jkg-1K-1", "rads-1". */
const RUN_UNIT = /^\s*(?:(?:[pnμmcdk]?(?:mol|rads?|pa|hz|wb|bq|ev|[mgsnjwvacftkl])|Ω){1,4}\^?\(?-[1-4]\)?(?!\d)\s*)+\.?\s*$/i;
/** "7 e⁻" (electrons) and "0.94 × c" (the speed of light). */
const OTHER_TAIL = /^\s*(?:e\s*\^\s*[-+]|\*\s*c)\s*$/i;

/** Is what follows the number only a unit? */
function isUnitTail(typed: string): boolean {
  // "m/s squared" → m/s^2, "newton-metres" → newton metres.
  const tail = typed.replace(/(?<=[a-z]\s*\/\s*(?:[a-z]{1,8})|\b[ck]?m|\bmm)\s+squared\b/i, "^2").replace(/(?<=\b[ck]?m|\bmm)\s+cubed\b/i, "^3").replace(/(?<=[a-z]{2})-(?=[a-z]{2})/gi, " ");
  const word = tail.trim().toLowerCase();
  if (NUMBER_WORDS.has(word) && /^(?:hal|third|quarter|fourth|fifth|sixth|seventh|eighth|ninth|tenth|hundred|thousand|million|billion|bn|trillion|dozen)/.test(word)) return false;
  if (/^(?:squared|cubed)$/.test(word)) return false; // "5 squared" isn't 5
  return UNIT_TAIL.test(tail) || COMPOUND_UNIT.test(tail) || PER_UNIT.test(tail) || RUN_UNIT.test(tail) || OTHER_TAIL.test(tail) || wordyTail(tail);
}

const MAGNITUDES: Record<string, number> = { hundred: 100, thousand: 1e3, million: 1e6, billion: 1e9, bn: 1e9, trillion: 1e12 };

/** The number and size word in "about 6.1 million people" → { value: 6.1, mult: 1000000 }; null without one. */
export function readMagnitude(raw: string): { value: number; mult: number } | null {
  const m = normalizeInput(raw).match(/^[^\d.]*?(-?(?:\d[\d, ]*(?:\.\d+)?|\.\d+))\s*(hundred|thousand|million|billion|bn|trillion)s?\b[^\d]*$/i);
  if (!m) return null;
  const value = parseFloat(m[1].replace(/[, ]/g, ""));
  return Number.isFinite(value) ? { value, mult: MAGNITUDES[m[2].toLowerCase()] } : null;
}

/** "(3 s.f.)", "(1dp)", "to 2 decimal places" written after the number. */
const ACCURACY_NOTE = /(?:\s+|\s*[([]\s*)(?:to\s+)?\d+\s*(?:d\.?\s?p|s\.?\s?f|decimal places?|sig(?:nificant)?\.?\s*fig(?:ure)?s?)\.?\s*[)\]]?\s*$/i;

/**
 * What a learner may write in front of a value: "x =", "angle x =", "S₂₀ =", "u_8 =", "fg(−3) =", "h⁻¹(5) =",
 * "dy/dx =", "|AB| =", "P(M | P) =", "n(A ∩ B) =", "AB² =", "x − y =", "p² + q² =", "answer:".
 */
const VALUE_LABEL = new RegExp(
  "^(?:" +
    [
      String.raw`[a-zθ][a-zθ0-9_ ]{0,14}?(?:\s*\^?\s*\(?\s*-\s*1\s*\)?)?(?:\s*\([^()=<>]{1,24}\))?\s*=`,
      String.raw`d(?:\^2)?\s?[a-z]\s*\/\s*d[a-z](?:\^2)?\s*=`,
      String.raw`\|[^|=<>]{1,14}\|\s*=`,
      String.raw`[a-z]{2}\^2\s*=`,
      String.raw`[a-z]{1,2}(?:\^?\d)?(?:\s*[-+]\s*[a-z]{1,2}(?:\^?\d)?)+\s*=`,
      String.raw`answer\s*[:=]`,
    ].join("|") +
    ")\\s*",
  "i",
);

/**
 * What follows the last "=" or "≈" outside brackets: "Δθ = 48", "f′(3) = 22", "x̄ = 10", "R_B/R_A = 4", "P(X ≥ 6) = 0.283",
 * "v = u + at = 14", "260 ÷ 100 = 2.6". Null for an equation still to be solved ("2x = 10", "x − 3 = 0"), an inequality or a list.
 */
function afterLastEquals(s: string): string | null {
  let depth = 0, cut = -1;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if ("([{".includes(c)) depth++;
    else if (")]}".includes(c)) depth--;
    else if (depth > 0) continue;
    else if (",;<>".includes(c)) return null;
    else if (c === "=" || c === "≈") cut = i;
  }
  if (cut < 0 || depth !== 0) return null;
  const right = s.slice(cut + 1).trim();
  let left = s.slice(0, cut).replace(/~$/, "");
  if (/^[a-zα-ωθ]$/i.test(right) && !/[=≈]/.test(left)) return left.trim(); // "35 = x"
  while (/\([^()]*\)/.test(left)) left = left.replace(/\([^()]*\)/g, "");
  left = left.replace(/(?:sin|cos|tan|ln|log(?:_?\d+)?)\s*-?\d+(?:\.\d+)?°?/gi, "f");
  if (/\p{L}/u.test(left) && /(?<![\p{L}_^\d.])\d/u.test(left)) return null;
  return right;
}

/** The text after a leading label; unchanged when there isn't one. "x >= 5" is not a label. */
export function stripValueLabel(s: string): string {
  const t = s.replace(VALUE_LABEL, "");
  return /[=≈]/.test(t) ? (afterLastEquals(t) ?? t) : t;
}

const COUNT_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

/**
 * Parse a single number answer such as "-2.5", "3/4", "1 3/4", "1,200",
 * "£46", "12 cm", "x = 5", "3.2 × 10^4". Returns null if it is not one number.
 */
export function parseNumberAnswer(raw: string): ParsedNumber | null {
  let s = normalizeInput(raw).replace(/\.+$/, ""); // "12 apples.", "2.39..."
  if (!s) return null;
  // Strip a leading label like "x =", "a=", "angle x =", "answer:".
  s = stripValueLabel(s).replace(ACCURACY_NOTE, "");
  // "11/23." and "12 = x"; "-(29/3)" and "(-29)/3" are the same number as "-29/3".
  s = s.replace(/(?<=\d\s*\/\s*\d+)\.$/, "").replace(/\s*=\s*[a-zθ]$/i, "");
  s = s.replace(/^\(\s*(-?\d+)\s*\)\s*(?=\/)/, "$1").replace(/^-\s*\(\s*(\d+\s*\/\s*\d+)\s*\)$/, "-$1");
  // "= 11", "≈ 400", "about 400", "after 7 years", "year 7", "the 10th bounce" → the number itself.
  s = s.replace(/^=\s*/, "").replace(/^(?:≈|~|about|approx(?:imately)?\.?)\s*/i, "");
  s = s.replace(/^\(\s*([^(),;]+?)\s*\)$/, "$1"); // "(1/3)"
  const count = s.match(/^([a-z]+)\b(.*)$/i);
  const said = count ? COUNT_WORDS.indexOf(count[1].toLowerCase()) : -1;
  if (count && said >= 0 && (!count[2].trim() || isUnitTail(count[2]))) s = said + count[2]; // "four", "seven electrons"
  s = s.replace(/^(?:the|after|in|on|at|day|week|month|year|hour|minute|term|question|period|group|stage|shell|level|(?:a\s+)?bearing(?:\s+of)?)\s+(?=(?:s\$|[£$€¥₹])?[-+]?[\d.])/i, "");
  s = s.replace(/^(\d+)(?:st|nd|rd|th)\b/i, "$1");
  // A multiplier written with its leading "×" ("× 1.07", "x 0.85") is still that number.
  s = s.replace(/^(?:\*|x(?=\s*[\d.]))\s*/i, "");
  // Strip currency symbols / codes at either end.
  s = s.replace(/^(?:(?:s|us|a|au|nz|hk|c|ca)?\$|sgd|rm|[£€¥₹])\s*/i, "").replace(/\s*(?:sgd|dollars?|pounds?|[£$€¥₹])$/i, "");
  s = s.trim();
  let negative = false;
  s = s.replace(/^\+\s*/, "");
  if (/^-/.test(s)) {
    negative = true;
    s = s.replace(/^-\s*/, "");
  }
  s = s.replace(/^(?:s\$|[£$€¥₹])\s*/i, ""); // "-£5"
  const sign = negative ? -1 : 1;

  // Standard form: 3.2 * 10^4, 3.2x10^4, 3.2 × 10^(-3), 3.2*10**-4, or E-notation 4.8e-4 / 1.6E-19
  let m = s.match(/^(\d+(?:\.\d+)?)\s*(?:\*|x)\s*10\s*(?:\^|\*\*)\s*\(?\s*([+-]?\d+)\s*\)?(.*)$/i);
  if (m && isUnitTail(m[3])) {
    const mant = parseFloat(m[1]);
    const exp = parseInt(m[2], 10);
    return { value: sign * mant * Math.pow(10, exp), standardForm: { mantissa: sign * mant, exponent: exp }, kind: "standard" };
  }
  m = s.match(/^(\d+(?:\.\d+)?)\s*e\s*([+-]?\d+)(.*)$/i);
  if (m && isUnitTail(m[3])) {
    const mant = parseFloat(m[1]);
    const exp = parseInt(m[2], 10);
    return { value: sign * mant * Math.pow(10, exp), standardForm: { mantissa: sign * mant, exponent: exp }, kind: "standard" };
  }
  // "1/10 000" or "1/10,000": thousands separators in a denominator.
  s = s.replace(/\/\s*(\d{1,3}(?:[ ,]\d{3})+)(?!\d)/, (_m, d: string) => "/" + d.replace(/[ ,]/g, ""));
  // Mixed number: 1 3/4
  m = s.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)(.*)$/);
  if (m && isUnitTail(m[4])) {
    const whole = parseInt(m[1], 10), n = parseInt(m[2], 10), d = parseInt(m[3], 10);
    if (d === 0) return null;
    return { value: sign * (whole + n / d), frac: { whole, n, d, negative }, kind: "mixed" };
  }
  // Fraction: 3/4
  m = s.match(/^(\d+)\s*\/\s*(\d+)(.*)$/);
  if (m && isUnitTail(m[3])) {
    const n = parseInt(m[1], 10), d = parseInt(m[2], 10);
    if (d === 0) return null;
    return { value: (sign * n) / d, frac: { whole: 0, n, d, negative }, kind: "fraction" };
  }
  // Thousands separators: 1,200 or 12,345.6 — or spaced, as the app writes them:
  // 7 050 000, 2 591.8, 0.000 25 (groups of exactly three, never followed by "/").
  m = s.match(/^(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d{1,3}(?: \d{3})+(?:\.\d{3}(?: \d{1,3})*|\.\d+)?|\d+\.\d{3}(?: \d{1,3})+)(?!\s*\/)(.*)$/);
  if (m && isUnitTail(m[2])) {
    return { value: sign * parseFloat(m[1].replace(/[, ]/g, "")), kind: m[1].includes(".") ? "decimal" : "integer" };
  }
  // Plain integer / decimal (".5" and "5." allowed)
  m = s.match(/^(\d+(?:\.\d*)?|\.\d+)(.*)$/);
  if (m && isUnitTail(m[2])) {
    const v = parseFloat(m[1]);
    if (!Number.isFinite(v)) return null;
    return { value: sign * v, kind: /\.\d/.test(m[1]) ? "decimal" : "integer" };
  }
  return null;
}

/**
 * Parse a list of numbers: "28, 35", "(3, −2)", "x = 2 or x = −3", "£28 and £35",
 * "3/4; 1/2", "(0, 6 1/2)", "7 cm², 5 cm²", "8h15min". Returns null if any piece is
 * not a number. With `thousands`, "1,400" and "7 560" are each read as one number
 * (the checker tries this only when the plain reading gives the wrong count).
 */
export function extractNumbers(raw: string, thousands = false): number[] | null {
  let s = normalizeInput(raw)
    .replace(/\.$/, "")
    .replace(/(^|[,;]|\band\b|\bor\b)\s*(?:\*|x(?!\s*\d+\s*=))\s*(?=[\d.])/gi, "$1 ") // "× 1.07, × 0.93", but not "x1 = 4"
    .replace(/^\s*[a-z]?\s*\(\s*[a-z]\s*,\s*[a-z]\s*\)\s*=\s*/i, "") // "(x, y) = (3, 2)"
    .replace(/\(\s*(?:to\s+)?\d+\s*(?:d\.?\s?p|s\.?\s?f)\.?\s*\)/gi, " ") // "2.91 (2dp)"
    .replace(/\b[a-z]+_?\d*['′’]*\s*\(\s*-?[\w.]+\s*\)\s*=/gi, " ") // "v(0) =", "f′(2) =" labels
    .replace(/(?<![a-zα-ω])[a-zα-ω]+(?:-[a-zα-ω]+)*_?\d*\s*[=:]/gi, " ") // "x =", "x₁ =", "α =", "HCF =" labels
    .replace(/(?<=[\d ])m\s*s\s*\^?\s*\(?\s*-\s*[12]\s*\)?/gi, " ") // "8 ms^-1"
    .replace(/\b[a-z]['′’]*\s*(?=\()/gi, " ") // "P(8, 3)", "P′(8, 3)" → (8, 3)
    .replace(/(?:±|\+\s*\/?\s*-)\s*(\d+(?:\.\d+)?(?:\/\d+)?)/g, "$1, -$1") // "±12" → 12, -12
    .replace(/\b(?:or|and)\b|&/gi, ",")
    .replace(/(^|[,;(\[{])\s*-\s+(?=\d)/g, "$1 -") // "(-½, 3)" became "(- 1/2, 3)"
    .replace(/[()\[\]{}]/g, " ")
    .replace(/(?:\b(?:s|us|a|au|nz|hk|c|ca))?\$|[£€¥₹]/gi, "")
    .replace(/(\d)\s*(h|hrs?|hours?|mins?|minutes?)\s*(?=\d)/gi, "$1 $2 "); // "8h15min" → 8 h 15min
  if (thousands) s = s.replace(/(?<![\d.])\d{1,3}(?:(?:,\d{3})+|(?: \d{3})+)(?![\d/])/g, (m) => m.replace(/[, ]/g, ""));
  // Split on commas, semicolons and spaces, keeping a mixed number such as "6 1/2" whole.
  const pieces = s.split(/[,;]/).flatMap((chunk) => chunk.match(/-?\d+ \d+\s*\/\s*\d+|\S+/g) ?? []);
  const out: number[] = [];
  for (const p of pieces) {
    if (/^[a-z°%]+(?:-[a-z]+)*$/i.test(p) || UNIT_TAIL.test(p)) continue; // stray unit words: cm, cm^2, km/h
    const n = parseNumberAnswer(p);
    if (!n) return null;
    out.push(n.value);
  }
  return out.length ? out : null;
}

// ---------------------------------------------------------------------------
// Expressions
// ---------------------------------------------------------------------------

export type Expr =
  | { t: "num"; v: number }
  | { t: "var"; name: string }
  | { t: "add"; a: Expr; b: Expr }
  | { t: "sub"; a: Expr; b: Expr }
  | { t: "mul"; a: Expr; b: Expr }
  | { t: "div"; a: Expr; b: Expr }
  | { t: "pow"; a: Expr; b: Expr }
  | { t: "neg"; a: Expr }
  | { t: "fn"; name: "sqrt" | "cbrt"; a: Expr }
  | { t: "group"; a: Expr };

type Tok =
  | { k: "num"; v: number }
  | { k: "var"; name: string }
  | { k: "const"; name: "pi" }
  | { k: "fn"; name: "sqrt" | "cbrt" }
  | { k: "op"; v: "+" | "-" | "*" | "/" | "^" }
  | { k: "lp" }
  | { k: "rp" };

function tokenizeExpr(input: string): Tok[] | null {
  const s = normalizeInput(input).toLowerCase().replace(/\[/g, "(").replace(/\]/g, ")").replace(/\.$/, "");
  const toks: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === " ") { i++; continue; }
    if (/[0-9.]/.test(c)) {
      // A mixed number is one number: "6 1/2 - 1/2n" starts with 6.5, not 6 × 1/2.
      const mixed = s.slice(i).match(/^(\d+) (\d+) ?\/ ?(\d+)(?![\d.])/);
      if (mixed && Number(mixed[3]) !== 0) {
        toks.push({ k: "num", v: Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]) });
        i += mixed[0].length;
        continue;
      }
      const m = s.slice(i).match(/^(\d+(?:\.\d*)?|\.\d+)/);
      if (!m) return null;
      toks.push({ k: "num", v: parseFloat(m[1]) });
      i += m[1].length;
      continue;
    }
    if (/[a-z]/.test(c)) {
      const m = s.slice(i).match(/^[a-z]+/)!;
      let word = m[0];
      i += word.length;
      // Split words into known functions/constants and single-letter variables.
      while (word.length) {
        if (word.startsWith("sqrt")) { toks.push({ k: "fn", name: "sqrt" }); word = word.slice(4); continue; }
        if (word.startsWith("cbrt")) { toks.push({ k: "fn", name: "cbrt" }); word = word.slice(4); continue; }
        if (word.startsWith("pi")) { toks.push({ k: "const", name: "pi" }); word = word.slice(2); continue; }
        toks.push({ k: "var", name: word[0] });
        word = word.slice(1);
      }
      continue;
    }
    if ("+-*/^".includes(c)) { toks.push({ k: "op", v: c as "+" }); i++; continue; }
    if (c === "(") { toks.push({ k: "lp" }); i++; continue; }
    if (c === ")") { toks.push({ k: "rp" }); i++; continue; }
    return null; // unknown character
  }
  return toks;
}

/** Parse an algebraic expression (implicit multiplication allowed). Null on failure. */
export function parseExpr(input: string): Expr | null {
  const toks = tokenizeExpr(input);
  if (!toks || toks.length === 0) return null;
  let pos = 0;
  const peek = () => toks[pos];
  const startsAtom = (t: Tok | undefined) =>
    !!t && (t.k === "num" || t.k === "var" || t.k === "const" || t.k === "fn" || t.k === "lp");

  function parseSum(): Expr | null {
    let left = parseTerm();
    if (!left) return null;
    for (;;) {
      const t = peek();
      if (t && t.k === "op" && (t.v === "+" || t.v === "-")) {
        pos++;
        const right = parseTerm();
        if (!right) return null;
        left = t.v === "+" ? { t: "add", a: left, b: right } : { t: "sub", a: left, b: right };
      } else return left;
    }
  }
  function parseTerm(): Expr | null {
    let left = parseUnary();
    if (!left) return null;
    for (;;) {
      const t = peek();
      if (t && t.k === "op" && (t.v === "*" || t.v === "/")) {
        pos++;
        const right = parseUnary();
        if (!right) return null;
        left = t.v === "*" ? { t: "mul", a: left, b: right } : { t: "div", a: left, b: right };
      } else if (startsAtom(t)) {
        // implicit multiplication: 2x, x(x+1), (x+1)(x+2)
        const right = parsePower();
        if (!right) return null;
        left = { t: "mul", a: left, b: right };
      } else return left;
    }
  }
  function parseUnary(): Expr | null {
    const t = peek();
    if (t && t.k === "op" && t.v === "-") { pos++; const a = parseUnary(); return a ? { t: "neg", a } : null; }
    if (t && t.k === "op" && t.v === "+") { pos++; return parseUnary(); }
    return parsePower();
  }
  function parsePower(): Expr | null {
    const base = parseAtom();
    if (!base) return null;
    const t = peek();
    if (t && t.k === "op" && t.v === "^") {
      pos++;
      const exp = parseUnary(); // right-assoc, allows x^-1
      if (!exp) return null;
      return { t: "pow", a: base, b: exp };
    }
    return base;
  }
  function parseAtom(): Expr | null {
    const t = peek();
    if (!t) return null;
    if (t.k === "num") { pos++; return { t: "num", v: t.v }; }
    if (t.k === "var") { pos++; return { t: "var", name: t.name }; }
    if (t.k === "const") { pos++; return { t: "num", v: Math.PI }; }
    if (t.k === "fn") {
      pos++;
      const arg = parseAtomOrGroup();
      return arg ? { t: "fn", name: t.name, a: arg } : null;
    }
    if (t.k === "lp") {
      pos++;
      const inner = parseSum();
      if (!inner) return null;
      if (!peek() || peek()!.k !== "rp") return null;
      pos++;
      return { t: "group", a: inner };
    }
    return null;
  }
  function parseAtomOrGroup(): Expr | null {
    // sqrt 49 or sqrt(49)
    return parsePower();
  }

  const e = parseSum();
  if (!e || pos !== toks.length) return null;
  return e;
}

export function evalExpr(e: Expr, env: Record<string, number>): number {
  switch (e.t) {
    case "num": return e.v;
    case "var": return e.name in env ? env[e.name] : NaN;
    case "add": return evalExpr(e.a, env) + evalExpr(e.b, env);
    case "sub": return evalExpr(e.a, env) - evalExpr(e.b, env);
    case "mul": return evalExpr(e.a, env) * evalExpr(e.b, env);
    case "div": return evalExpr(e.a, env) / evalExpr(e.b, env);
    case "pow": return Math.pow(evalExpr(e.a, env), evalExpr(e.b, env));
    case "neg": return -evalExpr(e.a, env);
    case "fn": {
      const v = evalExpr(e.a, env);
      return e.name === "sqrt" ? Math.sqrt(v) : Math.cbrt(v);
    }
    case "group": return evalExpr(e.a, env);
  }
}

export function exprVars(e: Expr, acc: Set<string> = new Set()): Set<string> {
  switch (e.t) {
    case "var": acc.add(e.name); break;
    case "num": break;
    case "neg": case "group": case "fn": exprVars(e.a, acc); break;
    default: exprVars(e.a, acc); exprVars(e.b, acc);
  }
  return acc;
}

/** The coefficients of a polynomial written out ("2x − 10" → 2, −10); null if it isn't one. */
function polyTerms(e: Expr): Map<string, number> | null {
  const one = (k: string, v: number) => new Map([[k, v]]);
  switch (e.t) {
    case "num": return e.v === Math.PI ? one("π", 1) : one("", e.v);
    case "var": return one(e.name, 1);
    case "group": return polyTerms(e.a);
    case "neg": { const a = polyTerms(e.a); return a && new Map([...a].map(([k, v]) => [k, -v])); }
    case "add": case "sub": {
      const a = polyTerms(e.a), b = polyTerms(e.b);
      if (!a || !b) return null;
      const out = new Map(a);
      for (const [k, v] of b) out.set(k, (out.get(k) ?? 0) + (e.t === "add" ? v : -v));
      return out;
    }
    case "mul": {
      const a = polyTerms(e.a);
      return a && multiply(a, polyTerms(e.b));
    }
    case "pow": {
      if (e.b.t !== "num" || !Number.isInteger(e.b.v) || e.b.v < 0 || e.b.v > 6) return null;
      let out: Map<string, number> | null = one("", 1);
      const base = polyTerms(e.a);
      for (let i = 0; i < e.b.v && out; i++) out = multiply(out, base);
      return out;
    }
    default: return null;
  }
}

function multiply(a: Map<string, number>, b: Map<string, number> | null): Map<string, number> | null {
  if (!b) return null;
  const out = new Map<string, number>();
  for (const [k, v] of a) for (const [l, w] of b) { const key = [...k, ...l].sort().join(""); out.set(key, (out.get(key) ?? 0) + v * w); }
  return out.size > 40 ? null : out;
}

/** The number that still divides the whole top and the whole bottom of an algebraic fraction: (2x − 10)/6 → 2. */
export function sharedNumberFactor(e: Expr): number {
  let x = e;
  while (x.t === "neg" || x.t === "group") x = x.a;
  if (x.t !== "div") return 1;
  const parts = [polyTerms(x.a), polyTerms(x.b)];
  if (parts.some((p) => !p)) return 1;
  const values = parts.flatMap((p) => [...(p as Map<string, number>).values()]).filter((v) => v !== 0);
  return values.length && values.every(Number.isInteger) ? values.reduce((g, v) => gcd(g, v), 0) : 1;
}

/** "12 + 0i" → 12, "0 − 8i" → −8i: a zero term adds nothing. */
export function dropZeroTerms(e: Expr): Expr {
  const zero = (x: Expr) => { const p = polyTerms(x); return !!p && [...p.values()].every((v) => v === 0); };
  if (e.t === "add" || e.t === "sub") {
    const a = dropZeroTerms(e.a), b = dropZeroTerms(e.b);
    if (zero(b) && !zero(a)) return a;
    if (zero(a) && !zero(b)) return e.t === "add" ? b : { t: "neg", a: b };
    return { ...e, a, b };
  }
  return e;
}

/** Top-level additive terms (flattening + and −). */
export function countTerms(e: Expr): number {
  if (e.t === "add" || e.t === "sub") return countTerms(e.a) + countTerms(e.b);
  return 1;
}

export function hasGroup(e: Expr): boolean {
  switch (e.t) {
    case "group": return !(e.a.t === "num" || isNumberFraction(e.a)); // (1/2)x^2
    case "num": case "var": return false;
    case "neg": return hasGroup(e.a);
    case "fn": return hasGroup(e.a.t === "group" ? e.a.a : e.a); // √(3)'s own bracket isn't a bracket to remove
    default: return hasGroup(e.a) || hasGroup(e.b);
  }
}

function isSumLike(e: Expr): boolean {
  if (e.t === "group") return isSumLike(e.a);
  return e.t === "add" || e.t === "sub";
}

type Factor = { f: Expr; under: boolean };

/** What one term multiplies (or divides, `under`): 2a³ × 5a⁴ / a² → 2, a³, 5, a⁴, a² (under). */
function termFactors(e: Expr, under = false, out: Factor[] = []): Factor[] {
  if (e.t === "neg" || (e.t === "group" && !isSumLike(e.a))) return termFactors(e.a, under, out);
  if (e.t === "mul" || e.t === "div") {
    termFactors(e.a, under, out);
    return termFactors(e.b, e.t === "div" ? !under : under, out);
  }
  out.push({ f: e, under });
  return out;
}

/** The letter a factor is a power of (π counts as a letter), or null. */
function letterOf(f: Expr): string | null {
  const b = f.t === "pow" ? f.a : f;
  if (b.t === "var") return b.name;
  return b.t === "num" && b.v === Math.PI ? "π" : null;
}

const isNumberFactor = (f: Expr) => letterOf(f) === null && (f.t === "num" || (f.t === "pow" && f.a.t === "num"));

/**
 * Two numbers on top (or underneath), the same letter twice, or a number fraction that still
 * cancels: 4 × 3x, 10a⁷/a², 3m⁴ × 3m⁴, 12x/4, 6x/10.
 */
function isUncombined(term: Expr): boolean {
  const fs = termFactors(term);
  const numbers = (under: boolean) => fs.filter((x) => x.under === under && isNumberFactor(x.f)).map((x) => evalExpr(x.f, {}));
  const top = numbers(false), bottom = numbers(true);
  const letters = fs.map((x) => letterOf(x.f)).filter((l) => l !== null);
  const cancels = top.length === 1 && bottom.length === 1 &&
    (!Number.isInteger(top[0]) || !Number.isInteger(bottom[0]) || gcd(top[0], bottom[0]) > 1);
  return top.length > 1 || bottom.length > 1 || cancels || new Set(letters).size < letters.length;
}

/**
 * True if some term still multiplies or divides things a learner should have combined:
 * 2a³ × 5a⁴ / a², p¹² ÷ p⁵, 4 × 3x − 4 × 2. A number fraction as a coefficient (3/5 x, x/2)
 * and anything inside a bracketed sum are left alone.
 */
export function hasUncombinedTerm(e: Expr): boolean {
  if (e.t === "add" || e.t === "sub") return hasUncombinedTerm(e.a) || hasUncombinedTerm(e.b);
  if (e.t === "group" && isSumLike(e.a)) return hasUncombinedTerm(e.a);
  return isUncombined(e);
}

/** One clean term such as 7x or 8x²: a product of at most one number and distinct letters. */
function isCleanMonomial(e: Expr): boolean {
  const plainPower = (f: Expr) => f.t !== "pow" || f.b.t === "num" || (f.b.t === "neg" && f.b.a.t === "num");
  return termFactors(e).every((x) => !x.under && (x.f.t === "num" || (letterOf(x.f) !== null && plainPower(x.f)))) && !isUncombined(e);
}

function isNumberFraction(e: Expr): boolean {
  if (e.t === "neg") return isNumberFraction(e.a);
  return e.t === "div" && (e.a.t === "num" || (e.a.t === "neg" && e.a.a.t === "num")) && e.b.t === "num";
}

/**
 * Like hasGroup, but ignores harmless brackets: around one clean term on the top or bottom
 * of a fraction, (7x)/10, and around a number fraction used as a coefficient, (7/10)x.
 */
export function hasLooseGroup(e: Expr): boolean {
  const bare = (x: Expr): Expr => (x.t === "neg" ? bare(x.a) : x);
  switch (e.t) {
    case "group": return true;
    case "num": case "var": return false;
    case "neg": return hasLooseGroup(e.a);
    case "fn": return hasLooseGroup(e.a.t === "group" ? e.a.a : e.a);
    case "div": return [e.a, e.b].some((x) => { const b = bare(x); return !(b.t === "group" && isCleanMonomial(b.a)) && hasLooseGroup(x); });
    case "mul": return [e.a, e.b].some((x) => { const b = bare(x); return !(b.t === "group" && isNumberFraction(b.a)) && hasLooseGroup(x); });
    case "pow": return hasLooseGroup(e.a) || hasLooseGroup(e.b.t === "group" ? e.b.a : e.b); // 12x^(-3)
    default: return hasLooseGroup(e.a) || hasLooseGroup(e.b);
  }
}

/** A product with at least one bracketed sum factor, e.g. 3(x+2), (x+1)(x−4), (x+3)^2. */
export function isFactorised(e: Expr): boolean {
  let x = e;
  while (x.t === "neg" || (x.t === "group" && !isSumLike(x.a))) x = x.a;
  if (x.t === "pow") return isSumLike(x.a);
  if (x.t !== "mul") return false;
  const factors: Expr[] = [];
  const collect = (f: Expr) => {
    if (f.t === "mul") { collect(f.a); collect(f.b); } else factors.push(f);
  };
  collect(x);
  return factors.some((f) => (f.t === "group" && isSumLike(f.a)) || (f.t === "pow" && isSumLike(f.a)));
}

/** Bracketed sums multiplied together, a square counting twice: 2(3x − 5y)(3x + 5y) → 2, (x + 3)² → 2, 2(9x² − 25y²) → 1. */
export function bracketFactors(e: Expr): number {
  if (e.t === "neg") return bracketFactors(e.a);
  if (e.t === "group") return isSumLike(e.a) ? 1 : bracketFactors(e.a);
  if (e.t === "mul") return bracketFactors(e.a) + bracketFactors(e.b);
  if (e.t === "pow") return bracketFactors(e.a) * (e.b.t === "num" ? e.b.v : 1);
  return 0;
}

/** √98, √49 or √(a/b) not simplified, or a surd left underneath: 12√3/√2. */
export function hasUnsimplifiedSurd(e: Expr, under = false): boolean {
  switch (e.t) {
    case "num": case "var": return false;
    case "neg": case "group": return hasUnsimplifiedSurd(e.a, under);
    case "fn": {
      if (e.name !== "sqrt" || exprVars(e.a).size > 0) return false;
      const n = evalExpr(e.a, {});
      if (under || !Number.isInteger(n)) return true;
      for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return true;
      return false;
    }
    case "div": return hasUnsimplifiedSurd(e.a, under) || hasUnsimplifiedSurd(e.b, true);
    default: return hasUnsimplifiedSurd(e.a, under) || hasUnsimplifiedSurd(e.b, under);
  }
}

/** Degree of the top and of the bottom of one fraction: (x² + 7x + 12)/(x² − 9) → [2, 2]. Null while fractions are still being added. */
export function fractionDegrees(e: Expr): [number, number] | null {
  if (e.t === "num") return [0, 0];
  if (e.t === "var") return [1, 0];
  if (e.t === "neg" || e.t === "group") return fractionDegrees(e.a);
  if (e.t === "fn") return null;
  const a = fractionDegrees(e.a);
  if (!a) return null;
  if (e.t === "pow") return e.b.t === "num" && Number.isInteger(e.b.v) && e.b.v >= 0 ? [a[0] * e.b.v, a[1] * e.b.v] : null;
  const b = fractionDegrees(e.b);
  if (!b) return null;
  if (e.t === "mul") return [a[0] + b[0], a[1] + b[1]];
  if (e.t === "div") return [a[0] + b[1], a[1] + b[0]];
  return a[1] > 0 || b[1] > 0 ? null : [Math.max(a[0], b[0]), 0];
}

type Mono = { c: number; vars: Record<string, number> };

/** A single term like −6x²y as {c: −6, vars: {x: 2, y: 1}}; null if it isn't a simple monomial. */
function monomial(e: Expr): Mono | null {
  switch (e.t) {
    case "num": return { c: e.v, vars: {} };
    case "var": return { c: 1, vars: { [e.name]: 1 } };
    case "group": return monomial(e.a);
    case "neg": {
      const m = monomial(e.a);
      return m && { c: -m.c, vars: m.vars };
    }
    case "mul": {
      const a = monomial(e.a);
      const b = monomial(e.b);
      if (!a || !b) return null;
      const vars = { ...a.vars };
      for (const [k, p] of Object.entries(b.vars)) vars[k] = (vars[k] ?? 0) + p;
      return { c: a.c * b.c, vars };
    }
    case "pow":
      if (e.a.t === "var" && e.b.t === "num" && Number.isInteger(e.b.v) && e.b.v > 0) return { c: 1, vars: { [e.a.name]: e.b.v } };
      return null;
    default:
      return null;
  }
}

function sumTerms(e: Expr, sign = 1, out: Mono[] = []): Mono[] | null {
  if (e.t === "group") return sumTerms(e.a, sign, out);
  if (e.t === "add" || e.t === "sub") {
    if (!sumTerms(e.a, sign, out)) return null;
    return sumTerms(e.b, e.t === "sub" ? -sign : sign, out);
  }
  const m = monomial(e);
  if (!m) return null;
  out.push({ c: sign * m.c, vars: m.vars });
  return out;
}

/**
 * True if some bracketed sum in a product still has a common factor — a whole number
 * greater than 1 or a shared letter — so the expression isn't *fully* factorised
 * (e.g. 3(2x² + 5x) or x(6x + 15)). Brackets it can't analyse count as fine.
 */
export function hasCommonFactorInBracket(e: Expr): boolean {
  const factors: Expr[] = [];
  const collect = (f: Expr) => {
    if (f.t === "mul") { collect(f.a); collect(f.b); }
    else if (f.t === "neg" || (f.t === "group" && !isSumLike(f.a))) collect(f.a);
    else factors.push(f);
  };
  collect(e);
  for (const f of factors) {
    const base = f.t === "pow" ? f.a : f;
    if (!isSumLike(base)) continue;
    const terms = sumTerms(base);
    if (!terms || terms.length < 2 || terms.some((t) => !Number.isInteger(t.c) || t.c === 0)) continue;
    if (terms.map((t) => Math.abs(t.c)).reduce(gcd) > 1) return true;
    if (Object.keys(terms[0].vars).some((v) => terms.every((t) => (t.vars[v] ?? 0) > 0))) return true;
  }
  return false;
}

/** The q of a finished a(x + p)² + q, or null if `e` isn't in that shape (the letter once only, inside one squared bracket). */
export function completedSquareConstant(e: Expr): number | null {
  let q = 0, squares = 0;
  const visit = (t: Expr, sign: number): boolean => {
    if (t.t === "group") return visit(t.a, sign);
    if (t.t === "neg") return visit(t.a, -sign);
    if (t.t === "add" || t.t === "sub") return visit(t.a, sign) && visit(t.b, t.t === "sub" ? -sign : sign);
    if (exprVars(t).size === 0) { q += sign * evalExpr(t, {}); return true; }
    const letters = termFactors(t).filter((x) => exprVars(x.f).size > 0);
    const f = letters.length === 1 && !letters[0].under ? letters[0].f : null;
    if (!f || f.t !== "pow" || f.b.t !== "num" || f.b.v !== 2 || !isSumLike(f.a)) return false;
    const inside = sumTerms(f.a);
    if (!inside || inside.length !== 2) return false;
    const letter = inside.filter((m) => Object.keys(m.vars).length === 1 && Math.abs(m.c) === 1);
    const number = inside.filter((m) => Object.keys(m.vars).length === 0);
    if (letter.length !== 1 || number.length !== 1) return false;
    squares++;
    return true;
  };
  return visit(e, 1) && squares === 1 ? q : null;
}

const SAMPLE_POINTS = [1.37, -0.73, 2.21, 0.46, -1.93, 3.17, 0.89, -2.41, 4.13, 5.29, 6.41];

/** Numeric equivalence by evaluation at several pseudo-random points. */
export function exprEquivalent(a: Expr, b: Expr): boolean {
  const vars = Array.from(new Set([...exprVars(a), ...exprVars(b)])).sort();
  let valid = 0;
  for (let k = 0; k < SAMPLE_POINTS.length; k++) {
    const env: Record<string, number> = {};
    vars.forEach((v, j) => {
      env[v] = SAMPLE_POINTS[(k + 3 * j) % SAMPLE_POINTS.length] + 0.11 * j;
    });
    const va = evalExpr(a, env);
    const vb = evalExpr(b, env);
    if (!Number.isFinite(va) || !Number.isFinite(vb)) {
      if (Number.isFinite(va) !== Number.isFinite(vb)) return false;
      continue;
    }
    const scale = Math.max(1, Math.abs(va), Math.abs(vb));
    if (Math.abs(va - vb) > 1e-7 * scale) return false;
    valid++;
  }
  return valid >= 4;
}
