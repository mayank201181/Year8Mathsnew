import type { Paper } from "../../types.ts";

// ---------------------------------------------------------------------------
// Diagrams (inline SVG). Lengths are drawn to scale unless stated.
// ---------------------------------------------------------------------------

// Parallelogram: base 8, slant 6, height 5 (20 px per cm).
const PARALLELOGRAM_8_6_5 = `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallelogram with a base of 8 cm, a sloping side of 6 cm and a dashed perpendicular height of 5 cm"><rect x="0" y="0" width="320" height="190" fill="#ffffff"/><polygon points="40,150 200,150 266.3,50 106.3,50" fill="#c7d2fe" stroke="#1f2937" stroke-width="2"/><line x1="106.3" y1="50" x2="106.3" y2="150" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M106.3 140 h10 v10" fill="none" stroke="#334155" stroke-width="1.5"/><text x="120" y="172" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">8 cm</text><text x="64" y="104" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">6 cm</text><text x="112" y="106" font-size="13" font-family="sans-serif" fill="#1f2937">5 cm</text></svg>`;

// L-shape 10 x 8 with a 4 x 3 corner missing (20 px per cm).
const L_SHAPE_AREA = `<svg viewBox="0 0 290 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="L-shaped floor plan with a bottom edge of 10 cm, a left edge of 8 cm, a top edge of 6 cm and a short right edge of 5 cm"><rect x="0" y="0" width="290" height="235" fill="#ffffff"/><polygon points="40,200 240,200 240,100 160,100 160,40 40,40" fill="#bae6fd" stroke="#1f2937" stroke-width="2"/><text x="140" y="220" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">10 cm</text><text x="32" y="124" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">8 cm</text><text x="100" y="32" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">6 cm</text><text x="248" y="154" font-size="13" font-family="sans-serif" fill="#1f2937">5 cm</text></svg>`;

// Pinwheel: 12 cm square from four 8 x 4 rectangles round a 4 cm hole (15 px per cm).
const PINWHEEL = `<svg viewBox="0 0 320 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A 12 cm square made from four identical rectangles arranged round a 4 cm square hole"><rect x="0" y="0" width="320" height="235" fill="#ffffff"/><rect x="70" y="20" width="120" height="60" fill="#c7d2fe" stroke="#1f2937" stroke-width="2"/><rect x="190" y="20" width="60" height="120" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><rect x="130" y="140" width="120" height="60" fill="#c7d2fe" stroke="#1f2937" stroke-width="2"/><rect x="70" y="80" width="60" height="120" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><rect x="130" y="80" width="60" height="60" fill="#ffffff" stroke="#1f2937" stroke-width="2" stroke-dasharray="5 4"/><text x="160" y="106" font-size="12" font-family="sans-serif" text-anchor="middle" fill="#1f2937">4 cm</text><text x="160" y="124" font-size="12" font-family="sans-serif" text-anchor="middle" fill="#1f2937">hole</text><text x="160" y="222" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">12 cm</text></svg>`;

// Obtuse triangle: base 6, side 10, external height 8 (18 px per cm).
const OBTUSE_TRIANGLE = `<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Obtuse triangle with a base of 6 cm and a right-hand side of 10 cm; the base line is extended and a dashed perpendicular height of 8 cm is drawn outside the triangle"><rect x="0" y="0" width="300" height="210" fill="#ffffff"/><line x1="138" y1="180" x2="246" y2="180" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="246" y1="36" x2="246" y2="180" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M236 180 v-10 h10" fill="none" stroke="#334155" stroke-width="1.5"/><polygon points="30,180 138,180 246,36" fill="#c7d2fe" stroke="#1f2937" stroke-width="2"/><text x="84" y="198" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">6 cm</text><text x="200" y="126" font-size="13" font-family="sans-serif" fill="#1f2937">10 cm</text><text x="252" y="112" font-size="13" font-family="sans-serif" fill="#1f2937">8 cm</text></svg>`;

// Isosceles trapezium: parallel sides 5 and 11, height 4, slant sides 5 (20 px per cm).
const TRAPEZIUM_5_11 = `<svg viewBox="0 0 300 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trapezium with parallel sides of 5 cm and 11 cm, two sloping sides of 5 cm and a dashed perpendicular height of 4 cm"><rect x="0" y="0" width="300" height="185" fill="#ffffff"/><polygon points="40,150 260,150 200,70 100,70" fill="#bbf7d0" stroke="#1f2937" stroke-width="2"/><line x1="100" y1="70" x2="100" y2="150" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M100 140 h10 v10" fill="none" stroke="#334155" stroke-width="1.5"/><text x="150" y="170" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">11 cm</text><text x="150" y="62" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">5 cm</text><text x="64" y="112" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">5 cm</text><text x="236" y="112" font-size="13" font-family="sans-serif" fill="#1f2937">5 cm</text><text x="106" y="116" font-size="13" font-family="sans-serif" fill="#1f2937">4 cm</text></svg>`;

// L-shape 9 x 7 with two unlabelled sides (20 px per cm).
const L_SHAPE_PERIMETER = `<svg viewBox="0 0 280 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="L-shape with a bottom edge of 9 cm, a left edge of 7 cm, a top edge of 4 cm and a short right edge of 3 cm; two inner edges are not labelled"><rect x="0" y="0" width="280" height="225" fill="#ffffff"/><polygon points="40,190 220,190 220,130 120,130 120,50 40,50" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><text x="130" y="210" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">9 cm</text><text x="32" y="124" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">7 cm</text><text x="80" y="42" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">4 cm</text><text x="228" y="164" font-size="13" font-family="sans-serif" fill="#1f2937">3 cm</text></svg>`;

// Cube net with lettered faces: A above B; strip B C D E; F below D.
const CUBE_NET_LETTERS = `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Net of a cube: a row of four squares B, C, D, E, with square A attached above B and square F attached below D"><rect x="0" y="0" width="240" height="160" fill="#ffffff"/><g fill="#bae6fd" stroke="#1f2937" stroke-width="2"><rect x="40" y="20" width="40" height="40"/><rect x="40" y="60" width="40" height="40"/><rect x="80" y="60" width="40" height="40"/><rect x="120" y="60" width="40" height="40"/><rect x="160" y="60" width="40" height="40"/><rect x="120" y="100" width="40" height="40"/></g><g font-size="14" font-family="sans-serif" text-anchor="middle" fill="#1f2937"><text x="60" y="45">A</text><text x="60" y="85">B</text><text x="100" y="85">C</text><text x="140" y="85">D</text><text x="180" y="85">E</text><text x="140" y="125">F</text></g></svg>`;

// Triangular prism with a 3-4-5 right-angled cross-section, length 10.
const PRISM_3_4_5 = `<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangular prism 10 cm long whose end is a right-angled triangle with sides 3 cm, 4 cm and 5 cm"><rect x="0" y="0" width="340" height="210" fill="#ffffff"/><polygon points="40,105 140,180 300,120 200,45" fill="#c7d2fe" stroke="none"/><polygon points="40,180 140,180 40,105" fill="#fde68a" stroke="none"/><g stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4" fill="none"><line x1="40" y1="180" x2="200" y2="120"/><line x1="200" y1="120" x2="300" y2="120"/><line x1="200" y1="120" x2="200" y2="45"/></g><g stroke="#1f2937" stroke-width="2" fill="none"><polygon points="40,180 140,180 40,105"/><line x1="140" y1="180" x2="300" y2="120"/><line x1="40" y1="105" x2="200" y2="45"/><line x1="200" y1="45" x2="300" y2="120"/></g><path d="M40 168 h12 v12" fill="none" stroke="#334155" stroke-width="1.5"/><text x="90" y="198" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">4 cm</text><text x="32" y="146" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">3 cm</text><text x="98" y="136" font-size="13" font-family="sans-serif" fill="#1f2937">5 cm</text><text x="232" y="166" font-size="13" font-family="sans-serif" fill="#1f2937">10 cm</text></svg>`;

// Shed end wall: 4 m by 2.5 m rectangle with a triangle reaching 3.7 m (40 px per m).
const SHED_WALL = `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="End wall of a shed: a rectangle 4 m wide and 2.5 m high with a triangle on top whose peak is 3.7 m above the ground"><rect x="0" y="0" width="320" height="220" fill="#ffffff"/><polygon points="60,190 220,190 220,90 140,42 60,90" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><line x1="60" y1="90" x2="220" y2="90" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><g stroke="#334155" stroke-width="1.5"><line x1="44" y1="90" x2="44" y2="190"/><line x1="39" y1="90" x2="49" y2="90"/><line x1="39" y1="190" x2="49" y2="190"/><line x1="250" y1="42" x2="250" y2="190"/><line x1="245" y1="42" x2="255" y2="42"/><line x1="245" y1="190" x2="255" y2="190"/></g><text x="140" y="210" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">4 m</text><text x="38" y="144" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">2.5 m</text><text x="258" y="120" font-size="13" font-family="sans-serif" fill="#1f2937">3.7 m</text></svg>`;

// Four six-square shapes P, Q, R, S (R is not a cube net).
const FOUR_NETS = `<svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four shapes each made of six squares, labelled P, Q, R and S. P is a cross. Q is two rows of three squares offset like a staircase. R is a row of four squares with one square above each end. S is a row of four squares with one square above the left end and one below the right end."><rect x="0" y="0" width="340" height="230" fill="#ffffff"/><g font-size="14" font-family="sans-serif" font-weight="bold" fill="#1f2937"><text x="20" y="22">P</text><text x="210" y="22">Q</text><text x="20" y="142">R</text><text x="210" y="142">S</text></g><g fill="#bae6fd" stroke="#1f2937" stroke-width="1.5"><rect x="20" y="50" width="20" height="20"/><rect x="40" y="50" width="20" height="20"/><rect x="60" y="50" width="20" height="20"/><rect x="80" y="50" width="20" height="20"/><rect x="40" y="30" width="20" height="20"/><rect x="40" y="70" width="20" height="20"/><rect x="210" y="30" width="20" height="20"/><rect x="230" y="30" width="20" height="20"/><rect x="250" y="30" width="20" height="20"/><rect x="250" y="50" width="20" height="20"/><rect x="270" y="50" width="20" height="20"/><rect x="290" y="50" width="20" height="20"/><rect x="20" y="170" width="20" height="20"/><rect x="40" y="170" width="20" height="20"/><rect x="60" y="170" width="20" height="20"/><rect x="80" y="170" width="20" height="20"/><rect x="20" y="150" width="20" height="20"/><rect x="80" y="150" width="20" height="20"/><rect x="210" y="170" width="20" height="20"/><rect x="230" y="170" width="20" height="20"/><rect x="250" y="170" width="20" height="20"/><rect x="270" y="170" width="20" height="20"/><rect x="210" y="150" width="20" height="20"/><rect x="270" y="190" width="20" height="20"/></g></svg>`;

// Parallelogram ABCD with P on DC; triangle ABP shaded.
const PARALLELOGRAM_ABP = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallelogram ABCD with AB along the bottom and DC along the top; P is a point on DC and triangle ABP is shaded; a dashed perpendicular runs from P down to AB"><rect x="0" y="0" width="320" height="200" fill="#ffffff"/><polygon points="40,170 220,170 280,60 100,60" fill="#ffffff" stroke="#1f2937" stroke-width="2"/><polygon points="40,170 220,170 175,60" fill="#c7d2fe" stroke="#1f2937" stroke-width="1.5"/><line x1="175" y1="60" x2="175" y2="170" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M175 160 h10 v10" fill="none" stroke="#334155" stroke-width="1.5"/><g font-size="14" font-family="sans-serif" fill="#1f2937"><text x="28" y="186">A</text><text x="222" y="186">B</text><text x="284" y="58">C</text><text x="86" y="58">D</text><text x="170" y="50">P</text></g></svg>`;

// Rectangle cut into four: widths 4 and 6, heights 3 and 7.5 (20 px per unit).
const FOUR_RECTANGLES = `<svg viewBox="0 0 280 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A rectangle divided into four smaller rectangles by one cut across and one cut down; top-left 12 square centimetres, top-right 18, bottom-left 30, bottom-right unknown"><rect x="0" y="0" width="280" height="250" fill="#ffffff"/><rect x="40" y="20" width="200" height="210" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><line x1="120" y1="20" x2="120" y2="230" stroke="#1f2937" stroke-width="2"/><line x1="40" y1="80" x2="240" y2="80" stroke="#1f2937" stroke-width="2"/><g font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937"><text x="80" y="55">12 cm²</text><text x="180" y="55">18 cm²</text><text x="80" y="160">30 cm²</text><text x="180" y="160">?</text></g></svg>`;

// Staircase: base 12, height 9, three equal steps (18 px per cm).
const STAIRCASE = `<svg viewBox="0 0 300 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Staircase shape with right angles, a base of 12 cm and a left side of 9 cm; the step edges are not labelled"><rect x="0" y="0" width="300" height="235" fill="#ffffff"/><polygon points="40,200 256,200 256,146 184,146 184,92 112,92 112,38 40,38" fill="#bbf7d0" stroke="#1f2937" stroke-width="2"/><text x="148" y="220" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">12 cm</text><text x="32" y="124" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">9 cm</text></svg>`;

// Triangle (1,1), (6,2), (3,5) on a 1 cm grid (30 px per unit).
const GRID_TRIANGLE = `<svg viewBox="0 0 260 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle on a 1 cm grid with corners at (1, 1), (6, 2) and (3, 5)"><rect x="0" y="0" width="260" height="225" fill="#ffffff"/><g stroke="#cbd5e1" stroke-width="1"><line x1="60" y1="20" x2="60" y2="200"/><line x1="90" y1="20" x2="90" y2="200"/><line x1="120" y1="20" x2="120" y2="200"/><line x1="150" y1="20" x2="150" y2="200"/><line x1="180" y1="20" x2="180" y2="200"/><line x1="210" y1="20" x2="210" y2="200"/><line x1="240" y1="20" x2="240" y2="200"/><line x1="30" y1="170" x2="240" y2="170"/><line x1="30" y1="140" x2="240" y2="140"/><line x1="30" y1="110" x2="240" y2="110"/><line x1="30" y1="80" x2="240" y2="80"/><line x1="30" y1="50" x2="240" y2="50"/><line x1="30" y1="20" x2="240" y2="20"/></g><g stroke="#334155" stroke-width="1.5"><line x1="30" y1="200" x2="240" y2="200"/><line x1="30" y1="20" x2="30" y2="200"/></g><polygon points="60,170 210,140 120,50" fill="#c7d2fe" fill-opacity="0.85" stroke="#1f2937" stroke-width="2"/><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="30" y="214">0</text><text x="60" y="214">1</text><text x="90" y="214">2</text><text x="120" y="214">3</text><text x="150" y="214">4</text><text x="180" y="214">5</text><text x="210" y="214">6</text><text x="240" y="214">7</text></g><g font-size="11" font-family="sans-serif" fill="#1f2937" text-anchor="end"><text x="24" y="174">1</text><text x="24" y="144">2</text><text x="24" y="114">3</text><text x="24" y="84">4</text><text x="24" y="54">5</text><text x="24" y="24">6</text></g></svg>`;

// Right-angled triangle 15-20-25 resting on its 25 cm hypotenuse with dashed altitude h (10 px per cm).
const RIGHT_TRIANGLE_ALTITUDE = `<svg viewBox="0 0 320 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right-angled triangle with sides 15 cm, 20 cm and 25 cm, resting on the 25 cm side; a dashed perpendicular height h runs from the 25 cm base up to the right-angled corner"><rect x="0" y="0" width="320" height="205" fill="#ffffff"/><polygon points="35,165 285,165 125,45" fill="#c7d2fe" stroke="#1f2937" stroke-width="2"/><line x1="125" y1="45" x2="125" y2="165" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M125 155 h10 v10" fill="none" stroke="#334155" stroke-width="1.5"/><path d="M117.8 54.6 L127.4 61.8 L134.6 52.2" fill="none" stroke="#334155" stroke-width="1.5"/><text x="68" y="98" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">15 cm</text><text x="216" y="98" font-size="13" font-family="sans-serif" fill="#1f2937">20 cm</text><text x="160" y="186" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">25 cm</text><text x="133" y="116" font-size="14" font-family="sans-serif" font-style="italic" fill="#1f2937">h</text></svg>`;

// Right-angled trapezium with vertical parallel sides 5 cm and 11 cm, horizontal base 8 cm, sloping top 10 cm (14 px per cm).
const VERTICAL_TRAPEZIUM = `<svg viewBox="0 0 260 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trapezium with two vertical parallel sides of 5 cm on the left and 11 cm on the right, a horizontal base of 8 cm at right angles to both, and a sloping top edge of 10 cm"><rect x="0" y="0" width="260" height="215" fill="#ffffff"/><polygon points="60,180 172,180 172,26 60,110" fill="#bbf7d0" stroke="#1f2937" stroke-width="2"/><path d="M60 170 h10 v10 M172 170 h-10 v10" fill="none" stroke="#334155" stroke-width="1.5"/><path d="M56 149 l4 -7 l4 7 M168 107 l4 -7 l4 7" fill="none" stroke="#1f2937" stroke-width="1.5"/><text x="48" y="150" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">5 cm</text><text x="184" y="108" font-size="13" font-family="sans-serif" fill="#1f2937">11 cm</text><text x="116" y="200" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">8 cm</text><text x="108" y="60" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">10 cm</text></svg>`;

// Rectangle ABCD (16 cm by 10 cm) with midpoints M on AB and N on BC; triangle DMN shaded (14 px per cm).
const RECT_MIDPOINTS_DMN = `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectangle ABCD, 16 cm long and 10 cm wide, with M the midpoint of bottom side AB and N the midpoint of right side BC; triangle DMN is shaded"><rect x="0" y="0" width="320" height="210" fill="#ffffff"/><rect x="44" y="34" width="224" height="140" fill="#ffffff" stroke="#1f2937" stroke-width="2"/><polygon points="44,34 156,174 268,104" fill="#c7d2fe" stroke="#1f2937" stroke-width="2"/><g font-size="13" font-family="sans-serif" fill="#1f2937"><text x="32" y="188">A</text><text x="272" y="188">B</text><text x="272" y="30">C</text><text x="32" y="30">D</text><text x="156" y="192" text-anchor="middle">M</text><text x="278" y="108">N</text><text x="156" y="24" text-anchor="middle">16 cm</text><text x="36" y="108" text-anchor="end">10 cm</text><text x="100" y="192" text-anchor="middle" fill="#475569">8 cm</text><text x="212" y="192" text-anchor="middle" fill="#475569">8 cm</text><text x="276" y="72" fill="#475569">5 cm</text><text x="276" y="144" fill="#475569">5 cm</text></g></svg>`;

// Five identical rectangles forming a larger rectangle: 3 upright on top, 2 flat below (8 px per cm).
const FIVE_RECTANGLES = `<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five identical rectangles fitted together into one larger rectangle: three standing upright side by side across the top and two lying flat end to end along the bottom"><rect x="0" y="0" width="300" height="210" fill="#ffffff"/><g stroke="#1f2937" stroke-width="2"><rect x="54" y="25" width="64" height="96" fill="#bae6fd"/><rect x="118" y="25" width="64" height="96" fill="#fde68a"/><rect x="182" y="25" width="64" height="96" fill="#bae6fd"/><rect x="54" y="121" width="96" height="64" fill="#bbf7d0"/><rect x="150" y="121" width="96" height="64" fill="#c7d2fe"/></g></svg>`;

// Cube net in 3-3 layout: top row 1, 2, 3; bottom row 4, 5, 6 with 4 directly under 3.
const CUBE_NET_3_3 = `<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cube net made of six numbered squares: a top row 1, 2, 3 and a bottom row 4, 5, 6 with square 4 attached directly below square 3"><rect x="0" y="0" width="260" height="140" fill="#ffffff"/><g fill="#bae6fd" stroke="#1f2937" stroke-width="2"><rect x="30" y="30" width="40" height="40"/><rect x="70" y="30" width="40" height="40"/><rect x="110" y="30" width="40" height="40"/><rect x="110" y="70" width="40" height="40"/><rect x="150" y="70" width="40" height="40"/><rect x="190" y="70" width="40" height="40"/></g><g font-size="14" font-family="sans-serif" text-anchor="middle" fill="#1f2937"><text x="50" y="55">1</text><text x="90" y="55">2</text><text x="130" y="55">3</text><text x="130" y="95">4</text><text x="170" y="95">5</text><text x="210" y="95">6</text></g></svg>`;

// Swallowtail banner: 20 cm by 12 cm rectangle with a 5 cm deep triangular cut from the right edge (10 px per cm).
const SWALLOWTAIL_BANNER = `<svg viewBox="0 0 290 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectangular banner 20 cm long and 12 cm tall with a triangular notch cut 5 cm inwards from the right-hand 12 cm edge"><rect x="0" y="0" width="290" height="185" fill="#ffffff"/><polygon points="50,35 250,35 200,95 250,155 50,155" fill="#fde68a" stroke="#1f2937" stroke-width="2"/><line x1="250" y1="35" x2="250" y2="155" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="200" y1="95" x2="250" y2="95" stroke="#334155" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M250 105 h-10 v-10" fill="none" stroke="#334155" stroke-width="1.5"/><text x="150" y="26" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">20 cm</text><text x="42" y="100" font-size="13" font-family="sans-serif" text-anchor="end" fill="#1f2937">12 cm</text><text x="232" y="88" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">5 cm</text></svg>`;

// Trapezium with parallel sides 6 cm and 10 cm split by a diagonal; smaller triangle shaded and labelled 21 cm².
const TRAPEZIUM_DIAGONAL = `<svg viewBox="0 0 280 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trapezium with parallel sides of 6 cm at the top and 10 cm at the bottom, split into two triangles by a diagonal; the smaller top-left triangle is shaded and labelled 21 square centimetres"><rect x="0" y="0" width="280" height="205" fill="#ffffff"/><polygon points="50,165 230,165 182,39 74,39" fill="#f8fafc" stroke="#1f2937" stroke-width="2"/><polygon points="50,165 74,39 182,39" fill="#c7d2fe" stroke="#1f2937" stroke-width="2"/><path d="M124 35 l7 4 l-7 4 M136 161 l7 4 l-7 4" fill="none" stroke="#1f2937" stroke-width="1.5"/><text x="128" y="28" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">6 cm</text><text x="140" y="185" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">10 cm</text><text x="102" y="88" font-size="13" font-family="sans-serif" text-anchor="middle" fill="#1f2937">21 cm²</text></svg>`;

// ---------------------------------------------------------------------------
// MCQ papers
// ---------------------------------------------------------------------------

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ Paper 1
  // =========================================================================
  {
    id: "perimeter-area-volume-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q01",
        question: "A rectangular bedroom floor in an HDB flat is 4 m long and 3 m wide. What is the area of the floor?",
        options: ["12 m²", "14 m²", "7 m²", "24 m²"],
        answerIndex: 0,
        explanation:
          "Area of a rectangle = length × width = 4 × 3 = 12 m² — 3 rows of 4 one-metre squares. 14 is the perimeter (4 + 3 + 4 + 3), which measures the distance round the edge, not the space inside. 7 comes from adding the two sides.",
        difficulty: "warmup",
        guideRef: "rectangles-triangles",
        hints: ["Area counts the 1 m by 1 m squares that cover the floor. How many rows, and how many squares in each row?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q02",
        question: "A triangle has a base of 10 cm and a perpendicular height of 6 cm. What is its area?",
        options: ["60 cm²", "30 cm²", "16 cm²", "8 cm²"],
        answerIndex: 1,
        explanation:
          "A triangle is half of the rectangle with the same base and height: {{1/2}} × 10 × 6 = 30 cm². 60 cm² forgets to halve — that is the area of the whole 10 by 6 rectangle around the triangle. 16 adds the lengths instead of multiplying them.",
        difficulty: "warmup",
        guideRef: "rectangles-triangles",
        hints: ["Picture the rectangle that fits exactly round the triangle. What fraction of it is the triangle?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q03",
        question: "How many faces, edges and vertices does a cuboid have?",
        options: [
          "6 faces, 8 edges, 12 vertices",
          "8 faces, 12 edges, 6 vertices",
          "6 faces, 12 edges, 8 vertices",
          "4 faces, 12 edges, 8 vertices",
        ],
        answerIndex: 2,
        explanation:
          "A cuboid has 6 rectangular faces (top, bottom, front, back, left, right), 12 edges (4 round the top, 4 round the bottom, 4 upright) and 8 vertices (4 on top, 4 underneath). Euler checks it: 8 + 6 − 12 = 2. \"8 edges, 12 vertices\" swaps the two words — a vertex is a corner; an edge is a line where two faces meet.",
        difficulty: "warmup",
        guideRef: "nets-and-euler",
        hints: ["Picture a shoebox. Count the corners on the lid, then the corners underneath."],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q04",
        question: "A cuboid measures 5 cm by 4 cm by 3 cm. What is its volume?",
        options: ["12 cm³", "20 cm³", "94 cm³", "60 cm³"],
        answerIndex: 3,
        explanation:
          "Volume = length × width × height = 5 × 4 × 3 = 60 cm³: a bottom layer of 5 × 4 = 20 one-centimetre cubes, stacked 3 layers high. 20 is just one layer. 94 is the surface area (which is measured in cm², not cm³), and 12 adds the three edges.",
        difficulty: "warmup",
        guideRef: "volume",
        hints: ["How many 1 cm cubes fit in the bottom layer? How many layers are there?"],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q05",
        question:
          "The parallelogram has a base of 8 cm, a sloping side of 6 cm and a perpendicular height of 5 cm. What is its area?",
        diagram: PARALLELOGRAM_8_6_5,
        options: ["48 cm²", "40 cm²", "20 cm²", "28 cm²"],
        answerIndex: 1,
        explanation:
          "Area of a parallelogram = base × perpendicular height = 8 × 5 = 40 cm². Cut the triangle off one end, slide it to the other end, and you have an 8 by 5 rectangle. 48 cm² uses the sloping 6 cm side, which is not at right angles to the base. 20 halves as if it were a triangle, and 28 is the perimeter.",
        difficulty: "warmup",
        guideRef: "parallelograms-trapezia",
        hints: ["Which length meets the base at a right angle?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q06",
        question: "A triangle has an area of 42 cm² and a base of 12 cm. What is its perpendicular height?",
        options: ["7 cm", "3.5 cm", "14 cm", "30 cm"],
        answerIndex: 0,
        explanation:
          "Area = {{1/2}} × base × height, so 42 = {{1/2}} × 12 × h = 6h, giving h = 7 cm. 3.5 cm comes from 42 ÷ 12, which forgets that the triangle is only half of a 12 by h rectangle. 30 subtracts instead of dividing.",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: [
          "Write the formula with the numbers you know: 42 = {{1/2}} × 12 × h.",
          "What is {{1/2}} × 12?",
          "6 × h = 42. Use the inverse to find h.",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q07",
        question:
          "A trapezium has parallel sides of 6 cm and 10 cm, and the perpendicular distance between them is 4 cm. What is its area?",
        options: ["64 cm²", "240 cm²", "30 cm²", "32 cm²"],
        answerIndex: 3,
        explanation:
          "Area = {{1/2}}(a + b)h = {{1/2}} × (6 + 10) × 4 = 8 × 4 = 32 cm². 64 cm² forgets the half — it is the area of the parallelogram made from two copies of the trapezium. 240 multiplies all three numbers, and 30 uses the parallel sides as if they were a base and a height.",
        difficulty: "core",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Which two lengths are parallel, and which is the height?",
          "Average the parallel sides first: (6 + 10) ÷ 2.",
          "The trapezium has the same area as a rectangle 8 cm by 4 cm.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q08",
        question: "Find the area of this L-shaped floor plan. All the corners are right angles.",
        diagram: L_SHAPE_AREA,
        options: ["80 cm²", "98 cm²", "68 cm²", "36 cm²"],
        answerIndex: 2,
        explanation:
          "Split it with a vertical cut: a 6 by 8 rectangle (48 cm²) and a 4 by 5 rectangle (20 cm²), total 68 cm². Or subtract: 10 × 8 − 4 × 3 = 80 − 12 = 68 cm². 98 cm² comes from 10 × 5 + 6 × 8, which counts the 6 by 5 overlap twice. 80 forgets the missing corner, and 36 is the perimeter.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Can you split the shape into two rectangles that don't overlap — or see it as a big rectangle with a corner missing?",
          "The missing corner is (10 − 6) cm wide and (8 − 5) cm tall.",
          "80 − 4 × 3 = ?",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q09",
        question: "A cube has edges of length 4 cm. What is its total surface area?",
        options: ["64 cm²", "16 cm²", "96 cm²", "48 cm²"],
        answerIndex: 2,
        explanation:
          "A cube has 6 identical square faces, each 4 × 4 = 16 cm², so the surface area is 6 × 16 = 96 cm². 64 is the volume (4 × 4 × 4, in cm³). 48 cm² counts only the 3 faces you can see in a drawing — the 3 hidden faces count too. 16 is just one face.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: ["Imagine unfolding the cube into its net. How many squares are there?", "Each face is 4 cm by 4 cm."],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q10",
        question:
          "A triangular prism has a cross-section that is a triangle with base 6 cm and perpendicular height 4 cm. The prism is 10 cm long. What is its volume?",
        options: ["240 cm³", "12 cm³", "60 cm³", "120 cm³"],
        answerIndex: 3,
        explanation:
          "Volume of a prism = area of cross-section × length. The cross-section is {{1/2}} × 6 × 4 = 12 cm², so the volume is 12 × 10 = 120 cm³. 240 cm³ forgets to halve the triangle — that is the 6 by 4 by 10 cuboid, which this prism is exactly half of. 12 is only the area of the triangular end.",
        difficulty: "core",
        guideRef: "volume",
        hints: [
          "A prism is the same shape all the way through. What is the area of the triangular end?",
          "Triangle area = {{1/2}} × 6 × 4.",
          "Multiply the end area by the length.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q11",
        question:
          "A solid has a circle as its plan (the view from above). Its front elevation and side elevation are identical rectangles. What is the solid?",
        options: ["A cylinder", "A cone", "A sphere", "A cuboid"],
        answerIndex: 0,
        explanation:
          "An upright cylinder looks like a circle from above and a rectangle from the front and from the side. A cone would show a triangle from the front and side; a sphere looks like a circle from every direction; a cuboid has a rectangular plan.",
        difficulty: "core",
        guideRef: "plans-elevations",
        hints: ["Which of these solids look round from directly above?", "Of those, which one looks like a rectangle from the side?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q12",
        question: "A cylinder has a radius of 5 cm and a height of 10 cm. What is its volume? Give your answer in terms of π.",
        options: ["100π cm³", "250π cm³", "1000π cm³", "500π cm³"],
        answerIndex: 1,
        explanation:
          "A cylinder is a prism with a circular cross-section, so volume = {{pi r^2 h}} = π × 5² × 10 = π × 25 × 10 = 250π cm³. 1000π cm³ uses the diameter 10 cm as if it were the radius. 100π is 2πrh, the curved surface area — it measures the outside, not the space inside.",
        difficulty: "core",
        guideRef: "cylinders",
        hints: [
          "What shape is the cross-section, and what is its area?",
          "Circle area = {{pi r^2}} = π × 5².",
          "Multiply the cross-section area by the height.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q13",
        question:
          "The table is the plan view of a solid made from 1 cm cubes. Each number shows how many cubes are stacked in that position. The front of the solid is the bottom row of the table.\n\n| | Left | Middle | Right |\n|---|---|---|---|\n| **Back** | 3 | 1 | 2 |\n| **Front** | 1 | 0 | 1 |\n\nHow many squares are in the front elevation?",
        options: ["8", "2", "4", "6"],
        answerIndex: 3,
        explanation:
          "From the front you see each column at the height of its *tallest* stack: left 3, middle 1, right 2, so 3 + 1 + 2 = 6 squares. 8 is the total number of cubes, but cubes hidden behind others don't add extra squares. 2 counts only the front row, ignoring the taller stacks behind it, which stick up above it. 4 is the side elevation (back row tallest 3, front row tallest 1).",
        difficulty: "core",
        guideRef: "plans-elevations",
        hints: [
          "Stand at the front and look at each column, left to right. How tall does each column look?",
          "A short stack at the front does not hide a taller stack behind it.",
          "Take the largest number in each column and add them.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q14",
        question: "A box is 6 cm long, 5 cm wide and 2 cm high. What is its total surface area?",
        options: ["52 cm²", "104 cm²", "60 cm²", "180 cm²"],
        answerIndex: 1,
        explanation:
          "There are three pairs of matching faces: 6 × 5 = 30, 6 × 2 = 12 and 5 × 2 = 10. Surface area = 2 × (30 + 12 + 10) = 104 cm². 52 cm² counts each different face only once, but every face has an identical partner opposite it. 180 cm² is 6 × the largest face, as if the box were a cube, and 60 is the volume.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "Sketch the net. How many different sizes of rectangle are there?",
          "Find the area of the top, the front and one end.",
          "Each of those faces appears twice.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q15",
        question:
          "A fish tank is a cuboid 50 cm long, 30 cm wide and 20 cm high. How many litres of water does it hold when full? (1 litre = 1000 cm³)",
        options: ["30 000 litres", "300 litres", "30 litres", "3 litres"],
        answerIndex: 2,
        explanation:
          "Volume = 50 × 30 × 20 = 30 000 cm³. Since 1000 cm³ = 1 litre, that is 30 000 ÷ 1000 = 30 litres. 30 000 litres forgets to convert from cm³ at all. 300 litres divides by 100 instead of 1000 — remember 1 cm³ = 1 ml, and 1000 ml make a litre.",
        difficulty: "core",
        guideRef: "volume",
        hints: ["Find the volume in cm³ first.", "50 × 30 × 20 = 30 000 cm³.", "How many lots of 1000 cm³ is that?"],
        strategy: "Estimate first",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q16",
        question:
          "A rectangular garden is 8 m by 5 m. A path 1 m wide runs all the way round the outside of it. What is the area of the path?",
        options: ["30 m²", "26 m²", "70 m²", "13 m²"],
        answerIndex: 0,
        explanation:
          "The garden plus path makes a rectangle (8 + 2) by (5 + 2) = 10 m by 7 m = 70 m². Take away the garden, 8 × 5 = 40 m², and the path is 30 m². 26 m² comes from 2 × (8 + 5) × 1 — four strips along the sides — which misses the four 1 m by 1 m squares at the corners. 70 m² forgets to subtract the garden.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Draw it. The path adds 1 m at *both* ends of each side.",
          "The outer rectangle is (8 + 1 + 1) m by (5 + 1 + 1) m.",
          "Path = outer area − garden area.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q17",
        question:
          "Ten 1 cm cubes are glued face to face in a straight line to make a rod 10 cm long. What is the surface area of the rod?",
        options: ["60 cm²", "42 cm²", "40 cm²", "10 cm²"],
        answerIndex: 1,
        explanation:
          "The rod is a 10 by 1 by 1 cuboid: four long faces of 10 × 1 = 10 cm² each, plus two 1 × 1 ends, so 40 + 2 = 42 cm². 60 cm² is 10 separate cubes × 6 faces, but each of the 9 joins hides 2 faces, and 60 − 18 = 42. 40 cm² forgets the two square ends; 10 is the volume.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "Try small cases: what is the surface area of 2 cubes glued together? Of 3?",
          "Each join hides one face from each of the two cubes it connects.",
          "Or treat the whole rod as a cuboid 10 cm by 1 cm by 1 cm.",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q18",
        question: "A prism has a cross-section with n sides. Which expression gives the number of edges of the prism?",
        options: ["n + 2", "2n", "6n", "3n"],
        answerIndex: 3,
        explanation:
          "Each end has n edges (2n altogether), and n more edges run along the length joining the ends: 3n. Check with a triangular prism: n = 3 gives 9 edges ✓. n + 2 counts the faces (n rectangles + 2 ends) and 2n counts the vertices — Euler confirms 2n + (n + 2) − 3n = 2. 6n adds up the edges of every face separately, but each edge is shared by two faces, so it counts every edge twice.",
        difficulty: "challenge",
        guideRef: "nets-and-euler",
        hints: [
          "Try small cases: count the edges of a triangular prism (n = 3) and a cuboid (n = 4).",
          "Group the edges: those round the two ends, and those running along the length.",
          "Check your expression with Euler's formula, using V = 2n and F = n + 2.",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q19",
        question:
          "Four identical rectangles are arranged round a square hole to make a large square with sides of 12 cm. The hole is a square with sides of 4 cm. What is the area of one rectangle?",
        diagram: PINWHEEL,
        options: ["32 cm²", "36 cm²", "40 cm²", "128 cm²"],
        answerIndex: 0,
        explanation:
          "The four rectangles cover the big square except the hole: 144 − 16 = 128 cm², so one rectangle is 128 ÷ 4 = 32 cm². (Check: each rectangle is 8 cm by 4 cm, because long side + short side = 12 and long side − short side = 4.) 36 cm² is 144 ÷ 4, which ignores the hole; 40 cm² adds the hole instead of subtracting it; 128 cm² is all four rectangles together.",
        difficulty: "challenge",
        guideRef: "compound-shapes",
        hints: [
          "You don't need the rectangle's length and width. What area do the four rectangles cover together?",
          "Big square − hole.",
          "Share that equally between the four rectangles.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m1-q20",
        question:
          "Solid cubes with 4 cm edges are packed into a cube-shaped box whose inside edges are 10 cm. The small cubes cannot be cut. What is the greatest number that will fit?",
        options: ["15", "27", "8", "16"],
        answerIndex: 2,
        explanation:
          "Along each 10 cm edge only 2 cubes fit (2 × 4 = 8 cm; a third would need 12 cm). So 2 × 2 × 2 = 8 cubes. 15 comes from dividing volumes, 1000 ÷ 64 = 15.6…, which assumes the 2 cm gaps can be filled with bits of cubes. 27 rounds 10 ÷ 4 = 2.5 up to 3 along each edge — but half a cube can't stick out of the box.",
        difficulty: "challenge",
        guideRef: "volume",
        hints: [
          "How many 4 cm cubes fit along one 10 cm edge?",
          "Dividing the volumes assumes you can fill every gap. Can you?",
          "Count along each edge, then multiply for length, width and height.",
        ],
        strategy: "Consider extremes",
      },
    ],
  },

  // =========================================================================
  // MCQ Paper 2
  // =========================================================================
  {
    id: "perimeter-area-volume-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q01",
        question: "A rectangle is 12 cm long and 5 cm wide. What is its perimeter?",
        options: ["60 cm", "17 cm", "34 cm", "22 cm"],
        answerIndex: 2,
        explanation:
          "Perimeter is the distance all the way round: 12 + 5 + 12 + 5 = 34 cm, or 2 × (12 + 5). 60 is the area (and would be in cm²). 17 cm only goes halfway round — one length and one width.",
        difficulty: "warmup",
        guideRef: "rectangles-triangles",
        hints: ["Trace round the rectangle with your finger. How many sides do you pass, and how long is each?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q02",
        question: "A net is made of 2 triangles and 3 rectangles. What solid does it fold up into?",
        options: ["A triangular prism", "A square-based pyramid", "A tetrahedron (triangle-based pyramid)", "A cuboid"],
        answerIndex: 0,
        explanation:
          "The 2 triangles are the identical ends and the 3 rectangles join their matching edges — a triangular prism with 5 faces. A square-based pyramid's net is 1 square and 4 triangles; a tetrahedron's is 4 triangles; a cuboid's is 6 rectangles.",
        difficulty: "warmup",
        guideRef: "nets-and-euler",
        hints: ["Prisms have two identical ends joined by rectangles. Pyramids have one base and triangles that meet at a point."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q03",
        question: "A cube has a volume of 64 cm³. What is the length of one edge?",
        options: ["8 cm", "16 cm", "21.3 cm", "4 cm"],
        answerIndex: 3,
        explanation:
          "Volume of a cube = edge × edge × edge, so the edge is the cube root: {{cbrt(64)}} = 4 cm, because 4 × 4 × 4 = 64. 8 cm is the square root — 8 × 8 = 64, but a cube has three dimensions, and 8 × 8 × 8 = 512. 21.3 cm divides by 3 instead of taking the cube root.",
        difficulty: "warmup",
        guideRef: "volume",
        hints: ["Which number multiplied by itself three times gives 64?"],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q04",
        question:
          "On isometric dot paper, the vertical edges of a solid are drawn vertically. At what angle to the horizontal are the other edges drawn?",
        options: ["45°", "30°", "60°", "90°"],
        answerIndex: 1,
        explanation:
          "Isometric drawings use vertical lines plus lines at 30° to the horizontal (sloping up to the left and up to the right) — that is why isometric paper is a grid of equilateral triangles. 45° is used in oblique drawings, where the front face is drawn flat and the depth goes back at 45°. 60° is the angle *inside* each triangle of the grid, between a sloping line and the vertical.",
        difficulty: "warmup",
        guideRef: "plans-elevations",
        hints: [
          "The dots make equilateral triangles, so a sloping grid line meets the vertical at 60°. What angle does that leave between the sloping line and the horizontal?",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q05",
        question: "One face of a cube has an area of 9 cm². What is the total surface area of the cube?",
        options: ["54 cm²", "27 cm²", "81 cm²", "36 cm²"],
        answerIndex: 0,
        explanation:
          "A cube has 6 identical faces, so the surface area is 6 × 9 = 54 cm². 27 is the cube's volume (edge 3 cm, 3 × 3 × 3 = 27 cm³). 36 cm² counts only 4 faces, like the walls of a room without the floor and ceiling. 81 squares the face area, which doesn't measure anything here.",
        difficulty: "warmup",
        guideRef: "surface-area",
        hints: ["How many faces does a cube have, and are they all the same size?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q06",
        question:
          "Find the area of the shaded triangle. Its base is 6 cm, its right-hand side is 10 cm, and its perpendicular height (measured outside the triangle) is 8 cm.",
        diagram: OBTUSE_TRIANGLE,
        options: ["30 cm²", "48 cm²", "24 cm²", "40 cm²"],
        answerIndex: 2,
        explanation:
          "The perpendicular height can lie outside the triangle — it still measures how far the top corner is above the line of the base. Area = {{1/2}} × 6 × 8 = 24 cm². 30 cm² uses the sloping 10 cm side as if it were the height, but it isn't at right angles to the base. 48 cm² forgets to halve.",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: [
          "Which length is at right angles to the base line (extended)?",
          "The 10 cm side slopes, so it is not a height.",
          "Area = {{1/2}} × base × perpendicular height.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q07",
        question:
          "This trapezium has parallel sides of 5 cm and 11 cm. Its sloping sides are both 5 cm and its perpendicular height is 4 cm. What is its area?",
        diagram: TRAPEZIUM_5_11,
        options: ["40 cm²", "32 cm²", "64 cm²", "26 cm²"],
        answerIndex: 1,
        explanation:
          "Area = {{1/2}}(a + b)h = {{1/2}} × (5 + 11) × 4 = 8 × 4 = 32 cm². 40 cm² uses the 5 cm sloping side as the height, but the height must be at right angles to the parallel sides. 64 cm² forgets the half, and 26 is the perimeter (5 + 11 + 5 + 5).",
        difficulty: "core",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Which length meets the parallel sides at a right angle?",
          "Add the parallel sides and halve: (5 + 11) ÷ 2 = 8.",
          "Multiply by the perpendicular height.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q08",
        question: "All the angles in this L-shape are right angles. What is its perimeter?",
        diagram: L_SHAPE_PERIMETER,
        options: ["23 cm", "43 cm", "28 cm", "32 cm"],
        answerIndex: 3,
        explanation:
          "The two unlabelled sides are 9 − 4 = 5 cm (across) and 7 − 3 = 4 cm (up). Perimeter = 9 + 3 + 5 + 4 + 4 + 7 = 32 cm. Shortcut: the top edges add up to 9 and the right-hand edges add up to 7, so it's the same as a 9 by 7 rectangle: 2 × (9 + 7) = 32 cm. 23 cm adds only the four labelled sides; 43 is the area.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Two sides have no label. Can you work them out from the others?",
          "The two top edges must add up to the bottom edge, 9 cm.",
          "Now add all six sides.",
        ],
        strategy: "Look for an invariant",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q09",
        question: "This net is folded to make a cube. Which face ends up opposite face A?",
        diagram: CUBE_NET_LETTERS,
        options: ["F", "E", "C", "D"],
        answerIndex: 0,
        explanation:
          "Fold the strip B–C–D–E into a loop: B ends up opposite D, and C opposite E. A folds up from B to become the lid, and F folds down from D to become the base — so A is opposite F. E is tempting because it is furthest from A in the net, but distance in the net doesn't decide it: E becomes a side face touching the lid.",
        difficulty: "core",
        guideRef: "nets-and-euler",
        hints: [
          "Fold the long strip of four squares into a loop first. Which pairs end up opposite?",
          "The four squares in the strip become the sides. Where do the other two squares go?",
          "One becomes the lid, the other the base.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q10",
        question:
          "This triangular prism has a right-angled triangle at each end, with sides 3 cm, 4 cm and 5 cm. The prism is 10 cm long. What is its total surface area?",
        diagram: PRISM_3_4_5,
        options: ["144 cm²", "126 cm²", "60 cm²", "132 cm²"],
        answerIndex: 3,
        explanation:
          "Two triangular ends: 2 × ({{1/2}} × 3 × 4) = 12 cm². Three rectangles, one on each side of the triangle: 3 × 10 + 4 × 10 + 5 × 10 = 120 cm². Total 132 cm². 144 cm² forgets to halve the triangles; 126 cm² includes only one triangular end; 60 is the volume in cm³.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "Picture the net: how many triangles and how many rectangles?",
          "Each rectangle is 10 cm long, and its width is one side of the triangle.",
          "Shortcut for the rectangles: perimeter of the triangle × length.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q11",
        question: "How many 2 cm cubes fit exactly into a box measuring 10 cm by 6 cm by 4 cm?",
        options: ["120", "240", "30", "60"],
        answerIndex: 2,
        explanation:
          "Count along each edge: 10 ÷ 2 = 5, 6 ÷ 2 = 3 and 4 ÷ 2 = 2, so 5 × 3 × 2 = 30 cubes. (Check by volume: 240 cm³ ÷ 8 cm³ = 30.) 120 divides the volume by 2, but a 2 cm cube has volume 2 × 2 × 2 = 8 cm³, not 2 cm³. 240 is the number of 1 cm cubes.",
        difficulty: "core",
        guideRef: "volume",
        hints: [
          "How many 2 cm cubes fit along the 10 cm edge?",
          "Do the same for the 6 cm and 4 cm edges.",
          "Multiply the three counts.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q12",
        question:
          "A square-based pyramid stands on its base, with its top point directly above the centre of the base. Which describes its plan view (looking straight down from above)?",
        options: [
          "A triangle",
          "A square with both diagonals drawn",
          "A square with no lines inside",
          "A square with one diagonal drawn",
        ],
        answerIndex: 1,
        explanation:
          "From directly above you see the square outline of the base, and the four sloping edges run from the corners to the point in the middle — a square with both diagonals. A triangle is the front (and side) elevation. \"A square with no lines inside\" misses the four sloping edges, which show up as lines in a plan view.",
        difficulty: "core",
        guideRef: "plans-elevations",
        hints: [
          "Imagine looking straight down on the point of the pyramid. Where does the point appear?",
          "Every edge you can see is drawn. Where do the four sloping edges go?",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q13",
        question:
          "\"If one rectangle has a bigger perimeter than another, it must also have a bigger area.\" Is this always, sometimes or never true?",
        options: ["Sometimes true", "Always true", "Never true", "Only true when both shapes are squares"],
        answerIndex: 0,
        explanation:
          "Sometimes. A 10 cm by 1 cm rectangle has perimeter 22 cm and area 10 cm², while a 5 cm by 5 cm square has a smaller perimeter (20 cm) but a bigger area (25 cm²). Yet a 6 by 4 rectangle beats a 3 by 2 one on both. \"Always true\" is tempting because perimeter and area feel linked, but a long, thin shape can have a big perimeter and a small area.",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: [
          "Look for a counter-example: compare a long, thin rectangle with a square.",
          "Try a 10 by 1 rectangle and a 5 by 5 square.",
          "Can you also find a pair where the statement *is* true?",
        ],
        strategy: "Consider extremes",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q14",
        question:
          "The end wall of a garden shed is a rectangle 4 m wide and 2.5 m high, with a triangle on top. The top of the triangle is 3.7 m above the ground. What is the area of the end wall?",
        diagram: SHED_WALL,
        options: ["14.8 m²", "17.4 m²", "12.4 m²", "7.4 m²"],
        answerIndex: 2,
        explanation:
          "Rectangle: 4 × 2.5 = 10 m². The triangle's own height is 3.7 − 2.5 = 1.2 m, so its area is {{1/2}} × 4 × 1.2 = 2.4 m². Total 12.4 m². 17.4 m² uses 3.7 m as the triangle's height, but that is measured from the ground, not from the triangle's base. 14.8 m² forgets to halve the triangle.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Split the wall into a rectangle and a triangle.",
          "How tall is the triangle itself, from its base to its top?",
          "3.7 − 2.5 = 1.2 m.",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q15",
        question:
          "A chocolate bar is a prism. Its cross-section is a trapezium with parallel sides of 4 cm and 8 cm and a perpendicular height of 3 cm. The bar is 10 cm long. What is its volume?",
        options: ["360 cm³", "960 cm³", "18 cm³", "180 cm³"],
        answerIndex: 3,
        explanation:
          "Cross-section area = {{1/2}} × (4 + 8) × 3 = 18 cm². Volume = 18 × 10 = 180 cm³. 360 cm³ forgets the half in the trapezium formula. 960 multiplies every number given, and 18 is just the area of the end.",
        difficulty: "core",
        guideRef: "volume",
        hints: [
          "Find the area of the trapezium-shaped end first.",
          "{{1/2}} × (4 + 8) × 3 = ?",
          "Multiply the end area by the length.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q16",
        question:
          "Wei Ling makes an open-topped box (no lid) from card. The box is 10 cm long, 6 cm wide and 4 cm high. What area of card does she need?",
        options: ["248 cm²", "188 cm²", "240 cm²", "124 cm²"],
        answerIndex: 1,
        explanation:
          "Base: 10 × 6 = 60 cm². Two long sides: 2 × (10 × 4) = 80 cm². Two short sides: 2 × (6 × 4) = 48 cm². Total 60 + 80 + 48 = 188 cm². 248 cm² includes a lid, which this box doesn't have. 124 cm² counts each different face once, missing the matching pairs; 240 is the volume.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "List the faces: which ones are there, and how many of each?",
          "There is a base but no top. The four sides come in two matching pairs.",
          "60 + 2 × 40 + 2 × 24.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q17",
        question:
          "\"A parallelogram with sides of 10 cm and 6 cm has an area of 60 cm².\" Is this always, sometimes or never true?",
        options: [
          "Always true",
          "Never true",
          "Sometimes true — only if the 10 cm side is used as the base",
          "Sometimes true — only if it is a rectangle",
        ],
        answerIndex: 3,
        explanation:
          "Area = base × *perpendicular* height. With the 10 cm side as base, the height can be at most 6 cm, and it equals 6 cm only when the 6 cm side stands upright — when the parallelogram is a rectangle. Push it over and the height shrinks, so the area drops below 60 cm². \"Always true\" multiplies the two sides, treating the sloping side as the height. Swapping which side is the base can't help: the area is the same whichever side you choose.",
        difficulty: "challenge",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Imagine a parallelogram made of four hinged rods. What happens to its area as you push it over?",
          "Area = base × perpendicular height. Can the height be more than 6 cm? When is it exactly 6 cm?",
          "Only one shape gives a height of exactly 6 cm.",
        ],
        strategy: "Consider extremes",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q18",
        question:
          "A fish tank has a base 40 cm long and 25 cm wide and already contains some water. Ethan pours in another 3 litres. By how much does the water level rise?",
        options: ["3 cm", "0.3 cm", "30 cm", "It depends how much water was already in the tank"],
        answerIndex: 0,
        explanation:
          "The extra water forms a cuboid-shaped layer on top, with the same 40 cm by 25 cm base. 3 litres = 3000 cm³ and the base area is 40 × 25 = 1000 cm², so the layer is 3000 ÷ 1000 = 3 cm deep. The starting depth doesn't matter — as long as the tank doesn't overflow, the new layer is the same shape wherever it sits. 0.3 cm comes from treating 3 litres as 300 cm³, but 1 litre is 1000 cm³.",
        difficulty: "challenge",
        guideRef: "volume",
        hints: [
          "What shape does the *extra* water make in the tank?",
          "Change 3 litres into cm³.",
          "Volume = base area × depth, so depth = volume ÷ base area.",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q19",
        question:
          "Ravi builds a solid from 1 cm cubes on a base with a back row and a front row, each with 3 positions. His front elevation shows columns of heights 3, 1 and 2 (left to right). His side elevation shows that the back row is 3 cubes tall and the front row is 2 cubes tall. What is the greatest number of cubes he could have used?",
        options: ["12", "6", "11", "18"],
        answerIndex: 2,
        explanation:
          "Each stack is limited by its column (front elevation) *and* by its row (side elevation), so it can hold at most the smaller of the two. Back row: 3, 1, 2. Front row: 2, 1, 2. That makes 6 + 5 = 11 cubes, and this solid really does have both elevations. 12 assumes both rows match the front elevation, but the front row is only 2 tall. 6 is the *least* number of cubes, and 18 fills a 3 by 3 by 2 box, which would make every column 3 tall.",
        difficulty: "challenge",
        guideRef: "plans-elevations",
        hints: [
          "Draw a 2 by 3 grid for the plan view. What is the most cubes each square could hold?",
          "A stack can't be taller than its column in the front view, or taller than its row in the side view.",
          "Fill each square with the smaller of its two limits, then check both elevations still work.",
        ],
        strategy: "Consider extremes",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m2-q20",
        question:
          "Hana has a rectangular sheet of card 22 cm by 10 cm. She can roll it into an open tube (a cylinder with no ends) in two ways: with the 22 cm side going round, or with the 10 cm side going round. Using π ≈ {{22/7}}, which tube holds more?",
        options: [
          "They hold the same amount, because both use the same card",
          "The tube with the 22 cm side going round",
          "The tube with the 10 cm side going round, because it is taller",
          "It can't be decided without knowing the thickness of the card",
        ],
        answerIndex: 1,
        explanation:
          "22 cm round: diameter = 22 ÷ {{22/7}} = 7 cm, so r = 3.5 cm and V = {{22/7}} × 3.5² × 10 = 385 cm³. 10 cm round: r ≈ 1.59 cm and V ≈ {{22/7}} × 1.59² × 22 ≈ 175 cm³. Volume depends on r², so a wider circle matters more than a taller tube. \"The same amount\" is tempting, but using the same card only means the same curved *surface area* (220 cm²), not the same volume.",
        difficulty: "challenge",
        guideRef: "cylinders",
        hints: [
          "For each tube, the side that goes round is the circumference.",
          "Circumference = πd, so for the first tube d = 22 ÷ {{22/7}} = 7 cm.",
          "Volume = {{pi r^2 h}}. Which matters more — r, which is squared, or h?",
        ],
        strategy: "Split into cases",
      },
    ],
  },

  // =========================================================================
  // MCQ Paper 3
  // =========================================================================
  {
    id: "perimeter-area-volume-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q01",
        question:
          "A parallelogram is cut along its perpendicular height, and the triangle that comes off one end is slid across to the other end. What shape do you get?",
        options: [
          "A triangle with the same base and height",
          "A rectangle with the same base and height",
          "A square",
          "A trapezium with twice the area",
        ],
        answerIndex: 1,
        explanation:
          "The cut-off triangle fits exactly against the other sloping end, making a rectangle with the same base b and height h. Nothing is added or lost, so the parallelogram's area is b × h. It can't be a triangle (that would halve the area) or have twice the area — the pieces are only rearranged.",
        difficulty: "warmup",
        guideRef: "parallelograms-trapezia",
        hints: ["Nothing is added or taken away when you cut and slide — the pieces are only rearranged."],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q02",
        question: "How many faces, edges and vertices does a square-based pyramid have?",
        options: [
          "4 faces, 8 edges, 5 vertices",
          "5 faces, 5 edges, 8 vertices",
          "5 faces, 4 edges, 5 vertices",
          "5 faces, 8 edges, 5 vertices",
        ],
        answerIndex: 3,
        explanation:
          "Faces: 1 square base + 4 triangles = 5. Edges: 4 round the base + 4 sloping up to the top = 8. Vertices: 4 base corners + 1 at the top = 5. Euler checks it: 5 + 5 − 8 = 2. \"4 faces\" forgets that the square base is a face too, and \"4 edges\" counts only the sloping ones.",
        difficulty: "warmup",
        guideRef: "nets-and-euler",
        hints: ["Count the base and the sloping parts separately."],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q03",
        question:
          "A triangular prism lies on one of its rectangular faces, like a tent, with a triangular end facing you. What shape is its front elevation?",
        options: ["A triangle", "A rectangle", "A rectangle with a line along the middle", "A pentagon"],
        answerIndex: 0,
        explanation:
          "From the front you see exactly the triangular end — the rest of the prism is hidden directly behind it. A rectangle is what you see from the side, and a rectangle with a line along the middle (the ridge of the tent) is the plan from above.",
        difficulty: "warmup",
        guideRef: "plans-elevations",
        hints: ["Imagine standing at the entrance of a tent. What shape do you see?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q04",
        question: "A carton of soya milk holds 1 litre. What is that volume in cm³?",
        options: ["100 cm³", "10 cm³", "1000 cm³", "10 000 cm³"],
        answerIndex: 2,
        explanation:
          "1 cm³ holds exactly 1 ml, and 1 litre = 1000 ml, so 1 litre = 1000 cm³ — the space inside a 10 cm by 10 cm by 10 cm cube. 100 cm³ mixes it up with 1 m = 100 cm.",
        difficulty: "warmup",
        guideRef: "volume",
        hints: ["1 cm³ = 1 ml. How many ml are in a litre?"],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q05",
        question: "A square has a perimeter of 36 cm. What is its area?",
        options: ["36 cm²", "144 cm²", "1296 cm²", "81 cm²"],
        answerIndex: 3,
        explanation:
          "Each side is 36 ÷ 4 = 9 cm, so the area is 9 × 9 = 81 cm². 1296 cm² squares the perimeter instead of the side length. 36 cm² assumes the area and perimeter are the same number, which only happens for a 4 cm square.",
        difficulty: "warmup",
        guideRef: "rectangles-triangles",
        hints: ["First find the length of one side."],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q06",
        question:
          "Five squares, each with sides of 3 cm, are joined edge to edge to make a plus sign: one square in the middle with one on each of its sides. What is the perimeter of the plus sign?",
        options: ["60 cm", "36 cm", "45 cm", "48 cm"],
        answerIndex: 1,
        explanation:
          "Count the outside edges: each of the 4 arms has 3 edges on the outside, so 12 edges × 3 cm = 36 cm. 60 cm adds the perimeters of 5 separate squares, but the 4 places where squares touch are inside the shape. 48 cm takes each join off only once, but each join hides two edges — one from each square. 45 is the area.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Sketch it and trace the outline. How many 3 cm edges do you go along?",
          "The middle square has no outside edges. How many does each arm have?",
          "4 arms × 3 edges × 3 cm.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q07",
        question:
          "An isosceles triangle has a base of 10 cm, two sloping sides of 13 cm and a perpendicular height of 12 cm. Ravi works out its area as {{1/2}} × 10 × 13 = 65 cm². What was his mistake?",
        options: [
          "He used a sloping side, 13 cm, instead of the perpendicular height, 12 cm",
          "He should not have halved",
          "He should have multiplied all three side lengths together",
          "He should have added the sides: 13 + 13 + 10",
        ],
        answerIndex: 0,
        explanation:
          "The height must be at right angles to the base. The 13 cm sides slope, so the area is really {{1/2}} × 10 × 12 = 60 cm². Halving was correct — the triangle is half of a 10 by 12 rectangle. Adding the sides, 13 + 13 + 10 = 36 cm, gives the perimeter, not the area.",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: [
          "Which of the lengths meets the base at a right angle?",
          "Would the triangle fit exactly inside a 10 by 13 rectangle, or a 10 by 12 one?",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q08",
        question: "Each of these shapes is made of 6 squares. Which one can NOT be folded to make a cube?",
        diagram: FOUR_NETS,
        options: ["P", "Q", "R", "S"],
        answerIndex: 2,
        explanation:
          "In R, the row of four squares wraps round to make the four sides, and *both* extra squares fold up to the same place — the top — so they overlap and the bottom is left open. S looks similar, but one extra square folds up to make the top and the other folds down to make the bottom, so it works. P (the cross) and Q (the 3–3 staircase) both fold into cubes. Six squares is not enough on its own: each square must land on a different face.",
        difficulty: "core",
        guideRef: "nets-and-euler",
        hints: [
          "Find a row of four squares in each shape. When it folds into a loop, where must the other two squares go?",
          "One extra square must become the top and the other the bottom.",
          "In which shape do both extra squares end up in the same place?",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q09",
        question:
          "A square-based pyramid has a base of side 6 cm. Its vertical height (from the centre of the base to the top) is 4 cm, and the height of each triangular face, measured up the middle of the face, is 5 cm. What is its total surface area?",
        options: ["84 cm²", "96 cm²", "156 cm²", "60 cm²"],
        answerIndex: 1,
        explanation:
          "The net is 1 square and 4 identical triangles. Square: 6 × 6 = 36 cm². Each triangle: {{1/2}} × 6 × 5 = 15 cm², and 4 × 15 = 60 cm². Total 96 cm². 84 cm² uses the 4 cm vertical height, but that line is inside the pyramid, not on a face. 156 cm² forgets to halve the triangles, and 60 cm² leaves out the base.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "Sketch the net. What shapes is it made of?",
          "Which height belongs to a triangular face — the one inside the pyramid, or the one drawn on the face?",
          "Add the square to four triangles, each with base 6 cm and height 5 cm.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q10",
        question:
          "A trapezium has parallel sides of 4 cm and 10 cm and a perpendicular height of 6 cm. Mei writes: area = {{1/2}} × 4 + 10 × 6 = 62 cm². What went wrong?",
        options: [
          "She halved only the 4, instead of halving the total of the parallel sides",
          "She should have multiplied 4 by 10 instead of adding",
          "She should not have halved anything",
          "She should have divided by the height instead of multiplying",
        ],
        answerIndex: 0,
        explanation:
          "The formula is {{1/2}}(a + b)h — the brackets matter. Without them, Mei's line means 2 + 60 = 62. Correctly: {{1/2}} × (4 + 10) × 6 = 7 × 6 = 42 cm². Multiplying 4 by 10 is a tempting fix, but the parallel sides are added (and then averaged), never multiplied.",
        difficulty: "core",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Use the order of operations on Mei's line. What does it actually work out?",
          "Where do the brackets go in {{1/2}}(a + b)h?",
        ],
        strategy: "Check by substituting",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q11",
        question:
          "During a monsoon storm, 20 mm of rain falls on a flat roof that is 10 m by 6 m. All of it drains into a tank. How many litres is that? (1 m³ = 1000 litres)",
        options: ["120 litres", "12 000 litres", "1 200 000 litres", "1200 litres"],
        answerIndex: 3,
        explanation:
          "20 mm = 2 cm = 0.02 m. The rain makes a very thin cuboid: 10 × 6 × 0.02 = 1.2 m³, and 1.2 × 1000 = 1200 litres. 120 litres comes from writing 20 mm as 0.002 m — there are 1000 mm in a metre, so 20 mm = 0.02 m. 1 200 000 is the volume in cm³, not litres.",
        difficulty: "core",
        guideRef: "volume",
        hints: [
          "Put all three lengths in metres first.",
          "There are 1000 mm in 1 m, so 20 mm = 0.02 m.",
          "Volume = length × width × depth, then change m³ to litres.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q12",
        question:
          "An architect draws the front elevation of a house at a scale of 1 : 50. The house is 9 m wide. How wide is it on the drawing?",
        options: ["0.18 cm", "450 cm", "18 cm", "1.8 cm"],
        answerIndex: 2,
        explanation:
          "1 : 50 means every 1 cm on the drawing stands for 50 cm in real life. 9 m = 900 cm, and 900 ÷ 50 = 18 cm. 0.18 cm divides 9 by 50 but forgets that the answer is still in metres (0.18 m = 18 cm). 450 cm multiplies by 50, which goes from drawing to real life — the wrong way.",
        difficulty: "core",
        guideRef: "plans-elevations",
        hints: [
          "Change 9 m into centimetres first.",
          "A drawing is smaller than real life. Do you multiply or divide by 50?",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q13",
        question:
          "\"If you cut a small rectangle out of one corner of a larger rectangle, the perimeter of the shape stays the same.\" Is this always, sometimes or never true?",
        options: [
          "Never true — cutting a piece out always makes the perimeter smaller",
          "Sometimes true — only if the piece cut out is a square",
          "Always true",
          "Sometimes true — only if the piece cut out is less than half the rectangle",
        ],
        answerIndex: 2,
        explanation:
          "Always. The two new inside edges are exactly as long as the two bits of the original edges that were removed — push them outwards and you rebuild the original outline. For example, a 10 by 6 rectangle with a 3 by 2 corner removed still has perimeter 32. The area goes down but the perimeter doesn't, so \"Never true\" is wrong: area and perimeter don't have to change together. (A notch cut from the *middle* of a side would add length, though.)",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Draw one and label the lengths. Which edges disappear, and which new edges appear?",
          "Compare the new horizontal edge with the piece of the top edge that was removed.",
          "Test it: a 10 by 6 rectangle with a 3 by 2 corner cut out.",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q14",
        question: "A rectangular field is 48.7 m by 19.6 m. Which is the best estimate of its area?",
        options: ["1000 m²", "136 m²", "100 m²", "10 000 m²"],
        answerIndex: 0,
        explanation:
          "Round each length to 1 significant figure: 50 × 20 = 1000 m² (the exact area is 954.52 m²). 136 is close to the *perimeter*, 2 × (48.7 + 19.6) = 136.6 m, which is a length, not an area. 100 and 10 000 slip a place value when multiplying 5 × 2.",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: ["Round each length to 1 significant figure.", "50 × 20 = ?"],
        strategy: "Estimate first",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q15",
        question:
          "A closed cylinder has a radius of 3 cm and a height of 5 cm. What is its total surface area? Give your answer in terms of π.",
        options: ["39π cm²", "48π cm²", "30π cm²", "45π cm²"],
        answerIndex: 1,
        explanation:
          "The net is two circles and a rectangle. Circles: 2 × π × 3² = 18π. The rectangle wraps round the circle, so its length is the circumference, 2π × 3 = 6π, and its width is the height: 6π × 5 = 30π. Total 48π cm². 39π includes only one circular end; 30π is the curved surface alone; 45π is the volume (π × 3² × 5) in cm³.",
        difficulty: "core",
        guideRef: "cylinders",
        hints: [
          "Sketch the net of a cylinder. What shapes make it up?",
          "The rectangle wraps round the circle, so its length is the circumference, 2πr.",
          "Add two circles to the rectangle.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q16",
        question:
          "A wooden building block is a prism. Its cross-section is an L-shape made from a 6 cm by 5 cm rectangle with a 3 cm by 2 cm rectangle cut from one corner. The block is 8 cm long. What is its volume?",
        options: ["240 cm³", "24 cm³", "288 cm³", "192 cm³"],
        answerIndex: 3,
        explanation:
          "Cross-section area = 6 × 5 − 3 × 2 = 30 − 6 = 24 cm². Volume = 24 × 8 = 192 cm³. 240 cm³ ignores the missing corner; 288 cm³ adds the corner piece instead of subtracting it; 24 is only the area of the L-shaped end.",
        difficulty: "core",
        guideRef: "volume",
        hints: [
          "For any prism: volume = area of cross-section × length.",
          "Find the area of the L-shape first: big rectangle minus the corner.",
          "24 × 8 = ?",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q17",
        question:
          "ABCD is a parallelogram. P can be any point on the side DC. What fraction of the parallelogram's area is triangle ABP?",
        diagram: PARALLELOGRAM_ABP,
        options: ["{{1/2}}", "{{1/3}}", "{{1/4}}", "It depends where P is"],
        answerIndex: 0,
        explanation:
          "Triangle ABP has base AB, and its height is the distance between the parallel lines AB and DC — the same as the parallelogram's height, wherever P is. So its area is {{1/2}} × AB × h, exactly half of AB × h. \"It depends where P is\" is tempting because the triangle changes shape as P slides, but its base and height never change, so neither does its area.",
        difficulty: "challenge",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Try putting P exactly at D. What fraction of the parallelogram is triangle ABD?",
          "As P slides along DC, does the base AB change? Does the height?",
          "Compare {{1/2}} × base × height with base × height.",
        ],
        strategy: "Consider extremes",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q18",
        question: "A pyramid has 30 edges. How many faces does it have?",
        options: ["12", "16", "15", "32"],
        answerIndex: 1,
        explanation:
          "A pyramid with an n-sided base has n edges round the base and n sloping edges: 2n = 30, so n = 15. Faces = 15 triangles + the base = 16. (Euler: V = 15 + 1 = 16, and 16 + F − 30 = 2 gives F = 16 ✓.) 12 treats it as a prism (3n = 30, so n = 10 and faces = n + 2). 15 counts the triangles but forgets the base.",
        difficulty: "challenge",
        guideRef: "nets-and-euler",
        hints: [
          "Try small cases: how many edges does a triangle-based pyramid have? A square-based one?",
          "For an n-sided base, the number of edges is 2n.",
          "Faces = triangles + base.",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q19",
        question:
          "A 3 cm cube is painted red all over, then cut into twenty-seven 1 cm cubes. How many of the small cubes have paint on exactly two faces?",
        options: ["8", "6", "12", "24"],
        answerIndex: 2,
        explanation:
          "A small cube has two painted faces when it sits on an edge of the big cube but not at a corner. Each of the 12 edges has 3 small cubes, and the 2 at the ends are corners (3 painted faces), leaving 1 per edge: 12 cubes. 8 counts the corner cubes, which have three painted faces. 6 counts the cubes in the middle of each face, which have only one. 24 counts 2 cubes per edge, but those end cubes are corners. (Check: 8 + 12 + 6 + 1 hidden in the centre = 27.)",
        difficulty: "challenge",
        guideRef: "surface-area",
        hints: [
          "Where on the big cube would a small cube need to be to have exactly two painted faces?",
          "Corner cubes have 3 painted faces; cubes in the middle of a face have 1.",
          "How many edges does a cube have, and how many non-corner cubes lie on each?",
        ],
        strategy: "Split into cases",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m3-q20",
        question:
          "A rectangle is divided into four smaller rectangles by one straight cut across and one straight cut down. The top-left piece has area 12 cm², the top-right piece 18 cm² and the bottom-left piece 30 cm². What is the area of the bottom-right piece?",
        diagram: FOUR_RECTANGLES,
        options: ["36 cm²", "24 cm²", "20 cm²", "45 cm²"],
        answerIndex: 3,
        explanation:
          "The top two pieces share a height, so the right-hand column is {{18/12}} = 1.5 times as wide as the left-hand one. The bottom two pieces also share a height, so the bottom-right piece is 1.5 × 30 = 45 cm². (Check: 12 × 45 = 18 × 30 = 540.) 36 cm² assumes the areas go up by the same *amount* (+6), but a wider piece multiplies the area, so the pattern is about ratios, not differences. 20 cm² pairs up the wrong pieces.",
        difficulty: "challenge",
        guideRef: "compound-shapes",
        hints: [
          "The top-left and top-right pieces have the same height. What does the ratio of their areas tell you about their widths?",
          "The right-hand pieces are 1.5 times as wide as the left-hand pieces.",
          "So the bottom-right piece is 1.5 times the bottom-left piece.",
        ],
        strategy: "Introduce a variable",
      },
    ],
  },

  // =========================================================================
  // MCQ Paper 4
  // =========================================================================
  {
    id: "perimeter-area-volume-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q01",
        question:
          "A carton of soya milk is a cuboid 6 cm long, 4 cm wide and 10 cm tall. How many millilitres does it hold when full?",
        options: ["24 ml", "2400 ml", "248 ml", "240 ml"],
        answerIndex: 3,
        explanation:
          "Volume = 6 × 4 × 10 = 240 cm³, and 1 cm³ = 1 ml, so it holds 240 ml. 248 is the carton's surface area in cm² — the card on the outside, not the space inside. 2400 and 24 slip a place value; no conversion is needed because 1 cm³ is exactly 1 ml.",
        difficulty: "warmup",
        guideRef: "volume",
        hints: ["Find the volume in cm³. How many ml is 1 cm³?"],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q02",
        question: "To find the area of a triangle you need its base and which other length?",
        options: ["The longest side", "Any one of the other sides", "The perpendicular height", "The perimeter"],
        answerIndex: 2,
        explanation:
          "Area = {{1/2}} × base × perpendicular height — the height measured at right angles to the base, up to the opposite corner. A sloping side, even the longest one, isn't at right angles to the base, so using it gives too big an answer.",
        difficulty: "warmup",
        guideRef: "rectangles-triangles",
        hints: ["A triangle is half of a rectangle. Which length is that rectangle's height?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q03",
        question: "A polyhedron is a solid whose faces are all flat polygons. Which of these is NOT a polyhedron?",
        options: ["Cube", "Cylinder", "Square-based pyramid", "Triangular prism"],
        answerIndex: 1,
        explanation:
          "A cylinder has a curved surface, so it is not a polyhedron, and Euler's formula V + F − E = 2 isn't meant for it. The cube, the square-based pyramid and the triangular prism have only flat polygon faces, straight edges and corners.",
        difficulty: "warmup",
        guideRef: "nets-and-euler",
        hints: ["Which solid has a surface that isn't flat?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q04",
        question:
          "The three different faces of a cuboid have areas of 12 cm², 20 cm² and 15 cm². What is its total surface area?",
        options: ["94 cm²", "47 cm²", "282 cm²", "3600 cm²"],
        answerIndex: 0,
        explanation:
          "A cuboid has 6 faces in 3 matching pairs, so surface area = 2 × (12 + 20 + 15) = 2 × 47 = 94 cm². 47 cm² forgets that each face has an identical partner opposite it. 282 cm² multiplies the total of the three faces by 6, but those three already cover one of each pair, so you only need 2 copies. 3600 multiplies the areas together.",
        difficulty: "warmup",
        guideRef: "surface-area",
        hints: ["How many faces does a cuboid have, and how many of each size?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q05",
        question: "Which view of a solid is called its plan?",
        options: [
          "The view from the front",
          "The view from the side",
          "The view from directly above",
          "The view from underneath",
        ],
        answerIndex: 2,
        explanation:
          "The plan is the bird's-eye view from directly above, like the floor plan of a flat. The view from the front is the front elevation and the view from the side is the side elevation.",
        difficulty: "warmup",
        guideRef: "plans-elevations",
        hints: ["Think of the floor plan of a flat. Where are you looking from?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q06",
        question:
          "A trapezium has an area of 45 cm² and parallel sides of 7 cm and 8 cm. What is its perpendicular height?",
        options: ["3 cm", "30 cm", "12 cm", "6 cm"],
        answerIndex: 3,
        explanation:
          "{{1/2}} × (7 + 8) × h = 45, so 7.5h = 45 and h = 45 ÷ 7.5 = 6 cm. 3 cm comes from 45 ÷ 15, which forgets the half in the formula. 30 subtracts 15 from 45 instead of dividing.",
        difficulty: "core",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Put the numbers into the formula: 45 = {{1/2}} × (7 + 8) × h.",
          "{{1/2}} × 15 = 7.5.",
          "7.5 × h = 45. Use the inverse.",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q07",
        question:
          "This staircase shape has only right angles. Its base is 12 cm and its left-hand side is 9 cm. The step edges are not labelled. What is its perimeter?",
        diagram: STAIRCASE,
        options: ["42 cm", "21 cm", "108 cm", "It can't be found without the length of each step"],
        answerIndex: 0,
        explanation:
          "Slide all the horizontal step edges up onto one line: together they are exactly as long as the 12 cm base. Slide the vertical step edges across: together they match the 9 cm side. So the perimeter equals that of a 12 by 9 rectangle: 2 × (12 + 9) = 42 cm. \"It can't be found\" is tempting, but the individual steps are never needed. 21 cm goes only halfway round, and 108 is 12 × 9, the area of the surrounding rectangle.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Look at all the horizontal edges. What must they add up to?",
          "Imagine pushing the step edges outwards until they make a rectangle.",
          "The perimeter is the same as a 12 cm by 9 cm rectangle's.",
        ],
        strategy: "Look for an invariant",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q08",
        question: "A cube has a total surface area of 150 cm². How long is each edge?",
        options: ["25 cm", "5 cm", "12.5 cm", "about 5.3 cm"],
        answerIndex: 1,
        explanation:
          "The 6 faces share the 150 cm², so each face is 150 ÷ 6 = 25 cm², and a square of area 25 cm² has sides of 5 cm. 25 cm stops at the area of one face. 12.5 cm divides by 12, the number of edges, but surface area is about faces. About 5.3 cm is the cube root of 150, which treats the surface area as if it were the volume.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "How many faces share the 150 cm²?",
          "Area of one face = 150 ÷ 6.",
          "Which length, squared, gives that area?",
        ],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q09",
        question: "A cuboid has a volume of 360 cm³. Its base is 8 cm by 9 cm. How tall is it?",
        options: ["45 cm", "288 cm", "2.5 cm", "5 cm"],
        answerIndex: 3,
        explanation:
          "Volume = base area × height. The base area is 8 × 9 = 72 cm², so the height is 360 ÷ 72 = 5 cm. 45 cm divides by only one edge (360 ÷ 8). 288 subtracts the base area instead of dividing by it, and 2.5 cm halves the answer, but there is no {{1/2}} in the volume of a cuboid.",
        difficulty: "core",
        guideRef: "volume",
        hints: [
          "How many 1 cm cubes fit in one layer on the 8 by 9 base?",
          "How many of those layers make 360 cubes?",
          "360 ÷ 72 = ?",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q10",
        question:
          "Jun says he has made a polyhedron with 7 faces, 10 vertices and 14 edges. Which statement is true?",
        options: [
          "It is possible — it is a pentagonal prism",
          "It is possible, because F + V is bigger than E",
          "It is impossible, because V + F − E = 3, not 2",
          "It is impossible, because no polyhedron has an odd number of faces",
        ],
        answerIndex: 2,
        explanation:
          "Euler's formula says V + F − E = 2 for every polyhedron without holes. Here 10 + 7 − 14 = 3, so Jun has miscounted. A pentagonal prism does have 7 faces and 10 vertices, but it has 15 edges, not 14 (and 10 + 7 − 15 = 2 ✓). An odd number of faces is fine: a square-based pyramid has 5.",
        difficulty: "core",
        guideRef: "nets-and-euler",
        hints: [
          "Test Jun's numbers in V + F − E.",
          "What should the answer be for a polyhedron?",
          "Count the edges of a pentagonal prism: round each end, plus the ones joining the ends.",
        ],
        strategy: "Check by substituting",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q11",
        question:
          "A shipping container is 6 m long, 2.5 m wide and 2.6 m tall. Its plan is drawn at a scale of 1 : 100. What are the measurements of the rectangle in the plan?",
        options: ["6 cm by 2.6 cm", "6 cm by 2.5 cm", "2.5 cm by 2.6 cm", "60 cm by 25 cm"],
        answerIndex: 1,
        explanation:
          "From directly above you see the length and the width, 6 m by 2.5 m, and at 1 : 100 each metre (100 cm) becomes 1 cm: 6 cm by 2.5 cm. 6 cm by 2.6 cm is the front elevation (length by height), and 2.5 cm by 2.6 cm is the side elevation. 60 cm by 25 cm makes each metre 10 cm on paper, which would be a scale of 1 : 10.",
        difficulty: "core",
        guideRef: "plans-elevations",
        hints: [
          "Which two measurements can you see when you look straight down on the container?",
          "At 1 : 100, how long is 1 m on the paper?",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q12",
        question:
          "The triangle is drawn on a grid of 1 cm squares, with corners at (1, 1), (6, 2) and (3, 5). What is its area?",
        diagram: GRID_TRIANGLE,
        options: ["9 cm²", "10 cm²", "11 cm²", "20 cm²"],
        answerIndex: 0,
        explanation:
          "Box it in: the surrounding rectangle is 5 by 4 = 20 cm². Cut away the three right-angled triangles in its corners: {{1/2}} × 5 × 1 = 2.5, {{1/2}} × 3 × 3 = 4.5 and {{1/2}} × 2 × 4 = 4, total 11 cm². Area = 20 − 11 = 9 cm². 10 cm² halves the surrounding rectangle, which only works when a whole side of the triangle lies along the rectangle. 11 cm² is the area of the three outside pieces, not the triangle.",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: [
          "No side is horizontal or vertical, so base × height is awkward. Can you fit a rectangle round the triangle?",
          "The surrounding rectangle runs from x = 1 to 6 and from y = 1 to 5.",
          "Subtract the three right-angled triangles in the corners of the rectangle.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q13",
        question:
          "Two identical trapezia, each with parallel sides a and b and height h, are placed side by side — one turned upside down — to make a parallelogram. What are the base and height of the parallelogram?",
        options: ["Base 2a, height h", "Base a + b, height h", "Base a + b, height 2h", "Base a × b, height h"],
        answerIndex: 1,
        explanation:
          "Turning one copy upside down puts its side b next to the other copy's side a, so the base is a + b, and the height is still h. The parallelogram's area is (a + b)h, and one trapezium is half of it: {{1/2}}(a + b)h. Height 2h would come from stacking the trapezia on top of each other, but here they sit side by side.",
        difficulty: "core",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Sketch it: put a second copy upside down next to the first.",
          "Which lengths line up along the bottom edge?",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q14",
        question:
          "A rectangular school garden is 15 m by 10 m. It contains a rectangular pond 4 m by 3 m and a triangular flower bed with base 6 m and perpendicular height 4 m. The rest is grass. What area is grass?",
        options: ["114 m²", "138 m²", "174 m²", "126 m²"],
        answerIndex: 3,
        explanation:
          "Garden: 15 × 10 = 150 m². Pond: 4 × 3 = 12 m². Flower bed: {{1/2}} × 6 × 4 = 12 m². Grass = 150 − 12 − 12 = 126 m². 114 m² forgets to halve the triangle (taking away 24). 138 m² removes only one of the two features, and 174 m² adds the pond and bed instead of subtracting them.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Start with the whole garden, then take away everything that isn't grass.",
          "The flower bed is a triangle — remember the half.",
          "150 − 12 − 12 = ?",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q15",
        question:
          "One corner of a wooden cube is sliced off, making a new small triangular face. How many vertices does the new solid have?",
        options: ["10", "7", "11", "8"],
        answerIndex: 0,
        explanation:
          "Slicing off a corner removes that 1 vertex but creates 3 new ones — the corners of the new triangle — so V = 8 − 1 + 3 = 10. Check with Euler: the solid has 6 + 1 = 7 faces and 12 + 3 = 15 edges, and 10 + 7 − 15 = 2 ✓. 7 only removes the old corner; 11 adds the three new vertices but forgets that the original corner has gone.",
        difficulty: "core",
        guideRef: "nets-and-euler",
        hints: [
          "What happens to the corner that the cut slices through?",
          "The new triangular face has 3 corners of its own.",
          "Check your answer with V + F − E = 2.",
        ],
        strategy: "Check by substituting",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q16",
        question:
          "A water tank on the roof of an HDB block is a cuboid 2 m by 1.5 m by 1 m. How many litres does it hold when full?",
        options: ["30 litres", "300 litres", "3000 litres", "3 000 000 litres"],
        answerIndex: 2,
        explanation:
          "Volume = 2 × 1.5 × 1 = 3 m³. A 1 m cube is 100 cm × 100 cm × 100 cm = 1 000 000 cm³ = 1000 litres, so 3 m³ = 3000 litres. 3 000 000 is the volume in cm³ (millilitres), not litres. 300 litres comes from thinking 1 m³ = 100 litres — scaling by 100 in only one direction instead of all three.",
        difficulty: "core",
        guideRef: "volume",
        hints: [
          "Find the volume in m³ first.",
          "How many litres fit in a 1 m by 1 m by 1 m cube? Think 100 cm × 100 cm × 100 cm.",
          "1 m³ = 1000 litres.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q17",
        question: "Every edge of a cube is doubled in length. What is its total surface area multiplied by?",
        options: ["2", "8", "4", "It depends on how big the cube was"],
        answerIndex: 2,
        explanation:
          "Each face is a square whose side doubles, so its area becomes 2 × 2 = 4 times as big. All six faces do this, so the total is multiplied by 4 — for any cube. (Edge 1 cm: 6 cm². Edge 2 cm: 24 cm².) 2 assumes area grows like length. 8 is the scale factor for the *volume* (2 × 2 × 2), which grows in three directions.",
        difficulty: "challenge",
        guideRef: "surface-area",
        hints: [
          "Try it: the surface area of a 1 cm cube, then of a 2 cm cube.",
          "What happens to the area of one square face when its side doubles?",
          "Area grows in two directions at once.",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q18",
        question:
          "A trapezium has an area of 60 cm² and a perpendicular height of 5 cm. One of its parallel sides is three times as long as the other. How long is the shorter parallel side?",
        options: ["3 cm", "6 cm", "4 cm", "18 cm"],
        answerIndex: 1,
        explanation:
          "Call the shorter side a, so the longer side is 3a. Then {{1/2}} × (a + 3a) × 5 = 60, which simplifies to 10a = 60, so a = 6 cm (and the longer side is 18 cm). Check: {{1/2}} × 24 × 5 = 60 ✓. 3 cm forgets the half. 18 cm is the longer side. 4 cm treats 60 ÷ 5 = 12 as the longer side, but the formula needs the *sum* of the parallel sides, halved.",
        difficulty: "challenge",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Introduce a variable: call the shorter side a. What is the longer side?",
          "Substitute into {{1/2}}(a + b)h = 60.",
          "{{1/2}} × 4a × 5 simplifies to 10a.",
        ],
        strategy: "Introduce a variable",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q19",
        question:
          "Six 1 cm squares are joined edge to edge, with whole edges touching, to make one shape. What is the greatest possible perimeter of the shape?",
        options: ["24 cm", "12 cm", "10 cm", "14 cm"],
        answerIndex: 3,
        explanation:
          "Six separate squares have a total perimeter of 24 cm. Every join hides 2 cm (one edge from each square). To make one connected shape you need at least 5 joins, so the greatest perimeter is 24 − 5 × 2 = 14 cm — a straight 1 by 6 strip does it, and so does any shape with no 2 by 2 block in it. 10 cm is the *smallest* perimeter (a 2 by 3 rectangle, with 7 joins). 24 cm ignores the hidden edges, and 12 cm comes from a shape that contains a 2 by 2 block.",
        difficulty: "challenge",
        guideRef: "compound-shapes",
        hints: [
          "Start with six separate squares. What happens to the total perimeter each time two squares share an edge?",
          "Each shared edge removes 2 cm, so you want as few shared edges as possible.",
          "What is the fewest joins that still makes one connected shape?",
        ],
        strategy: "Consider extremes",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m4-q20",
        question:
          "Cylinder A has radius 2 cm and height 9 cm. Cylinder B has radius 3 cm and height 4 cm. Both are closed. Which statement is true?",
        options: [
          "They have the same volume, but A has the larger total surface area",
          "They have the same volume and the same total surface area",
          "A has the larger volume, because 2 × 9 is more than 3 × 4",
          "B has the larger volume, because it is wider",
        ],
        answerIndex: 0,
        explanation:
          "Volume = {{pi r^2 h}}: A is π × 4 × 9 = 36π cm³ and B is π × 9 × 4 = 36π cm³ — exactly equal. Surface area = {{2 pi r^2 + 2 pi r h}}: A is 8π + 36π = 44π cm² and B is 18π + 24π = 42π cm², so A has more. \"The same surface area\" is tempting, but equal volumes don't force equal surface areas — a tall, thin shape uses more surface. \"2 × 9 is more than 3 × 4\" forgets that the radius is squared.",
        difficulty: "challenge",
        guideRef: "cylinders",
        hints: [
          "Work out both volumes in terms of π using {{pi r^2 h}}.",
          "Now work out both total surface areas: two circles plus the curved rectangle.",
          "Compare the volumes first, then the surface areas.",
        ],
        strategy: "Split into cases",
      },
    ],
  },

  // =========================================================================
  // MCQ Paper 5
  // =========================================================================
  {
    id: "perimeter-area-volume-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q01",
        question: "A rectangular bookmark has an area of 84 cm² and a length of 14 cm. What is its width?",
        options: ["12 cm", "70 cm", "6 cm", "3 cm"],
        answerIndex: 2,
        explanation:
          "For a rectangle, {{A = l * w}}, so width = {{84/14}} = 6 cm (check: 14 × 6 = 84 cm²). 12 cm doubles the area first ({{(2 * 84)/14}}), which is the inverse rule for a triangle, not a rectangle. 3 cm halves the answer unnecessarily, and 70 cm subtracts 14 from 84 instead of dividing.",
        difficulty: "warmup",
        guideRef: "rectangles-triangles",
        hints: ["Area of a rectangle is length × width. Which number multiplied by 14 gives 84?"],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q02",
        question: "A parallelogram has an area of 56 cm² and a base of 8 cm. What is its perpendicular height?",
        options: ["7 cm", "14 cm", "48 cm", "3.5 cm"],
        answerIndex: 0,
        explanation:
          "A parallelogram has area {{A = b h}}, so h = {{56/8}} = 7 cm (check: 8 × 7 = 56 cm²). 14 cm doubles the area before dividing, mixing up a parallelogram with a triangle's {{A = 1/2 b h}} formula. 3.5 cm halves 7 for the same reason, and 48 cm subtracts 8 from 56 instead of dividing.",
        difficulty: "warmup",
        guideRef: "parallelograms-trapezia",
        hints: ["For a parallelogram, area = base × perpendicular height — there is no half in the formula."],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q03",
        question: "Which 3D solid has exactly 4 faces, 6 edges and 4 vertices?",
        options: ["Triangular prism", "Square-based pyramid", "Cuboid", "Tetrahedron"],
        answerIndex: 3,
        explanation:
          "A tetrahedron (triangular-based pyramid) has 4 triangular faces, 6 edges (3 round the base and 3 rising to the apex) and 4 vertices; Euler checks it: 4 + 4 − 6 = 2. A triangular prism is a tempting mix-up, but it has 5 faces, 9 edges and 6 vertices. A square-based pyramid has 5 faces, 8 edges and 5 vertices, and a cuboid has 6 faces, 12 edges and 8 vertices.",
        difficulty: "warmup",
        guideRef: "nets-and-euler",
        hints: ["A pyramid with a 3-sided base has 3 + 1 faces and 2 × 3 edges. What is it called?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q04",
        question:
          "A cuboid is 7 cm long, 3 cm wide and 5 cm tall. It rests on a table with its 7 cm long side facing you. What are the measurements of its side elevation?",
        options: ["7 cm by 3 cm", "3 cm by 5 cm", "7 cm by 5 cm", "7 cm by 3 cm by 5 cm"],
        answerIndex: 1,
        explanation:
          "Walking round to the side of the cuboid lets you see its width (3 cm) and its height (5 cm), so the side elevation is a 3 cm by 5 cm rectangle. 7 cm by 3 cm is the plan (looking straight down from above), and 7 cm by 5 cm is the front elevation. 7 cm by 3 cm by 5 cm lists all three dimensions, whereas a 2D elevation always shows only two.",
        difficulty: "warmup",
        guideRef: "plans-elevations",
        hints: ["When you look straight at the cuboid from the side, which two edges can you see?"],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q05",
        question: "A metal bar is a prism 12 cm long. The area of its cross-section is 15 cm². What is the volume of the bar?",
        options: ["90 cm³", "180 cm³", "27 cm³", "180 cm²"],
        answerIndex: 1,
        explanation:
          "For any prism, volume = area of cross-section × length = 15 × 12 = 180 cm³. 180 cm² has the right number but the wrong unit — volume is measured in cubic units (cm³), not square units (cm²). 90 cm³ halves the product as if every prism needed a {{1/2}}, and 27 cm³ adds 15 and 12 instead of multiplying.",
        difficulty: "warmup",
        guideRef: "volume",
        hints: ["Use volume = area of cross-section × length, and check the units carefully."],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q06",
        question:
          "This right-angled triangle has sides of 15 cm, 20 cm and 25 cm, with the right angle between the 15 cm and 20 cm sides. A dashed perpendicular height h is drawn from the 25 cm side to the right-angled corner. What is the length of h?",
        diagram: RIGHT_TRIANGLE_ALTITUDE,
        options: ["6 cm", "10 cm", "17.5 cm", "12 cm"],
        answerIndex: 3,
        explanation:
          "Every base–height pair of a triangle gives the same area. Using the two sides at the right angle: area = {{1/2}} × 15 × 20 = 150 cm². Using the 25 cm side as base: {{1/2}} × 25 × h = 150, so 25h = 300 and h = 12 cm. 6 cm comes from 150 ÷ 25, forgetting the {{1/2}} in the triangle formula. 10 cm simply subtracts 25 − 15, and 17.5 cm averages 15 and 20.",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: [
          "Every triangle has three base–height pairs, and all three give the same area.",
          "Find the area first using the 15 cm and 20 cm sides that meet at the right angle.",
          "Now set {{1/2}} × 25 × h equal to 150 and solve for h.",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q07",
        question:
          "A rectangular sheet of metal measures 14 cm by 9 cm. A rectangular notch 5 cm wide and 4 cm deep is cut into the middle of one of the 14 cm edges, making a U-shape. What is the perimeter of the U-shape?",
        options: ["54 cm", "46 cm", "50 cm", "59 cm"],
        answerIndex: 0,
        explanation:
          "The original rectangle has perimeter 2 × (14 + 9) = 46 cm. Pushing the 5 cm floor of the notch back out to the edge exactly replaces the 5 cm removed from the top, while the two 4 cm inside walls are extra: 46 + 4 + 4 = 54 cm. 46 cm treats a notch like a corner cut-out, where the perimeter stays unchanged. 50 cm adds the 4 cm depth only once instead of counting both walls, and 59 cm double-counts the 5 cm notch floor.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Start with the perimeter of the full 14 cm by 9 cm rectangle.",
          "The 5 cm floor of the notch replaces the 5 cm piece missing from the top edge.",
          "Which two edges of the notch are extra length? Add both of them.",
        ],
        strategy: "Look for an invariant",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q08",
        question:
          "A wooden frame made of four hinged strips forms a rectangle 10 cm long and 6 cm wide. Ravi pushes the top edge sideways so the frame leans into a parallelogram whose perpendicular height drops to 4.5 cm. By how much does the area decrease?",
        options: ["0 cm²", "45 cm²", "15 cm²", "33 cm²"],
        answerIndex: 2,
        explanation:
          "The rectangle's area is 10 × 6 = 60 cm². When it leans, the base is still 10 cm and the perpendicular height is 4.5 cm, so the parallelogram's area is 10 × 4.5 = 45 cm². The decrease is 60 − 45 = 15 cm². 0 cm² assumes that keeping the same four side lengths keeps the area unchanged, but squashing a parallelogram lowers its height and shrinks its area. 45 cm² gives the new area rather than the decrease, and 33 cm² multiplies the sloping side 6 by 4.5 before subtracting.",
        difficulty: "core",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Does the area of a hinged frame stay the same when you squash it into a parallelogram?",
          "Find both areas: the 10 cm by 6 cm rectangle, and the parallelogram with base 10 cm and perpendicular height 4.5 cm.",
          "The question asks by how much the area decreases — subtract the two areas.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q09",
        question:
          "A dodecahedron is a polyhedron with 12 faces and 20 vertices. Using Euler's formula ({{V + F - E = 2}}), how many edges does it have?",
        options: ["30", "34", "32", "10"],
        answerIndex: 0,
        explanation:
          "Substitute V = 20 and F = 12 into {{V + F - E = 2}}: 20 + 12 − E = 2, so 32 − E = 2 and E = 30. (Check: 20 + 12 − 30 = 2.) 34 adds 2 instead of subtracting 2 (a classic rearranging mistake with −E). 32 forgets the 2 completely, and 10 comes from 20 − 12 + 2, which subtracts F instead of adding it and adds the 2 instead of subtracting it.",
        difficulty: "core",
        guideRef: "nets-and-euler",
        hints: [
          "Put V = 20 and F = 12 into V + F − E = 2.",
          "You get 32 − E = 2. What number subtracted from 32 leaves 2?",
        ],
        strategy: "Check by substituting",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q10",
        question:
          "An architect draws the front elevation of a community centre at a scale of 1 : 250. On the drawing, the building is 5 cm tall. How tall is the real building?",
        options: ["125 m", "1.25 m", "50 m", "12.5 m"],
        answerIndex: 3,
        explanation:
          "At a scale of 1 : 250, every 1 cm on the drawing stands for 250 cm in real life. So 5 cm represents 5 × 250 = 1250 cm, and dividing by 100 cm per metre gives 12.5 m. 125 m divides by 10 instead of 100, and 1.25 m divides by 1000 instead of 100. 50 m divides 250 by 5 instead of multiplying.",
        difficulty: "core",
        guideRef: "plans-elevations",
        hints: [
          "A scale of 1 : 250 means the real building is 250 times taller than the drawing.",
          "Multiply 5 cm by 250 to get the real height in cm, then divide by 100 to convert to metres.",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q11",
        question:
          "This trapezium has two vertical parallel sides of 5 cm and 11 cm, a horizontal base of 8 cm, and a sloping top edge of 10 cm. What is its area?",
        diagram: VERTICAL_TRAPEZIUM,
        options: ["80 cm²", "64 cm²", "128 cm²", "99 cm²"],
        answerIndex: 1,
        explanation:
          "In {{A = 1/2 (a + b) h}}, a and b are always the two parallel sides — here the vertical 5 cm and 11 cm sides — and h is the perpendicular distance between them (the 8 cm base). So area = {{1/2}} × (5 + 11) × 8 = 8 × 8 = 64 cm². 80 cm² mistakenly uses the sloping 10 cm edge as h. 128 cm² forgets the {{1/2}}, and 99 cm² treats the bottom and sloping top (8 and 10) as the parallel sides with height 11.",
        difficulty: "core",
        guideRef: "parallelograms-trapezia",
        hints: [
          "In {{1/2}}(a + b)h, a and b must be the two parallel sides — even when they stand vertically.",
          "Which edge meets both parallel sides at right angles? That is h.",
          "Substitute a = 5, b = 11 and h = 8 into {{1/2}}(a + b)h.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q12",
        question:
          "A prism is 10 cm long. Its cross-section is a trapezium with parallel sides of 4 cm and 10 cm, two sloping sides of 5 cm each, and a perpendicular height of 4 cm. What is the total surface area of the prism?",
        options: ["268 cm²", "280 cm²", "296 cm²", "240 cm²"],
        answerIndex: 2,
        explanation:
          "Area of one trapezium end = {{1/2}} × (4 + 10) × 4 = 28 cm², so the two ends total 2 × 28 = 56 cm². Perimeter of the trapezium = 4 + 10 + 5 + 5 = 24 cm, so the four rectangular side faces have total area 24 × 10 = 240 cm². Total surface area = 56 + 240 = 296 cm². 268 cm² counts only one trapezium end. 240 cm² leaves out both ends, and 280 cm² finds the prism's volume (28 × 10) instead of its surface area.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "Use the prism shortcut: SA = 2 × (area of cross-section) + (perimeter of cross-section) × length.",
          "Find the area of one trapezium end: {{1/2}} × (4 + 10) × 4.",
          "Find the perimeter of the trapezium (4 + 10 + 5 + 5) and multiply by 10 cm, then add both ends.",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q13",
        question:
          "A road-sign blank is made by cutting four identical right-angled triangles from the corners of a 12 cm by 12 cm square. Each triangle has perpendicular sides of 3 cm and 3 cm. What is the area of the sign that remains?",
        options: ["108 cm²", "139.5 cm²", "162 cm²", "126 cm²"],
        answerIndex: 3,
        explanation:
          "Start with the full square: 12 × 12 = 144 cm². Each corner triangle has area {{1/2}} × 3 × 3 = 4.5 cm², so all four together have area 4 × 4.5 = 18 cm². Remaining area = 144 − 18 = 126 cm². 108 cm² forgets the {{1/2}} for the triangles and removes four 3 × 3 squares (36 cm²). 139.5 cm² subtracts only one corner triangle, and 162 cm² adds the four triangles instead of subtracting them.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Use 'big minus missing': find the area of the full 12 cm by 12 cm square first.",
          "Find the area of one right-angled corner triangle ({{1/2}} × 3 × 3), then multiply by 4.",
          "Subtract the four corner triangles from 144 cm².",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q14",
        question:
          "A rectangular aquarium has a base of 40 cm by 30 cm and contains water 15 cm deep. All the water is poured into an empty rectangular tank with a base of 50 cm by 20 cm. How deep is the water in the second tank?",
        options: ["18 cm", "15 cm", "12.5 cm", "12 cm"],
        answerIndex: 0,
        explanation:
          "The volume of water stays the same: 40 × 30 × 15 = 18 000 cm³. The second tank has a base area of 50 × 20 = 1000 cm², so the new depth is 18 000 ÷ 1000 = 18 cm. 15 cm assumes the depth doesn't change — tempting because both bases have the same perimeter (40 + 30 = 50 + 20), even though their areas are different (1200 cm² vs 1000 cm²). 12 cm only scales by the lengths (40 ÷ 50 × 15) and ignores the widths, and 12.5 cm flips the area ratio.",
        difficulty: "core",
        guideRef: "volume",
        hints: [
          "The volume of water doesn't change when you pour it into the second tank.",
          "Find the volume of water in the first tank: 40 × 30 × 15.",
          "Divide that volume by the base area of the second tank (50 × 20).",
        ],
        strategy: "Look for an invariant",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q15",
        question: "A cylindrical drum has a diameter of 8 cm and a height of 10 cm. What is its volume, in terms of π?",
        options: ["640π cm³", "80π cm³", "160π cm³", "40π cm³"],
        answerIndex: 2,
        explanation:
          "Halve the diameter first: radius r = 8 ÷ 2 = 4 cm. Then volume = {{pi r^2 h}} = π × 4² × 10 = 160π cm³. 640π cm³ puts the diameter 8 straight into {{pi r^2 h}} instead of the radius, making the answer 4 times too big. 80π cm³ uses {{2 pi r h}} (the curved surface area), and 40π cm³ forgets to square the radius.",
        difficulty: "core",
        guideRef: "cylinders",
        hints: [
          "The volume formula {{V = pi r^2 h}} needs the radius, not the diameter.",
          "Halve 8 cm to get r = 4 cm, then square r before multiplying by 10.",
        ],
        strategy: "Check by substituting",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q16",
        question:
          "A square-based pyramid has a base with edges of 8 cm and a total surface area of 144 cm². What is the slant height of each triangular face?",
        options: ["2.5 cm", "5 cm", "9 cm", "10 cm"],
        answerIndex: 1,
        explanation:
          "The square base has area 8 × 8 = 64 cm², leaving 144 − 64 = 80 cm² for the 4 identical triangular faces. Each triangle has area 80 ÷ 4 = 20 cm² and base 8 cm, so {{1/2}} × 8 × l = 20, giving 4l = 20 and l = 5 cm. 2.5 cm divides 20 by 8 and forgets the {{1/2}} in the triangle formula. 9 cm forgets to subtract the square base before dividing, and 10 cm divides 80 by 8 without sharing across the 4 triangles.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "Subtract the area of the 8 cm by 8 cm square base from 144 cm².",
          "Share the remaining 80 cm² equally among the 4 identical triangular faces.",
          "Each triangle has base 8 cm and area 20 cm². Solve {{1/2}} × 8 × slant height = 20.",
        ],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q17",
        question:
          "Rectangle ABCD is 16 cm long and 10 cm wide. Point M is the midpoint of side AB, and point N is the midpoint of side BC. What is the area of the shaded triangle DMN?",
        diagram: RECT_MIDPOINTS_DMN,
        options: ["60 cm²", "80 cm²", "100 cm²", "40 cm²"],
        answerIndex: 0,
        explanation:
          "Subtract the three unshaded right-angled corner triangles from the 16 × 10 = 160 cm² rectangle. Triangle DAM = {{1/2}} × 8 × 10 = 40 cm², triangle MBN = {{1/2}} × 8 × 5 = 20 cm², and triangle NCD = {{1/2}} × 16 × 5 = 40 cm². Together they total 100 cm², leaving 160 − 100 = 60 cm². 100 cm² is the area of the three white corners, not the shaded triangle. 80 cm² assumes the triangle is half the rectangle, and 40 cm² multiplies the half-sides 8 × 5.",
        difficulty: "challenge",
        guideRef: "rectangles-triangles",
        hints: [
          "None of the sides of triangle DMN lies along a side of the rectangle — use big rectangle minus the three white triangles.",
          "M splits the 16 cm side into 8 cm and 8 cm; N splits the 10 cm side into 5 cm and 5 cm.",
          "Find the areas of triangles DAM, MBN and NCD, add them up, and subtract from 160 cm².",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q18",
        question:
          "Five identical rectangles are fitted together, with no gaps or overlaps, to make a larger rectangle whose perimeter is 88 cm. Three stand upright side by side across the top, and two lie flat end to end along the bottom. What is the area of the large rectangle?",
        diagram: FIVE_RECTANGLES,
        options: ["96 cm²", "440 cm²", "480 cm²", "484 cm²"],
        answerIndex: 2,
        explanation:
          "Across the top are 3 widths and across the bottom are 2 lengths, so 2 lengths = 3 widths. Let each width be 2u and each length be 3u. Then the large rectangle is 6u wide and 3u + 2u = 5u tall, giving perimeter 2 × (6u + 5u) = 22u = 88 cm, so u = 4 cm. The large rectangle measures 24 cm by 20 cm, with area 24 × 20 = 480 cm² (five 12 × 8 rectangles of 96 cm²). 96 cm² is just one small rectangle. 484 cm² assumes the large shape is a 22 × 22 square, and 440 cm² simply multiplies the perimeter 88 by 5.",
        difficulty: "challenge",
        guideRef: "compound-shapes",
        hints: [
          "Compare the top width (3 short sides) with the bottom width (2 long sides): 2 lengths = 3 widths.",
          "Call one short side 2 units and one long side 3 units. Then the big rectangle is 6 units wide and 5 units tall.",
          "Its perimeter is 2 × (6 + 5) = 22 units = 88 cm, so 1 unit = 4 cm. Now find the big rectangle's area.",
        ],
        strategy: "Introduce a variable",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q19",
        question:
          "Every one of the 8 corners of a solid wooden cube is sliced off cleanly to make a small flat triangular face, without any of the cuts meeting. How many edges does the new solid have?",
        options: ["24", "36", "20", "28"],
        answerIndex: 1,
        explanation:
          "Each of the cube's 12 original edges is shortened, not removed, and every corner cut adds a new triangle with 3 new edges. Across 8 corners that adds 8 × 3 = 24 new edges, giving 12 + 24 = 36 edges in total. Check with Euler: F = 6 + 8 = 14, V = 8 + 8 × 2 = 24, and 24 + 14 − 36 = 2. 24 counts only the new triangle edges (and forgets the 12 original cube edges). 28 adds 2 edges per corner, confusing edges with the net +2 change in vertices, and 20 adds only 1 edge per corner.",
        difficulty: "challenge",
        guideRef: "nets-and-euler",
        hints: [
          "Start by slicing off just ONE corner of a cube: how many new edges appear, and do any old edges disappear?",
          "All 12 original edges remain (just shorter), and each new triangular face adds 3 new edges.",
          "Work out 12 + 8 × 3, and double-check using V + F − E = 2.",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m5-q20",
        question:
          "Cylinder X has radius r and height h. Cylinder Y has twice the radius (2r) and half the height ({{1/2}}h). How does the volume of Cylinder Y compare with the volume of Cylinder X?",
        options: [
          "They have the same volume",
          "Cylinder Y has half the volume of Cylinder X",
          "Cylinder Y has four times the volume of Cylinder X",
          "Cylinder Y has twice the volume of Cylinder X",
        ],
        answerIndex: 3,
        explanation:
          "Volume is {{pi r^2 h}}. Replacing r with 2r multiplies {{r^2}} by {{2^2 = 4}}, and halving h multiplies by {{1/2}}, so Cylinder Y has volume {{pi (2r)^2 (1/2 h) = 2 pi r^2 h}} — twice the volume of Cylinder X. (Try r = 2, h = 6: X is 24π and Y is π × 16 × 3 = 48π.) \"They have the same volume\" is the classic trap of thinking doubling and halving cancel out, forgetting that the radius is squared. \"Four times\" squares the radius factor but forgets to halve the height.",
        difficulty: "challenge",
        guideRef: "cylinders",
        hints: [
          "Test it with easy numbers: try r = 2 cm and h = 6 cm for Cylinder X.",
          "Then Cylinder Y has radius 4 cm and height 3 cm. Find both volumes using {{pi r^2 h}}.",
          "Doubling the radius multiplies {{r^2}} by 4, while halving the height divides by 2.",
        ],
        strategy: "Try small cases",
      },
    ],
  },

  // =========================================================================
  // MCQ Paper 6
  // =========================================================================
  {
    id: "perimeter-area-volume-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q01",
        question: "A triangular pennant flag has an area of 45 cm² and a perpendicular height of 9 cm. What is the length of its base?",
        options: ["5 cm", "10 cm", "2.5 cm", "36 cm"],
        answerIndex: 1,
        explanation:
          "Using {{A = 1/2 b h}}, we get {{b = (2A)/h}} = (2 × 45) ÷ 9 = 90 ÷ 9 = 10 cm (check: {{1/2}} × 10 × 9 = 45 cm²). 5 cm divides 45 by 9 and forgets the {{1/2}} in the triangle formula. 2.5 cm halves 5 instead of doubling it when working backwards, and 36 cm subtracts 9 from 45 instead of dividing.",
        difficulty: "warmup",
        guideRef: "rectangles-triangles",
        hints: ["Put the numbers into {{A = 1/2 b h}}: 45 = {{1/2}} × b × 9. Remember to double 45 first."],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q02",
        question: "Which expression gives the number of faces of a prism whose end faces are polygons with n sides?",
        options: ["n + 1", "2n", "3n", "n + 2"],
        answerIndex: 3,
        explanation:
          "An n-sided prism has 2 identical end faces joined by n rectangular side faces, making n + 2 faces in all (check: a triangular prism has 3 + 2 = 5 faces; a cuboid has 4 + 2 = 6). n + 1 is the number of faces of an n-sided pyramid, which has only one base. 2n gives the number of vertices of the prism, and 3n gives its number of edges.",
        difficulty: "warmup",
        guideRef: "nets-and-euler",
        hints: ["Test it on a triangular prism (n = 3) and a cuboid (n = 4): count the side rectangles plus the two ends."],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q03",
        question:
          "A cone stands upright on its circular base on a flat table. Which pair describes its plan (looking straight down from above) and its front elevation?",
        options: [
          "Plan: a circle with a dot at the centre; front elevation: an isosceles triangle",
          "Plan: an isosceles triangle; front elevation: a circle",
          "Plan: a circle; front elevation: a rectangle",
          "Plan: a square with two diagonals; front elevation: an isosceles triangle",
        ],
        answerIndex: 0,
        explanation:
          "Looking straight down at an upright cone, you see its circular base with the pointed apex directly at the centre. Looking straight at it from the front at eye level, its outline is an isosceles triangle. \"Plan: an isosceles triangle; front elevation: a circle\" swaps the two views. A circular plan with a rectangular front elevation belongs to a cylinder, while a square with diagonals is the plan of a square-based pyramid.",
        difficulty: "warmup",
        guideRef: "plans-elevations",
        hints: ["Picture looking straight down at the tip of an upright cone, then looking across at it from eye level."],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q04",
        question: "A storage cube has a volume of 27 cm³. What is its total surface area?",
        options: ["9 cm²", "18 cm²", "54 cm²", "162 cm²"],
        answerIndex: 2,
        explanation:
          "Since 3 × 3 × 3 = 27, each edge of the cube is 3 cm. One square face has area 3 × 3 = 9 cm², so all 6 faces have total surface area 6 × 9 = 54 cm². 9 cm² stops at the area of a single face. 18 cm² multiplies the edge 3 by 6 instead of squaring the edge first, and 162 cm² multiplies the volume 27 by 6.",
        difficulty: "warmup",
        guideRef: "surface-area",
        hints: [
          "First find the edge length of the cube: which number cubed equals 27?",
          "Find the area of one square face, then multiply by 6 faces.",
        ],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q05",
        question:
          "A rectangular bento box is 20 cm long, 15 cm wide and 6 cm deep inside. How many litres does it hold when completely full?",
        options: ["1.8 litres", "18 litres", "180 litres", "0.18 litres"],
        answerIndex: 0,
        explanation:
          "Volume = 20 × 15 × 6 = 1800 cm³. Because 1000 cm³ = 1 litre, divide by 1000: 1800 ÷ 1000 = 1.8 litres. 18 litres divides by 100 instead of 1000, 180 litres divides by 10, and 0.18 litres divides by 10 000 — slipping a place value in the conversion.",
        difficulty: "warmup",
        guideRef: "volume",
        hints: ["Find the volume in cm³ first, then divide by 1000 because 1000 cm³ = 1 litre."],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q06",
        question: "A rectangular dining tabletop has an area of 2.5 m². What is its area in cm²?",
        options: ["250 cm²", "2500 cm²", "25 000 cm²", "2 500 000 cm²"],
        answerIndex: 2,
        explanation:
          "A 1 m by 1 m square is 100 cm by 100 cm, so 1 m² = 100 × 100 = 10 000 cm². Therefore 2.5 m² = 2.5 × 10 000 = 25 000 cm². 250 cm² multiplies by 100 — converting only one dimension instead of both. 2500 cm² multiplies by 1000 (mixing up square units with litres or millimetres), and 2 500 000 cm² uses the cubic conversion 1 m³ = 1 000 000 cm³.",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: [
          "Picture a 1 m by 1 m square: how many centimetres long is each side?",
          "1 m² = 100 cm × 100 cm = 10 000 cm², because both length and width are converted.",
          "Now multiply 2.5 by 10 000.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q07",
        question: "This net of six numbered squares folds up to make a cube. Which face ends up opposite face 2?",
        diagram: CUBE_NET_3_3,
        options: ["Face 4", "Face 5", "Face 6", "Face 3"],
        answerIndex: 1,
        explanation:
          "In any straight row of squares, two faces with one square between them fold up opposite each other. So face 1 is opposite face 3 (top row), and face 4 is opposite face 6 (bottom row). That leaves face 2 and face 5 as the third opposite pair. (Fold with face 3 on the bottom: 2 is left, 1 is top, 4 is front, 5 is right, 6 is back.) Face 3 shares an edge with face 2, so it can never be opposite it, and Face 4 and Face 6 are already paired up or adjacent when folded.",
        difficulty: "core",
        guideRef: "nets-and-euler",
        hints: [
          "In a straight row of three squares, the two outer squares end up opposite each other.",
          "Pair up the outer squares in the top row (1 and 3) and the outer squares in the bottom row (4 and 6).",
          "Only two faces are left — they must be opposite each other.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q08",
        question:
          "A parallelogram has sides of 12 cm and 8 cm. The perpendicular distance between the two 12 cm sides is 6 cm. What is the perpendicular distance between the two 8 cm sides?",
        options: ["4 cm", "6 cm", "10 cm", "9 cm"],
        answerIndex: 3,
        explanation:
          "A parallelogram's area is the same whichever pair of parallel sides you choose as the base. Using the 12 cm base gives area = 12 × 6 = 72 cm². Using the 8 cm base: 8 × h = 72, so h = 72 ÷ 8 = 9 cm. 4 cm flips the ratio (6 × 8 ÷ 12), mistakenly assuming the shorter base must have a shorter height. 6 cm assumes both heights of a parallelogram are equal, and 10 cm adds the difference 12 − 8 = 4 to 6.",
        difficulty: "core",
        guideRef: "parallelograms-trapezia",
        hints: [
          "The parallelogram has the same area no matter which side you treat as the base.",
          "Find its area using the 12 cm side and the 6 cm perpendicular height.",
          "Now use the 8 cm side as the base: 8 × height = 72.",
        ],
        strategy: "Look for an invariant",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q09",
        question:
          "A solid is made from 1 cm cubes. Its plan shows the number of cubes in each stack, with the front row nearest to you:\n\n| | Left | Middle | Right |\n|---|---|---|---|\n| **Back row** | 1 | 4 | 2 |\n| **Middle row** | 2 | 1 | 3 |\n| **Front row** | 1 | 2 | 1 |\n\nWhen you look straight at the solid from the **left-hand side**, what are the heights of the three columns you see, from left to right?",
        options: ["2, 3, 4", "4, 3, 2", "1, 2, 1", "2, 4, 3"],
        answerIndex: 1,
        explanation:
          "From a side view, each row becomes one column as tall as the tallest stack in that row: Back row = 4, Middle row = 3, Front row = 2. Standing on the left-hand side facing the solid, the Back row is on your left and the Front row is on your right, so the heights from left to right are 4, 3, 2. 2, 3, 4 reverses the order — that is the view from the right-hand side. 1, 2, 1 reads only the nearest left-hand stacks and ignores taller stacks rising behind them, while 2, 4, 3 is the front elevation.",
        difficulty: "core",
        guideRef: "plans-elevations",
        hints: [
          "In a side elevation, each row of the plan gives one column equal to the tallest stack in that row.",
          "Find the tallest stack in the Back row (4), Middle row (3) and Front row (2).",
          "Imagine standing on the left side looking across the solid: the Back row is on your left and the Front row is on your right.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q10",
        question:
          "A rectangular banner is 20 cm long and 12 cm tall. A triangle is cut out of its right-hand end: the cut goes 5 cm inwards from the 12 cm edge. What is the area of the banner that remains?",
        diagram: SWALLOWTAIL_BANNER,
        options: ["210 cm²", "180 cm²", "270 cm²", "190 cm²"],
        answerIndex: 0,
        explanation:
          "Full rectangle area = 20 × 12 = 240 cm². The missing triangle has base 12 cm (along the right edge) and perpendicular height 5 cm, so its area is {{1/2}} × 12 × 5 = 30 cm². Banner area = 240 − 30 = 210 cm². 180 cm² forgets the {{1/2}} and subtracts a 12 × 5 rectangle (60 cm²). 270 cm² adds the triangle instead of subtracting it, and 190 cm² mistakenly uses 20 cm as the triangle's base.",
        difficulty: "core",
        guideRef: "compound-shapes",
        hints: [
          "Use 'big minus missing': start with the area of the whole 20 cm by 12 cm rectangle.",
          "The cut-out triangle has base 12 cm and perpendicular height 5 cm — don't forget the {{1/2}}.",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q11",
        question:
          "A cylindrical pencil pot has an open top (a circular base and a curved side, with no lid). Its radius is 4 cm and its height is 10 cm. What is its outer surface area, in terms of π?",
        options: ["112π cm²", "80π cm²", "160π cm²", "96π cm²"],
        answerIndex: 3,
        explanation:
          "An open-topped cylinder has one circular base ({{pi r^2}}) plus the curved wall ({{2 pi r h}}). Base = π × 4² = 16π cm²; curved wall = 2 × π × 4 × 10 = 80π cm²; total = 16π + 80π = 96π cm². 112π cm² includes two circular ends, forgetting that the top is open. 80π cm² counts only the curved wall and misses the base, while 160π cm² calculates the volume ({{pi r^2 h}}) instead of surface area.",
        difficulty: "core",
        guideRef: "cylinders",
        hints: [
          "Because the top is open, the outside consists of ONE circular base plus the curved rectangle.",
          "Find the base area using {{pi r^2}} and the curved wall area using {{2 pi r h}}.",
          "Add 16π and 80π.",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q12",
        question: "A rectangular vegetable garden is three times as long as it is wide. Its perimeter is 48 m. What is its area?",
        options: ["432 m²", "144 m²", "108 m²", "128 m²"],
        answerIndex: 2,
        explanation:
          "Call the width w, so the length is 3w. The perimeter goes round all four sides: 2 × (w + 3w) = 8w = 48, giving w = 6 m and length = 18 m. Area = 6 × 18 = 108 m². 432 m² forgets the factor of 2 in the perimeter (setting w + 3w = 48 to get 12 m by 36 m). 144 m² assumes the garden is a 12 m by 12 m square, and 128 m² splits the half-perimeter 24 into 3 parts instead of 4 (8 m by 16 m).",
        difficulty: "core",
        guideRef: "rectangles-triangles",
        hints: [
          "Introduce a variable: call the width w, so the length is 3w.",
          "Remember a rectangle has two widths and two lengths: w + 3w + w + 3w = 8w = 48.",
          "Once you know w = 6 m and length = 18 m, multiply them to get the area.",
        ],
        strategy: "Introduce a variable",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q13",
        question: "A pyramid has 9 vertices. How many edges does it have?",
        options: ["16", "18", "24", "10"],
        answerIndex: 0,
        explanation:
          "An n-sided pyramid has n + 1 vertices (n corners round the base plus 1 apex at the top), so 9 = n + 1 and the base is an octagon (n = 8). It has 8 edges round the base and 8 sloping edges rising to the apex: E = 2n = 16. (Euler checks it: F = 9, V = 9, 9 + 9 − 16 = 2.) 18 forgets to subtract the apex and doubles 9. 24 finds n = 8 correctly but uses 3n — the edge rule for a prism instead of a pyramid — and 10 simply adds 1 to 9.",
        difficulty: "core",
        guideRef: "nets-and-euler",
        hints: [
          "One of the pyramid's 9 vertices is the apex at the top. How many vertices lie on its base?",
          "An n-sided pyramid has n edges round the base and n sloping edges up to the apex (2n edges in all).",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q14",
        question:
          "A rectangular block is 6 cm long, 4 cm wide and 4 cm tall. A step 2 cm deep is cut right across the front half of its top, so the front half is 2 cm tall while the back half stays 4 cm tall. What does the front elevation look like?",
        options: [
          "A plain 6 cm by 4 cm rectangle with no inside lines",
          "A 6 cm by 4 cm rectangle with a horizontal line across it, 2 cm from the bottom",
          "An L-shape 6 cm wide and 4 cm tall",
          "A 6 cm by 2 cm rectangle, because the back half is hidden behind the front",
        ],
        answerIndex: 1,
        explanation:
          "Looking straight at the front, the block is 6 cm wide and reaches 4 cm high at the back, so the outline is a 6 cm by 4 cm rectangle. Because the surface steps back at a height of 2 cm, you draw a horizontal line right across the rectangle 2 cm from the bottom wherever there is an edge. A plain rectangle misses that edge line. An L-shape is the side elevation, not the front elevation, and a 6 cm by 2 cm rectangle forgets that the taller 4 cm back half rises clearly above the 2 cm front step.",
        difficulty: "core",
        guideRef: "plans-elevations",
        hints: [
          "Standing in front of the block, you see the 2 cm front step AND the 4 cm back wall rising above it.",
          "Remember: on an elevation, draw a line wherever the surface has an edge that changes height or depth.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q15",
        question:
          "Two identical cuboids, each measuring 6 cm by 4 cm by 3 cm, are glued together along their 6 cm by 4 cm faces to make one larger cuboid. What is the total surface area of the new cuboid?",
        options: ["216 cm²", "192 cm²", "144 cm²", "168 cm²"],
        answerIndex: 3,
        explanation:
          "Joining along the 6 cm by 4 cm faces doubles the 3 cm edge, creating a 6 cm by 4 cm by 6 cm cuboid. Its surface area is 2 × (6 × 4 + 6 × 6 + 4 × 6) = 2 × (24 + 36 + 24) = 168 cm². (Check: two separate cuboids have surface area 2 × 108 = 216 cm², and two 6 × 4 = 24 cm² faces are hidden at the join: 216 − 48 = 168 cm².) 216 cm² forgets the hidden join completely. 192 cm² subtracts the 24 cm² face only once instead of twice, and 144 cm² finds the volume (6 × 4 × 6) instead of surface area.",
        difficulty: "core",
        guideRef: "surface-area",
        hints: [
          "When you glue the two 6 cm by 4 cm faces together, what are the length, width and height of the new cuboid?",
          "Or start from both cuboids' surface areas (2 × 108 cm²) and subtract TWO hidden 6 cm by 4 cm faces.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q16",
        question: "A cylindrical water bottle has a radius of 3 cm and a volume of 108π cm³. How tall is the bottle?",
        options: ["36 cm", "18 cm", "12 cm", "6 cm"],
        answerIndex: 2,
        explanation:
          "Use {{V = pi r^2 h}}: 108π = π × 3² × h = 9π h. Cancel π from both sides to get 9h = 108, so h = 108 ÷ 9 = 12 cm. 36 cm forgets to square the radius (dividing 108 by 3). 18 cm uses 2r = 6 instead of {{r^2 = 9}}, and 6 cm divides by {{2 r^2 = 18}}.",
        difficulty: "core",
        guideRef: "cylinders",
        hints: [
          "Substitute V = 108π and r = 3 into {{V = pi r^2 h}}.",
          "Remember to square the radius first: 3² = 9, so 108π = 9π h.",
          "Cancel π from both sides and divide 108 by 9.",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q17",
        question:
          "A diagonal splits this trapezium into two triangles. The parallel sides are 6 cm and 10 cm, and the shaded smaller triangle has an area of 21 cm². What is the total area of the trapezium?",
        diagram: TRAPEZIUM_DIAGONAL,
        options: ["42 cm²", "56 cm²", "35 cm²", "28 cm²"],
        answerIndex: 1,
        explanation:
          "Both triangles share the same perpendicular height h — the height of the trapezium. From the smaller triangle, {{1/2}} × 6 × h = 21, so 3h = 21 and h = 7 cm. Then the whole trapezium has area {{1/2}} × (6 + 10) × 7 = 8 × 7 = 56 cm². (Shortcut: equal heights mean areas follow the base ratio 6 : 10 = 3 : 5, so 3 parts = 21 gives 8 parts = 56.) 42 cm² assumes a diagonal halves a trapezium (that works for a parallelogram, not a trapezium). 35 cm² is only the larger triangle, and 28 cm² forgets the {{1/2}} when finding h.",
        difficulty: "challenge",
        guideRef: "parallelograms-trapezia",
        hints: [
          "Both triangles have the same perpendicular height h — the perpendicular distance between the 6 cm and 10 cm sides.",
          "Use the shaded triangle (base 6 cm, area 21 cm²) to find h from {{1/2}} × 6 × h = 21.",
          "Now substitute a = 6, b = 10 and h = 7 into {{1/2}}(a + b)h.",
        ],
        strategy: "Split into parts",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q18",
        question:
          "A rectangular park is 30 m long and 20 m wide. Two straight paths, each 2 m wide, cut across the park: one runs parallel to the 30 m edges and the other runs parallel to the 20 m edges, crossing each other at right angles. The rest of the park is grass. What is the area of the grass?",
        options: ["500 m²", "496 m²", "416 m²", "504 m²"],
        answerIndex: 3,
        explanation:
          "The whole park is 30 × 20 = 600 m². The two paths have areas 30 × 2 = 60 m² and 20 × 2 = 40 m², but they overlap in a 2 m by 2 m = 4 m² square, so the true path area is 60 + 40 − 4 = 96 m², leaving 600 − 96 = 504 m² of grass. (Shortcut: slide both paths to the edges — the grass forms one (30 − 2) × (20 − 2) = 28 × 18 = 504 m² rectangle.) 500 m² subtracts 60 + 40 = 100 and removes the crossing square twice. 496 m² subtracts the 4 m² overlap a third time instead of adding it back, and 416 m² treats the paths like a border all round the inside (26 × 16).",
        difficulty: "challenge",
        guideRef: "compound-shapes",
        hints: [
          "Find the area of the whole park (30 × 20), then look carefully at the square where the two paths cross.",
          "If you add 30 × 2 and 20 × 2, the 2 m by 2 m overlap is counted twice — subtract 4 m² from the path area.",
          "Shortcut: slide one path to the bottom edge and the other to the right edge — what rectangle do the grass pieces make?",
        ],
        strategy: "Look for an invariant",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q19",
        question:
          "A solid wooden cube has edges of 5 cm. A small 2 cm by 2 cm by 2 cm cube is cut away from one of its corners. What is the total surface area of the remaining solid?",
        options: ["150 cm²", "138 cm²", "126 cm²", "162 cm²"],
        answerIndex: 0,
        explanation:
          "The original 5 cm cube has surface area 6 × 5² = 150 cm². Cutting out a 2 cm corner cube removes three 2 cm by 2 cm squares from the outer faces, but reveals three identical 2 cm by 2 cm squares inside the cut-out corner — push those three inner squares straight outwards and they fill the exact missing corner! So the total surface area is unchanged at 150 cm². 138 cm² subtracts the three removed outer squares (12 cm²) and forgets the three new faces inside. 126 cm² subtracts the whole 24 cm² surface area of a 2 cm cube, and 162 cm² adds the three new inner faces without subtracting the three removed outer squares.",
        difficulty: "challenge",
        guideRef: "surface-area",
        hints: [
          "First find the total surface area of the original 5 cm cube: 6 × 5².",
          "Cutting away the corner removes three 2 cm by 2 cm squares from the outside — what new faces appear inside the cut?",
          "Imagine pushing those three new inside squares straight outwards. How do they compare with the pieces removed?",
        ],
        strategy: "Look for an invariant",
      },
      {
        kind: "mcq",
        id: "perimeter-area-volume-m6-q20",
        question:
          "Two solid metal cubes are compared. The total surface area of the large cube is 9 times the total surface area of the small cube. The small cube has a volume of 8 cm³. What is the volume of the large cube?",
        options: ["72 cm³", "24 cm³", "216 cm³", "648 cm³"],
        answerIndex: 2,
        explanation:
          "When every length scales by k, area scales by {{k^2}} and volume scales by {{k^3}}. Since {{k^2 = 9}}, each edge of the large cube is k = 3 times as long, so its volume is {{3^3 = 27}} times as big: 27 × 8 = 216 cm³. (Or work via edges: small cube volume 8 cm³ gives edge 2 cm and SA 24 cm²; large cube SA is 9 × 24 = 216 cm², giving one face 36 cm², edge 6 cm, and volume {{6^3 = 216}} cm³.) 72 cm³ multiplies the volume by 9, assuming volume scales like surface area. 24 cm³ multiplies by the length factor 3 instead of {{3^3}}, and 648 cm³ multiplies by {{9^2 = 81}} instead of taking the square root of 9 first.",
        difficulty: "challenge",
        guideRef: "volume",
        hints: [
          "If every length is multiplied by k, area is multiplied by {{k^2}} and volume is multiplied by {{k^3}}.",
          "Because the surface area is 9 times as big, what is the scale factor k for each edge? (Or find the small cube's 2 cm edge and work out the large cube's edge.)",
          "Multiply the volume 8 cm³ by {{k^3 = 3^3 = 27}} (or work out {{6^3}}).",
        ],
        strategy: "Work backwards",
      },
    ],
  },
];
