import type { Paper } from "../../types.ts";

// ---------------------------------------------------------------------------
// Factors, Multiples & Primes — 6 MCQ papers × 20 questions.
// Sections: factors-multiples-primes · prime-factorisation · hcf-lcm ·
// hcf-lcm-problems · squares-cubes-from-primes · counting-factors (stretch)
// ---------------------------------------------------------------------------

const TREE_180 = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Factor tree: 180 splits into 10 and 18. 10 splits into 2 and 5. 18 splits into 2 and 9. 9 splits into 3 and 3. The primes 2, 5, 2, 3 and 3 are circled."><rect x="0" y="0" width="320" height="200" fill="#ffffff"/><g stroke="#334155" stroke-width="2"><line x1="152" y1="32" x2="108" y2="60"/><line x1="168" y1="32" x2="212" y2="60"/><line x1="94" y1="82" x2="72" y2="108"/><line x1="106" y1="82" x2="128" y2="108"/><line x1="214" y1="82" x2="192" y2="108"/><line x1="226" y1="82" x2="248" y2="108"/><line x1="249" y1="132" x2="232" y2="158"/><line x1="261" y1="132" x2="278" y2="158"/></g><g fill="#bbf7d0" stroke="#334155" stroke-width="2"><circle cx="65" cy="122" r="14"/><circle cx="135" cy="122" r="14"/><circle cx="185" cy="122" r="14"/><circle cx="225" cy="172" r="14"/><circle cx="285" cy="172" r="14"/></g><g font-family="sans-serif" font-size="14" fill="#1f2937" text-anchor="middle"><text x="160" y="27" font-weight="bold">180</text><text x="100" y="77">10</text><text x="220" y="77">18</text><text x="65" y="127">2</text><text x="135" y="127">5</text><text x="185" y="127">2</text><text x="255" y="127">9</text><text x="225" y="177">3</text><text x="285" y="177">3</text></g></svg>`;

const VENN_72_120 = `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Venn diagram of prime factors. Only in 72: 3. In both: 2, 2, 2 and 3. Only in 120: 5."><rect x="0" y="0" width="360" height="210" fill="#ffffff"/><circle cx="140" cy="115" r="82" fill="#c7d2fe" fill-opacity="0.6" stroke="#334155" stroke-width="2"/><circle cx="220" cy="115" r="82" fill="#fde68a" fill-opacity="0.6" stroke="#334155" stroke-width="2"/><g font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="90" y="24" font-size="15" font-weight="bold">72</text><text x="270" y="24" font-size="15" font-weight="bold">120</text><text x="95" y="120" font-size="15">3</text><text x="168" y="102" font-size="15">2</text><text x="192" y="102" font-size="15">2</text><text x="168" y="137" font-size="15">2</text><text x="192" y="137" font-size="15">3</text><text x="265" y="120" font-size="15">5</text></g></svg>`;

const VENN_A_B = `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Venn diagram of prime factors of A and B. Only in A: 2 and 3. In both: 2 and 5. Only in B: 7."><rect x="0" y="0" width="360" height="210" fill="#ffffff"/><circle cx="140" cy="115" r="82" fill="#c7d2fe" fill-opacity="0.6" stroke="#334155" stroke-width="2"/><circle cx="220" cy="115" r="82" fill="#bbf7d0" fill-opacity="0.6" stroke="#334155" stroke-width="2"/><g font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="90" y="24" font-size="15" font-weight="bold">A</text><text x="270" y="24" font-size="15" font-weight="bold">B</text><text x="88" y="105" font-size="15">2</text><text x="104" y="142" font-size="15">3</text><text x="180" y="105" font-size="15">2</text><text x="180" y="142" font-size="15">5</text><text x="268" y="122" font-size="15">7</text></g></svg>`;

const VENN_90_168 = `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Venn diagram of prime factors. Only in 90: 3 and 5. In both: 2 and 3. Only in 168: 2, 2 and 7."><rect x="0" y="0" width="360" height="210" fill="#ffffff"/><circle cx="140" cy="115" r="82" fill="#bae6fd" fill-opacity="0.6" stroke="#334155" stroke-width="2"/><circle cx="220" cy="115" r="82" fill="#fecaca" fill-opacity="0.6" stroke="#334155" stroke-width="2"/><g font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="90" y="24" font-size="15" font-weight="bold">90</text><text x="270" y="24" font-size="15" font-weight="bold">168</text><text x="88" y="105" font-size="15">3</text><text x="100" y="142" font-size="15">5</text><text x="180" y="105" font-size="15">2</text><text x="180" y="142" font-size="15">3</text><text x="258" y="102" font-size="15">2</text><text x="284" y="127" font-size="15">2</text><text x="262" y="154" font-size="15">7</text></g></svg>`;

const PATIO = `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A rectangular patio 4.2 metres long and 3 metres wide."><rect x="0" y="0" width="320" height="210" fill="#ffffff"/><rect x="55" y="20" width="224" height="160" fill="#bae6fd" stroke="#334155" stroke-width="2"/><g font-family="sans-serif" font-size="14" fill="#1f2937" text-anchor="middle"><text x="167" y="200">4.2 m</text><text x="30" y="105">3 m</text></g></svg>`;

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1
  // =========================================================================
  {
    id: "factors-multiples-m1",
    title: "MCQ Paper 1",
    questions: [
      {
        kind: "mcq",
        id: "factors-multiples-m1-q01",
        question: "Which list shows **all** the factors of 18?",
        options: ["1, 2, 3, 6, 9, 18", "2, 3, 6, 9", "1, 2, 3, 6, 9", "18, 36, 54, 72"],
        answerIndex: 0,
        explanation:
          "Factors come in pairs that multiply to 18: 1 × 18, 2 × 9 and 3 × 6. So the factors are 1, 2, 3, 6, 9 and 18. The list 2, 3, 6, 9 leaves out 1 and 18 — every number has 1 and itself as factors. The list 18, 36, 54, 72 gives *multiples* of 18, not factors.",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["Find pairs of whole numbers that multiply to make 18, starting with 1 × 18."],
        strategy: "Work systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q02",
        question: "Which of these four odd numbers is prime?",
        options: ["87", "93", "89", "119"],
        answerIndex: 2,
        explanation:
          "89 is prime: it isn't divisible by 2, 3, 5 or 7, and since 10 × 10 = 100 is bigger than 89 there are no other primes to try. 87 looks prime, but its digit sum is 15, so it is divisible by 3 (87 = 3 × 29). Similarly 93 = 3 × 31, and 119 = 7 × 17. Being odd does not make a number prime.",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["Use the digit-sum test for 3, and try dividing by 7."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q03",
        question: "Which of these is 60 written as a product of prime factors in index form?",
        options: ["{{2 * 3 * 10}}", "{{2^2 * 3 * 5}}", "{{4 * 3 * 5}}", "{{2^2 * 15}}"],
        answerIndex: 1,
        explanation:
          "60 = 2 × 2 × 3 × 5 = {{2^2 * 3 * 5}}, and every base is prime. The other three also multiply to 60, but each contains a number that is not prime: 10 = 2 × 5, 4 = {{2^2}} and 15 = 3 × 5. A prime factorisation must break down all the way to primes.",
        difficulty: "warmup",
        guideRef: "prime-factorisation",
        hints: ["Check two things: does it multiply to 60, and is every number in it prime?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q04",
        question: "What is the highest common factor (HCF) of 12 and 18?",
        options: ["3", "36", "216", "6"],
        answerIndex: 3,
        explanation:
          "Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. The biggest number in both lists is 6. 3 is a common factor, but not the *highest*. 36 is the lowest common multiple — a multiple, not a factor — and 216 is just 12 × 18.",
        difficulty: "warmup",
        guideRef: "hcf-lcm",
        hints: ["List the factors of each number and find the largest one in both lists."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q05",
        question:
          "Pencils are sold in packs of 6 and erasers in packs of 8. Mei wants exactly the same number of pencils as erasers. What is the smallest number of pencils she can buy?",
        options: ["14", "24", "48", "2"],
        answerIndex: 1,
        explanation:
          "The number must be a multiple of 6 *and* of 8 — the lowest common multiple. Multiples of 8: 8, 16, 24, and 24 = 4 × 6, so the answer is 24 (4 packs of pencils, 3 packs of erasers). 48 = 6 × 8 also works but is not the smallest. 14 comes from adding 6 + 8, and 2 is the HCF — you can't buy 2 pencils in packs of 6.",
        difficulty: "warmup",
        guideRef: "hcf-lcm-problems",
        hints: ["The total must be in the 6 times table *and* the 8 times table."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q06",
        question: "Which of these four-digit numbers is divisible by 9?",
        options: ["4518", "7129", "5214", "2381"],
        answerIndex: 0,
        explanation:
          "A number is divisible by 9 when its digit sum is a multiple of 9. 4 + 5 + 1 + 8 = 18, so 4518 works (4518 = 9 × 502). 7129 ends in 9, but the last digit doesn't matter for 9: its digit sum is 19. 5214 has digit sum 12, so it is divisible by 3 but not by 9. 2381 ends in 81, a multiple of 9, but its digit sum is 14, so it fails.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Which test works for 9 — the last digits or the digit sum?",
          "Add up the digits of each number.",
          "You need a digit sum of 9, 18, 27, …",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q07",
        question: "Arjun says: \"2334 is divisible by 4 because it is even.\" Which statement is correct?",
        options: [
          "2334 is divisible by 4, because every even number is divisible by 4",
          "2334 is divisible by 4, because its digit sum, 12, is a multiple of 4",
          "2334 is divisible by 4, because it ends in 4",
          "2334 is not divisible by 4, because 34 is not a multiple of 4",
        ],
        answerIndex: 3,
        explanation:
          "The test for 4 uses the **last two digits**, because every hundred is a multiple of 4. 34 ÷ 4 = 8.5, so 2334 is not divisible by 4 (2334 ÷ 4 = 583.5). Arjun's reason fails because even numbers such as 6, 10 and 34 are not multiples of 4. Ending in 4 isn't enough either (14 isn't a multiple of 4), and digit sums only test for 3 and 9.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Is every even number a multiple of 4? Try 6 or 10.",
          "Any number of hundreds is a multiple of 4, so only part of the number matters.",
          "Check whether the last two digits, 34, are divisible by 4.",
        ],
        strategy: "Find a counterexample",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q08",
        question: "Hana drew this factor tree for 180. Which is 180 as a product of prime factors in index form?",
        diagram: TREE_180,
        options: ["{{2 * 3^2 * 5}}", "{{2^2 * 3 * 5}}", "{{2^2 * 3^2 * 5}}", "{{2^2 * 9 * 5}}"],
        answerIndex: 2,
        explanation:
          "The circled ends of the branches are the primes: 2, 5, 2, 3, 3. So 180 = 2 × 2 × 3 × 3 × 5 = {{2^2 * 3^2 * 5}} (check: 4 × 9 × 5 = 180). {{2 * 3^2 * 5}} = 90 misses the second 2, and {{2^2 * 3 * 5}} = 60 misses a 3. {{2^2 * 9 * 5}} has the right value, but 9 is not prime — the tree keeps going until every branch ends in a prime.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "Only the circled numbers (the primes at the ends of the branches) go in the answer.",
          "Count how many 2s, 3s and 5s there are.",
          "Check that your answer multiplies back to 180.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q09",
        question: "What is the value of {{2^3 * 3 * 5^2}}?",
        options: ["180", "600", "120", "36"],
        answerIndex: 1,
        explanation:
          "{{2^3 = 8}} and {{5^2 = 25}}, so the value is 8 × 3 × 25 = 600 (do 8 × 25 = 200 first, then × 3). 180 comes from treating {{2^3}} as 2 × 3 and {{5^2}} as 5 × 2. 120 forgets to square the 5, and 36 adds 8 + 3 + 25 instead of multiplying.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "A power means repeated multiplication: {{2^3 = 2 * 2 * 2}}.",
          "Work out {{2^3}} and {{5^2}} first.",
          "Look for a friendly pair: 8 × 25 = 200.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q10",
        question: "What is the lowest common multiple (LCM) of 18 and 24?",
        options: ["72", "432", "6", "144"],
        answerIndex: 0,
        explanation:
          "{{18 = 2 * 3^2}} and {{24 = 2^3 * 3}}. The LCM takes the highest power of each prime: {{2^3 * 3^2 = 8 * 9 = 72}}. 144 is a common multiple (18 × 8 and 24 × 6), but not the *lowest*. 432 = 18 × 24 counts the shared factor 6 twice, and 6 is the HCF.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Write each number as a product of primes.",
          "The LCM must contain every prime factor of both numbers — but shared ones only once.",
          "Take the highest power of 2 and the highest power of 3.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q11",
        question: "The Venn diagram shows the prime factors of 72 and 120. What is the HCF of 72 and 120?",
        diagram: VENN_72_120,
        options: ["360", "15", "24", "8"],
        answerIndex: 2,
        explanation:
          "The HCF is the product of the primes in the overlap — the ones shared by both numbers: 2 × 2 × 2 × 3 = 24. 360 multiplies *everything* in the diagram, which gives the LCM. 15 = 3 × 5 multiplies the parts outside the overlap, and 8 uses only the shared 2s, forgetting the shared 3.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Which region holds the prime factors that belong to *both* numbers?",
          "Multiply all the numbers in the overlap.",
          "There is a 3 in the overlap as well as the 2s.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q12",
        question: "Two numbers have HCF 4 and LCM 120. One of the numbers is 24. What is the other number?",
        options: ["5", "30", "480", "20"],
        answerIndex: 3,
        explanation:
          "For two numbers, HCF × LCM = the product of the numbers. So 4 × 120 = 480 = 24 × the other number, giving 480 ÷ 24 = 20. Check: 20 and 24 have HCF 4 and LCM 120. 480 is the product of the pair, not the missing number. 5 = 120 ÷ 24 and 30 = 120 ÷ 4 come from dividing the LCM without using the rule.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "There is a link between the HCF, the LCM and the two numbers.",
          "HCF × LCM = first number × second number.",
          "Work out 4 × 120, then divide by 24.",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q13",
        question: "Which of these problems is solved by finding a **lowest common multiple**?",
        options: [
          "Ribbons of 48 cm and 60 cm are cut into equal pieces, as long as possible, with none left over. How long is each piece?",
          "Two lighthouses flash every 20 seconds and every 30 seconds. They flash together now. When will they next flash together?",
          "36 mangoes and 48 rambutans are packed into identical bags with none left over. What is the greatest number of bags?",
          "A rectangle 18 cm by 24 cm is cut into identical squares, as large as possible. What is the side of each square?",
        ],
        answerIndex: 1,
        explanation:
          "\"Flash together again\" needs a time that is a multiple of 20 *and* of 30 — the LCM, 60 seconds. The ribbons, the mangoes and rambutans, and the rectangle are all about splitting things into equal groups or pieces as large as possible, so the answer must divide both numbers: those are HCF problems (12 cm, 12 bags and 6 cm).",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "In each problem, will the answer be bigger than the numbers given, or smaller?",
          "Splitting into equal pieces means the answer divides both numbers → HCF.",
          "Events repeating until they line up means the answer is a multiple of both → LCM.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q14",
        question:
          "At Jurong East bus interchange, bus service A leaves every 12 minutes and bus service B leaves every 16 minutes. Both leave at 7:00 am. When do they next leave at the same time?",
        options: ["7:48 am", "7:04 am", "7:28 am", "10:12 am"],
        answerIndex: 0,
        explanation:
          "They next leave together after a common multiple of 12 and 16 minutes. Multiples of 16: 16, 32, 48 — and 48 = 4 × 12, so the LCM is 48 minutes, giving 7:48 am. 7:04 am uses the HCF (4). 7:28 am adds 12 + 16. 10:12 am uses 12 × 16 = 192 minutes, which is a common multiple but not the first.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "Will the gap be shorter or longer than 16 minutes?",
          "List multiples of 16 until you reach one that is also a multiple of 12.",
          "Add that many minutes to 7:00 am.",
        ],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q15",
        question:
          "For a CCA fair, 120 Year 8 students and 84 Year 7 students are put into groups. Each group has students from one year only, all groups are the same size, and the groups are as large as possible. How many students are in each group?",
        options: ["6", "17", "12", "840"],
        answerIndex: 2,
        explanation:
          "The group size must divide 120 and 84 exactly, and be as large as possible: the HCF. {{120 = 2^3 * 3 * 5}} and {{84 = 2^2 * 3 * 7}}, so HCF = {{2^2 * 3 = 12}}. 6 also divides both, but it isn't the largest. 17 is the number of *groups* (10 + 7), not the group size. 840 is the LCM — far bigger than either year group.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "Must the group size divide into 120 and 84, or be a multiple of them?",
          "You want the *largest* number that divides both.",
          "Write 120 and 84 as products of primes and take what they share.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q16",
        question: "Given that {{324 = 2^2 * 3^4}}, what is {{sqrt(324)}}?",
        options: ["162", "6", "36", "18"],
        answerIndex: 3,
        explanation:
          "A square root halves every power: {{sqrt(2^2 * 3^4) = 2^1 * 3^2 = 2 * 9 = 18}}. Check: 18 × 18 = 324. 162 is half of 324 — halving the number is not square-rooting it. 6 = 2 × 3 takes each prime once instead of halving the powers, and 36 = {{2^2 * 3^2}} halves only the power of 3.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "{{sqrt(324)}} times itself makes 324. Can you split the prime factors into two identical groups?",
          "Each group gets half of each power.",
          "Halve each power: {{2^2}} becomes {{2^1}} and {{3^4}} becomes {{3^2}}.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q17",
        question: "{{n = 2^3 * 3 * 5^2}}. What is the smallest whole number you can multiply n by to make a square number?",
        options: ["2", "6", "30", "3"],
        answerIndex: 1,
        explanation:
          "A square number has every prime power even. In n the 5 already has power 2, but {{2^3}} and {{3^1}} are odd. One more 2 and one more 3 fix both: n × 6 = {{2^4 * 3^2 * 5^2 = (2^2 * 3 * 5)^2 = 60^2}}. Multiplying by 2 or by 3 alone leaves one power odd. 30 also brings in an extra 5, making {{5^3}} — odd again.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "What is special about the prime factorisation of a square number?",
          "Every power must be even. Which powers in n are odd?",
          "Multiply by just enough to make each odd power one bigger.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q18",
        question: "{{72 = 2^3 * 3^2}}. How many factors does 72 have?",
        options: ["6", "5", "12", "7"],
        answerIndex: 2,
        explanation:
          "Every factor of 72 is {{2^a * 3^b}}, with a = 0, 1, 2 or 3 (4 choices) and b = 0, 1 or 2 (3 choices). So there are 4 × 3 = 12 factors: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72. 6 = 3 × 2 multiplies the powers but forgets the choice of power 0 (which gives factors like 1, 3 and 9). 5 = 3 + 2 and 7 = 4 + 3 add instead of multiplying.",
        difficulty: "challenge",
        guideRef: "counting-factors",
        hints: [
          "Any factor of 72 is made only from 2s and 3s. How many 2s can it have?",
          "It can have 0, 1, 2 or 3 twos, and 0, 1 or 2 threes.",
          "Each choice of twos can pair with each choice of threes — multiply the numbers of choices.",
        ],
        strategy: "Count systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q19",
        question: "Is this statement always, sometimes or never true?\n\n> The sum of two prime numbers is even.",
        options: ["Sometimes true", "Always true", "Never true", "True only when the two primes are the same"],
        answerIndex: 0,
        explanation:
          "Sometimes: 3 + 5 = 8 is even, but 2 + 3 = 5 is odd. Every prime except 2 is odd, and odd + odd is even, so the statement fails exactly when one prime is 2 and the other is not (2 + 2 = 4 is still even). \"Always true\" forgets that 2 is prime. \"True only when the two primes are the same\" is wrong because 3 + 5 = 8 already works with different primes.",
        difficulty: "challenge",
        guideRef: "factors-multiples-primes",
        hints: [
          "Try a few pairs of primes — don't forget the smallest prime.",
          "Which prime is the only even one?",
          "What is odd + odd? What is 2 + odd?",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m1-q20",
        question:
          "Three warning lights flash every 4 seconds, 6 seconds and 10 seconds. All three flash together at exactly 9:00:00. How many more times do all three flash together, up to and including 9:05:00?",
        options: ["25", "1", "2", "5"],
        answerIndex: 3,
        explanation:
          "All three flash together at multiples of LCM(4, 6, 10). {{4 = 2^2}}, {{6 = 2 * 3}} and {{10 = 2 * 5}}, so the LCM is {{2^2 * 3 * 5 = 60}} seconds. Five minutes is 300 seconds, and 300 ÷ 60 = 5 (at 9:01, 9:02, 9:03, 9:04 and 9:05). 25 uses only the 4 and the 6 (LCM 12). 1 uses the product 4 × 6 × 10 = 240 seconds. 2 uses 120 seconds, from multiplying LCM(4, 6) = 12 by 10 instead of finding the true LCM.",
        difficulty: "challenge",
        guideRef: "hcf-lcm-problems",
        hints: [
          "When do all three line up? You need a multiple of 4, 6 *and* 10.",
          "Find the LCM of all three numbers using prime factors.",
          "How many of those gaps fit into 5 minutes = 300 seconds?",
        ],
        strategy: "Use prime factors",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2
  // =========================================================================
  {
    id: "factors-multiples-m2",
    title: "MCQ Paper 2",
    questions: [
      {
        kind: "mcq",
        id: "factors-multiples-m2-q01",
        question: "Which statement is true?",
        options: ["35 is a factor of 7", "7 is a multiple of 35", "1 is a prime factor of 35", "7 is a factor of 35"],
        answerIndex: 3,
        explanation:
          "35 = 5 × 7, so 7 divides 35 exactly: 7 is a factor of 35 (and 35 is a multiple of 7). \"35 is a factor of 7\" and \"7 is a multiple of 35\" swap the words round — the factor is the number that divides in. 1 is a factor of 35, but not a *prime* factor, because 1 is not prime.",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["A factor divides into a number exactly; a multiple is in its times table."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q02",
        question: "Mei says: \"1 is a prime number, because it can only be divided by 1 and itself.\" Why is Mei wrong?",
        options: [
          "1 is a factor of every number, so 1 is composite",
          "A prime has exactly two different factors, but 1 has only one",
          "She isn't wrong: 1 is the smallest prime number",
          "Prime numbers must be greater than 2",
        ],
        answerIndex: 1,
        explanation:
          "A prime number has **exactly two** different factors: 1 and itself. For 1, \"1 and itself\" are the same number, so 1 has only one factor and is not prime. 1 is not composite either — composite numbers have more than two factors. And 2 is prime (factors 1 and 2), so \"greater than 2\" is false: the smallest prime is 2.",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["How many different factors does 1 have? How many does 7 have?"],
        strategy: "Use the definition",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q03",
        question: "Which of these is the prime factorisation of 42?",
        options: ["{{2 * 3 * 7}}", "{{6 * 7}}", "{{1 * 2 * 3 * 7}}", "{{2 * 21}}"],
        answerIndex: 0,
        explanation:
          "42 = 2 × 21 = 2 × 3 × 7, and 2, 3 and 7 are all prime. {{6 * 7}} and {{2 * 21}} equal 42, but 6 and 21 are not prime. {{1 * 2 * 3 * 7}} includes 1, which is not prime, so it never appears in a prime factorisation.",
        difficulty: "warmup",
        guideRef: "prime-factorisation",
        hints: ["Every number in the product must be prime — and 1 is not prime."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q04",
        question: "Ravi lists multiples to find the LCM of 9 and 15. What is the LCM?",
        options: ["135", "3", "45", "90"],
        answerIndex: 2,
        explanation:
          "Multiples of 15: 15, 30, 45 — and 45 = 5 × 9, so the LCM is 45. 90 is a common multiple, but not the lowest. 135 = 9 × 15 is too big because 9 and 15 share the factor 3. 3 is the HCF.",
        difficulty: "warmup",
        guideRef: "hcf-lcm",
        hints: ["List multiples of the bigger number, 15, and stop at the first one that 9 divides."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q05",
        question: "Which of these numbers is a cube number?",
        options: ["{{2^2 * 5^2}}", "{{2^3 * 5}}", "{{2^3 * 5^3}}", "{{2^3 + 5^3}}"],
        answerIndex: 2,
        explanation:
          "{{2^3 * 5^3 = (2 * 5)^3 = 10^3 = 1000}}: every power is 3, so the factors split into three identical groups. {{2^2 * 5^2}} = 100 is a square, not a cube. {{2^3 * 5}} = 40 has a lone 5. {{2^3 + 5^3}} = 8 + 125 = 133 adds the cubes instead of multiplying, and 133 lies between {{5^3 = 125}} and {{6^3 = 216}}, so it isn't a cube.",
        difficulty: "warmup",
        guideRef: "squares-cubes-from-primes",
        hints: ["A cube number splits into three identical groups of prime factors."],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q06",
        question: "The digits of a whole number add up to 21. Which of these **must** be true?",
        options: [
          "It is divisible by 9",
          "It is divisible by 3, but not by 9",
          "It is divisible by 6",
          "It is divisible by 7",
        ],
        answerIndex: 1,
        explanation:
          "The digit sum tells you about 3 and 9 only. 21 is a multiple of 3 but not of 9, so the number is divisible by 3 and not by 9 — for example 993 = 3 × 331. Divisibility by 6 also needs the number to be even, and 993 is odd. 21 being a multiple of 7 tells you nothing about the number itself: 993 ÷ 7 = 141.85…, not a whole number.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Which divisibility tests use the digit sum?",
          "Is 21 a multiple of 3? Of 9?",
          "To rule out the others, find one number with digit sum 21 that fails them — 993 is a good one to try.",
        ],
        strategy: "Find a counterexample",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q07",
        question: "The four-digit number 52□8 is divisible by 9. What digit goes in the box?",
        options: ["0", "6", "9", "3"],
        answerIndex: 3,
        explanation:
          "For 9, the digit sum must be a multiple of 9. 5 + 2 + 8 = 15, so the missing digit must bring the total to 18: it is 3, giving 5238 = 9 × 582. 0 and 6 give digit sums 15 and 21 — multiples of 3, so those numbers are divisible by 3 but not by 9. Putting 9 in the box gives a digit sum of 24, which is not a multiple of 9.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Use the digit-sum test for 9.",
          "Add the digits you know: 5 + 2 + 8.",
          "What is the next multiple of 9 after 15?",
        ],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q08",
        question:
          "Wei Ling and Jun both find the prime factorisation of 120. Wei Ling's factor tree starts {{120 = 4 * 30}}. Jun's starts {{120 = 10 * 12}}. What happens when they finish?",
        options: [
          "They both get {{2^3 * 3 * 5}}",
          "They get different answers, and both are correct",
          "Wei Ling gets more 2s, because she started with 4 = 2 × 2",
          "Jun's tree is wrong, because a factor tree must start with the smallest prime",
        ],
        answerIndex: 0,
        explanation:
          "Every whole number greater than 1 has exactly **one** prime factorisation (apart from the order). Wei Ling: 4 × 30 = 2 × 2 × 2 × 3 × 5. Jun: 10 × 12 = 2 × 5 × 2 × 2 × 3. Both give {{2^3 * 3 * 5}}. Starting with 4 doesn't create extra 2s — the 2s just turn up on different branches. Any factor pair is a fine place to start a tree.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "Finish both trees yourself.",
          "Count the 2s, 3s and 5s in each.",
          "Could a number really have two different prime factorisations?",
        ],
        strategy: "Look for an invariant",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q09",
        question:
          "Marcus uses the ladder method on 90:\n\n| Divide by | Result |\n|---|---|\n| 2 | 45 |\n| 3 | 15 |\n| 5 | 3 |\n\nHe writes {{90 = 2 * 3 * 5}}. What was his mistake?",
        options: [
          "There is no mistake: 2, 3 and 5 are all prime",
          "He should have divided by 9, giving {{90 = 2 * 5 * 9}}",
          "He stopped at 3 instead of 1, so he lost a factor of 3: {{90 = 2 * 3^2 * 5}}",
          "He should have started with 10, giving {{90 = 10 * 3^2}}",
        ],
        answerIndex: 2,
        explanation:
          "A ladder only ends when the result is 1. The last result, 3, is prime, so it must be divided out too: 90 = 2 × 3 × 3 × 5 = {{2 * 3^2 * 5}}. Quick check: 2 × 3 × 5 = 30, not 90, so \"no mistake\" can't be right. {{2 * 5 * 9}} and {{10 * 3^2}} both equal 90, but 9 and 10 are not prime.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "Multiply out Marcus's answer. Do you get 90?",
          "Look at the last number in the Result column. Is the ladder finished?",
          "Keep dividing until the result is 1.",
        ],
        strategy: "Check by substituting",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q10",
        question: "{{432 = 2^4 * 3^3}}. Which of these is **not** a factor of 432?",
        options: ["48", "24", "54", "81"],
        answerIndex: 3,
        explanation:
          "A factor of {{2^4 * 3^3}} can use at most four 2s and at most three 3s. {{81 = 3^4}} needs four 3s, so it is not a factor (432 ÷ 81 = 5.33…). The others fit: {{48 = 2^4 * 3}}, {{24 = 2^3 * 3}} and {{54 = 2 * 3^3}}. 54 may look unlikely, but it uses exactly the three 3s available: 432 ÷ 54 = 8.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "A factor can only use primes that 432 has — and no more of each than 432 has.",
          "Write each option as a product of primes.",
          "Compare the power of 3 in each option with {{3^3}}.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q11",
        question: "Priya says: \"The LCM of 6 and 8 is 48, because 6 × 8 = 48.\" What is wrong with her reasoning?",
        options: [
          "48 is a common multiple, but 24 is smaller, so the LCM is 24",
          "Nothing — the LCM of two numbers is always their product",
          "The LCM is 2, the largest number that divides both",
          "The LCM is 14, because you add the numbers",
        ],
        answerIndex: 0,
        explanation:
          "6 × 8 is always a common multiple, but not always the *lowest*. Multiples of 8: 8, 16, 24 — and 24 = 4 × 6, so the LCM is 24. The product counts the shared factor 2 twice. 2 is the HCF (the largest common *factor*), not a multiple, and 14 is not a multiple of either number.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "List the multiples of 8. Which is the first one that 6 divides?",
          "Is 48 the first number in both times tables?",
          "6 and 8 share a factor of 2 — what does that do to the product?",
        ],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q12",
        question:
          "Siti draws a Venn diagram of the prime factors of {{60 = 2^2 * 3 * 5}} and {{84 = 2^2 * 3 * 7}}. Which numbers go in the overlap?",
        options: ["2, 3", "2, 2, 3", "5, 7", "2, 2, 3, 5, 7"],
        answerIndex: 1,
        explanation:
          "The overlap holds the prime factors the two numbers *share*, counting repeats: both have two 2s and one 3, so the overlap is 2, 2, 3 (and the HCF is 12). Writing just 2, 3 loses one of the shared 2s. 5 and 7 go outside the overlap, one in each circle. 2, 2, 3, 5, 7 is the whole diagram — multiplying those gives the LCM, 420.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "The overlap is for prime factors that belong to *both* numbers.",
          "How many 2s do 60 and 84 each have? They share that many.",
          "5 belongs only to 60, and 7 only to 84.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q13",
        question:
          "For a class barbecue, veggie patties come in packs of 10 and burger buns in packs of 8. Aisha wants exactly one bun for every patty, with nothing left over. What is the smallest number of packs of **buns** she can buy?",
        options: ["4", "40", "5", "80"],
        answerIndex: 2,
        explanation:
          "The number of patties must be a multiple of 10 and of 8. Multiples of 10: 10, 20, 30, 40, and 40 = 5 × 8, so the LCM is 40. 40 buns means 40 ÷ 8 = 5 packs of buns. 4 is the number of packs of *patties* (40 ÷ 10). 40 is the number of buns, not packs, and 80 = 10 × 8 is a common multiple that isn't the smallest.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "First find the smallest number of patties that works for both pack sizes.",
          "That number is the LCM of 10 and 8.",
          "Read the question again: it asks for packs of buns.",
        ],
        strategy: "Read the question carefully",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q14",
        question:
          "Zara swims every 4 days and Jun swims every 6 days. They both swim on 1 March. On what date do they next swim on the same day?",
        options: ["3 March", "25 March", "12 March", "13 March"],
        answerIndex: 3,
        explanation:
          "They swim on the same day again after LCM(4, 6) = 12 days, and 12 days after 1 March is 13 March. 12 March is an off-by-one slip: it counts 1 March itself as the first of the 12 days. 3 March uses the HCF (2 days), but Zara doesn't swim then. 25 March uses 4 × 6 = 24 days, a common multiple but not the first.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "How many days until they both swim again? It must be a multiple of 4 and of 6.",
          "LCM(4, 6) = 12.",
          "Add 12 days to 1 March — careful with the counting.",
        ],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q15",
        question: "Which of these numbers is a square number?",
        options: ["{{2^2 * 3^4 * 7^2}}", "{{2^4 * 3^2 * 5}}", "{{2^3 * 3^2}}", "{{2^5 * 3^5}}"],
        answerIndex: 0,
        explanation:
          "A number is a square exactly when every power in its prime factorisation is even, because then the factors split into two identical halves: {{2^2 * 3^4 * 7^2 = (2 * 3^2 * 7)^2 = 126^2}}. {{2^4 * 3^2 * 5}} has a lone 5, and {{2^3 * 3^2}} has an odd power of 2. {{2^5 * 3^5}} has matching powers, but they are odd, so it isn't a square either.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "What must be true about the powers for the factors to split into two equal groups?",
          "Look for any prime with an odd power.",
          "Only one option has every power even.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q16",
        question: "Given that {{1728 = 2^6 * 3^3}}, what is {{cbrt(1728)}}?",
        options: ["576", "12", "24", "4"],
        answerIndex: 1,
        explanation:
          "A cube root splits the factors into three identical groups, so divide every power by 3: {{cbrt(2^6 * 3^3) = 2^2 * 3 = 12}}. Check: 12 × 12 × 12 = 1728. 576 is 1728 ÷ 3 — dividing the number by 3, not the powers. 24 = {{2^3 * 3}} halves the power of 2, as if it were a square root. 4 = {{2^2}} forgets the 3.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "{{cbrt(1728)}} is the number that, used three times in a multiplication, gives 1728.",
          "Split the prime factors into three equal groups.",
          "Divide each power by 3.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q17",
        question:
          "Ethan wants to know whether 221 is prime, so he tries dividing it by the primes in order: 2, 3, 5, 7, … What is the largest prime he needs to try before he can be sure?",
        options: ["109", "11", "13", "17"],
        answerIndex: 2,
        explanation:
          "Factors come in pairs, and in every pair one factor is at most {{sqrt(221)}}. Since 14 × 14 = 196 and 15 × 15 = 225, {{sqrt(221)}} is between 14 and 15, so testing primes up to 13 is enough. In fact 221 = 13 × 17, so 13 shows it is not prime. Stopping at 11 would wrongly call 221 prime. 17 is the partner of 13, which you would already have found. 109 comes from testing up to half of 221 — far more work than needed.",
        difficulty: "challenge",
        guideRef: "factors-multiples-primes",
        hints: [
          "If 221 = a × b, can both a and b be bigger than 15?",
          "Estimate {{sqrt(221)}} using square numbers you know.",
          "You need every prime up to {{sqrt(221)}}.",
        ],
        strategy: "Estimate first",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q18",
        question: "Is this statement always, sometimes or never true?\n\n> The LCM of two different whole numbers is their product.",
        options: [
          "Always true",
          "Never true",
          "Sometimes true — only when both numbers are prime",
          "Sometimes true — exactly when the numbers have no common factor except 1",
        ],
        answerIndex: 3,
        explanation:
          "LCM(4, 9) = 36 = 4 × 9, but LCM(4, 6) = 12, not 24. Since HCF × LCM = product, the LCM equals the product exactly when the HCF is 1 — when the numbers share no prime factor, so nothing is counted twice. \"Only when both numbers are prime\" is too narrow: 8 and 9 aren't prime, yet LCM(8, 9) = 72 = 8 × 9.",
        difficulty: "challenge",
        guideRef: "hcf-lcm",
        hints: [
          "Test a few pairs: 4 and 9, then 4 and 6.",
          "When does the product count a shared factor twice?",
          "Use HCF × LCM = product of the numbers. When is the LCM equal to the product?",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q19",
        question: "Exactly one of these numbers has an **odd** number of factors. Which one?",
        options: ["144", "45", "27", "98"],
        answerIndex: 0,
        explanation:
          "Factors pair up: a × b = n. A factor is left without a different partner only when a × a = n, which happens only for square numbers. 144 = 12 × 12, so 12 is unpaired and 144 has 15 factors. 45 is odd but has 6 factors (1, 3, 5, 9, 15, 45) — an odd number isn't the same as an odd number of factors. 27 = {{3^3}} is a cube, not a square, with 4 factors. 98 = 2 × 49 contains a square but isn't one: it has 6 factors.",
        difficulty: "challenge",
        guideRef: "counting-factors",
        hints: [
          "Factors come in pairs that multiply to the number. When could a factor be left without a partner?",
          "A factor pairs with itself when a × a = the number.",
          "Which option is a square number?",
        ],
        strategy: "Find a pattern",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m2-q20",
        question:
          "Hana has three ribbons, 72 cm, 96 cm and 120 cm long. She cuts them all into pieces of the same length, as long as possible, with nothing wasted. How many pieces does she get altogether?",
        options: ["24", "12", "48", "288"],
        answerIndex: 1,
        explanation:
          "The piece length must divide 72, 96 and 120 and be as large as possible: the HCF. {{72 = 2^3 * 3^2}}, {{96 = 2^5 * 3}} and {{120 = 2^3 * 3 * 5}}, so the HCF is {{2^3 * 3 = 24}} cm. Pieces: 72 ÷ 24 + 96 ÷ 24 + 120 ÷ 24 = 3 + 4 + 5 = 12. 24 is the length of each piece, not the number of pieces. 48 comes from cutting 6 cm pieces, which are not the longest possible. 288 is the total length in centimetres.",
        difficulty: "challenge",
        guideRef: "hcf-lcm-problems",
        hints: [
          "Is this an HCF or an LCM problem? Will each piece be shorter or longer than the ribbons?",
          "Find the HCF of all three lengths using prime factors.",
          "Then count how many pieces each ribbon makes.",
        ],
        strategy: "Use prime factors",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3
  // =========================================================================
  {
    id: "factors-multiples-m3",
    title: "MCQ Paper 3",
    questions: [
      {
        kind: "mcq",
        id: "factors-multiples-m3-q01",
        question: "Which of these numbers is a multiple of both 6 and 15?",
        options: ["45", "90", "36", "21"],
        answerIndex: 1,
        explanation:
          "90 ÷ 6 = 15 and 90 ÷ 15 = 6, so 90 is in both times tables. (The common multiples of 6 and 15 are the multiples of their LCM, 30: 30, 60, 90, …) 45 is a multiple of 15, but it is odd, so 6 doesn't divide it. 36 is a multiple of 6 only, and 21 = 6 + 15 just adds the numbers.",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["Check each number: does 6 divide it? Does 15 divide it?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q02",
        question: "How many prime numbers are there between 20 and 40?",
        options: ["10", "5", "3", "4"],
        answerIndex: 3,
        explanation:
          "Only odd numbers can be prime here. Rule out 21 = 3 × 7, 25 = 5 × 5, 27 = 3 × 9, 33 = 3 × 11, 35 = 5 × 7 and 39 = 3 × 13. That leaves 23, 29, 31 and 37: four primes. 10 counts every odd number, as if odd meant prime. 5 usually means 27 or 39 slipped through — both are multiples of 3. 3 means one prime was missed.",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["Only odd numbers can be prime here. Test each one for 3, 5 and 7."],
        strategy: "Work systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q03",
        question: "Write {{2 * 2 * 2 * 3 * 3 * 5 * 5 * 5 * 5}} in index form.",
        options: ["{{2 * 3 * 5^9}}", "{{3^2 * 2^3 * 4^5}}", "{{2^3 * 3^2 * 5^4}}", "{{2^3 + 3^2 + 5^4}}"],
        answerIndex: 2,
        explanation:
          "Count each prime: three 2s, two 3s and four 5s, so the answer is {{2^3 * 3^2 * 5^4}}. {{4^5}} swaps the base and the power — four 5s is {{5^4}}. {{2 * 3 * 5^9}} piles all the powers (3 + 2 + 4 = 9) onto one prime, and {{2^3 + 3^2 + 5^4}} adds where it should multiply.",
        difficulty: "warmup",
        guideRef: "prime-factorisation",
        hints: ["The power tells you how many times that prime is multiplied."],
        strategy: "Count systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q04",
        question: "Which of these is a common factor of 24 and 40?",
        options: ["8", "6", "5", "120"],
        answerIndex: 0,
        explanation:
          "24 = 8 × 3 and 40 = 8 × 5, so 8 divides both (in fact it is their HCF). 6 divides 24 but not 40, and 5 divides 40 but not 24. 120 is the LCM — a common *multiple*, not a factor.",
        difficulty: "warmup",
        guideRef: "hcf-lcm",
        hints: ["A common factor must divide exactly into both numbers."],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q05",
        question: "Which of these numbers has **exactly three** factors?",
        options: ["15", "3", "16", "49"],
        answerIndex: 3,
        explanation:
          "49 has the factors 1, 7 and 49 — exactly three. (The square of a prime always does.) 15 has four factors: 1, 3, 5, 15. 3 is prime, so it has exactly two. 16 is a square too, but it has five factors: 1, 2, 4, 8, 16.",
        difficulty: "warmup",
        guideRef: "counting-factors",
        hints: ["List the factors of each number in pairs."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q06",
        question: "Which of these numbers is divisible by 8?",
        options: ["3148", "3548", "3136", "2060"],
        answerIndex: 2,
        explanation:
          "For 8, test the **last three digits**, because 1000 is a multiple of 8. 136 = 8 × 17, so 3136 is divisible by 8 (3136 = 8 × 392). 3148 passes a last-*two*-digits test (48 is a multiple of 8), but that test only works for 4: 148 ÷ 8 = 18.5. 3548 ends in 8, which isn't enough. 2060 has digit sum 8, but digit sums only work for 3 and 9.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Which part of a number decides whether 8 divides it?",
          "1000 is a multiple of 8, so look at the last three digits.",
          "Halve the last three digits three times — do you stay whole?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q07",
        question: "How many **factor pairs** does 48 have? (2 × 24 and 24 × 2 count as the same pair.)",
        options: ["5", "10", "4", "6"],
        answerIndex: 0,
        explanation:
          "Work up from 1: 1 × 48, 2 × 24, 3 × 16, 4 × 12, 6 × 8. 5 and 7 don't divide 48, and after that the pairs repeat (8 × 6), so there are 5 pairs. 10 is the number of *factors*, not pairs. 4 forgets the pair 1 × 48. 6 usually means a pair was counted twice, such as 6 × 8 and 8 × 6.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Start at 1 × 48 and work upwards.",
          "When can you stop checking?",
          "Once the smaller number passes {{sqrt(48)}}, which is about 6.9, the pairs repeat.",
        ],
        strategy: "Work systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q08",
        question: "Kai writes {{96 = 2^4 * 6}}. What is the correct prime factorisation of 96?",
        options: ["{{2^4 * 3}}", "{{2^5 * 3}}", "{{2^4 * 6}}", "{{2^6 * 3}}"],
        answerIndex: 1,
        explanation:
          "6 is not prime: 6 = 2 × 3. That adds one more 2, so 96 = {{2^4 * 2 * 3 = 2^5 * 3}} (32 × 3 = 96). {{2^4 * 3}} = 48 drops the 2 hidden inside the 6. {{2^4 * 6}} equals 96 but is not a *prime* factorisation. {{2^6 * 3}} = 192 adds two extra 2s instead of one.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "Is every number in Kai's answer prime?",
          "Split 6 into primes.",
          "Combine all the 2s into a single power.",
        ],
        strategy: "Check by substituting",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q09",
        question: "The Venn diagram shows the prime factors of two numbers, A and B. What are A and B?",
        diagram: VENN_A_B,
        options: ["6 and 7", "10 and 420", "60 and 420", "60 and 70"],
        answerIndex: 3,
        explanation:
          "Each number is the product of *everything inside its own circle*, including the overlap. A = 2 × 3 × 2 × 5 = 60 and B = 2 × 5 × 7 = 70. \"6 and 7\" ignores the overlap. 10 and 420 are the HCF (the overlap only) and the LCM (the whole diagram) — useful, but not the numbers themselves. \"60 and 420\" gets A right but multiplies the whole diagram for B.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Which regions are inside circle A?",
          "The overlap belongs to *both* circles.",
          "Multiply all the primes inside each circle.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q10",
        question: "What is the HCF of {{2^3 * 3^2 * 5}} and {{2^2 * 3^3 * 7}}?",
        options: ["{{2^3 * 3^3}}", "{{2^2 * 3^2}}", "{{2^3 * 3^3 * 5 * 7}}", "{{2 * 3}}"],
        answerIndex: 1,
        explanation:
          "The HCF uses only the primes both numbers share, each with the **lower** power: {{2^2}} and {{3^2}}, so the HCF is {{2^2 * 3^2 = 36}}. 5 and 7 appear in only one number, so they are left out. {{2^3 * 3^3}} takes the higher powers (that's how you build an LCM). {{2^3 * 3^3 * 5 * 7}} *is* the LCM, and {{2 * 3}} uses each shared prime only once.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Which primes appear in both numbers?",
          "A common factor can't use more 2s than the number with fewer 2s.",
          "Take the lower power of each shared prime.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q11",
        question: "What is the HCF of 24, 36 and 60?",
        options: ["6", "360", "12", "2"],
        answerIndex: 2,
        explanation:
          "{{24 = 2^3 * 3}}, {{36 = 2^2 * 3^2}} and {{60 = 2^2 * 3 * 5}}. All three share {{2^2}} and one 3, so the HCF is {{2^2 * 3 = 12}}. 6 divides all three but isn't the highest. 360 is the LCM of the three numbers. 2 uses only the prime 2, once, and forgets the shared 3.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Write all three numbers as products of primes.",
          "Which primes are in all three, and how many of each?",
          "Take the lowest power of each prime that all three share.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q12",
        question:
          "The table shows the first few departures of two ferries from Tanah Merah ferry terminal.\n\n| Ferry | 1st | 2nd | 3rd | 4th |\n|---|---|---|---|---|\n| A | 07:00 | 07:25 | 07:50 | 08:15 |\n| B | 07:00 | 07:40 | 08:20 | 09:00 |\n\nThe pattern continues all day. When do the two ferries next leave at the same time after 07:00?",
        options: ["10:20", "07:05", "08:05", "23:40"],
        answerIndex: 0,
        explanation:
          "From the table, ferry A leaves every 25 minutes and ferry B every 40 minutes. They line up after LCM(25, 40): {{25 = 5^2}} and {{40 = 2^3 * 5}}, so the LCM is {{2^3 * 5^2 = 200}} minutes = 3 hours 20 minutes, giving 10:20. 07:05 uses the HCF (5 minutes). 08:05 adds 25 + 40. 23:40 uses 25 × 40 = 1000 minutes, a common multiple but not the first.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "First read off how often each ferry leaves.",
          "You need a time that is a multiple of both gaps — the LCM.",
          "Convert the LCM from minutes into hours and minutes.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q13",
        question:
          "Two gear wheels mesh together. Gear P has 12 teeth and gear Q has 20 teeth. A marked tooth on each gear is touching. How many complete turns does gear **P** make before the two marks touch again for the first time?",
        options: ["3", "60", "20", "5"],
        answerIndex: 3,
        explanation:
          "Each time one tooth passes, both gears move on by one tooth. The marks meet again after a number of teeth that is a multiple of 12 and of 20: LCM(12, 20) = 60 teeth. Gear P turns 60 ÷ 12 = 5 times (and gear Q turns 60 ÷ 20 = 3 times). 3 is gear Q's number of turns. 60 is the number of teeth that pass, not turns. 20 comes from 12 × 20 ÷ 12 — using the product instead of the LCM.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "After one full turn of P, how many teeth have passed the meeting point?",
          "Both marks are back when the number of teeth passed is a multiple of 12 *and* of 20.",
          "Find LCM(12, 20), then divide by 12.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q14",
        question:
          "Ethan has 45 roses and 75 lilies. He makes identical bouquets, using every flower. Which of these could **not** be the number of bouquets?",
        options: ["15", "25", "5", "3"],
        answerIndex: 1,
        explanation:
          "The number of bouquets must divide both 45 and 75 — it must be a common factor. The common factors are 1, 3, 5 and 15 (the factors of the HCF, 15). 25 divides 75 but not 45 (45 ÷ 25 = 1.8), so 25 bouquets is impossible. 15 is the largest possible number (3 roses and 5 lilies in each), and 5 and 3 work too.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "If there are b bouquets, b must divide 45 and b must divide 75.",
          "List the common factors of 45 and 75.",
          "Check each option against *both* numbers.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q15",
        question: "Use prime factors to find {{sqrt(784)}}.",
        options: ["28", "392", "14", "196"],
        answerIndex: 0,
        explanation:
          "Halving repeatedly: 784 → 392 → 196 → 98 → 49, so {{784 = 2^4 * 7^2}}. Halve each power: {{sqrt(784) = 2^2 * 7 = 28}}, and 28 × 28 = 784. 392 is half of 784. 14 = 2 × 7 takes each prime once instead of halving the powers. 196 is a quarter of 784 — it is {{14^2}}, a square, not the square root.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "Divide 784 by 2 repeatedly.",
          "You should reach {{784 = 2^4 * 7^2}}.",
          "Halve each power, then multiply out.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q16",
        question: "{{108 = 2^2 * 3^3}}. Which statement about {{sqrt(108)}} is true?",
        options: [
          "It equals 54, which is half of 108",
          "It equals 18, from halving the powers to get {{2 * 3^2}}",
          "It is not a whole number, because the power of 3 is odd; it lies between 10 and 11",
          "It equals 6, from taking each prime once: 2 × 3",
        ],
        answerIndex: 2,
        explanation:
          "108 would be a square only if every power were even, and {{3^3}} has an odd power, so {{sqrt(108)}} is not a whole number. Since 10 × 10 = 100 and 11 × 11 = 121, it lies between 10 and 11. 18 rounds the power {{3/2}} up to 2 — but 18 × 18 = 324, not 108. 54 halves the number, and 6 × 6 = 36.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "Is 108 a square number? Look at the powers.",
          "If it isn't a square, estimate using nearby squares.",
          "Which square numbers are either side of 108?",
        ],
        strategy: "Estimate first",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q17",
        question: "How many zeros are at the end of the number {{2^5 * 3 * 5^3}} when it is written out in full?",
        options: ["5", "8", "2", "3"],
        answerIndex: 3,
        explanation:
          "Each zero at the end needs a factor of 10 = 2 × 5. There are only three 5s, so you can make three 10s: {{2^5 * 3 * 5^3 = 2^2 * 3 * (2 * 5)^3 = 12 * 1000 = 12000}}. Three zeros. 5 counts the 2s, but each 2 needs a 5 partner to make a 10. 8 adds the powers 5 + 3, and 2 subtracts them.",
        difficulty: "challenge",
        guideRef: "prime-factorisation",
        hints: [
          "What must be a factor of a number for it to end in 0? In 00?",
          "Each zero needs a 10 = 2 × 5.",
          "How many complete (2, 5) pairs can you make?",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q18",
        question: "{{1350 = 2 * 3^3 * 5^2}}. What is the smallest whole number you can **divide** 1350 by to get a square number?",
        options: ["2", "6", "54", "3"],
        answerIndex: 1,
        explanation:
          "For a square, every power must be even. Here {{2^1}} and {{3^3}} are odd. Dividing by 2 × 3 = 6 removes one 2 and one 3, leaving {{3^2 * 5^2 = 225 = 15^2}}. Dividing by 2 alone leaves {{3^3}}, and dividing by 3 alone leaves {{2^1}}. Dividing by 54 = {{2 * 3^3}} also leaves a square (25), but 54 isn't the *smallest* divisor that works.",
        difficulty: "challenge",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "Which powers are odd?",
          "Dividing removes prime factors — remove as few as possible.",
          "Remove one 2 and one 3.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q19",
        question:
          "When 75 is divided by a whole number n, the remainder is 3. When 111 is divided by the same n, the remainder is also 3. What is the **largest** possible value of n?",
        options: ["3", "12", "36", "216"],
        answerIndex: 2,
        explanation:
          "If both leave remainder 3, then n divides 75 − 3 = 72 and 111 − 3 = 108 exactly. The largest such n is HCF(72, 108) = 36. Check: 75 = 2 × 36 + 3 and 111 = 3 × 36 + 3. 3 is HCF(75, 111) — that forgets to remove the remainders first. 12 divides 72 and 108 but isn't the largest, and 216 is LCM(72, 108).",
        difficulty: "challenge",
        guideRef: "hcf-lcm-problems",
        hints: [
          "What can you subtract from 75 and 111 so that n divides them exactly?",
          "n must divide 72 and 108.",
          "The largest number dividing both is their HCF.",
        ],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m3-q20",
        question:
          "Take any three consecutive whole numbers (starting from 1 or more) and multiply them, for example 4 × 5 × 6 = 120. What is the **largest** number that always divides the product?",
        options: ["6", "3", "24", "120"],
        answerIndex: 0,
        explanation:
          "In any three consecutive numbers at least one is even and exactly one is a multiple of 3, so the product is always divisible by 2 × 3 = 6. Nothing bigger always works, because 1 × 2 × 3 = 6 itself. 3 always divides the product too, but it isn't the largest. 24 divides 2 × 3 × 4 = 24 and 4 × 5 × 6 = 120, but not 1 × 2 × 3 = 6. 120 is just one example product.",
        difficulty: "challenge",
        guideRef: "factors-multiples-primes",
        hints: [
          "Try several cases: 1 × 2 × 3, 2 × 3 × 4, 3 × 4 × 5, …",
          "Among three consecutive numbers, what must you have? Think about even numbers and multiples of 3.",
          "Look at the smallest possible product — anything that always divides must divide that too.",
        ],
        strategy: "Consider extremes",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4
  // =========================================================================
  {
    id: "factors-multiples-m4",
    title: "MCQ Paper 4",
    questions: [
      {
        kind: "mcq",
        id: "factors-multiples-m4-q01",
        question: "Which of these numbers is **neither** prime nor composite?",
        options: ["2", "51", "1", "9"],
        answerIndex: 2,
        explanation:
          "A prime has exactly two factors and a composite number has more than two. 1 has only one factor, so it is neither. 2 is prime (factors 1 and 2), even though it is even. 51 looks prime, but 51 = 3 × 17, so it is composite, and 9 = 3 × 3 is composite too.",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["Count the factors of each number."],
        strategy: "Use the definition",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q02",
        question: "Which is 1000 written as a product of prime factors?",
        options: ["{{2^3 * 5^3}}", "{{10^3}}", "{{2 * 5^3}}", "{{2^3 + 5^3}}"],
        answerIndex: 0,
        explanation:
          "1000 = 10 × 10 × 10 and each 10 = 2 × 5, so 1000 = {{2^3 * 5^3}}. {{10^3}} has the right value, but 10 is not prime. {{2 * 5^3}} = 250, and {{2^3 + 5^3}} = 8 + 125 = 133 adds instead of multiplying.",
        difficulty: "warmup",
        guideRef: "prime-factorisation",
        hints: ["Start from 1000 = 10 × 10 × 10 and split each 10 into primes."],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q03",
        question: "What is the HCF of 8 and 24?",
        options: ["4", "24", "192", "8"],
        answerIndex: 3,
        explanation:
          "8 divides 24 exactly (24 = 3 × 8), and nothing bigger than 8 can divide 8, so the HCF is 8. When one number is a factor of the other, the smaller number is the HCF. 4 is a common factor, but not the highest. 24 is the LCM, and 192 = 8 × 24 is the product.",
        difficulty: "warmup",
        guideRef: "hcf-lcm",
        hints: ["Does 8 divide into 24?"],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q04",
        question:
          "Siti has 24 red beads and 36 blue beads. She makes identical bracelets, using every bead. What is the greatest number of bracelets she can make?",
        options: ["72", "12", "6", "60"],
        answerIndex: 1,
        explanation:
          "The number of bracelets must divide both 24 and 36, and be as large as possible: HCF(24, 36) = 12. Each bracelet then has 2 red and 3 blue beads. 6 also works, but it isn't the greatest. 72 is the LCM, and 60 = 24 + 36 is the total number of beads.",
        difficulty: "warmup",
        guideRef: "hcf-lcm-problems",
        hints: ["Each colour is shared equally between the bracelets, so the number of bracelets divides both 24 and 36."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q05",
        question:
          "In the prime factorisation of a whole number, **every** power is even — for example {{2^4 * 3^2}}. What kind of number must it be?",
        options: ["A square number", "A cube number", "An even number", "A prime number"],
        answerIndex: 0,
        explanation:
          "If every power is even, the primes split into two identical halves: {{2^4 * 3^2 = (2^2 * 3)^2 = 12^2}}. So it is a square number. It needn't be a cube ({{12^2 = 144}} isn't one), and it needn't be even: {{3^2 * 5^2 = 225}}. A prime has a single prime factor with power 1, which is odd.",
        difficulty: "warmup",
        guideRef: "squares-cubes-from-primes",
        hints: ["Try splitting {{2^4 * 3^2}} into two equal groups."],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q06",
        question: "Two numbers are **coprime** when their HCF is 1. Which pair is coprime?",
        options: ["13 and 26", "15 and 21", "34 and 51", "14 and 15"],
        answerIndex: 3,
        explanation:
          "14 = 2 × 7 and 15 = 3 × 5 share no prime factor, so their HCF is 1: they are coprime, even though neither is prime. 13 and 26 include a prime, but 26 = 2 × 13, so their HCF is 13. 15 and 21 are both odd, but they share 3. 34 and 51 hide a shared factor: 34 = 2 × 17 and 51 = 3 × 17, so their HCF is 17.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Coprime doesn't mean prime — check for shared factors.",
          "Write each number as a product of primes.",
          "Look for a prime that appears in both numbers of a pair.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q07",
        question: "Which of these does **not** divide exactly into 4140?",
        options: ["9", "6", "8", "4"],
        answerIndex: 2,
        explanation:
          "For 8, check the last three digits: 140 ÷ 8 = 17.5, so 8 does not divide 4140. The others do: the digit sum is 4 + 1 + 4 + 0 = 9, so 9 divides it (4140 = 9 × 460); it is even and divisible by 3, so 6 divides it; and its last two digits, 40, are a multiple of 4. Passing the test for 4 doesn't guarantee passing the test for 8.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Use a divisibility test for each option instead of dividing out fully.",
          "4 and 8 look at the last two and last three digits; 9 uses the digit sum; 6 needs both 2 and 3.",
          "Is 140 a multiple of 8?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q08",
        question: "{{288 = 2^a * 3^b}}, where a and b are whole numbers. What is a + b?",
        options: ["10", "7", "6", "5"],
        answerIndex: 1,
        explanation:
          "Halve until you can't: 288 → 144 → 72 → 36 → 18 → 9, which is five halvings, so a = 5. Then 9 = {{3^2}}, so b = 2. {{288 = 2^5 * 3^2}} (32 × 9 = 288), and a + b = 7. 10 multiplies a and b instead of adding them. 6 comes from {{2^4 * 3^2}} = 144, losing a 2. 5 is the value of a on its own.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "How many times can you halve 288 before you reach an odd number?",
          "That number of halvings is a.",
          "What is left over is a power of 3.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q09",
        question: "{{252 = 2^2 * 3^2 * 7}}. Which is {{252 * 6}} written as a product of prime factors?",
        options: ["{{2^3 * 3^3 * 7}}", "{{2^2 * 3^2 * 7 * 6}}", "{{2^3 * 3^2 * 7}}", "{{2^4 * 3^4 * 7}}"],
        answerIndex: 0,
        explanation:
          "6 = 2 × 3, so multiplying by 6 adds one more 2 and one more 3: {{2^3 * 3^3 * 7}} (= 8 × 27 × 7 = 1512 = 252 × 6). {{2^2 * 3^2 * 7 * 6}} has the right value, but 6 isn't prime. {{2^3 * 3^2 * 7}} adds only the 2. {{2^4 * 3^4 * 7}} doubles the powers instead of adding 1 to each.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "You don't need to work out 252 × 6 first.",
          "Write 6 as a product of primes.",
          "Multiplying by 6 adds 1 to the power of 2 and 1 to the power of 3.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q10",
        question: "What is the HCF of {{12x^2 y}} and {{18xy^3}}?",
        options: ["{{6x^2 y^3}}", "{{36x^2 y^3}}", "{{6xy}}", "{{3xy}}"],
        answerIndex: 2,
        explanation:
          "Treat each letter like a prime. Numbers: HCF(12, 18) = 6. Letter x: the lower power is {{x^1}}. Letter y: the lower power is {{y^1}}. So the HCF is {{6xy}}. {{6x^2 y^3}} takes the higher powers of the letters, and {{36x^2 y^3}} is the LCM. {{3xy}} is a common factor, but 3 isn't the highest common factor of 12 and 18.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Deal with the numbers and each letter separately.",
          "{{x^2 = x * x}} and {{x}} share just one x.",
          "Find the HCF of 12 and 18, then take the lower power of each letter.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q11",
        question: "The Venn diagram shows the prime factors of 90 and 168. What is the LCM of 90 and 168?",
        diagram: VENN_90_168,
        options: ["15120", "2520", "6", "210"],
        answerIndex: 1,
        explanation:
          "The LCM is the product of **every** number in the diagram, with the overlap counted once: 3 × 5 × 2 × 3 × 2 × 2 × 7 = 2520, which is {{2^3 * 3^2 * 5 * 7}}. 15120 = 90 × 168 counts the overlap twice. 6 is the HCF (the overlap only), and 210 = 2 × 3 × 5 × 7 uses each prime once and loses the repeats.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Which numbers are inside either circle?",
          "Multiply every number in the diagram exactly once.",
          "Check: does 90 divide your answer? Does 168?",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q12",
        question:
          "Arjun is paving a rectangular patio 4.2 m by 3 m with identical square slabs, with no cutting and no gaps. The slabs must be as large as possible, with sides a whole number of centimetres. How many slabs does he need?",
        diagram: PATIO,
        options: ["60", "140", "12", "35"],
        answerIndex: 3,
        explanation:
          "Work in centimetres: 420 cm by 300 cm. The slab side is HCF(420, 300). {{420 = 2^2 * 3 * 5 * 7}} and {{300 = 2^2 * 3 * 5^2}}, so the HCF is {{2^2 * 3 * 5 = 60}} cm. That gives 420 ÷ 60 = 7 slabs along and 300 ÷ 60 = 5 slabs across: 7 × 5 = 35 slabs. 60 is the slab size, not the number of slabs. 140 comes from 30 cm slabs (14 × 10), which are not the largest. 12 adds 7 + 5 instead of multiplying.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "Convert both lengths to centimetres first.",
          "The largest slab side is the HCF of 420 and 300.",
          "How many slabs fit along each side? The slabs make a grid.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q13",
        question:
          "Priya runs a lap of the track in 6 minutes and Marcus runs one in 8 minutes. They start together at the start line. Ethan says: \"HCF(6, 8) = 2, so they are next at the start line together after 2 minutes.\" Which is correct?",
        options: [
          "24 minutes — Ethan needed a common *multiple* of 6 and 8, not a common factor",
          "2 minutes — Ethan is right",
          "48 minutes — Ethan should have multiplied 6 × 8",
          "14 minutes — Ethan should have added 6 + 8",
        ],
        answerIndex: 0,
        explanation:
          "After 2 minutes neither runner has finished a single lap. They are both at the start line only at times that are multiples of 6 *and* of 8, so the answer is LCM(6, 8) = 24 minutes (Priya runs 4 laps, Marcus 3). 48 minutes is also a time they meet, but not the first. 14 minutes isn't a multiple of either lap time.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "Where is Priya after 2 minutes?",
          "Priya is at the start line at 6, 12, 18, … minutes. When is Marcus there?",
          "Find the first time in both lists.",
        ],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q14",
        question:
          "Jun says: \"If a number is divisible by 4 and by 6, then it must be divisible by 24, because 4 × 6 = 24.\" Which response is correct?",
        options: [
          "Jun is right, because 24 is a common multiple of 4 and 6",
          "Jun is right, because LCM(4, 6) = 24",
          "Jun is wrong: 12 is divisible by 4 and 6 but not by 24; the number must be divisible by LCM(4, 6) = 12",
          "Jun is wrong: the number must be divisible by 10, because 4 + 6 = 10",
        ],
        answerIndex: 2,
        explanation:
          "One counterexample is enough: 12 ÷ 4 = 3 and 12 ÷ 6 = 2, but 12 ÷ 24 is not whole. A number divisible by 4 and 6 is a common multiple of them, so it is a multiple of their LCM, which is 12, not 24 — the product 24 counts the shared 2 twice. Claiming LCM(4, 6) = 24 makes the same product mistake, and 4 + 6 = 10 has nothing to do with it (12 isn't a multiple of 10).",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Can you find a small number that is divisible by 4 and by 6?",
          "The common multiples of 4 and 6 are the multiples of their LCM.",
          "What is LCM(4, 6)?",
        ],
        strategy: "Find a counterexample",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q15",
        question: "Which of these numbers is **both** a square number and a cube number?",
        options: ["{{2^4 * 3^2}}", "{{2^6 * 3^6}}", "{{2^3 * 3^6}}", "{{2^5 * 3^5}}"],
        answerIndex: 1,
        explanation:
          "A square needs every power even, and a cube needs every power to be a multiple of 3. For both, every power must be a multiple of 6: {{2^6 * 3^6 = (2^3 * 3^3)^2 = (2^2 * 3^2)^3}}. {{2^4 * 3^2}} is a square only (4 isn't a multiple of 3). {{2^3 * 3^6}} is a cube only (3 is odd). {{2^5 * 3^5}} has equal powers, but 5 is neither even nor a multiple of 3.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "What must the powers be for a square? For a cube?",
          "Square: every power even. Cube: every power a multiple of 3.",
          "Which option has every power a multiple of both 2 and 3?",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q16",
        question: "What is the smallest whole number with exactly **six** factors?",
        options: ["12", "6", "32", "64"],
        answerIndex: 0,
        explanation:
          "Work upwards: 6, 8 and 10 each have four factors, and no number below 12 has more than four. 12 has six: 1, 2, 3, 4, 6, 12. In index form, {{12 = 2^2 * 3}} has (2 + 1)(1 + 1) = 6 factors. 6 is the number of factors wanted, not the answer (it has four). {{32 = 2^5}} has six factors but isn't the smallest. {{64 = 2^6}} has seven factors (1, 2, 4, 8, 16, 32, 64) — a prime to the power 6 has 6 + 1 factors, not 6.",
        difficulty: "core",
        guideRef: "counting-factors",
        hints: [
          "Count the factors of 6, 8, 10, 12, … in turn.",
          "Or use index form: add 1 to each power and multiply.",
          "Which small numbers make (a + 1)(b + 1) = 6?",
        ],
        strategy: "Try small cases",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q17",
        question:
          "Wei Ling sorts her stickers into equal piles. Whether she uses piles of 2, 3, 4, 5 or 6, there is always exactly 1 sticker left over. She has more than 1 sticker. What is the smallest number of stickers she could have?",
        options: ["60", "121", "721", "61"],
        answerIndex: 3,
        explanation:
          "Taking away the leftover sticker leaves a number divisible by 2, 3, 4, 5 and 6 — a common multiple. LCM(2, 3, 4, 5, 6) = {{2^2 * 3 * 5 = 60}}, so the answer is 60 + 1 = 61. 60 forgets the leftover sticker. 721 = 2 × 3 × 4 × 5 × 6 + 1 and 121 = 4 × 5 × 6 + 1 do leave remainder 1 every time, but they come from multiplying instead of finding the LCM, so they aren't the smallest.",
        difficulty: "challenge",
        guideRef: "hcf-lcm-problems",
        hints: [
          "What if she put one sticker aside first?",
          "Then the number divides exactly by 2, 3, 4, 5 and 6.",
          "Find LCM(2, 3, 4, 5, 6), then add the extra sticker back.",
        ],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q18",
        question: "{{1500 = 2^2 * 3 * 5^3}}. What is the smallest whole number k such that 1500 × k is a cube number?",
        options: ["6", "12", "18", "2"],
        answerIndex: 2,
        explanation:
          "A cube needs every power to be a multiple of 3. {{5^3}} is fine. {{2^2}} needs one more 2, and {{3^1}} needs two more 3s. So k = {{2 * 3^2 = 18}}, and 1500 × 18 = {{2^3 * 3^3 * 5^3 = 30^3 = 27000}}. 6 = 2 × 3 adds one of each prime, as if making a square, but leaves {{3^2}}. 12 = {{2^2 * 3}} copies the non-cube part, giving {{2^4 * 3^2}}. 2 fixes only the 2s.",
        difficulty: "challenge",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "What must be true of every power in a cube number?",
          "Each power must be a multiple of 3. How far is each power from the next multiple of 3?",
          "{{2^2}} needs one more 2, and {{3^1}} needs two more 3s.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q19",
        question: "Two numbers have HCF 12 and LCM 72. Neither number is 12 or 72. What is the sum of the two numbers?",
        options: ["84", "864", "48", "60"],
        answerIndex: 3,
        explanation:
          "Both numbers are multiples of 12, say 12m and 12n, where m and n share no common factor. HCF × LCM = product gives 12m × 12n = 12 × 72, so m × n = 6. Either m and n are 1 and 6 (giving 12 and 72, which aren't allowed) or 2 and 3 (giving 24 and 36). Check: HCF(24, 36) = 12 and LCM(24, 36) = 72. The sum is 60. 84 = 12 + 72 uses the pair that isn't allowed. 864 = 24 × 36 is the product, not the sum. 48 = 24 + 24, but two equal numbers would have HCF 24.",
        difficulty: "challenge",
        guideRef: "hcf-lcm",
        hints: [
          "Both numbers must be multiples of the HCF, 12.",
          "Their product must be HCF × LCM = 864.",
          "Try multiples of 12 that are factors of 72: 24, 36, …",
        ],
        strategy: "Introduce a variable",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m4-q20",
        question:
          "A corridor has 100 lockers, numbered 1 to 100, all closed. Student 1 opens every locker. Student 2 changes every 2nd locker (closing it if open, opening it if closed). Student 3 changes every 3rd locker, and so on, up to student 100. How many lockers are open at the end?",
        options: ["50", "10", "25", "0"],
        answerIndex: 1,
        explanation:
          "Locker n is changed once for every factor of n, and it ends open only if it is changed an odd number of times. Factors pair up, except when a × a = n, so only **square numbers** have an odd number of factors. The squares from 1 to 100 are 1, 4, 9, …, 100: that's 10 lockers. 50 imagines the odd-numbered lockers stay open. 25 counts the primes up to 100 — but each prime locker is changed exactly twice, so it ends closed.",
        difficulty: "challenge",
        guideRef: "counting-factors",
        hints: [
          "Which students change locker 12? How many is that?",
          "A locker ends open if it is changed an odd number of times.",
          "Which numbers have an odd number of factors?",
        ],
        strategy: "Try small cases",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5
  // =========================================================================
  {
    id: "factors-multiples-m5",
    title: "MCQ Paper 5",
    questions: [
      {
        kind: "mcq",
        id: "factors-multiples-m5-q01",
        question: "What is the largest multiple of 13 that is less than 100?",
        options: ["78", "93", "91", "98"],
        answerIndex: 2,
        explanation:
          "Count up in 13s: 13, 26, 39, 52, 65, 78, 91, 104. Since 13 × 7 = 91 and 13 × 8 = 104 is over 100, the largest multiple below 100 is 91. 78 = 13 × 6 stops one multiple too soon. 93 ends in 3, but 93 = 3 × 31 leaves remainder 2 when divided by 13. 98 = 14 × 7 is a multiple of 14, not 13.",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["Multiply 13 by 7 and by 8 to see which multiple sits just below 100."],
        strategy: "Work systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q02",
        question: "Write 150 as a product of prime factors in index form.",
        options: ["{{2 * 3 * 5^2}}", "{{2 * 5 * 15}}", "{{2^2 * 3 * 5}}", "{{6 * 5^2}}"],
        answerIndex: 0,
        explanation:
          "150 = 10 × 15 = (2 × 5) × (3 × 5) = {{2 * 3 * 5^2}} (check: 2 × 3 × 25 = 150). {{2 * 5 * 15}} and {{6 * 5^2}} both equal 150, but 15 and 6 are composite numbers — a prime factorisation must use primes only. {{2^2 * 3 * 5}} = 60 squares the 2 instead of the 5.",
        difficulty: "warmup",
        guideRef: "prime-factorisation",
        hints: ["Start by splitting 150 into 10 × 15, then split both numbers into primes."],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q03",
        question: "What is the lowest common multiple (LCM) of 16 and 24?",
        options: ["8", "96", "384", "48"],
        answerIndex: 3,
        explanation:
          "List multiples of the larger number, 24: 24, 48 — and 48 = 3 × 16, so the LCM is 48. (Using primes: {{16 = 2^4}} and {{24 = 2^3 * 3}}, giving {{2^4 * 3 = 48}}.) 8 is the HCF, not the LCM. 96 is a common multiple, but not the lowest, and 384 = 16 × 24 multiplies the numbers together, counting their shared factor 8 twice.",
        difficulty: "warmup",
        guideRef: "hcf-lcm",
        hints: ["List multiples of 24 and stop at the first one that 16 divides exactly."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q04",
        question:
          "Kenji has two wooden planks, one 40 cm long and the other 56 cm long. He saws both planks into equal lengths, as long as possible, with no wood left over. How long is each piece?",
        options: ["4 cm", "8 cm", "16 cm", "280 cm"],
        answerIndex: 1,
        explanation:
          "Each piece must divide evenly into both 40 cm and 56 cm, and be as long as possible: that is HCF(40, 56). {{40 = 2^3 * 5}} and {{56 = 2^3 * 7}}, so the HCF is {{2^3 = 8}} cm (giving 5 pieces and 7 pieces). 4 cm also divides both, but it isn't the longest. 16 cm is the difference 56 − 40, which divides neither 40 nor 56. 280 cm is the LCM — much longer than the planks themselves.",
        difficulty: "warmup",
        guideRef: "hcf-lcm-problems",
        hints: ["The piece length must divide into both 40 cm and 56 cm, so find their highest common factor."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q05",
        question: "Which of these numbers is **neither** a square number **nor** a cube number?",
        options: ["32", "16", "27", "64"],
        answerIndex: 0,
        explanation:
          "{{32 = 2^5}}: its prime power, 5, is neither even nor a multiple of 3, so 32 is neither a square nor a cube (it lies between {{5^2 = 25}} and {{6^2 = 36}}, and between {{3^3 = 27}} and {{4^3 = 64}}). Being a pure power of 2 can look tempting, but the power itself has to be even for a square or a multiple of 3 for a cube. {{16 = 4^2}} is a square, {{27 = 3^3}} is a cube, and {{64 = 8^2 = 4^3}} is both.",
        difficulty: "warmup",
        guideRef: "squares-cubes-from-primes",
        hints: ["Write each number as a power of a prime: a square needs an even power and a cube needs a power divisible by 3."],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q06",
        question: "The four-digit number 641□ is divisible by 4, where □ is a single digit. Which digit could go in the box?",
        options: ["0", "4", "2", "8"],
        answerIndex: 2,
        explanation:
          "Because 100 is a multiple of 4, only the **last two digits** decide divisibility by 4. Putting 2 in the box makes 12, which is a multiple of 4, so 6412 = 4 × 1603 works. Students often assume ending in 0, 4 or 8 guarantees divisibility by 4, but here those give 10, 14 and 18 — none of which is a multiple of 4.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Which digits of a number decide whether it is divisible by 4?",
          "Every hundred is divisible by 4, so look only at the last two digits: 1□.",
          "Test 10, 14, 12 and 18 — which one is in the 4 times table?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q07",
        question: "Three of these numbers are prime and one is composite. Which one is **composite**?",
        options: ["107", "143", "109", "113"],
        answerIndex: 1,
        explanation:
          "143 = 11 × 13, so 143 is composite. A common trap is stopping after testing 2, 3, 5 and 7 — for 143 you must also check 11, because {{11^2 = 121 <= 143}}. The other three (107, 109 and 113) are all smaller than 121, so once 2, 3, 5 and 7 fail to divide them, they are guaranteed to be prime.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "None of these numbers is divisible by 2, 3 or 5 — check the next prime divisors.",
          "Try dividing each number by 7, and remember to test 11 for any number of 121 or more.",
          "Does 11 divide 143?",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q08",
        question: "Given that {{504 = 2^3 * 3^2 * 7}}, what is 504 ÷ 12 written as a product of prime factors?",
        options: ["{{2^5 * 3^3 * 7}}", "{{2^2 * 3 * 7}}", "{{2 * 3^2 * 7}}", "{{2 * 3 * 7}}"],
        answerIndex: 3,
        explanation:
          "Write {{12 = 2^2 * 3}}. Dividing {{2^3 * 3^2 * 7}} by {{2^2 * 3}} removes two 2s and one 3, leaving {{2 * 3 * 7}} (= 42, and 42 × 12 = 504). {{2^5 * 3^3 * 7}} multiplies by 12 instead of dividing. {{2^2 * 3 * 7}} = 84 removes only one 2 (dividing by 6 instead of 12), and {{2 * 3^2 * 7}} = 126 removes the 4 but forgets to divide by 3.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "You don't need long division — write 12 as a product of primes first.",
          "{{12 = 2^2 * 3}}.",
          "Dividing by {{2^2 * 3}} subtracts 2 from the power of 2 and 1 from the power of 3.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q09",
        question:
          "Nadia uses the ladder method to find the prime factorisation of 396. She divides by 2, then by 2, then by 3, then by 3. What number is left on her ladder before the final division to reach 1?",
        options: ["11", "33", "9", "7"],
        answerIndex: 0,
        explanation:
          "Follow the ladder step by step: 396 ÷ 2 = 198, 198 ÷ 2 = 99, 99 ÷ 3 = 33 and 33 ÷ 3 = 11. Since 11 is prime, dividing by 11 reaches 1 (giving {{396 = 2^2 * 3^2 * 11}}). 33 stops after dividing by 3 only once. 9 swaps the divisor and quotient in 99 ÷ 9 = 11, and 7 does not divide 99.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "Dividing by 2 twice is the same as dividing by 4.",
          "396 ÷ 4 = 99.",
          "Now divide 99 by 3, and then divide by 3 one more time.",
        ],
        strategy: "Work systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q10",
        question: "What is the lowest common multiple (LCM) of {{2^2 * 3^4 * 5}} and {{2^3 * 3^2 * 7}}, written in index form?",
        options: ["{{2^2 * 3^2}}", "{{2^3 * 3^4}}", "{{2^3 * 3^4 * 5 * 7}}", "{{2^5 * 3^6 * 5 * 7}}"],
        answerIndex: 2,
        explanation:
          "The LCM takes **every** prime that appears in either number, each to its **higher** power: {{2^3}}, {{3^4}}, 5 and 7, giving {{2^3 * 3^4 * 5 * 7}}. {{2^2 * 3^2}} is the HCF (shared primes with lower powers). {{2^3 * 3^4}} uses only the shared primes and leaves out 5 and 7. {{2^5 * 3^6 * 5 * 7}} adds the powers — that gives the product of the two numbers, not their LCM.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "A common multiple must contain every prime from *both* numbers.",
          "For primes that appear in both numbers, take the *higher* power.",
          "Include 5 and 7 too, and be careful not to add the powers together.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q11",
        question: "What is the lowest common multiple (LCM) of 8, 12 and 18?",
        options: ["36", "2", "144", "72"],
        answerIndex: 3,
        explanation:
          "Write each number in prime factors: {{8 = 2^3}}, {{12 = 2^2 * 3}} and {{18 = 2 * 3^2}}. Take the highest power of every prime across all three: {{2^3 * 3^2 = 8 * 9 = 72}} (check: 72 ÷ 8 = 9, 72 ÷ 12 = 6, 72 ÷ 18 = 4). 36 is LCM(12, 18), but 8 does not divide 36. 2 is the HCF of the three numbers, and 144 is a common multiple (8 × 18) but not the lowest.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Write 8, 12 and 18 as products of prime factors.",
          "{{8 = 2^3}}, {{12 = 2^2 * 3}} and {{18 = 2 * 3^2}}.",
          "Take the highest power of 2 and the highest power of 3 appearing among the three numbers.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q12",
        question: "Which of these problems is solved by finding a **highest common factor**?",
        options: [
          "Two MRT trains leave a depot together at 6:00 am, one every 8 minutes and the other every 12 minutes. When do they next leave together?",
          "A baker packs 48 scones and 64 muffins into identical boxes, using every item, to make as many boxes as possible. How many boxes can she make?",
          "Juice cartons come in packs of 10 and snack bars in packs of 15. What is the smallest equal number of each you can buy?",
          "Two cyclists start together and take 35 seconds and 45 seconds per lap. After how many seconds do they next cross the start line together?",
        ],
        answerIndex: 1,
        explanation:
          "Splitting 48 scones and 64 muffins evenly into identical boxes means the number of boxes must divide both 48 and 64 — so the greatest number of boxes is HCF(48, 64) = 16. The MRT trains (LCM = 24 min), matching juice cartons and snack bars (LCM = 30) and the cyclists meeting at the start line (LCM = 315 s) all build up in multiples until two intervals line up, so those are LCM problems.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "Ask yourself: am I building up in steps (LCM), or breaking down into equal parts (HCF)?",
          "Repeating timetables, laps and matching pack sizes all need a common multiple.",
          "Look for the problem where two amounts are shared equally with nothing left over.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q13",
        question:
          "A rectangular vegetable plot measures 36 m by 48 m. Fence posts are placed equally spaced all around the edge, with a post at every corner. The gap between neighbouring posts is a whole number of metres and is as **large** as possible. How many posts are needed altogether?",
        diagram: `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A rectangular vegetable plot 48 metres long and 36 metres wide, with a post marked at each corner."><rect x="0" y="0" width="320" height="210" fill="#ffffff"/><rect x="64" y="24" width="200" height="150" fill="#bbf7d0" stroke="#334155" stroke-width="2"/><g fill="#1f2937"><circle cx="64" cy="24" r="4"/><circle cx="264" cy="24" r="4"/><circle cx="64" cy="174" r="4"/><circle cx="264" cy="174" r="4"/></g><g font-family="sans-serif" font-size="14" fill="#1f2937" text-anchor="middle"><text x="164" y="198">48 m</text><text x="34" y="104">36 m</text></g></svg>`,
        options: ["14", "12", "18", "7"],
        answerIndex: 0,
        explanation:
          "The gap must divide both 36 m and 48 m and be as large as possible: HCF(36, 48) = 12 m. The perimeter is 2 × (36 + 48) = 168 m, which splits into 168 ÷ 12 = 14 equal gaps. Around a closed rectangle, each gap starts at one post, so 14 posts are needed (4 corner posts + 3 interior posts on each 48 m side + 2 interior posts on each 36 m side). 12 is the gap in metres, not the number of posts. 18 counts every corner post twice (5 + 5 + 4 + 4), and 7 counts only two sides (3 + 4).",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "The gap between posts must divide both 36 m and 48 m evenly, so find HCF(36, 48) first.",
          "With 12 m gaps, how many gaps fit all the way round the perimeter?",
          "On a closed loop, the number of posts equals the number of gaps — be careful not to count the four corner posts twice.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q14",
        question:
          "Two delivery vans both visit a school canteen on Monday 4 May. Van A visits every 6 days and Van B visits every 8 days. On what **day of the week** do both vans next visit on the same day?",
        options: ["Monday", "Wednesday", "Thursday", "Sunday"],
        answerIndex: 2,
        explanation:
          "Both vans next visit together after LCM(6, 8) = 24 days. Since every 7 days brings you back to Monday, 24 = 3 × 7 + 3 means 3 weeks and 3 days after Monday, which is Thursday. Wednesday comes from using HCF(6, 8) = 2 days (or an off-by-one slip of 23 days). Monday comes from adding 6 + 8 = 14 days (2 exact weeks), and Sunday comes from multiplying 6 × 8 = 48 days (6 weeks and 6 days) instead of finding the LCM.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "First find how many days pass until both vans visit together again: that is LCM(6, 8).",
          "LCM(6, 8) = 24 days, and 21 days is 3 full weeks.",
          "Count forward the remaining 3 days from Monday.",
        ],
        strategy: "Work systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q15",
        question: "{{2160 = 2^4 * 3^3 * 5}}. What is the smallest positive whole number you can **divide** 2160 by so that the answer is a **cube** number?",
        options: ["100", "10", "80", "2"],
        answerIndex: 1,
        explanation:
          "In a cube number, every prime power must be a multiple of 3 (or 0 if that prime is removed). Dividing by 2 × 5 = 10 strips off one 2 and the lone 5, leaving {{2^3 * 3^3 = 216 = 6^3}}. 100 = {{2^2 * 5^2}} is the smallest number to *multiply* by to make a cube — a very common trap when reading carelessly. 80 = {{2^4 * 5}} removes all four 2s (leaving {{3^3 = 27}}), which works but is larger than necessary. Dividing by 2 alone leaves the lone 5 behind.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "Every prime power in a cube number must be a multiple of 3.",
          "Dividing *removes* prime factors — remove as few as possible so each leftover power is 0 or a multiple of 3.",
          "{{3^3}} is already a cube; remove one 2 from {{2^4}} and remove the single 5.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q16",
        question: "The number {{n = 2^a * 3^2}} has **exactly 15 factors**. What is the value of a?",
        options: ["5", "11", "13", "4"],
        answerIndex: 3,
        explanation:
          "By the factor-counting rule, {{2^a * 3^2}} has {{(a + 1)(2 + 1) = 3(a + 1)}} factors. Setting 3(a + 1) = 15 gives a + 1 = 5, so a = 4 (check: {{2^4 * 3^2 = 144}} has 15 factors). 5 forgets to subtract 1 after dividing 15 by 3 (solving 3a = 15). 11 comes from adding (a + 1) + (2 + 1) = 15 instead of multiplying, and 13 comes from solving a + 2 = 15.",
        difficulty: "core",
        guideRef: "counting-factors",
        hints: [
          "If {{n = p^a * q^b}}, the number of factors is {{(a + 1)(b + 1)}}.",
          "Here {{(a + 1)(2 + 1) = 15}}, so {{3(a + 1) = 15}}.",
          "Find a + 1 first, then subtract 1 to get a.",
        ],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q17",
        question:
          "The number {{N = 2^a * 3^2 * 5^b}} ends in **exactly two** zeros when written out in full, and is divisible by **8** but **not** by **16**. What is the value of N?",
        options: ["1800", "900", "3600", "9000"],
        answerIndex: 0,
        explanation:
          "Since {{8 = 2^3}} divides N but {{16 = 2^4}} does not, the power of 2 must be a = 3. Each trailing zero comes from one 10 = 2 × 5 pair; with three 2s available, ending in *exactly* two zeros forces b = 2. Thus {{N = 2^3 * 3^2 * 5^2 = 8 * 9 * 25 = 1800}} (check: 1800 ÷ 8 = 225, 1800 ÷ 16 = 112.5). 900 = {{2^2 * 3^2 * 5^2}} ends in two zeros but fails the divisibility-by-8 check. 3600 = {{2^4 * 3^2 * 5^2}} is divisible by 16, and 9000 = {{2^3 * 3^2 * 5^3}} ends in three zeros.",
        difficulty: "challenge",
        guideRef: "prime-factorisation",
        hints: [
          "What does 'divisible by 8 but not by 16' tell you about a?",
          "{{8 = 2^3}} and {{16 = 2^4}}, so a must equal 3.",
          "Each trailing zero needs one 2 paired with one 5. With three 2s, how many 5s give *exactly* two zeros?",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q18",
        question:
          "A teacher shares a box of whiteboard markers into equal packs. In packs of 6, there are 5 markers left over. In packs of 8, there are 7 left over. In packs of 10, there are 9 left over. What is the **smallest** possible number of markers in the box?",
        options: ["121", "239", "479", "119"],
        answerIndex: 3,
        explanation:
          "Notice that every remainder is **1 less** than the pack size (5 = 6 − 1, 7 = 8 − 1, 9 = 10 − 1). Adding 1 extra marker to the box would make it divide evenly by 6, 8 and 10. Since {{6 = 2 * 3}}, {{8 = 2^3}} and {{10 = 2 * 5}}, LCM(6, 8, 10) = {{2^3 * 3 * 5 = 120}}, so the smallest box holds 120 − 1 = 119 markers (check: 119 = 19 × 6 + 5 = 14 × 8 + 7 = 11 × 10 + 9). 121 adds 1 instead of subtracting 1 (mixing this up with a '1 left over' problem). 239 = 240 − 1 multiplies LCM(6, 8) = 24 by 10 instead of finding the true LCM, and 479 = 6 × 8 × 10 − 1 multiplies all three numbers.",
        difficulty: "challenge",
        guideRef: "hcf-lcm-problems",
        hints: [
          "Compare each remainder with its pack size: 5 from 6, 7 from 8, 9 from 10. What pattern do you spot?",
          "If she added 1 more marker to the box, how many would be left over in packs of 6, 8 or 10?",
          "Find LCM(6, 8, 10), then take that 1 extra marker back away.",
        ],
        strategy: "Work backwards",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q19",
        question: "{{432 = 2^4 * 3^3}}. What is the smallest positive whole number k such that 432k is **both** a square number and a cube number?",
        options: ["12", "108", "4", "3"],
        answerIndex: 1,
        explanation:
          "To be a square, every prime power must be even; to be a cube, every prime power must be a multiple of 3. To be **both**, every power must be a multiple of 6. {{2^4}} needs {{2^2}} more to reach {{2^6}}, and {{3^3}} needs {{3^3}} more to reach {{3^6}}. So {{k = 2^2 * 3^3 = 4 * 27 = 108}} (giving {{432 * 108 = 2^6 * 3^6 = 216^2 = 36^3}}). 3 alone makes a square ({{2^4 * 3^4}}) and 4 alone makes a cube ({{2^6 * 3^3}}). 12 = 3 × 4 is a tempting trap — multiplying the square fix by the cube fix gives {{2^6 * 3^4}}, whose power of 3 is 4, so it is no longer a cube.",
        difficulty: "challenge",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "For a square, every prime power is a multiple of 2. For a cube, every power is a multiple of 3.",
          "So for a number to be *both* a square and a cube, what must every prime power be a multiple of?",
          "Raise {{2^4}} to {{2^6}} and {{3^3}} to {{3^6}}.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m5-q20",
        question: "A whole number n is **odd** and has **exactly 6 factors**. How many factors does 2n have?",
        options: ["7", "8", "12", "It depends on which odd number n is"],
        answerIndex: 2,
        explanation:
          "Because n is odd, 2 is *not* already one of its prime factors. Multiplying by 2 introduces a brand-new prime factor {{2^1}}, which multiplies the number of factors by (1 + 1) = 2, giving 2 × 6 = 12 factors. You can also see why by pairing: every factor d of n is odd, and 2n has both d and 2d as distinct factors — for instance, 45 has 6 factors and 90 has 12. 7 assumes multiplying by 2 only adds the single factor 2, and 8 assumes it only adds 2 and 2n. Saying it depends on n misses that being odd guarantees no overlap with the existing factors.",
        difficulty: "challenge",
        guideRef: "counting-factors",
        hints: [
          "Test an odd number with 6 factors, such as 45 (= {{3^2 * 5}}), and count the factors of 90. Then try 243 (= {{3^5}}).",
          "Because n is odd, 2 does *not* appear in the prime factorisation of n.",
          "In the factor-counting rule, multiplying by a new prime {{2^1}} multiplies the total factor count by {{1 + 1}}.",
        ],
        strategy: "Try small cases",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6
  // =========================================================================
  {
    id: "factors-multiples-m6",
    title: "MCQ Paper 6",
    questions: [
      {
        kind: "mcq",
        id: "factors-multiples-m6-q01",
        question: "What is the sum of all the prime numbers less than 15?",
        options: ["39", "41", "42", "50"],
        answerIndex: 1,
        explanation:
          "The prime numbers below 15 are 2, 3, 5, 7, 11 and 13, and their sum is 2 + 3 + 5 + 7 + 11 + 13 = 41. 39 leaves out 2 — remember 2 is the only even prime. 42 includes 1, which is *not* prime because it has only one factor. 50 includes 9, which is odd but composite (9 = 3 × 3).",
        difficulty: "warmup",
        guideRef: "factors-multiples-primes",
        hints: ["List every prime below 15 carefully: remember 2 is prime, 1 is not, and 9 = 3 × 3 is composite."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q02",
        question:
          "Four students write different numbers as products of prime factors. Exactly one student has **not** finished factorising into primes. Which expression is unfinished?",
        options: ["{{2^3 * 3 * 13}}", "{{2^2 * 5 * 11}}", "{{2 * 3^2 * 17}}", "{{2^2 * 3 * 21}}"],
        answerIndex: 3,
        explanation:
          "In {{2^2 * 3 * 21}}, the number 21 is composite (21 = 3 × 7), so the factorisation is not finished — it should be {{2^2 * 3^2 * 7}} (= 252). In the other three expressions, every base (2, 3, 5, 11, 13 and 17) is genuinely prime. A common exam mistake is stopping while a composite odd number like 9, 15 or 21 is still inside the product.",
        difficulty: "warmup",
        guideRef: "prime-factorisation",
        hints: ["Check the largest number in each product — is it definitely a prime number?"],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q03",
        question: "What is the highest common factor (HCF) of 32 and 48?",
        options: ["16", "8", "32", "96"],
        answerIndex: 0,
        explanation:
          "{{32 = 2^5}} and {{48 = 2^4 * 3}}, so the highest common factor is {{2^4 = 16}} (32 = 2 × 16 and 48 = 3 × 16). 8 is a common factor, but not the *highest*. 32 only works as the HCF when the smaller number divides the larger, and 32 does not divide 48. 96 is the LCM — a multiple, not a factor.",
        difficulty: "warmup",
        guideRef: "hcf-lcm",
        hints: ["List the factors of 32 from largest to smallest and find the first one that divides 48."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q04",
        question:
          "Two metronomes click together at the start of a music rehearsal. One clicks every 6 beats and the other clicks every 9 beats. After how many beats do they next click together?",
        options: ["3", "15", "18", "54"],
        answerIndex: 2,
        explanation:
          "They click together again at the lowest common multiple of 6 and 9. Multiples of 9: 9, 18 — and 18 = 3 × 6, so the answer is 18 beats. 3 is the HCF (smaller than both intervals, so neither metronome has clicked again). 15 adds 6 + 9, and 54 = 6 × 9 is a common multiple, but not the first time they line up.",
        difficulty: "warmup",
        guideRef: "hcf-lcm-problems",
        hints: ["List multiples of 9 until you reach one that is also in the 6 times table."],
        strategy: "Make a list",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q05",
        question: "A solid cube has a volume of {{3375 = 3^3 * 5^3}} cm³. What is the length of one edge of the cube?",
        options: ["8 cm", "45 cm", "1125 cm", "15 cm"],
        answerIndex: 3,
        explanation:
          "The edge length is the cube root of the volume. Divide every prime power by 3: {{cbrt(3^3 * 5^3) = 3 * 5 = 15}} cm (check: 15 × 15 × 15 = 3375). 1125 cm divides 3375 by 3 instead of taking the cube root. 45 cm = {{3^2 * 5}} lowers the powers unevenly instead of dividing each by 3, and 8 cm adds 3 + 5 instead of multiplying.",
        difficulty: "warmup",
        guideRef: "squares-cubes-from-primes",
        hints: ["To find the cube root from prime factors, divide every power by 3."],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q06",
        question: "Which of these three-digit numbers is divisible by **both** 4 and 9?",
        options: ["576", "594", "552", "536"],
        answerIndex: 0,
        explanation:
          "Test both rules: for 9, the digit sum must be a multiple of 9; for 4, the last two digits must be a multiple of 4. For 576, 5 + 7 + 6 = 18 (multiple of 9) and 76 = 4 × 19 (multiple of 4), so 576 passes both (576 = 4 × 144 = 9 × 64). 594 has digit sum 18 and is even, but 94 ÷ 4 = 23.5 — being even does not guarantee divisibility by 4. 552 passes the test for 4 (52 = 4 × 13), but its digit sum is 12 — divisible by 3, not by 9. 536 is divisible by 4 (36 = 4 × 9), but its digit sum is 14.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Use the digit-sum test for 9 and the last-two-digits test for 4.",
          "First narrow down to the numbers whose digits add up to a multiple of 9 (such as 18).",
          "Between 576 and 594, check whether 76 or 94 is a multiple of 4.",
        ],
        strategy: "Eliminate options",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q07",
        question:
          "To test whether a whole number n is prime, Nadia checks primes p with {{p^2 <= n}}. For her chosen number n, the primes she needs to check are **2, 3, 5 and 7** (and no larger primes). Which of these could be n?",
        options: ["47", "121", "113", "139"],
        answerIndex: 2,
        explanation:
          "Needing to check 7 means {{7^2 = 49 <= n}}, and *not* needing to check the next prime, 11, means {{n < 11^2 = 121}}. Only 113 sits in the range 49 ≤ n < 121. For 47, {{7^2 = 49 > 47}}, so she would stop at 5 and would not need to check 7. 121 is a classic boundary trap: {{11^2 = 121 <= 121}}, so 11 *must* be checked (indeed 121 = 11 × 11 is not prime). For 139, 11 must also be checked since 121 ≤ 139.",
        difficulty: "core",
        guideRef: "factors-multiples-primes",
        hints: [
          "Because she needs to check 7, n must be at least {{7^2}}.",
          "Because she does *not* need to check the next prime, 11, n must be strictly less than {{11^2}}.",
          "Check which option satisfies 49 ≤ n < 121 — watch the boundary at 121.",
        ],
        strategy: "Consider extremes",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q08",
        question: "Which of these numbers is a **multiple** of {{2^2 * 3^3 * 5}}?",
        options: ["{{2^4 * 3^2 * 5^2}}", "{{2^3 * 3^3 * 5 * 7}}", "{{2 * 3^3 * 5}}", "{{2^2 * 3^4 * 7}}"],
        answerIndex: 1,
        explanation:
          "A multiple of {{2^2 * 3^3 * 5}} must contain at least two 2s, at least three 3s and at least one 5 (extra prime factors like 7 are fine). {{2^3 * 3^3 * 5 * 7}} meets every requirement: dividing by {{2^2 * 3^3 * 5}} gives 2 × 7 = 14 exactly. {{2^4 * 3^2 * 5^2}} (= 3600) is a tempting trap because it is much bigger than 540, yet it only has {{3^2}}, so {{3^3}} cannot divide it. {{2 * 3^3 * 5}} (= 270) is a *factor*, not a multiple, and {{2^2 * 3^4 * 7}} is missing the prime factor 5.",
        difficulty: "core",
        guideRef: "prime-factorisation",
        hints: [
          "Any multiple of {{2^2 * 3^3 * 5}} must include every one of its prime factors, with powers at least as large.",
          "Check each option's powers of 2, 3 and 5 against 2, 3 and 1.",
          "A bigger overall number still fails if even *one* prime power is too small or missing.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q09",
        question:
          "The Venn diagram shows the prime factors of 84 and 140, with one prime factor in the overlap hidden by `?`. What number is hidden by `?`?",
        diagram: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Venn diagram of prime factors of 84 and 140. Only in 84: 3. In the overlap: 2, 2 and a question mark. Only in 140: 5."><rect x="0" y="0" width="360" height="210" fill="#ffffff"/><circle cx="140" cy="115" r="82" fill="#c7d2fe" fill-opacity="0.6" stroke="#334155" stroke-width="2"/><circle cx="220" cy="115" r="82" fill="#fde68a" fill-opacity="0.6" stroke="#334155" stroke-width="2"/><g font-family="sans-serif" fill="#1f2937" text-anchor="middle"><text x="90" y="24" font-size="15" font-weight="bold">84</text><text x="270" y="24" font-size="15" font-weight="bold">140</text><text x="94" y="120" font-size="15">3</text><text x="180" y="88" font-size="15">2</text><text x="180" y="118" font-size="15">2</text><text x="180" y="150" font-size="16" font-weight="bold">?</text><text x="266" y="120" font-size="15">5</text></g></svg>`,
        options: ["14", "21", "28", "7"],
        answerIndex: 3,
        explanation:
          "Every number in a circle multiplies together to give the circle's value. Inside circle 84: 3 × 2 × 2 × ? = 12 × ? = 84, so ? = 7. Check inside circle 140: 2 × 2 × 7 × 5 = 140 ✓. 28 is the entire HCF (2 × 2 × 7), not just the single hidden prime. 14 forgets one of the 2s in the overlap (84 ÷ 6), and 21 forgets the 3 outside the overlap (84 ÷ 4).",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "All the numbers inside circle 84 (including the overlap) must multiply to give 84.",
          "Multiply the visible numbers inside circle 84: 3 × 2 × 2 = 12.",
          "Divide 84 by 12, then check that the same number makes circle 140 multiply to 140.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q10",
        question: "What is the lowest common multiple (LCM) of {{10a^3 b}} and {{15a b^2}}?",
        options: ["{{30a^3 b^2}}", "{{5ab}}", "{{30ab}}", "{{150a^4 b^3}}"],
        answerIndex: 0,
        explanation:
          "Handle the numbers and each letter like prime factors. LCM(10, 15) = 30. Take the **higher** power of each letter: {{a^3}} and {{b^2}}, giving {{30a^3 b^2}}. {{5ab}} is the HCF (lower powers). {{30ab}} finds the LCM of the numbers but wrongly takes the lower powers of the letters. {{150a^4 b^3}} multiplies the two expressions together, counting the shared factor {{5ab}} twice.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Treat the numbers, the a's and the b's separately, just like prime factors.",
          "For an LCM, take LCM(10, 15) and the *higher* power of each letter.",
          "LCM(10, 15) = 30 (not 150), and the higher powers are {{a^3}} and {{b^2}}.",
        ],
        strategy: "Make it simpler",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q11",
        question: "The HCF of 45 and 105 is 15. Using the link between HCF and LCM, what is the LCM of 45 and 105?",
        options: ["105", "315", "675", "4725"],
        answerIndex: 1,
        explanation:
          "For any two whole numbers, HCF × LCM = the product of the two numbers. So 15 × LCM = 45 × 105, giving LCM = (45 ÷ 15) × 105 = 3 × 105 = 315. (Check with primes: {{45 = 3^2 * 5}} and {{105 = 3 * 5 * 7}}, so LCM = {{3^2 * 5 * 7 = 315}}.) 4725 = 45 × 105 forgets to divide by the HCF. 675 = 45 × 15 multiplies one number by the HCF, and 105 assumes 45 divides 105.",
        difficulty: "core",
        guideRef: "hcf-lcm",
        hints: [
          "Recall the rule connecting two numbers to their HCF and LCM: {{HCF(a, b) * LCM(a, b) = a * b}}.",
          "Substitute the known values: 15 × LCM = 45 × 105.",
          "Divide 45 by 15 first (45 ÷ 15 = 3), then multiply by 105.",
        ],
        strategy: "Use the inverse",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q12",
        question:
          "Lucas lays identical rectangular tiles, each 20 cm long and 15 cm wide, all facing the same way with no gaps or overlaps, to make the **smallest possible square**. How many tiles does he need?",
        diagram: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A rectangular tile 20 centimetres long and 15 centimetres wide."><rect x="0" y="0" width="320" height="200" fill="#ffffff"/><rect x="70" y="25" width="180" height="135" fill="#fde68a" stroke="#334155" stroke-width="2"/><g font-family="sans-serif" font-size="14" fill="#1f2937" text-anchor="middle"><text x="160" y="184">20 cm</text><text x="36" y="97">15 cm</text></g></svg>`,
        options: ["5", "7", "12", "60"],
        answerIndex: 2,
        explanation:
          "Lucas is building up to a square, so its side length must be a multiple of 20 cm and of 15 cm: LCM(20, 15) = 60 cm. Along one side he fits 60 ÷ 20 = 3 tiles; along the other he fits 60 ÷ 15 = 4 tiles. In a grid, that takes 3 × 4 = 12 tiles (area check: 12 × 300 = 3600 = {{60^2}}). 60 is the side length in centimetres, not the number of tiles. 7 adds 3 + 4 instead of multiplying, and 5 = HCF(20, 15) uses the HCF when the problem needs the LCM.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "You are building a larger square out of tiles, so the square's side must be a multiple of both 20 cm and 15 cm.",
          "Find LCM(20, 15) to get the side length of the smallest square.",
          "Count how many tiles fit along the length and how many along the width, then multiply.",
        ],
        strategy: "Draw a diagram",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q13",
        question:
          "Two automated shuttle trains arrive together at a station at **11:15 am**. Train X arrives every 18 minutes and Train Y arrives every 24 minutes. When was the **last** time before 11:15 am that both trains arrived together?",
        options: ["11:09 am", "10:03 am", "10:33 am", "12:27 pm"],
        answerIndex: 1,
        explanation:
          "Both trains arrive together every LCM(18, 24) minutes. {{18 = 2 * 3^2}} and {{24 = 2^3 * 3}}, so LCM = {{2^3 * 3^2 = 72}} minutes = 1 hour 12 minutes. Because the question asks for the *last* time *before* 11:15 am, subtract 1 hour 12 minutes from 11:15 am to get 10:03 am. 12:27 pm adds 72 minutes instead of subtracting — answering the *next* meeting time instead of the previous one. 11:09 am subtracts HCF(18, 24) = 6 minutes, and 10:33 am subtracts 18 + 24 = 42 minutes.",
        difficulty: "core",
        guideRef: "hcf-lcm-problems",
        hints: [
          "First find how often both trains arrive together using LCM(18, 24).",
          "LCM(18, 24) = 72 minutes, which is 1 hour 12 minutes.",
          "Read carefully: you want the time *before* 11:15 am, so count backwards.",
        ],
        strategy: "Read the question carefully",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q14",
        question: "Given that {{n = 2^2 * 3 * 5^3}}, what is {{n^2}} written as a product of prime factors in index form?",
        options: ["{{2^4 * 3 * 5^9}}", "{{2^4 * 3^3 * 5^5}}", "{{2^4 * 3 * 5^6}}", "{{2^4 * 3^2 * 5^6}}"],
        answerIndex: 3,
        explanation:
          "Squaring a number multiplies it by itself, so **every** prime power doubles: {{(2^2 * 3^1 * 5^3)^2 = 2^4 * 3^2 * 5^6}}. {{2^4 * 3 * 5^9}} falls into the trap of *squaring* the exponents ({{3^2 = 9}}, {{1^2 = 1}}) instead of doubling them. {{2^4 * 3^3 * 5^5}} *adds* 2 to each power instead of multiplying by 2. {{2^4 * 3 * 5^6}} forgets that 3 on its own means {{3^1}}, which doubles to {{3^2}}.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "{{n^2 = n * n}}, so every prime factor is multiplied twice as many times.",
          "Remember that 3 on its own has a hidden power of 1: {{3 = 3^1}}.",
          "Multiply every power by 2 — don't square the powers or add 2 to them.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q15",
        question: "Given that {{729 = 3^6}}, what are {{sqrt(729)}} and {{cbrt(729)}}?",
        options: ["27 and 9", "81 and 9", "9 and 6", "27 and 243"],
        answerIndex: 0,
        explanation:
          "A square root halves the power, so {{sqrt(3^6) = 3^3 = 27}} (check: 27 × 27 = 729). A cube root divides the power by 3, so {{cbrt(3^6) = 3^2 = 9}} (check: 9 × 9 × 9 = 729). \"81 and 9\" subtracts 2 from the power 6 (giving {{3^4 = 81}}) instead of dividing the power by 2. \"9 and 6\" multiplies the base 3 by the halved/thirded powers (3 × 3 and 3 × 2) instead of evaluating powers of 3. \"27 and 243\" divides 729 by 3 for the cube root instead of dividing the power by 3.",
        difficulty: "core",
        guideRef: "squares-cubes-from-primes",
        hints: [
          "To find a square root, *halve* the power; to find a cube root, *divide the power by 3*.",
          "That gives {{3^3}} and {{3^2}}.",
          "Work out {{3^3 = 3 * 3 * 3}} and {{3^2 = 3 * 3}} carefully.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q16",
        question: "{{180 = 2^2 * 3^2 * 5}}. How many of the factors of 180 are **even**?",
        options: ["9", "6", "12", "18"],
        answerIndex: 2,
        explanation:
          "Any factor of 180 is {{2^a * 3^b * 5^c}}. To be **even**, it must include at least one 2, so a can be 1 or 2 (**2** choices, not 3). Meanwhile b can be 0, 1 or 2 (3 choices) and c can be 0 or 1 (2 choices), giving 2 × 3 × 2 = 12 even factors. (Alternatively, total factors = 3 × 3 × 2 = 18, odd factors = 3 × 2 = 6, so even factors = 18 − 6 = 12.) 9 is a very common trap: assuming *half* of the 18 factors are even and half are odd. 6 counts the *odd* factors instead, and 18 counts all factors.",
        difficulty: "core",
        guideRef: "counting-factors",
        hints: [
          "Every factor of 180 chooses a power of 2, a power of 3 and a power of 5.",
          "For a factor to be *even*, it cannot choose {{2^0}} — how many choices are left for the power of 2?",
          "Multiply the choices: 2 choices for 2 ({{2^1}} or {{2^2}}), 3 choices for 3, and 2 choices for 5.",
        ],
        strategy: "Count systematically",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q17",
        question: "Two **different** prime numbers multiply together to give an **even** number. Which statement about their **sum** must be true?",
        options: [
          "Their sum is always odd",
          "Their sum is always even",
          "Their sum is always a prime number",
          "Their sum is always a multiple of 3",
        ],
        answerIndex: 0,
        explanation:
          "An odd number times an odd number is always odd, so if the product is even, at least one of the two primes must be even. Since 2 is the **only** even prime, one of the primes must be 2. Because the two primes are *different*, the other prime must be greater than 2 and therefore odd. Adding 2 to any odd number always gives an **odd** sum (such as 2 + 3 = 5, 2 + 5 = 7, 2 + 7 = 9). Notice 2 + 7 = 9 disproves \"always prime\", 2 + 5 = 7 disproves \"always a multiple of 3\", and 2 + 3 = 5 disproves \"always even\".",
        difficulty: "challenge",
        guideRef: "factors-multiples-primes",
        hints: [
          "If two whole numbers multiply to give an even answer, what must be true of at least one of them?",
          "Which prime is even? And since the two primes are *different*, is the other prime even or odd?",
          "Test a few valid pairs like (2, 3), (2, 5) and (2, 7) to rule out the false statements.",
        ],
        strategy: "Find a counterexample",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q18",
        question: "The LCM of 12, 15 and a whole number n is **180**. What is the **smallest** possible value of n?",
        options: ["3", "18", "9", "180"],
        answerIndex: 2,
        explanation:
          "Write each number in prime factors: {{12 = 2^2 * 3}}, {{15 = 3 * 5}} and {{180 = 2^2 * 3^2 * 5}}. Together, 12 and 15 already supply {{2^2}} and 5, so LCM(12, 15) = 60 = {{2^2 * 3 * 5}}. To raise the highest power of 3 from {{3^1}} to {{3^2}}, n itself must be divisible by {{3^2 = 9}}, and indeed LCM(12, 15, 9) = 180. 3 is the classic trap (dividing 180 ÷ 60 = 3): because 12 and 15 already have a single factor of 3, LCM(12, 15, 3) stays 60, not 180. 18 = 2 × 9 works, but adds an extra 2 that isn't needed, and 180 is far bigger than necessary.",
        difficulty: "challenge",
        guideRef: "hcf-lcm",
        hints: [
          "Write 12, 15 and 180 as products of prime factors.",
          "{{12 = 2^2 * 3}}, {{15 = 3 * 5}} and {{180 = 2^2 * 3^2 * 5}}. What is still missing to reach 180?",
          "Check n = 3 carefully: what is LCM(12, 15, 3)? To push the highest power of 3 up to {{3^2}}, n must contain all of {{3^2}}.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q19",
        question:
          "A solid wooden block measures 24 cm by 36 cm by 60 cm. A carpenter saws the entire block into identical solid cubes, as **large** as possible, with no wood left over. How many cubes does she make?",
        options: ["12", "30", "10", "240"],
        answerIndex: 1,
        explanation:
          "The edge length of each cube must divide 24, 36 and 60 exactly and be as large as possible: HCF(24, 36, 60). Since {{24 = 2^3 * 3}}, {{36 = 2^2 * 3^2}} and {{60 = 2^2 * 3 * 5}}, the HCF is {{2^2 * 3 = 12}} cm. That fits 24 ÷ 12 = 2 cubes along the width, 36 ÷ 12 = 3 along the depth and 60 ÷ 12 = 5 along the length, giving 2 × 3 × 5 = 30 cubes (volume check: 30 × {{12^3}} = 51 840 = 24 × 36 × 60). 12 is the edge length in centimetres, not the number of cubes. 10 adds 2 + 3 + 5 instead of multiplying, and 240 uses 6 cm cubes (4 × 6 × 10) instead of the largest possible 12 cm cubes.",
        difficulty: "challenge",
        guideRef: "hcf-lcm-problems",
        hints: [
          "Each cube's edge length must divide 24 cm, 36 cm and 60 cm evenly, so start by finding HCF(24, 36, 60).",
          "With 12 cm cubes, how many fit along the 24 cm, 36 cm and 60 cm edges?",
          "The cubes form a 3D grid, so multiply the three counts together.",
        ],
        strategy: "Use prime factors",
      },
      {
        kind: "mcq",
        id: "factors-multiples-m6-q20",
        question: "The highest common factor (HCF) of two whole numbers A and B is **36**. How many **common factors** do A and B have?",
        options: ["4", "8", "It cannot be found without knowing A and B", "9"],
        answerIndex: 3,
        explanation:
          "Every common factor of A and B must divide their HCF, 36, and every factor of 36 divides both A and B. So the common factors of A and B are *always* the factors of 36: 1, 2, 3, 4, 6, 9, 12, 18 and 36. Using prime factors, {{36 = 2^2 * 3^2}} has (2 + 1)(2 + 1) = 9 factors. Saying it cannot be found without knowing A and B misses that the HCF captures all the prime factors A and B share. 4 multiplies 2 × 2 without adding 1 to each power, and 8 forgets to count 1 or 36.",
        difficulty: "challenge",
        guideRef: "counting-factors",
        hints: [
          "Try an example pair with HCF 36, such as 36 and 72, and list their common factors. Then try 108 and 180.",
          "Every common factor of A and B must divide their HCF, 36 — and every factor of 36 divides both A and B.",
          "Count all the factors of {{36 = 2^2 * 3^2}} using {{(a + 1)(b + 1)}}.",
        ],
        strategy: "Try small cases",
      },
    ],
  },
];
