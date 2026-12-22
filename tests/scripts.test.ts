import test from "node:test";
import assert from "node:assert/strict";
import { splitScripts, svgScripts, type Piece } from "../lib/scripts.ts";
import { toMathML } from "../lib/mathml.ts";

const show = (p: Piece): string => (typeof p === "string" ? p : `${p.kind === "sub" ? "↓" : "↑"}${p.body.map(show).join("")}|`);
const s = (t: string, code = false, joined = false) => splitScripts(t, code, joined).map(show).join("");

test("typed subscripts and powers in prose are lowered and raised", () => {
  assert.equal(s("E_k = 12 J"), "E↓k| = 12 J");
  assert.equal(s("ΔH_f⊖ and pK_a"), "ΔH↓f|⊖ and pK↓a|");
  assert.equal(s("e^(-E_a/RT)"), "e↑−E↓a|/RT|");
  assert.equal(s("10^(-3) and 10^-3 mol"), "10↑−3| and 10↑−3| mol");
  assert.equal(s("∫_0^4 x dx"), "∫↓0|↑4| x dx");
  assert.equal(s("X^h Y, I^A I^B"), "X↑h| Y, I↑A| I↑B|");
  assert.equal(s("y^(4)(0) = 34"), "y↑(4)|(0) = 34");
  assert.equal(s("_A(t)", false, true), "↓A|(t)");
});

test("blanks, genotypes, typing instructions and calculator code stay as typed", () => {
  for (const t of ["A_B_ and A_bb", "The gap is ____ cm.", "give it like 2.50 * 10^18", "using ^ for powers, e.g. n^2", "press × 10 ^ then 5"]) assert.equal(s(t), t);
  assert.equal(s("nSolve(x^2 = 3, x)", true), "nSolve(x^2 = 3, x)");
});

test("words inside a drawing get small lowered letters; labels and comments do not change", () => {
  const svg = '<svg aria-label="E_k -> x"><!-- a_b --><text>E_k rises</text></svg>';
  const out = svgScripts(svg);
  assert.ok(out.includes('aria-label="E_k -> x"') && out.includes("<!-- a_b -->"));
  assert.match(out, /<text>E<tspan dy="[\d.]+em" font-size="0.75em">k<\/tspan><tspan dy="-[\d.]+em"> rises<\/tspan><\/text>/);
});

const plain = (m: string) => toMathML(m).replace(/<mfrac><mrow>/g, "[").replace(/<\/mrow><\/mfrac>/g, "]").replace(/<mspace[^>]*>/g, " ").replace(/<[^>]+>/g, "");

test("a product over something is one fraction, and amounts keep their units", () => {
  assert.equal(plain("q v B = m v^2 / r"), "qvB=[mv2r]");
  assert.equal(plain("5 / -2"), "[5−2]");
  assert.ok(toMathML("48 J / 16 s").startsWith('<math displaystyle="true"><mfrac>'));
  assert.ok(!toMathML("2 1/3").startsWith('<math displaystyle="true"><mfrac>'), "a mixed number is not one fraction");
  assert.ok(!toMathML("m_1 g").includes('class="unit"'));
  assert.ok(toMathML("10π m").includes('class="unit"'));
  assert.ok(!toMathML("lim_(x -> 0^+) (a b) / 2").includes("math-raw"));
});
