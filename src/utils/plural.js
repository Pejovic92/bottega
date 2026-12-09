// The Serbian form of a word after a number: 1, 21, 31… take `one` (1 projekat), 2–4, 22–24…
// take `few` (3 projekta), the rest `many` (5 projekata, 11 projekata, 12 projekata).
const plural = (count, one, few, many) => {
  const ten = count % 10;
  const hundred = count % 100;
  if (ten === 1 && hundred !== 11) return one;
  if (ten >= 2 && ten <= 4 && (hundred < 12 || hundred > 14)) return few;
  return many;
};

export default plural;
