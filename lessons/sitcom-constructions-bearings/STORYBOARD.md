# Storyboard — Episode 14: The 045° Detour (`constructions-bearings`)

**Series:** ZERO TO HERO · Claude-inspired Sitcom · Year 8 Maths  
**Curriculum source:** `lib/topics/constructions-bearings/guide.ts`  
**Length:** 9 scenes, 71 lines (~1,940 words, ~11–12.5 min)  
**Shared art:** `mthClassroom`, `mthLab`, `mthTitle`, `mthCast`, `mthCard`, `mthEq`, `mthStamp`, `mthDirector`, `mthQuizScene` plus topic helpers in `lib.js` (`cbProtractor`, `cbCompArc`, `cbNorth`, `cbBearingArc`, `cbScaleBar`, `cbWedge`, `cbRight`, `cbParMark`, `cbDot`, `cbCompassTool`).

---

## 0. `cold`: The 045° Detour (`card: False`)
Room 8M lifts the protractor ban; orienteering map chaos with 4-way 45° arrows and a dual-scale 130° vs 50° protractor clash, ending in the full-cast title card.
- `room`: Room 8M whiteboard with stamped **PROTRACTORS UNBANNED!** banner and orienteering map.
- `minus1`: Minus smugly waves a map and shouts "walk off at 45°!"
- `indi1`: **Showpiece:** Four yellow 45° arrows shoot out in NE, NW, SE, SW as Indi zig-zags and bonks into the whiteboard (camera shake).
- `minus2`: Protractor panel pops onto an acute 50° angle; red badge highlights Minus reading **130°** on the outer scale.
- `nadia1`: Blue badge highlights Nadia reading **50°** on the inner scale at the exact same mark (`50° + 130° = 180°`).
- `cal1`: Cal confessional showing both rules side by side: two scales sum to 180° + `045°` North-clockwise three-figure bearing.
- `tan1`: Mrs Tan in Room 8M with golden ruler + roadmap card for today's exact geometry mission.
- `title`: Full-stage `mthTitle` ("Episode 14: The 045° Detour") with all five cast members along the bottom.

## 1. `angles`: Measuring angles & triangles
Lab and classroom whiteboard with live dual-scale protractor, reflex 360° partner diagram, triangle-inequality swing test, and animated SSS/SAS/ASA constructions.
- `scales`: **Showpiece 1:** Dual-scale protractor (`cbProtractor`) measuring an obtuse **145°** angle from the outer scale's 0 (inner reads 35°; `35° + 145° = 180°`) plus angle-type strip.
- `reflex`: Reflex panel showing **128°** inside → **232°** outside (`360° − 128°`), and drawing **295°** by constructing **65°** and labelling the outside arc.
- `ineq`: Minus confessional + interactive triangle-inequality visual showing **3 + 4 = 7 < 8** arcs failing to touch and **3 + 5 = 8** collapsing flat.
- `ineqrule`: Arcs for **3, 6, 8 cm** (`3 + 6 = 9 > 8`) snap cleanly into a green triangle with `a + b > c` rule chip.
- `sss`: **Showpiece 2:** Animated **SSS** construction of `△ABC` (`AB = 7 cm`, blue compass arc `r = 5 cm` from `A`, amber arc `r = 6 cm` from `B` crossing at `C`, arcs kept visible!).
- `sas`: Animated **SAS** construction of `△PQR` (`PQ = 6 cm`, `∠P = 40°` protractor ray, `PR = 4.5 cm`, check `QR ≈ 3.9 cm`).
- `asa`: Animated **ASA** construction of `△XYZ` (`XY = 8 cm`, `∠X = 50°`, `∠Y = 65°` rays meeting at `Z`, isosceles check `∠Z = 65° ⇒ XZ = 8 cm`).

## 2. `bisectors`: Bisectors & perpendiculars
Pure compass-and-straight-edge constructions with animated sweeping arcs, rhombus & SSS congruence overlays, and shortest-distance right triangle proof.
- `cafe`: Map of Ravi's flat `A` and Mei's flat `B` (6 km apart) with dots lighting up along the green perpendicular bisector through midpoint `M` at 90°.
- `pbstep`: **Showpiece 1:** Animated perpendicular bisector of `AB` — first showing Hana's 3 cm arcs stopping short of the 3.5 cm midpoint on a 7 cm segment, then switching to 4 cm+ equal arcs crossing at `P` and `Q` and ruling `PQ`.
- `pbwhy`: Dashed rhombus `APBQ` overlays the bisector (`PA = PB = QA = QB = r`) with worked numbers `AB = 9.6 cm → AM = 4.8 cm`, `PA = PB = 5.2 cm`.
- `mast`: Villages `A, B` (8 cm apart): perpendicular bisector + circle `r = 5 cm` from `A` glowing at its **2** intersection sites (`5 > 4`).
- `abstep`: **Showpiece 2:** Animated angle bisector at vertex `O`: arc cutting arms at `D, E`, equal arcs crossing at `F`, green ray `OF` with equal angle ticks.
- `abwhy`: SSS congruent triangles `△ODF ≅ △OEF` highlight + worked calculations (`136° → 68° → 34°`, `△ABC` giving `∠ADB = 95°`).
- `perppt`: Animated perpendicular dropped from point `P` to fence `l`: arc cuts `G, H`, equal arcs cross at `K`, green line `PK` meets `l` at `N` (`90°`).
- `short`: Right triangle `PNX` compares shortest perpendicular `PN` against longer hypotenuse `PX`, plus red **IMPOSSIBLE** stamp on Ethan's 35 m vs 40 m shore claim.

## 3. `bearings`: Three-figure bearings
Live compass rose, clockwise bearing sweeps, FROM = FEET diagram, >180° anticlockwise subtraction, harbour problem, and search-and-rescue triangulation.
- `rules`: Singapore Strait N-C-3 panel (`North`, `Clockwise`, `Three figures`) showing `7° → 007°` and `45° → 045°`.
- `compass`: **Showpiece:** Full 8-point animated compass rose (`N 000°`, `NE 045°`, `E 090°`, `SE 135°`, `S 180°`, `SW 225°`, `W 270°`, `NW 315°`) sweeping clockwise with "Never Eat Soggy Waffles".
- `fromfeet`: `FROM = FEET` diagram standing at `A` with North arrow sweeping `060°` clockwise to `B`.
- `over180`: Two-panel reflex bearing visual: anticlockwise `72° ⇒ 360° − 72° = 288°`, and drawing `230°` (`180° + 50°` past South).
- `harbour`: Harbour `H`, Lighthouse `L` due East (`090°`), Boat `B` `35°` south of `HL` → clockwise arc `090° + 35° = 125°`.
- `rescue`: Two coastguard stations sweeping bearing beams onto a stranded boat at their crossing point, with parallel North arrows glowing.

## 4. `backbearings`: Back bearings & turns
Priya's flat-to-MRT trip, 295° wrong-reflection warning, parallel North lines alternate-angle proof, ±180° rule table, Changi runways 02/20, and hiker turning angle.
- `priya`: Priya's path `F → S` on `065°` (NE) and return `S → F` on `245°` (SW, half turn `+180°`).
- `trap360`: Minus confessional with red crossed-out `360° − 65° = 295°` pointing NW instead of SW.
- `proof`: **Showpiece:** Parallel North lines at `A` and `B` with matching parallel chevrons, dashed South line at `B`, glowing alternate Z-shape `65° = 65°`, clockwise arc `180° + 65° = 245°`.
- `rule180`: Rule table card (`< 180° → +180°`, `≥ 180° → −180°`) with `298° → 118°`, `052° → 232°`, `180° → 000°`.
- `changi`: Stylized Changi Airport runway strip painted `02` at the south-west end (`020°`) and `20` at the north-east end (`200°`), `20 − 2 = 18`.
- `turn`: Hiker turning diagram `A → B (075°) → C (190°)` with North line at `B`, back bearing `255°`, and highlighted interior angle `∠ABC = 255° − 190° = 65°`.

## 5. `scales`: Scale drawings & journeys
Sentosa 1:50 000 map bar, unit chain (`1 km = 100 000 cm`), two-way conversion, Marcus's A4 park fit check, and a full animated two-leg boat journey with parallel North lines.
- `sentosa`: Sentosa beach path `6 cm` beside `1 : 50 000` scale bar (`cbScaleBar`) and 3 estimate chips (`300 m?`, `3 km?`, `30 km?`).
- `units`: Step-by-step conversion card `6 × 50 000 = 300 000 cm` → `÷ 100 000 = 3 km` + `1 km = 1000 m = 100 000 cm` chain + HDB `1 : 100`.
- `bothways`: Dual-arrow card (`Map → Real: ×`, `Real → Map: ÷`) working `1 : 25 000` (`9 cm → 2.25 km` and `1.5 km → 6 cm`).
- `choose`: A4 paper outline (`30 × 21 cm`) comparing overflowing `42 cm` bar (`1 cm : 100 m`, red X) vs neatly fitting `21 × 14 cm` (`1 cm : 200 m = 1 : 20 000`, green tick).
- `boat1`: **Showpiece (Part 1):** Scale map (`1 cm : 2 km` scale bar): North line at `P`, `070°` clockwise sweep, blue leg `PQ = 4 cm (8 km)`.
- `boat2`: **Showpiece (Part 2):** Fresh parallel North line pops at `Q`, `160°` sweep, amber leg `QR = 3 cm (6 km)`, dashed green direct route `PR = 5 cm (10 km)` and `107°` bearing.
- `boatcheck`: Right-angle square lights up at `Q` (`250° − 160° = 90°`) confirming the `3-4-5` triangle (`PR = 5 cm = 10 km`).

## 6. `loci`: Loci & special angles
Animated goat loci (circle + running track), 4-loci reference grid, dashed vs solid boundary check, garden sprinkler overlap, compass-only 60°/30°/45°, and 6-step regular hexagon.
- `goat`: **Showpiece 1:** Split panel — left: goat post `O` sweeping a 5 m circle; right: 10 m rail sweeping a glowing running-track locus (two parallel sides + two semicircles).
- `fourloci`: Clean 2×2 loci grid: Point → Circle, Segment → Running track, Two points → Perpendicular bisector, Two lines → Angle bisector.
- `dashed`: Side-by-side circles around `P`: **dashed** circle shaded **inside** (`< 3 cm`) vs **solid** circle shaded **outside** (`≥ 3 cm`).
- `garden`: Rectangle garden `ABCD` (`8 × 6 m`), dashed 5 m sprinkler arc from `A`, perpendicular bisector at `4 m` highlighting the `3-4-5` crossing and valid green tree segment `> 3 m` up to `DC`.
- `ang60`: **Showpiece 2:** Compass-only **60°** construction: equal arcs from `A` and `B` meeting at `C`, glowing equilateral triangle `AB = AC = BC`, purple `60°` arc.
- `ang3045`: Branching angle tree: `60° → bisect → 30°`, `90° → bisect → 45° → bisect → 22.5°`.
- `hex`: Circle with 6 stepped radius arcs locking into a golden regular hexagon and inscribed dashed equilateral triangle.

## 7. `recap`: Save yourself some marks (`short: "★"`)
Room 8M banner, four memory-hook tick cards, and six rapid confessional Exam Trap cards (`t1..t6`).
- `intro`: Mrs Tan + banner ("Four memory hooks + six classic exam traps").
- `hooks`: Nadia with four stacked tick cards (`N-C-3`, `Never Eat Soggy Waffles`, `FROM = FEET`, `Under 180 add; 180+ subtract`).
- `t1..t6`: Six rapid confessional cards (Minus, Cal, Nadia, Indi, Cal, Mrs Tan) contrasting `✗` wrong vs `✓` right.

## 8. `quiz`: Quick-fire quiz (`short: "?"`)
Standard `mthQuizScene` with 5 timed questions (`pause: 4.0`), Practise outro (hidden cleanly before stinger), plus 2-line sitcom callback stinger showing Minus's compass map pointing `225°` straight into the Teachers' Car Park instead of `045°` to the Canteen!
