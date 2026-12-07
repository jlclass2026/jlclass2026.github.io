export const phrases = [
  'HENS RULE', 'EGG ALERT', 'NICE YOLK', 'THE HEN WINS', 'EGGS ON LEGS',
  'YOLK ATTACK', 'NO MORE EGGS', 'FORK THE EGG', 'CLUCK LOUD', 'PECK POWER'
];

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

export function createRound(level, phrase, useExample = false) {
  // A pair must identify exactly one chart row even when different sums share a total.
  const grouped = new Map();
  for (const clue of shuffle(pools[level])) grouped.set(pair(clue), clue);
  if (useExample) {
    const example = level === 'easy' ? clueFor(8, 6) : clueFor(47, 53);
    grouped.set(pair(example), example);
  }
  const byTotal = new Map();
  for (const clue of grouped.values()) {
    if (!byTotal.has(clue.total)) byTotal.set(clue.total, []);
    byTotal.get(clue.total).push(clue);
  }
  const exampleKey = level === 'easy' ? '2-14' : '3-100';
  const decoys = new Map();
  const available = [];
  for (const [total, group] of byTotal) {
    if (group.length < 2) continue;
    const reserve = group.find(clue => !useExample || pair(clue) !== exampleKey);
    decoys.set(total, reserve);
    available.push(...group.filter(clue => clue !== reserve));
  }
  const order = shuffle(available);
  if (useExample) {
    const index = order.findIndex(clue => pair(clue) === exampleKey);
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

export function nextPhrase(deck, previous) {
  if (!deck.length) {
    deck.push(...shuffle(phrases));
    const last = deck.length - 1;
    if (deck[last] === previous) [deck[0], deck[last]] = [deck[last], deck[0]];
  }
  return deck.pop();
}
