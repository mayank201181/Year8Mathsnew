# Episode 12: Off the Charts! (`sitcom-linear-graphs`)

- **Series:** *Zero to Hero* (Maths Club · Year 8 Maths · Claude-inspired Sitcom)
- **Topic:** `linear-graphs` (*Straight-Line & Real-Life Graphs* — Cambridge Stage 8 / White Rose)
- **Target length:** ~11.5 min (~1,850 spoken words), 9 scenes
- **Cast:** `nadia` (Nadia Lim, 12), `mrs_tan` (Mrs Tan), `minus` (Minus), `indi` (Indi the Index), `cal` (Cal the Calculator), `narr` (Narrator)
- **Topic art helper (`lessons/sitcom-linear-graphs/lib.js`):** Shared coordinate-plane & graph primitives (`lgGrid`, `lgPlotLine`, `lgDot`, `lgCross`, `lgTri`, `lgReadGuide`, `lgTable`, `lgRamp`) used cleanly across scenes without colliding with `lib.js`, `kit.js`, `sitcom.js`, or `maths.js`.

---

## 0. `cold`: Off the Charts! (`card: False`, ~50 s)
**Layout & art:** Lab coordinate preview of Nadia's drone flight → Room 8M whiteboard where Cal draws `x = 3` sideways and drops the minus sign on a downhill gradient → Indi tries to smuggle `x²` onto the board → Title card with full cast.
- `park`: Narrator sets the scene at East Coast Park, Singapore; location chip pops in over an aerial coordinate grid.
- `nadia1`: Nadia introduces her drone flying from `A(−3, −2)` to `B(5, 4)` and needing to stop halfway; animated drone tracks along the segment.
- `room`: Cut to Room 8M; whiteboard shows a tangled red horizontal line wrongly labelled `x = 3`.
- `cal1`: Cal deadpans that `3` sits on the `x`-axis so `x = 3` must be horizontal — red cross stamps over his horizontal line.
- `minus1`: Minus storms in (camera shake!) because Cal ALSO turned a downhill gradient `−2` into `+2`.
- `indi1`: Indi floats in pushing `y = x²`, and Mrs Tan gently taps her golden ruler: straight lines only today!
- `tan1`: Mrs Tan announces the episode roadmap: coordinates, gradients, `y = mx + c`, parallel lines, and graphs that read like stories.
- `title`: **Showpiece:** Full-stage *ZERO TO HERO* title card (`Episode 12: Off the Charts!`) with all five cast members cheering across the bottom.

## 1. `coords`: Coordinates, midpoints & special lines (~110 s)
**Layout & art:** Room 8M & dark Graph Lab (`mthLab`) with live four-quadrant coordinate grid (`lgGrid`), animated drone flight path, step-repeat vectors, and special lines (`x = 3`, `y = −2`, `y = x`, `y = −x`).
- `plane`: Mrs Tan introduces **coordinate pairs (x, y)**, the **Cartesian plane**, axes, and **origin (0, 0)** — "along the corridor, then up or down the stairs."
- `quads`: Nadia highlights the four **quadrants** anticlockwise (I to IV), shows `(2, 5) ≠ (5, 2)`, and notes axis points `(0, 5)` and `(−4, 0)` sit in no quadrant.
- `drone`: **Showpiece:** Discovery flight from `A(−3, −2)` to `B(5, 4)` — orange dashed legs draw `8 across` and `6 up`, then halve to `4 across` and `3 up`, landing the red midpoint dot on `M(1, 1)`.
- `midform`: Mrs Tan links halfway to the **mean** and reveals the midpoint formula `((x₁ + x₂)/2, (y₁ + y₂)/2)`.
- `midex`: Cal calculates `P(−4, 7)` and `Q(6, −1)` → `(1, 3)` and non-integer `(2, 5)` & `(7, −4)` → `(4.5, 0.5)`.
- `back`: Nadia works backwards from `A(−3, 4)` through midpoint `M(2, −1)`: animated step vector `(+5, −5)` repeats to land on `B(7, −6)`.
- `vert`: Minus confronts Cal's trap: plot `(3, −1), (3, 0), (3, 5)` — `x` is stuck at `3` while `y` is free, sweeping out a **vertical** line! `y = −2` is **horizontal**; they cross at `(3, −2)`. Axes are `y = 0` and `x = 0`.
- `diag`: Nadia plots `y = x` (rises at `45°`, equal coordinates, meets `x = −3` at `(−3, −3)`) and `y = −x` (falls at `45°`, opposite coordinates, meets `y = 4` at `(−4, 4)`).

## 2. `plotting`: Plotting straight lines (~85 s)
**Layout & art:** Graph Lab with side-by-side table of values (`lgTable`) and live plotting grid (`lgGrid`) animating crosses (`lgCross`), constant differences, and one ruled line.
- `disc`: **Showpiece:** Discovery table for `y = 2x − 1` (`x = −2..3`) fills `y = −5, −3, −1, 1, 3, 5`; `+2` step arrows pulse between rows as crosses pop onto one straight line.
- `linear`: Indi tries to sneak in `x²`, and Mrs Tan defines a **linear equation** (just `x`, no `x²` or `1/x`) plus the four steps: table, substitute, plot neat crosses, join with ONE ruled line across the whole range.
- `negsub`: Minus defends negative substitution in `y = 4 − 3x` (`x = −1..3` → `7, 4, 1, −2, −5`), highlighting brackets on `4 − 3 × (−1) = 4 + 3 = 7`.
- `err`: Nadia inspects Mei's table for `y = 3x + 2` (`−4, −1, 2, 6, 8`); difference pills show `+3, +3, +4, +2` and circle the rogue `(1, 6)` in red before fixing it to `(1, 5)`.
- `online`: Cal tests whether points lie on `y = 3x − 1`: `(−3, −10)` gives `−10` (green tick), while `(4, 12)` gives `11 ≠ 12` (red cross, hovering above the line).

## 3. `gradient`: Gradient & y = mx + c (~105 s)
**Layout & art:** Three animated skate park ramps (`lgRamp`), dual gradient grids with rise/run triangles (`lgTri`), equation decoder card for `y = mx + c`.
- `ramps`: **Showpiece:** Discovery skate park! Three ramps draw side by side — Ramp A (`2/4 = 0.5`), Ramp B (`3/5 = 0.6`), Ramp C (`1/2 = 0.5`). B flashes steepest; A and C match.
- `def`: Mrs Tan defines **gradient = rise ÷ run = change in y ÷ change in x**, always running left to right, and reminds students to read axis values, not just count squares.
- `signs`: Animated dual coordinate planes show uphill `y = 2x + 1` (run `2`, rise `4` → `m = 2`, `c = 1`) and downhill `y = −½x + 3` (run `4`, fall `2` → `m = −½`, `c = 3`), with Minus cheering the downhill sign.
- `zero`: Cal compares horizontal `y = 7` (`m = 0`) against vertical `x = a` (run `= 0` → `ERR: ÷0` flashes on Cal's screen!).
- `ymxc`: Nadia introduces `y = mx + c` (`m` for mountain = change in `y` per step of `1` in `x`, `c` for crossing = **y-intercept** `(0, c)` where `x = 0`).
- `reord`: Minus calls out reordered and hidden-coefficient traps: `y = 5 − 2x` (`m = −2, c = 5`), `y = 6 − x` (`m = −1, c = 6`), and `y = x/3 + 2` (`m = 1/3, c = 2`).
- `road`: Cal settles a real-life road sign debate: `1 in 8` (`0.125`) vs `15 m` over `100 m` (`0.15`) — the second hill is steeper!

## 4. `equations`: Parallel lines & two-point equations (~105 s)
**Layout & art:** Multi-line grid (`lgGrid`) showing parallel triplets and y-axis mirrors, context cards, and an animated two-point rise/run solver.
- `four`: Discovery card with four equations (`y = 2x + 3`, `y = 2x − 1`, `y = −2x + 3`, `y = 3 + 2x`); matching highlights group the identical pair, the parallel pair, and the `(0, 3)` crossing pair.
- `match`: Nadia shows how to match any equation to a graph via three clues: sign of `m`, size of `m`, and value of `c`.
- `para`: **Showpiece:** Three parallel lines (`y = 2x + 3`, `y = 2x`, `y = 2x − 2`) draw on one grid with constant vertical gap arrows (`m₁ = m₂`) proving they never meet.
- `parapt`: Cal solves the parallel line to `y = 2x + 7` passing through `(3, 1)` → `1 = 6 + c` → `c = −5` → `y = 2x − 5`.
- `words`: Nadia translates word stories into `y = mx + c`: gym `C = 25n + 30`, phone `B = 80 − 5t`, and a `200`-litre tank draining at `15 L/min` (`V = 200 − 15t`, empty at `13⅓` min = `13 min 20 s`).
- `rearr`: Mrs Tan shows the stretch move: rearrange `2x + y = 6` to make `y` the subject → `y = −2x + 6` (`m = −2, c = 6`).
- `twopt1`: Stretch: line through two points `P(2, 1)` and `Q(6, 7)` using `m = (y₂ − y₁)/(x₂ − x₁)` — run `4`, rise `6`, `m = 3/2`, step back `2` to `c = −2` → `y = (3/2)x − 2`.
- `twopt2`: Minus tackles negative coordinates `(−2, 7)` and `(3, −8)`: `m = (−8 − 7)/(3 − (−2)) = −15/5 = −3`, substitute `(−2, 7)` → `c = 1` → `y = −3x + 1`, verified with `(3, −8)`!

## 5. `proportion`: Direct proportion & conversion graphs (~85 s)
**Layout & art:** Dual-line mobile plan comparison graph (`lgGrid`), rice unit-rate card, and animated miles-to-km / SGD-to-RM conversion graphs (`lgReadGuide`).
- `plans`: **Showpiece:** Mobile data discovery! Plan P (`$3/GB`) rises straight from `(0, 0)` (`$0, $3, $6, $12`) while Plan Q (`$6 + $2/GB`) starts at `(0, 6)` (`$6, $8, $10, $14`); doubling `2 GB` to `4 GB` doubles Plan P only.
- `def`: Mrs Tan defines **direct proportion** (`y = kx`, `k` = **constant of proportionality** = gradient = unit rate `y/x`) requiring BOTH a straight line AND the origin `(0, 0)`; temperature `°F = 1.8°C + 32` misses `(0, 0)`.
- `rice`: Cal checks constant ratios `y ÷ x` and solves the rice problem: `5 kg` costs `$9` → `k = 9 ÷ 5 = 1.8` → `C = 1.8w` → `12 kg` costs `$21.60`.
- `conv`: Nadia demonstrates a **conversion graph** (`km = 1.6 × miles`): dashed red guide lines climb from `25 miles` up to the line and left to `40 km`, then scale `10 miles = 16 km` up to `100 miles = 160 km`.
- `ringgit`: Indi reads a Singapore dollar to Malaysian ringgit graph backwards (`$1 = RM 3.40`): a Johor Bahru durian at `RM 51` reverses to `51 ÷ 3.4 = $15`!

## 6. `reallife`: Distance–time & real-life graphs (~95 s)
**Layout & art:** Animated multi-part distance–time graph (`lgGrid`) of Priya's East Coast Park ride with moving bicycle marker, curved-speed showcase, and two crossing-point graphs.
- `axes`: Mrs Tan reminds Room 8M: read the **axes and units first**, then read the shape.
- `priya1`: **Showpiece:** Priya's distance–time graph traces Section A (`0–30 min`, `0 → 6 km`, `30 min = ½ h` → `12 km/h`) and Section B (`30–50 min`, flat at `6 km` → resting / stationary!).
- `priya2`: Section C drops back from `6 km` to `0 km` in `20 min` (`⅓ h` → `18 km/h`), visibly steeper than A — **gradient = speed**, steeper = faster, going down = returning home!
- `curves`: Nadia shows a curved distance–time graph: curving steeper means speeding up; flattening out means slowing down.
- `meet`: Two travellers on one graph! Aisha (`d = 4t`) rises from `0` while Ethan (`d = 6 − 8t`) drops from `6`; lines cross at `(½ h, 2 km)` — they meet at `9:30`, `2 km` from Aisha's home!
- `break`: Cal plots bike-hire **break-even** lines: Shop X (`C = 3h + 8`) vs Shop Y (`C = 5h`) cross at `(4 h, $20)`; after `4` hours, steeper Shop Y stays above X, so for `6` hours Shop X (`$26`) beats Shop Y (`$30`).

## 7. `recap`: Save yourself some marks (`short: "★"`, ~80 s)
**Layout & art:** Room 8M hooks stack (4 green-tick memory hooks) → 6 rapid confessional Exam Trap cards (`TRAP 1`..`TRAP 6`).
- `intro`: Mrs Tan sets up four memory hooks and six classic exam traps.
- `hooks`: Nadia reveals all four hooks in sequence: Corridor & stairs `(x, y)`, Parallel to the OTHER axis, Rise over run, and `m` for mountain / `c` for crossing.
- `t1`: Minus confessional — Trap 1: swapping `(x, y)` or calling `x = 3` horizontal.
- `t2`: Minus confessional — Trap 2: sign slip in `y = 4 − 3x` at `x = −2` (`10`, not `−2`) and joining dot-to-dot instead of one ruled line.
- `t3`: Cal confessional — Trap 3: saying `m = 5` in `y = 5 − 2x`, doing `run ÷ rise`, or counting squares instead of axis scales.
- `t4`: Indi confessional — Trap 4: losing the minus sign on downhill gradients or subtracting in mismatched orders in `(y₂ − y₁)/(x₂ − x₁)`.
- `t5`: Nadia confessional — Trap 5: calling any straight line direct proportion (`y = 3x + 2` misses the origin!).
- `t6`: Mrs Tan confessional — Trap 6: calling a flat distance–time line "steady speed" (it's stationary!) or forgetting to convert minutes to hours.

## 8. `quiz`: Quick-fire quiz (`short: "?"`, ~90 s)
**Layout & art:** `mthQuizScene` with 5 timed cards (`pause: 4.0`) + stinger overlay panel after `outro` hides.
- `intro`: Nadia kicks off the five quick-fire questions.
- `q1` / `a1`: Midpoint of `(−4, 7)` & `(6, −1)` and orientation of `x = 5` → `(1, 3)` and **vertical**.
- `q2` / `a2`: Gradient and y-intercept of `y = 8 − 5x`, plus whether `y = 2x + 3` & `y = 2x − 1` are parallel → `m = −5, c = 8`, **yes** (same `m = 2`).
- `q3` / `a3`: Equation of the line through `(1, 5)` and `(4, 14)` → `m = 3, c = 2` → **`y = 3x + 2`**.
- `q4` / `a4`: Is `y = 2x + 6` direct proportion? And `5 kg` rice for `$9` → what is `k`? → **No** (misses origin), **`k = 1.8`**.
- `q5` / `a5`: Priya cycles `6 km` in `20 min`, then flat line → speed in km/h and meaning of flat line → **`18 km/h`** and **stationary**.
- `outro`: Nadia sends learners to **Practise** (card hides cleanly before `sting1`).
- `sting1` / `sting2`: Callback stinger! Cal unveils a corrected vertical `x = 3` poster AND a glowing golden sign for Minus: *"Respect the Negative Gradient!"* Minus calls it *"peak slope!"*

---

## Animator Split (3 balanced groups)
- **Group A:** `lib.js` + `00_cold.js`, `01_coords.js`, `02_plotting.js`
- **Group B:** `03_gradient.js`, `04_equations.js`, `05_proportion.js`
- **Group C:** `06_reallife.js`, `07_recap.js`, `08_quiz.js`
