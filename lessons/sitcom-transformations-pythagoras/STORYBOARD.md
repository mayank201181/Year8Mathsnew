# Storyboard — Episode 17: The Mirror-Line Mix-Up (Transformations & Symmetry)

**Topic:** `transformations-pythagoras` (`lib/topics/transformations-pythagoras/guide.ts`)
**Series:** *Zero to Hero* (Year 8 Maths · Claude-inspired Sitcom)
**Cast:** Nadia, Mrs Tan, Minus, Indi, Cal, Narrator (`mthCast`)
**Shared topic helpers (`lessons/sitcom-transformations-pythagoras/lib.js`):**
- `trGrid(parent, o)` — dark Cartesian coordinate grid with crisp ticks, axes, clip path, `px(x)`, `py(y)`, and `over` label layer
- `trPoly(grid, pts, o)` — animated filled polygon on a `trGrid` with optional centre label and vertex dots
- `trVec(parent, top, bot, o)` — real stacked tall-bracket column vector prop
- `trMirror(grid, spec, o)` — animated dashed mirror line (`x = a`, `y = b`, `y = x`, `y = -x`) with equation pill
- `trRotArc(grid, cx, cy, p1, p2, o)` — centre pin, dashed radius arms, curved 90°/180° arrow arc
- `trRays(grid, cx, cy, pairs, o)` — dashed enlargement ray lines extending from centre `C` through object vertices to image vertices
- `trRightTri(parent, a, b, o)` — crisp right-angled triangle with right-angle box and side labels for Pythagoras

---

## 0. `cold`: The Mirror-Line Mix-Up (`card: False`)
Layout: Room 8M classroom with hanging **SWIMS** poster + coordinate whiteboard → quick character close-ups/confessionals → full-cast *Zero to Hero* title card.
- `room`: Room 8M establishing shot; location chip `Bukit Timah · Room 8M` and hanging **SWIMS** banner.
- `nadia1`: **Showpiece:** Nadia spins the **SWIMS** poster through 180° right on screen — S, W, I, M, S invert smoothly and STILL read **SWIMS** (plus `NOON` badge).
- `cal1`: Cal stands proudly beside a coordinate grid showing triangle A and three ghost 90° images pointing in different directions (`"Rotated 90°"` — missing centre and direction!).
- `minus1`: Minus storms in waving a folded rectangle card where a diagonal fold visibly misses the corners (`4 lines?!` crossed out!).
- `indi1`: Indi confessional boasting a `1×1` square enlarged by scale factor 2 becomes `2×2` — glowing `4` squares appear while his `2× area?` card gets a red cross.
- `tan1`: Mrs Tan enters with golden metre ruler; four-move roadmap card pops in (`Slide · Flip · Turn · Stretch + Pythagoras`).
- `title`: Full *Zero to Hero* Episode 17 title card with all five cast members lined up along the bottom.

## 1. `symmetry`: Line & rotational symmetry
Layout: Room 8M & dark Lab canvas with interactive folding/spinning shapes, Peranakan tile, and letter showcase.
- `def`: Split panel showing a folding mirror line (two halves closing together) vs a pin-centre spinning shape (`Order 1 = no rotational symmetry`).
- `swims`: **Showpiece:** Capital letters `H, I, N, O, S, Z` spin 180° cleanly (`order 2`) while `T` and `E` show single mirror lines (`order 1`) and `SWIMS` flips upside down.
- `quads`: Side-by-side shape gallery: **Square** (4 lines, order 4), **Rectangle** (2 lines, order 2 — dashed diagonal fails with red cross), **Rhombus** (2, 2), **Parallelogram** (0 lines, order 2!), **Kite & Isosceles trapezium** (1, 1).
- `reg`: **Regular hexagon** with 3 vertex-to-vertex lines + 3 midpoint-to-midpoint lines glowing in (`6 lines, order 6`), plus formula card `Smallest turn = 360° ÷ n`, `360° ÷ 6 = 60°`.
- `back`: Confessional / Lab hubcap wheel rotating through `40°` steps (`360 ÷ 40 = order 9`) alongside a hexagonal snowflake (`order 6`) and Singapore **Peranakan tile** (`4 lines, order 4`).
- `trap`: Minus confessional slamming red cross on `Order 0` → green tick `Order 1`, and `Rectangle = 4 lines` → `2 lines`.

## 2. `translation`: Translations & column vectors
Layout: Coordinate grid on Lab stage + animated delivery robot + stacked tall-bracket column vectors.
- `robot`: **Showpiece:** Grid with delivery robot sliding `3 right, 2 up` then `1 left, 5 down` → single diagonal shortcut `(2 over −3)` and dashed reverse home arrow `(−2 over 3)`.
- `vec`: Formal definition card (`Object → Image`, congruent, same orientation) next to big stacked column-vector anatomy (`top: across +right/−left`, `bottom: up+/down−`, `"Along the corridor, up or down the stairs"`).
- `move`: Animated coordinate grid translating triangle A `(1, 3), (3, 3), (1, 5)` by `(5 over −2)` along blue `5 right` + `2 down` arrows to triangle B `(6, 1), (8, 1), (6, 3)`.
- `desc`: Worked example card showing `P(4, −1) → Q(−2, 3)`: subtract `image − object` → `(−2 − 4 = −6, 3 − (−1) = 4)` → `(−6 over 4)`, and reverse `(6 over −4)`.
- `comb`: Combining two vectors card: `(2 over 5) + (−7 over −1) = (−5 over 4)`, plus tiny pixel-game sprite moving `(3 over 0)` per frame.
- `trap`: Minus confessional warning against swapping top & bottom (`(2 over 5)` ≠ 2 up, 5 right) or dropping minus signs.

## 3. `reflection`: Reflections & mirror lines
Layout: Coordinate grids with animated mirror lines, perpendicular right-angle markers, and coordinate swaps.
- `def`: Reflection rule card (`equal perpendicular distance`, `90° to mirror`, `congruent but reversed: left hand ↔ right hand`, points on mirror stay fixed).
- `lines`: Coordinate grid drawing `x = 4` (vertical — stands up), `y = 2` (horizontal — lies down), `y = x` (up-right diagonal), `y = −x` (down-right diagonal), with mnemonic chip `y = b lies down · x = a stands up`.
- `vert`: **Showpiece:** Grid reflecting triangle `(1, 1), (3, 1), (1, 4)` across `x = 4` with animated perpendicular distance bars (`3 left → 3 right`, `1 left → 1 right`) landing at `(7, 1), (5, 1), (7, 4)` and rule check `2a − x = 8 − x`.
- `diag`: Grid reflecting triangle A `(3, 1), (5, 1), (5, 2)` across dashed `y = x` with dotted 90° join `(5, 1) ↔ (1, 5)` meeting at `(3, 3)` → A′ `(1, 3), (1, 5), (2, 5)`, coordinate-swap chip `(x, y) → (y, x)`.
- `negdiag`: Worked example card for `y = −x`: `(x, y) → (−y, −x)` taking `(1, 2), (4, 2), (4, 3)` → `(−2, −1), (−2, −4), (−3, −4)` with midpoint check `(−0.5, 0.5)`.
- `find`: Finding mirror line from midpoints: `(2, 5) ↔ (2, −1)` → midpoint `(2, 2)` and `(6, 4) ↔ (6, 0)` → `(6, 2)` → horizontal perpendicular bisector **`y = 2`**.

## 4. `rotation`: Rotations & turning points
Layout: Coordinate grids with pinned centres, sweeping radius arms, 90°/180° curved arcs, and non-origin step boxes.
- `arm`: **Showpiece:** Origin `O(0, 0)` with red dashed arm sweeping from `P(4, 1)` through a `90°` anticlockwise arc to `P′(−1, 4)` while triangle `(1, 1), (4, 1), (1, 3)` rotates cleanly to `(−1, 1), (−1, 4), (−3, 1)`.
- `cad`: **CAD** card (`Centre · Angle · Direction`, tracing paper method, `180° half-turn needs NO direction`, image is congruent).
- `rules`: Origin rotation cheat-sheet card: `90° anticlockwise: (x, y) → (−y, x)`, `90° clockwise: (x, y) → (y, −x)` (= `270° anticlockwise`), `180°: (x, y) → (−x, −y)`.
- `nonorig`: Coordinate grid with centre `C(2, 1)` rotating `A(5, 2)` 90° clockwise: step `(3 across, 1 up)` turns to `(1 right, 3 down)` → `A′(3, −2)`.
- `half`: Grid showing triangle P `(1, 2), (3, 2), (1, 3)` and 180° image Q `(5, 4), (3, 4), (5, 3)` with midpoint joins crossing at centre `(3, 3)`.
- `trap`: Cal confessional warning: don't spin a shape on the spot, and check clock-hand direction!

## 5. `enlargement`: Enlargements & scale factor
Layout: Torch shadow diagram → coordinate grid with glowing ray lines → area-scaling grid proof.
- `torch`: **Showpiece:** Torch bulb (centre `C`) casting light rays past a `5 cm` square at `20 cm` onto a wall at `60 cm` → `15 cm` shadow (`SF = 3`), and at `100 cm` → `25 cm` (`SF = 5`).
- `def`: Enlargement **SC** card (`Scale factor k`, `Centre of enlargement`, angles stay equal → **similar**, `SF = image length ÷ object length`, fractional `SF = 1/2` shrinks!).
- `grid`: **Showpiece:** Coordinate grid enlarging triangle A `(3, 2), (5, 2), (3, 4)` by `SF = 2` from `C(1, 1)` along red dashed ray lines to A′ `(5, 3), (9, 3), (5, 7)` (steps doubled from `C`).
- `find`: Ray-line detective grid: P `(1, 2), (2, 2), (1, 3)` and Q `(3, 4), (6, 4), (3, 7)` → base `3 ÷ 1 = SF 3`, ray lines trace backwards and converge on centre `(0, 1)`.
- `area`: Indi confessional / Lab grid comparing `2 cm × 3 cm` rectangle (`P = 10 cm, A = 6 cm²`) vs `SF 4` image `8 cm × 12 cm` (`P = 40 cm = 4×`, `A = 96 cm² = 16×`, scaled by `k² = 4²`)!
- `centre`: Three mini-diagrams showing centre outside (pushes away), centre on a vertex (stays fixed), and centre inside (surrounds object), plus warning: measure from **centre**, not edge!

## 6. `describe`: Describing moves, congruent & similar
Layout: 4-shape coordinate grid (`A, B, C, D` from `guide.ts`) + checklist table + two-reflection visual proof.
- `mei`: Room 8M Mei-and-Arjun flashback card (`"I rotated it 90°"` → infinitely many images) showing why full details are essential.
- `table`: Master 4-row checklist card: **Translation** (vector), **Reflection** (mirror line), **Rotation** (CAD), **Enlargement** (SC), plus bold stamp `ONE SINGLE TRANSFORMATION`.
- `match`: Congruent vs Similar split card: Translations, Reflections, Rotations → **Congruent** (same shape & size); Enlargements → **Similar** (same shape, equal angles, sides in ratio; congruent is `SF = 1`).
- `grid1`: **Showpiece:** 4-quadrant coordinate grid showing shape A `(1, 1), (4, 1), (1, 3)`, B `(−5, 3), (−2, 3), (−5, 5)` (translation by `(−6 over 2)`), and C `(1, −1), (4, −1), (1, −3)` (reflection in `y = 0`).
- `grid2`: Same grid highlighting A → D `(−1, −1), (−4, −1), (−1, −3)` as `180° rotation about (0, 0)`, NOT a reflection.
- `combo`: Stretch animated chain on the grid: reflect A in x-axis → C, then reflect C in y-axis → D (`(x, y) → (x, −y) → (−x, −y)` = ONE single `180° rotation about (0, 0)`; two flips cancel mirror reversal!).

## 7. `pythagoras`: Pythagoras' theorem (Stretch)
Layout: Right-angled triangle diagrams + animated 4-triangle visual proof + HDB ladder & phone-screen worked examples.
- `disc`: Discovery card with `3-4-5` (`9 + 16 = 25 = 5²`) and `5-12-13` (`25 + 144 = 169 = 13²`) right-angled triangles + builders' 3-4-5 rule chip.
- `proof`: **Showpiece:** Animated twin `(a + b)` square visual proof from `guide.ts` — four identical blue triangles rearrange inside the same square so `c²` on the left visibly equals `a² + b²` on the right!
- `form`: Formula card: **Hypotenuse `c`** (opposite 90°), **`a² + b² = c²`** (right-angled triangles ONLY), **Longest side? Add. Shorter side? Subtract. Then √!**
- `hyp`: Worked example diagram: right triangle `9 cm, 12 cm` → `c² = 81 + 144 = 225` → `c = √225 = 15 cm` (plus triples strip: `3-4-5 · 5-12-13 · 8-15-17 · 7-24-25`).
- `short`: HDB wall & `6.5 m` ladder diagram (`2.5 m` from wall): `h² = 6.5² − 2.5² = 42.25 − 6.25 = 36` → `h = √36 = 6 m` (`6 < 6.5` check!).
- `phone`: Phone screen rectangle `7 cm × 15 cm` with glowing diagonal `d`: `d² = 49 + 225 = 274` → `d = √274 ≈ 16.6 cm` (estimate check: between `√256 = 16` and `√289 = 17`).

## 8. `recap`: Save yourself some marks (`short: "★"`)
Layout: Room 8M memory-hook stack + 6 rapid-fire confessional exam-trap cards (`✗` vs `✓`).
- `intro`: Mrs Tan banner card (`4 memory hooks + 6 classic exam traps`).
- `hooks`: Nadia stacking the 4 guide mnemonics (`Along the corridor…`, `y = b lies down · x = a stands up`, `CAD & SC`, `Longest Add · Shorter Subtract · √`).
- `t1`..`t6`: Confessional exam-trap cards from Minus, Cal, Nadia, Indi, Mrs Tan covering rectangle diagonals / order 1, vector order & minus signs, `x = a` vs `y = b` & diagonal `y = x` counting, incomplete / double transformation descriptions, enlargement centre & `k²` area scaling, and Pythagoras add-vs-subtract / forgetting `√`.

## 9. `quiz`: Quick-fire quiz (`short: "?"`)
Layout: `mthQuizScene` game-show stage with 5 timed Q&A cards (`pause: 4.0`) + **SWIMS** two-reflection stinger panel!
- `intro`: Quiz intro + cast swap.
- `q1`/`a1`: Parallelogram symmetry (0 lines, order 2).
- `q2`/`a2`: Translate `(−2, 4)` by `(3 over −5)` → `(1, −1)`, and reflect `(5, 2)` in `y = x` → `(2, 5)`.
- `q3`/`a3`: Rotate `(5, 2)` 90° anticlockwise about `(0, 0)` → `(−2, 5)` + **CAD** (Centre, Angle, Direction).
- `q4`/`a4`: Enlarge `2 × 3 cm` rectangle by SF 3 → area `54 cm²` (`9×`) + **similar**.
- `q5`/`a5`: Pythagoras shorter side with hypotenuse 13 cm and side 5 cm → `12 cm`.
- `outro`: Pointer to **Practise** tab (card cleanly hides before `sting1`).
- `sting1`..`sting2`: Callback panel showing **SWIMS** flipping across x-axis then y-axis = 180° half-turn = still **SWIMS**!
