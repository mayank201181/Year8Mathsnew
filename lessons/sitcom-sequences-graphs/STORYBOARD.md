# Storyboard — Zero to Hero · Episode 11: The Backwards Machine

Topic: `sequences-graphs` (**Sequences & Functions** — `lib/topics/sequences-graphs/guide.ts`)
Format: 9 scenes (`cold`, 6 teaching scenes in strict `guide.ts` order, `recap`, `quiz`), 1200 × 750 SVG stage, shared `sitcom.js` + `maths.js` kit.

---

## 00_cold: The Backwards Machine (card: False)
Layout: Starts on `mthLab` styled with a glowing Singapore taxi-meter overlay, cuts to Room 8M (`mthClassroom`) where Cal has jammed a function machine, whip-pans to confessionals for Minus and Indi, returns to Mrs Tan with her golden ruler, and ends on `mthTitle('Episode 11: The Backwards Machine')` with all five cast members lined up along the bottom.
- `taxi`: Taxi-fare display ticking `$4.60, $5.20, $5.80` with rule `$4 + $0.60 per km` (`0.6n + 4`).
- `nadia1`: Nadia pops in with a card showing `n = 10 → 0.6 × 10 + 4 = $10` straight away.
- `room`: Cut to Room 8M whiteboard.
- `cal1`: Cal deadpans next to a jammed red equation card `17 ÷ 4 + 3 = 7.25 ✗` (wrong reverse order!).
- `minus1`: Camera shake + Minus confessional with green card `17 + 3 = 20 → ÷ 4 = 5 ✓` ("Shoes off before socks!").
- `indi1`: Indi confessional holding up two holiday-job cards: `Plan A: $100/day` vs `Plan B: 1c doubling`.
- `tan1`: Mrs Tan with golden ruler + roadmap card: spot the rule, leap to any term, run machines backwards.
- `title`: Full-screen `mthTitle` ("ZERO TO HERO · Episode 11: The Backwards Machine") + full cast across the footer.

## 01_patterns: Term-to-term rules & patterns
Layout: Room 8M + Lab grid for clean math diagrams. **Showpiece:** animated matchstick-square builder showing grey base sticks and glowing orange `+3` shared-side additions for Patterns 1, 2 and 3.
- `def`: Mrs Tan + definition card (**sequence**, **term**, **position**, **term-to-term rule**; needs **first term + rule**).
- `dec`: Nadia + animated decimal jump-table (`2.3 → 2.75 → 3.2 → 3.65 → 4.1 → 4.55`, `+0.45` arches) plus multi-step rule strip (`1, 3, 7, 15 → ×2 then +1 → 31`).
- `back`: Mrs Tan + bidirectional fraction-jump diagram (`64 ← 48 ← 36 → 27 → 20.25`, `×3/4` forward, `×4/3` inverse).
- `match`: **SHOWPIECE** — Nadia + animated matchstick squares (Pattern 1 = 4, Pattern 2 = 7 with 3 orange matches, Pattern 3 = 10 with 3 orange matches).
- `fence`: Mrs Tan + fence-post formula card (`10 posts = 9 gaps`, `pattern n = first + (n − 1) × d`, `4 + 9 × 3 = 31`).
- `hex`: Cal + hexagon chain card (`6, 11, 16`, chain 20 = `6 + 19 × 5 = 101`; 100 matches → `5k + 1 ≤ 100` → `19` hexagons).
- `ambig`: Indi confessional + split-path card for `1, 2, 4, …` (`×2 → 8` vs `+1, +2, +3 → 7`).

## 02_nthterm: Using & finding the nth term
Layout: Lab grid and Room 8M alternating with Minus confessional. **Showpieces:** (1) animated nth-term mapping/jump table (`n = 1..5 → 3n − 2`), and (2) straight-line coordinate plot of `4n + 3` revealing zero term `(0, 3)` and gradient step `(+1, +4)`.
- `sub`: **SHOWPIECE 1** — Nadia + animated position-to-term table (`n: 1..5` circles → `× 3, then − 2` arrows → amber boxes `1, 4, 7, 10, 13` with `+3` jumps, plus `n = 50 → 148` badge).
- `trap4n`: Cal + two-trap card (`4n + 1` at `n = 2` is `4 × 2 + 1 = 9`, NOT `43`; `20 − 4n` at `n = 3` is `20 − 12 = 8`).
- `coeff`: Mrs Tan + coefficient comparison card (`5n + 3` → 20th `103`; `n/2 + 1` → 15th `8.5`; `20 − 4n` → first negative `−4` at `n = 6`; positive whole-number `n` note).
- `zero`: Mrs Tan + animated zero-term strip (`[3] ←−4— 7, 11, 15, 19 → 4n + 3`, 100th = `403`, hook "Step back, then build").
- `nplus3`: Nadia + misconception fix (`5, 8, 11, 14` → `3n + 2`, NOT `n + 3`; compare with `3, 6, 9, 12`).
- `negd`: Minus confessional + decreasing sequence card (`23, 18, 13, 8 → d = −5, c = 28 → 28 − 5n`; `14, 11, 8, 5 → 17 − 3n`, 30th = `−73`).
- `fracd`: Cal + fractional difference card (`2.5, 3.25, 4, 4.75 → d = 3/4, c = 7/4 → (3n + 7)/4`).
- `line`: **SHOWPIECE 2** — Mrs Tan + animated straight-line graph of `term = 4n + 3` (hollow dot at zero term `(0, 3)`, solid dots `(1,7)..(5,23)`, dashed line, orange `(+1, +4)` step, link to `y = mx + c`).

## 03_checkterm: Is it in the sequence?
Layout: Room 8M and Lab grid with animated number-line showcase. **Showpiece:** animated number line from `190` to `205` where the `3n + 1` term dots jump cleanly from `199 (n = 66)` over a red cross at `200` to `202 (n = 67)`.
- `jun`: Indi confessional claiming `4, 7, 10, 13, …` must hit both `100` and `200`.
- `test`: Nadia + 3-step test card (`Set nth term = k → Solve for n → Positive whole number only`).
- `solve`: **SHOWPIECE** — Cal + `3n + 1 = 100 → n = 33 ✓` banner above an animated number line showing `190, 193, 196, 199` jumping over red `✕ 200` to `202, 205` (`n = 66.33… ✗`).
- `work`: Nadia + paired check cards (`6n − 5 = 145 → n = 25 ✓` vs `4n + 1 = 80 → n = 19.75 ✗`).
- `rem`: Mrs Tan + remainder shortcut card (`3n + 1` always leaves remainder 1; `200` leaves remainder 2; watch `1 → n = 0 ✗`).
- `above`: Cal + "first term above 500" card (`8n − 3 = 500 → n = 62.875 → round UP to n = 63 → 501; check n = 62 → 493`).
- `below`: Minus + "first negative term" card (`150 − 7n < 0 → n > 21.4… → n = 22 → −4`; check position vs value).

## 04_families: Arithmetic, geometric & special
Layout: Room 8M, Lab grid, Minus confessional. **Showpiece:** animated triangular-number staircase diagram where a second gold copy of the 10-dot staircase flips 180° onto the indigo staircase to build a `4 × 5 = 20` rectangle.
- `job`: Mrs Tan + Plan A (`$100`) vs Plan B (`2²⁹ cents ≈ $5.4 million`) shock comparison card; Indi in shock.
- `fam`: Nadia + split cards (`Arithmetic Adds`: `5, 15, 25, 35`, `d = +10`; `Geometric Gets multiplied`: `5, 15, 45, 135 → 405`, `r = ×3`).
- `shrink`: Minus confessional + shrinking (`96, 48, 24, 12 → 6, 3, 1.5`, `r = 1/2`) and alternating (`2, −6, 18, −54`, `r = −3`) card.
- `fib`: Indi + Fibonacci-type chain (`1, 1, 2, 3, 5, 8, 13, 21` and `5, 15, 20, 35 → 55`).
- `fibgap`: Cal + algebra gap solver (`4, x, 4+x, 22 → 2x + 4 = 22 → x = 9 → 4, 9, 13, 22`).
- `spec`: Mrs Tan + 4-row special sequences reference panel (`n²`, `n³`, `2ⁿ`, triangulars).
- `tri`: **SHOWPIECE** — Nadia + animated dot staircases (`1, 3, 6, 10`) with gold copy rotating into a `4 × 5 = 20` rectangle (`n(n+1)/2`; 10 rows = `55` tins).
- `idstep`: Mrs Tan + 4-step identification checklist (`1. Differences → 2. Ratios → 3. Sum of previous two → 4. Special`).

## 05_machines: Functions & function machines
Layout: Lab grid + Room 8M + Minus confessional. **Showpiece:** animated dual-track function machine with moving value orbs — forwards on top (`5 → [× 4] → 20 → [− 3] → 17`), backwards on bottom (`5 ← [÷ 4] ← 20 ← [+ 3] ← 17`).
- `def`: Mrs Tan + definition card (**function**: one input → one output; mapping `x → 4x − 3`).
- `order`: Nadia + two-machine comparison (`× 4, − 3 → 4x − 3` vs `− 3, × 4 → 4(x − 3) = 4x − 12`; input `−2` into `× 3, + 5 → −1`).
- `socks`: Minus confessional + "Shoes off before socks" inverse-order graphic (`last done = first undone`).
- `rev1`: **SHOWPIECE** — Cal + animated dual-track function machine (`5 → ×4 → 20 → −3 → 17` and reverse `17 → +3 → 20 → ÷4 → 5`, plus Priya's output `2 → 5/4 = 1.25`).
- `rev2`: Nadia + reverse worked examples (`×3, +5 → 26 ⇒ 7`; `×2/3, +4 → 10 ⇒ 6 × 3/2 = 9`).
- `oneout`: Mrs Tan + mapping-arrow diagram (`3, −3 → 9` ✓ function vs `9 → 3, −3` ✗ NOT a function).
- `fnot`: Indi + stretch function-notation card (`f(x) = 3x − 7`, `f(4) = 5`, `f(−2) = −13`, `f(x) = 11 ⇒ x = 6`).
- `finv`: Cal + inverse function card (`f⁻¹(x) = (x + 7)/3`, check `f⁻¹(11) = 18/3 = 6`).

## 06_quadratic: Quadratic sequences (stretch)
Layout: Lab grid + Room 8M. **Showpiece:** animated 3-tier difference pyramid (`2, 5, 10, 17, 26` → `3, 5, 7, 9` → glowing green `2, 2, 2`) followed by a visual L-shaped square-grid border proof.
- `intro`: **SHOWPIECE** — Indi + animated 3-tier difference pyramid for `2, 5, 10, 17, 26` revealing constant 2nd difference `2` (`n² + 1`).
- `why2`: Mrs Tan + animated square grid (`3 × 3` gaining an orange L-border of `7` squares to become `4 × 4`, explaining `2n + 1` gaps rising by `+2`).
- `half`: Nadia + "Halve the second" card (`2nd diff 2 → n²`, `4 → 2n²`, `6 → 3n²`).
- `work1`: Nadia + subtraction table for `4, 7, 12, 19, 28` minus `n²` (`1, 4, 9, 16, 25`) leaving `3, 3, 3, 3, 3` → `n² + 3`.
- `work2`: Cal + `3, 12, 27, 48, 75` difference check (`2nd diff = 6 → half = 3 → 3n²`).
- `useq`: Mrs Tan + `n² − 5` worked example (20th term `395`; `n² − 5 = 220 → n² = 225 → n = 15`).

## 07_recap: Save yourself some marks (short: ★)
Layout: Room 8M for intro + 4 compact memory-hook cards (2×2 grid so none clip or overlap), then 6 rapid confessional Exam Trap cards (`t1..t6`).
- `intro`: Mrs Tan + banner ("SAVE YOURSELF SOME MARKS · 4 memory hooks + 6 Year 8 exam traps").
- `hooks`: Nadia + 4 tick cards popping in a clean 2×2 layout (`Step back, then build`, `Shoes off before socks`, `Arithmetic Adds, Geometric Gets multiplied`, `Halve the second`).
- `t1`..`t6`: Rapid confessional rotation (`nadia`, `cal`, `minus`, `indi`, `cal`, `mrs_tan`), one red-tabbed trap card per line.

## 08_quiz: Quick-fire quiz (short: ?)
Layout: Shared `mthQuizScene` with 5 Q&A pairs (`q1/a1` .. `q5/a5`, 4.0 s think ring each), `outro` card automatically hidden at `at('sting1') - 0.05`, then custom stinger card (`DAY 30 PAYSLIP: $5,368,709.12` with slamming red `mthStamp('OFFER REVERSED!')`).

---

### Animator Split (if parallelised)
- Group A: `00_cold.js`, `01_patterns.js`, `02_nthterm.js`
- Group B: `03_checkterm.js`, `04_families.js`, `05_machines.js`
- Group C: `06_quadratic.js`, `07_recap.js`, `08_quiz.js`
