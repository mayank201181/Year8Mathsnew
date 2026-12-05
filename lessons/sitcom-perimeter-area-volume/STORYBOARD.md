# Storyboard — Zero to Hero · Episode 15: The Cardboard Crisis (`perimeter-area-volume`)

**Topic:** Area, Surface Area & Volume (`lib/topics/perimeter-area-volume/guide.ts`)
**Cast:** Nadia (`nadia`), Mrs Tan (`mrs_tan`), Minus (`minus`), Indi (`indi`), Cal (`cal`), Narrator (`narr`)
**Sets:** `mthClassroom` (Room 8M), `mthLab` (dark grid geometry stage), `mthTitle`, plus character confessionals (`conf`).
**Topic helpers (`lessons/sitcom-perimeter-area-volume/lib.js`):** `pavRight` (right-angle square), `pavDash` (dashed perpendicular/hidden line), `pavDim` (dimension bracket/label), `pavIsoCube` (isometric unit cube), `pavPrism3D` (3D extruded prism wireframe/shaded solid).

---

## cold: The Cardboard Crisis
**Layout & art:** Room 8M preparing Maths Club Open Day boxes and a model HDB flat floor plan; Minus triggers three simultaneous measurement blunders (slanted parallelogram banner, L-shaped skirting board, 100 tiles for 1 m²), Indi & Cal react, Mrs Tan reveals the "Cut, rearrange, unfold, fill" banner, then full-cast `mthTitle` card.
- `room`: Establishing zoom on Room 8M; Maths Club Open Day chip pops in.
- `minus1`: Minus pops up beside a red-flagged Open Day budget card listing `9 × 5 = 45 cm²` (slant!), shorter L-perimeter, and `100` tiles for `1 m²`.
- `indi1`: Confessional on Indi (`num: '2'`) flashing a `100 × 100 = 10 000` square-metre grid with red stamp **`9,900 SHORT!`**.
- `cal1`: Confessional on Cal (`screen: 'PERP H'`) contrasting slanted side `5 cm` against perpendicular height `4 cm`.
- `tan1`: Mrs Tan in Room 8M with golden metre ruler + four-step roadmap card: **Cut · Rearrange · Unfold · Fill**.
- `title`: `mthTitle` card ("Episode 15: The Cardboard Crisis") with all 5 cast members lined up along the bottom.

---

## flat: Rectangles & triangles
**Layout & art:** Side-by-side perimeter vs area comparison, counterexample rectangles (`1×9` vs `4×4`), animated sliding-vertex `P` triangle proof inside an `8 × 5` rectangle, perpendicular-height showcase (right-angled & obtuse outside height), isosceles worked example, and inverse-operation cards.
- `perim`: Side-by-side blueprint panel contrasting **Perimeter** (glowing outer border, `P = 2(l + w)`, cm/m) vs **Area** (unit squares filling the interior, `A = l × w`, cm²/m²).
- `notlinked`: Misconception bust panel comparing `1 cm × 9 cm` (`P = 20 cm`, `A = 9 cm²`) against `4 cm × 4 cm` (`P = 16 cm`, `A = 16 cm²`).
- `triproof`: **Showpiece 1:** Animated `8 cm × 5 cm` rectangle (`40 cm²`) with point `P` sliding along the top edge! Vertical dashed perpendicular drops from `P`, highlighting matching halves (`a`/`a`, `b`/`b`) — blue triangle stays **always half** (`20 cm²`, `A = ½ b h`).
- `perp`: Dual triangle diagram: right-angled triangle (`90°` square marks base & height) alongside obtuse triangle whose dashed perpendicular height `h` falls **outside** onto the extended base.
- `isoex`: Isosceles triangle diagram (`base 16 cm`, `sloping 10 cm` crossed out for area, dashed `h = 6 cm`) solving `A = ½ × 16 × 6 = 48 cm²` and `P = 16 + 10 + 10 = 36 cm`.
- `inv`: Two stacked inverse-operation cards: missing triangle height (`42 = ½ × 12 × h` → `h = 7 cm`) and garden bed perimeter-to-area (`P = 30 m, l = 9 m` → `w = 6 m` → `A = 54 m²`).

---

## quads: Parallelograms, trapezia & compound
**Layout & art:** Animated cut-and-slide parallelogram proof, squashed-frame slant warning, animated two-trapezia flip-and-snap proof, trapezium worked examples, animated L-shape edge-push proof, and missing-side / U-notch comparison.
- `parcut`: **Showpiece 2:** Animated parallelogram on `mthLab` — dashed perpendicular height slices off the left right-angled triangle (highlighted coral) and slides it smoothly to the right end to form an exact `b × h` rectangle (`A = b h`)!
- `slant`: Slant trap diagram: parallelogram (`b = 9 cm`, sloping `5 cm`, perpendicular `h = 4 cm`) solving `9 × 4 = 36 cm²` while a ghost frame squashes flatter to show fixed sides can have shrinking area.
- `trapcut`: **Showpiece 3:** Animated trapezium (`a = 3 cm`, `b = 7 cm`, `h = 4 cm`) — a green copy flips 180° and slides snugly beside the blue trapezium to build a parallelogram of base `3 + 7 = 10 cm` (`40 cm²`), so one trapezium is `20 cm²` (`A = ½(a + b)h`).
- `trapex`: Two worked example cards: `½(6 + 10) × 5 = 40 cm²` and backwards flower bed `52 = ½(5 + 8)h = 6.5h` → `h = 8 m`.
- `compdef`: Rectilinear L/T/U mini-silhouettes with two strategy pills: **Split & add** vs **Big minus missing**.
- `lshape`: **Showpiece 4:** Animated `10 m × 8 m` L-shape missing a `4 m × 3 m` corner! Area computes both ways (`80 − 12 = 68 m²` and `18 + 50 = 68 m²`), then the inner `4 m` and `3 m` walls smoothly push outwards to complete the full `36 m` rectangle perimeter!
- `miss`: Side-by-side panels: left shows `12 × 10 cm` L-shape matching opposite edges (`12 − 5 = 7 cm`, `10 − 4 = 6 cm`, never count dashed split!); right shows `10 × 6 cm` U-shape with a `4 × 3 cm` notch adding two glowing `3 cm` inner walls (`P = 32 + 6 = 38 cm`, `A = 48 cm²`).

---

## solids: 3D shapes, nets, Euler & views
**Layout & art:** Polyhedron vocabulary (face/edge/vertex + prism vs pyramid), live Euler's formula table (`V + F − E = 2`), colour-coded cross cube net showing opposite pairs, woodworker's cylinder-through-three-holes diagram, and isometric-to-plan/elevation orthographic views.
- `poly`: 3D triangular prism and square-based pyramid diagrams with callouts for **face**, **edge**, **vertex**, **cross-section**, and **apex**.
- `euler`: Live Euler's formula scorecard (`V + F − E = 2`) revealing Cube (`8+6−12=2`), Triangular prism (`6+5−9=2`), Square pyramid (`5+5−8=2`), plus hexagonal prism (`F=8, V=12, E=18`) and icosahedron (`12 + F − 30 = 2` → `F = 20`).
- `nets`: Colour-coded cube cross net (`A–F`) highlighting matching opposite pairs (`A↔C`, `B↔D`, `E↔F`) plus mini prism & pyramid net badges.
- `cylhole`: Woodworker's puzzle panel: upright cylinder (height = diameter) aligned with three silhouettes — **square** (front), **square** (side), and **circle** (plan).
- `views`: Clean architectural view panel showing **Plan** (above), **Front elevation**, and **Side elevation** (true-size, no perspective, edge lines where depth changes) vs **Isometric** 30° dot grid.
- `stacks`: Isometric 4-cube L-stack next to its stack-height plan (`2, 1, 1`), front elevation, and side elevation, plus `4 × 2 × 3 cm` cuboid view dimensions.

---

## surface: Surface area & nets
**Layout & art:** Eight-cube volume-vs-surface-area paradox (`2×2×2` vs `1×1×8`), cuboid 3-pair face breakdown, animated unfolding triangular prism net (`3-4-5` × `10 cm`), prism strip shortcut, and square-based pyramid slant-height cutaway.
- `samevol`: Isometric comparison of eight `1 cm` cubes: compact `2 × 2 × 2` cube (`V = 8 cm³`, `SA = 24 cm²`) vs tall `1 × 1 × 8` tower (`V = 8 cm³`, `SA = 34 cm²`).
- `cuboid`: Cuboid (`6 × 4 × 3 cm`) with colour-coded face pairs (`24`, `18`, `12 cm²`) summing to `54` and doubling to **`108 cm²`** (`SA = 2(lw + lh + wh)`).
- `triprism`: **Showpiece 5:** Animated triangular prism net (`3-4-5 cm` right triangle, `10 cm` long) unfolding flat to reveal two golden triangles (`6 cm²` each = `12 cm²`) and three blue rectangles (`30`, `40`, `50 cm²` = `120 cm²`) → **`132 cm²`**!
- `shortcut`: Horizontal bracket spanning the three rectangles (`3 + 4 + 5 = 12 cm` perimeter × `10 cm` = `120 cm²`) with formula `SA = 2 × cross-section + perimeter × length`.
- `pyramid`: Square-based pyramid (`base 6 cm`) with cutaway showing internal vertical height `4 cm` (red cross!) vs outer face **slant height `5 cm`** (green tick!), solving `36 + 4 × 15 = 96 cm²`.

---

## volume: Volume of cuboids, prisms & units
**Layout & art:** Stacked layer-by-layer cuboid & diagonal wedge split, animated triangular prism cross-section extrusion, `10 cm` litre cube & fish tank capacity, squared/cubed unit conversion grid (`100²` & `100³`), mixed-unit trapezium trough, and `k / k² / k³` scaling box.
- `voldef`: `5 × 4 × 3 cm` cuboid stacking three `20`-cube layers (`60 cm³`), then diagonal slice splitting off a `30 cm³` wedge.
- `prism`: **Showpiece 6:** Animated triangular prism extrusion! Glowing `6 cm × 4 cm` triangular cross-section (`A = 12 cm²`) sweeps backwards `10 cm` to extrude the full solid (`V = 12 × 10 = 120 cm³`), clearly distinguishing `h = 4 cm` vs `L = 10 cm`.
- `litres`: Capacity conversion diagram (`1 cm³ = 1 ml`, `10 cm` cube = `1000 cm³ = 1 L`, `1 m³ = 1000 L`) paired with Siti's `50 × 30 × 32 cm` water level fish tank (`48 000 cm³ = 48 L`).
- `units`: **Showpiece 7:** Visual `1 m = 100 cm` square (`100 × 100 = 10 000 cm²`) and cube (`100³ = 1 000 000 cm³`) grid with Indi's golden motto **"Square it for area, cube it for volume!"**
- `trough`: Trapezium water trough (`2 m` converts red→green to `200 cm`; cross-section `½(40+60)×30 = 1500 cm²`; `V = 300 000 cm³ = 300 litres`).
- `scale`: Side-by-side scaling boxes (`k = 1` vs `k = 2`): lengths `× 2`, surface area `× 4` (`k²`), volume `× 8` (`k³`).

---

## cylinders: Stretch — Cylinders
**Layout & art:** A4 paper tall-thin vs short-fat tube comparison, circular prism volume worked example (`r = 3, h = 10`), animated cylinder label unrolling into a `2πr × h` rectangle, and diameter-vs-radius drinks can trap.
- `a4`: Side-by-side tubes rolled from identical `21 × 29.7 cm` A4 paper: short fat (`≈ 1474 cm³`, green crown!) vs tall thin (`≈ 1042 cm³`), highlighting `r²`.
- `cylvol`: Upright cylinder (`r = 3 cm`, `h = 10 cm`) highlighting circular cross-section `πr² = 9π cm²` × `10` = `90π cm³ ≈ 282.7 cm³`.
- `cylsa`: **Showpiece 8:** Animated cylinder label peeling smoothly flat into a rectangle of width `2πr` (`6π cm`) and height `h` (`10 cm`) plus two circular lids (`2 × 9π = 18π`), summing `18π + 60π = 78π ≈ 245.0 cm²` (with open-top / open-tube notes).
- `diam`: Drinks can (`h = 12 cm`, `diameter = 7 cm`) slicing diameter in half (`r = 3.5 cm`) with warning `"using d gives 4× too big!"`, computing `147π ≈ 462 ml`.

---

## recap: Save yourself some marks
**Layout & art:** Room 8M banner, 4 stacked memory-hook cards, then 6 rapid confessional Exam Trap cards (`t1`–`t6`).
- `intro`: Mrs Tan introduces 4 memory hooks + 6 classic exam traps.
- `hooks`: 4 memory hooks from `guide.ts` pop in sequentially (Trapezium parallel pair, Euler beats edges by 2, Square for area / Cube for volume, 10 cm cube holds a litre).
- `t1`–`t6`: Rapid confessional cuts (`minus`, `nadia`, `cal`, `indi`, `mrs_tan`, `cal`) each popping a red-tabbed TRAP card contrasting `✗` and `✓`.

---

## quiz: Quick-fire quiz
**Layout & art:** Standard `mthQuizScene` with 5 timed questions (`pause: 4.0`), outro to Practise (hidden before stinger), and a custom giant double-edged gift-box stinger panel (`sting1`, `sting2`).
- `intro`: Nadia introduces the 5 quick-fire questions.
- `q1`/`a1`: Parallelogram (`9 × 4 = 36 cm²`, ignore 5) & trapezium (`½(6 + 10) × 5 = 40 cm²`).
- `q2`/`a2`: L-shape `10 × 8` minus `4 × 3` corner (`A = 68 m²`, `P = 36 m`).
- `q3`/`a3`: Euler's formula (`V = 12, E = 30` → `F = 20` faces).
- `q4`/`a4`: Triangular prism volume (`b = 6, h = 4, L = 10` → `120 cm³`) & `2.5 m²` in `cm²` (`25 000 cm²`).
- `q5`/`a5`: Cuboid surface area (`5 × 4 × 2` → `76 cm²`) & `48 000 cm³` in litres (`48 litres`).
- `outro`: Nadia sends viewers to **Practise** (hidden before stinger).
- `sting1`/`sting2`: Minus shows off his double-length Open Day gift box expecting `2×` snacks; Indi celebrates `4×` cardboard and **`8×` snacks**!
