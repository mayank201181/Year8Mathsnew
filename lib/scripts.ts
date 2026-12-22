// ---------------------------------------------------------------------------
// Small raised and lowered letters that are typed in ordinary text: E_k, K_a,
// ΔH_f⊖, 10^(−3), e^(−E_a/RT), X^h. (Maths in {{…}} is set by lib/mathml.ts.)
// No React here, so the tests can use it.
// ---------------------------------------------------------------------------

export type Piece = string | { kind: "sub" | "sup"; body: Piece[] };

/** Text that tells the learner what to type is left exactly as typed, and so is calculator code. */
const TYPING = /using \^|\^ for powers|typed like/;
/** 2.50 * 10^18: an example of how to type standard form. */
const TYPED_POWER = /\d ?\* ?10$/;
const CALCULATOR = /nSolve|nInt|nDeriv|:=|[nN]ormCdf|invNorm|binomPdf|binomCdf|poissPdf|poissCdf|\bsolve\(/;
const TAIL = /[\p{L}\p{N}\p{M})\]|∫∑⊖′'}]$/u;

/** The text inside a bracket that opens at i, and the index after it. */
function group(s: string, i: number): { inner: string; end: number } | null {
  const shut = s[i] === "{" ? "}" : ")";
  let depth = 0;
  for (let j = i; j < s.length && j - i < 60; j++) {
    if (s[j] === s[i]) depth++;
    else if (s[j] === shut && --depth === 0) return { inner: s.slice(i + 1, j), end: j + 1 };
  }
  return null;
}

/** What the _ or ^ at i raises or lowers, or null when it is an ordinary character (a blank to fill in, a key to press). */
function script(s: string, i: number, before: string): { body: string; end: number } | null {
  const up = s[i] === "^";
  const next = s[i + 1] ?? "";
  if (next === "{" || next === "(") {
    const g = group(s, i + 1);
    if (!g || !g.inner.trim()) return null;
    // y^(4)(0) is a fourth derivative and keeps its bracket; e^(−x)(1 + x) is a product.
    const nth = up && next === "(" && s[g.end] === "(" && /[fghy]$/.test(before) && !/^[-−+]/.test(g.inner);
    return { body: nth ? `(${g.inner})` : g.inner, end: g.end };
  }
  const rest = s.slice(i + 1);
  if (up) {
    const m = rest.match(/^(?:[-−+]?\d+(?:\.\d+)?|[-−+](?![\p{L}\p{N}(])|[-−+](?=\((?:aq|g|l|s)\))|[-−]?[\p{L}∞]\p{M}*(?:[-−+](?![\p{L}\p{N}(]))?)/u);
    return m ? { body: m[0], end: i + 1 + m[0].length } : null;
  }
  const m = rest.match(/^(?:\d+|[½☉⊙⊕]|[\p{L}∞⊥∥][\p{L}\p{M}]*\d*(?:,(?:max|min|avg|net|total|cat|uncat|products|reactants)\b)?)/u);
  if (!m || s[i + 1 + m[0].length] === "_") return null; // A_B_ is a genotype with blanks
  const word = before.match(/[\p{L}\p{M}]*$/u)?.[0] ?? "";
  if (word.length > 5 || (/^[A-Z]$/.test(word) && /^([a-z])\1$/.test(m[0]))) return null; // snake_case, A_bb
  return { body: m[0], end: i + 1 + m[0].length };
}

/** `joined`: the text follows straight on from something bold or italic, as in **r**_A(t). */
export function splitScripts(text: string, code = false, joined = false): Piece[] {
  if (!/[_^]/.test(text) || TYPING.test(text) || (code && CALCULATOR.test(text))) return [text];
  const out: Piece[] = [];
  let buf = "";
  for (let i = 0; i < text.length; ) {
    const c = text[i];
    const onScript = buf === "" && typeof out[out.length - 1] === "object";
    if ((c === "_" || c === "^") && (onScript || TAIL.test(buf) || (joined && i === 0)) && text[i - 1] !== "_" && !TYPED_POWER.test(buf)) {
      const s = script(text, i, buf);
      if (s) {
        if (buf) out.push(buf);
        buf = "";
        const neat = s.body.replace(/->/g, "→"); // x → 0 under a limit
        const body = c === "^" ? neat.replace(/-(?![a-z]{3})/g, "−") : neat.replace(/-(?=\d)/g, "−");
        out.push({ kind: c === "^" ? "sup" : "sub", body: splitScripts(body) });
        i = s.end;
        continue;
      }
    }
    buf += c;
    i++;
  }
  if (buf) out.push(buf);
  return out;
}

const flat = (p: Piece[]): string => p.map((x) => (typeof x === "string" ? x : flat(x.body))).join("");

/** The same for the words inside a drawing: E_k becomes E with a small lowered k. Comments and labels are left alone. */
export function svgScripts(svg: string): string {
  if (!/[_^]/.test(svg)) return svg;
  return svg.replace(/<!--[\s\S]*?-->|<style[\s\S]*?<\/style>|<(title|desc)\b[\s\S]*?<\/\1>|>([^<>]*[_^][^<>]*)(?=<)/g, (whole: string, _tag: string, words?: string) => {
    if (words === undefined) return whole;
    const pieces = splitScripts(words);
    if (pieces.length === 1) return whole;
    let at = 0; // how far below the line we are, in the size of the main text
    return (
      ">" +
      pieces
        .map((p) => {
          if (typeof p === "string") {
            const back = at;
            at = 0;
            return back ? `<tspan dy="${(-back).toFixed(3)}em">${p}</tspan>` : p;
          }
          const to = p.kind === "sub" ? 0.24 : -0.36;
          const dy = (to - at) / 0.75; // em of the small text
          at = to;
          return `<tspan dy="${dy.toFixed(3)}em" font-size="0.75em">${flat(p.body)}</tspan>`;
        })
        .join("")
    );
  });
}
