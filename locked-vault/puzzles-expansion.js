// Each new phrase has its own opening sum; the remaining clues are shuffled.
const easyPhrases = [
  'HEN ON HOLIDAY', 'CHICKEN IN SOCKS', 'THE YOLK JOKE', 'TOAST FOR TWIGGY',
  'FLOCK AND ROLL', 'A VERY FOWL DAY', 'BEAKS IN BOOTS', 'EGG IN DISGUISE',
  'NOISY LITTLE NEST', 'THE TOAST IS SAFE', 'FEATHERS AT DAWN', 'HOP TO THE COOP',
  'DONT WAKE THE HEN', 'CHICKS LOVE CHIPS', 'PASS THE TOAST', 'THE SECRET SANDWICH',
  'FORK IN A DRESS', 'HENS IN HATS', 'SNEAKY LITTLE CHICK', 'GRIM LOST A SOCK'
];
const mediumPhrases = [
  'THE HEN KNOWS', 'OPERATION TOAST', 'GRIMSTER TEA PARTY', 'THE MIDNIGHT OMELET',
  'TWIGGY WORE A WIG', 'THE COOP IS TOP SECRET', 'DONT TRUST THE DUCK', 'A VERY BIG EGG',
  'BREAKFAST FOR BOSSES', 'THE HEN STOLE MY HAT', 'FIVE FEATHERS FLEW', 'THE VAULT HAS LEGS',
  'NIGHT OF THE NUGGET', 'FIRST RULE OF COOP', 'THE DUCK WANTS A RAISE', 'LORD LAVA LIKES TOAST',
  'THE FORK DID IT', 'NOBODY TOOK THE JAM', 'CLAW AND ORDER', 'CASE OF THE MISSING EGG'
];
const levels = { easy: easyPhrases, medium: mediumPhrases };
export const phrases = [...easyPhrases, ...mediumPhrases];
const starters = {
  easy: [
    [19,2], [18,3], [17,4], [16,5], [15,6], [14,7], [13,8], [12,9],
    [19,3], [18,4], [17,5], [16,6], [15,7], [14,8], [13,9],
    [19,4], [18,5], [17,6], [16,7], [15,8]
  ],
  medium: [
    [27,37], [36,28], [45,19], [48,16],
    [28,45], [37,36], [46,27], [55,18],
    [29,53], [38,44], [47,35], [56,26],
    [38,53], [47,44], [56,35], [59,32],
    [48,48], [57,39], [39,57], [26,70]
  ]
};
export function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export const normal = value => value.toUpperCase().replace(/[^A-Z]/g, '');
export const pair = clue => clue.moved + '-' + clue.total;
const clueFor = (a, b) => ({ a, b, moved: 10 - a % 10, total: a + b });

const pools = { easy: [], medium: [] };
for (let a = 2; a < 10; a++) {
  for (let b = 2; b < 10; b++) {
    if (a + b > 10 && a + b < 18) pools.easy.push(clueFor(a, b));
  }
}
for (let a = 11; a <= 59; a++) {
  if (a % 10 === 0) continue;
  for (let tens = 1; tens <= 5; tens++) {
    pools.medium.push(clueFor(a, tens * 10 + (10 - a % 10)));
  }
}

for (const [level, sums] of Object.entries(starters)) {
  pools[level].push(...sums.map(([a, b]) => clueFor(a, b)));
}

export function createRound(level, phrase) {
  const slot = levels[level].indexOf(phrase);
  const opening = slot === -1 ? null : clueFor(...starters[level][slot]);
  // A pair must identify exactly one chart row even when different sums share a total.
  const grouped = new Map();
  for (const clue of shuffle(pools[level])) grouped.set(pair(clue), clue);
  if (opening) grouped.set(pair(opening), opening);
  const byTotal = new Map();
  for (const clue of grouped.values()) {
    if (!byTotal.has(clue.total)) byTotal.set(clue.total, []);
    byTotal.get(clue.total).push(clue);
  }
  const openingKey = opening && pair(opening);
  const decoys = new Map();
  const available = [];
  for (const [total, group] of byTotal) {
    if (group.length < 2) continue;
    const reserve = group.find(clue => pair(clue) !== openingKey);
    decoys.set(total, reserve);
    available.push(...group.filter(clue => clue !== reserve));
  }
  const order = shuffle(available);
  if (opening) {
    const index = order.findIndex(clue => pair(clue) === openingKey);
    order.unshift(order.splice(index, 1)[0]);
  }
  const rows = Array.from(normal(phrase), (letter, i) => ({ ...order[i], letter }));
  const keys = [...rows];
  for (const [total, decoy] of decoys) {
    const used = rows.filter(row => row.total === total);
    if (!used.length || new Set(used.map(row => row.letter)).size > 1) continue;
    const letter = shuffle(Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').filter(c => c !== used[0].letter))[0];
    keys.push({ ...decoy, letter });
  }
  keys.sort((a, b) => a.total - b.total || a.moved - b.moved);
  return { phrase, rows, keys, index: 0, transferred: 0, solved: 0, opened: false };
}

export function nextPhrase(deck, previous, level) {
  if (!deck.length) {
    deck.push(...shuffle(levels[level]));
    const last = deck.length - 1;
    if (deck[last] === previous) [deck[0], deck[last]] = [deck[last], deck[0]];
  }
  return deck.pop();
}
