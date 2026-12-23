// The finished "Totally Raotional" videos can't be edited line by line, so the few lines that
// aren't quite right are put right here and shown under the video and its Shorts.
const VIDEO_NOTES: Record<string, string[]> = {
  "angles-polygons": [
    "In an exam, write the proper names: alternate angles are equal, corresponding angles are equal, co-interior angles add to 180°. Don't write Z, F or C angles.",
    "Tearing the corners off one triangle is a check, not a proof.",
  ],
  "averages-spread": ["Nobody in the story earns the mean, not even the boss. The boss earns four times as much as the mean."],
  circles: [
    "3.14159 has five decimal places (and six digits).",
    "Pi is an exact number. Only its decimals are rounded, which is why 10π cm is an exact answer.",
  ],
  "constructions-bearings": ["The car park is on a bearing of 060° and Dad sets off on 240°, the opposite direction, so he hasn't walked past it."],
  "decimals-rounding": [
    "Multiplying both numbers in a division by 10 makes both of them 10 times as big, so the answer stays the same. Standing on a chair adds the same height to both people, which is a different idea.",
  ],
  equations: ["Solve an inequality like an equation, with one exception: if you multiply or divide by a negative number, flip the sign. So −2x < 10 gives x > −5."],
  expressions: ["A letter always stands for a number. In 3c + 2t, c is the price of one chai and t is the price of one tea. They aren't short for “cups of chai” and “cups of tea”."],
  "factors-multiples": ["You can't make 13 identical bags because 13 isn't a factor of 24 or 36. Being prime isn't the reason."],
  fractions: [
    "Write “3/5 of it is 120, so 1/5 of it is 40, so all of it is 200”. Don't write 3/5 = 120.",
    "Dividing a positive number by a number between 0 and 1 makes the answer bigger.",
  ],
  "linear-graphs": [
    "At the end of the journey graph the line comes down to 0, because they go back home. It doesn't go up.",
    "Every straight line except a vertical one can be written as y = mx + c. A vertical line is x = a number, such as x = 3.",
    "A steep line means each extra gigabyte costs more. It doesn't always mean that plan is dearer.",
  ],
  percentages: [
    "When one percentage change follows another, multiply the multipliers. Percentages of the same amount do add: 10% of it plus 5% of it is 15% of it.",
    "Price tags in Singapore shops already include GST. You add 9% only to a price that says “before GST”.",
  ],
  "rates-units": [
    "The roti stop costs about 8.6 km/h, not 7.5 km/h. Without it the trip takes 3.5 hours, and 240 ÷ 3.5 ≈ 68.6 km/h. With it the average is 60 km/h.",
    "1 cm² = 100 mm², so an area can change by 100. It is m² to cm² that changes by 10,000.",
    "Averaging two speeds works only when both parts take the same time and there are no stops.",
  ],
  "ratio-proportion": ["6 g of rice is about 250 grains, not 40."],
  "sequences-graphs": ["2¹⁰ = 1024 is the number of new aunties in the tenth hour. The total told by then is bigger."],
  "standard-form": ["Multiplying a positive number by a number between 0 and 1 makes it smaller."],
};

export function videoNotesFor(topicId: string): string[] {
  return VIDEO_NOTES[topicId] ?? [];
}
