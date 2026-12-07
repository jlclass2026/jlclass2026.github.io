import { createRound, nextPhrase, normal, pair } from './puzzles.js';
import { celebrate, stopCelebration } from './celebration.js';

const $ = id => document.getElementById(id);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const narrow = window.matchMedia('(max-width:750px)');
const rounds = new Map();
const decks = { easy: [], medium: [] };
let level = 'easy';
let drag = null;

const round = () => rounds.get(level);
const clue = () => round().rows[round().index];
const isSolved = () => round().solved > round().index;
const isComplete = () => round().solved === round().rows.length;
const announce = message => { $('announcement').textContent = message; };
const scrollToView = element => element.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth' });

function newRound() {
  const previous = round()?.phrase;
  const phrase = nextPhrase(decks[level], previous);
  rounds.set(level, createRound(level, phrase, !previous));
}

function createToken(colour, movable, last) {
  const token = document.createElement(movable ? 'button' : 'span');
  token.className = 'token ' + colour;
  if (movable) {
    token.type = 'button';
    token.tabIndex = last ? 0 : -1;
    token.setAttribute('aria-label', 'Move one blue counter to the left');
  } else {
    token.setAttribute('aria-hidden', 'true');
  }
  return token;
}

function drawFrames(side, count) {
  const q = clue();
  const isLeft = side === 'left';
  const container = $(side + '-frames');
  const fragment = document.createDocumentFragment();
  const canMove = !isLeft && !isSolved() && round().transferred < q.moved;
  for (let start = 0; start < count; start += 10) {
    const frame = document.createElement('div');
    frame.className = 'frame';
    const occupied = Math.min(10, count - start);
    const red = isLeft ? Math.max(0, Math.min(occupied, q.a - start)) : 0;
    frame.setAttribute('role', 'group');
    frame.setAttribute('aria-label', 'Ten frame ' + (start / 10 + 1) + ', ' + red + ' red and ' + (occupied - red) + ' blue');
    for (let i = 0; i < 10; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      if (i < occupied) cell.append(createToken(i < red ? 'red' : 'blue', canMove, start + i === count - 1));
      frame.append(cell);
    }
    fragment.append(frame);
  }
  container.replaceChildren(fragment);
}

function drawBoard() {
  const r = round();
  const q = clue();
  const left = q.a + r.transferred;
  const right = q.b - r.transferred;
  const ready = r.transferred === q.moved;
  $('equation').textContent = q.a + ' + ' + q.b;
  $('clue-number').textContent = 'Clue ' + (r.index + 1) + ' / ' + r.rows.length;
  $('banks').classList.toggle('medium', level === 'medium');
  $('left-count').textContent = left;
  $('right-count').textContent = right;
  drawFrames('left', left);
  drawFrames('right', right);
  $('direction').textContent = ready
    ? 'Read the two sides together: ' + left + ' + ' + right + '.'
    : 'Tap or drag blue counters to fill the last ten frame on the left.';
  $('move-status').textContent = ready ? 'The left side has ' + left + ' in full tens.' : 'Make ' + (q.a + q.moved) + ' on the left.';
  $('undo').disabled = !r.transferred || isSolved();
  $('answers').hidden = !ready || isSolved();
  $('solved').hidden = !isSolved();
  if (isSolved()) {
    $('stamp').textContent = q.letter;
    $('solved-title').textContent = 'Letter ' + q.letter + ' unlocked';
    $('solved-detail').textContent = q.moved + ' moved · ' + q.total + ' total';
    $('next-clue').textContent = isComplete() ? (r.opened ? 'See celebration' : 'Use phrase') : 'Next clue';
  }
}

function drawPhrase(justFound = false) {
  const r = round();
  let i = 0;
  const words = r.phrase.split(' ').map(text => {
    const word = document.createElement('span');
    word.className = 'word';
    for (const character of text) {
      const tile = document.createElement('span');
      tile.className = 'slot';
      if (i < r.solved) {
        tile.textContent = character;
        tile.classList.add('revealed');
        if (justFound && i === r.solved - 1) tile.classList.add('fresh');
      } else if (i === r.solved) tile.classList.add('current');
      word.append(tile);
      i++;
    }
    return word;
  });
  const description = Array.from(r.phrase).map((c, i) => {
    if (c === ' ') return ', next word, ';
    const charsBefore = normal(r.phrase.slice(0, i)).length;
    return charsBefore < r.solved ? c + ' ' : 'blank ';
  }).join('');
  $('phrase-slots').setAttribute('role', 'img');
  $('phrase-slots').setAttribute('aria-label', 'Secret phrase: ' + description.trim());
  $('phrase-slots').replaceChildren(...words);
  $('found-count').textContent = r.solved + ' / ' + r.rows.length + ' letters';
  $('progress-fill').style.width = r.solved * 100 / r.rows.length + '%';
  $('open-form').hidden = !isComplete() || r.opened;
}

function drawKey() {
  const r = round();
  const rows = r.keys.map(entry => {
    const row = document.createElement('tr');
    row.dataset.pair = pair(entry);
    for (const num of [entry.moved, entry.total]) {
      const cell = row.insertCell();
      cell.textContent = num;
    }
    const tile = document.createElement('span');
    tile.className = 'letter';
    tile.textContent = entry.letter;
    row.insertCell().append(tile);
    return row;
  });
  $('key-rows').replaceChildren(...rows);
  $('chart-scroll').scrollTop = 0;
}

function showMatch(scroll = false) {
  const q = clue();
  const rows = $('key-rows');
  const oldMatch = rows.querySelector('.match');
  if (oldMatch) oldMatch.classList.remove('match');
  $('decoder-result').hidden = !isSolved();
  if (!isSolved()) return;
  const match = rows.querySelector('[data-pair="' + pair(q) + '"]');
  match.classList.add('match');
  $('decoder-note').textContent = 'Moved ' + q.moved + ' · Total ' + q.total + ' · Letter ' + q.letter;
  $('chart-next').textContent = $('next-clue').textContent;
  const box = $('chart-scroll');
  const tableRect = box.getBoundingClientRect();
  const rowRect = match.getBoundingClientRect();
  const heading = box.querySelector('thead').getBoundingClientRect().height;
  if (rowRect.top < tableRect.top + heading || rowRect.bottom > tableRect.bottom) {
    box.scrollTop += rowRect.top - tableRect.top - (box.clientHeight - rowRect.height) / 2;
  }
  if (scroll && narrow.matches) scrollToView($('decoder'));
}

function clearAnswers() {
  $('answers').reset();
  $('answer-error').textContent = '';
  for (const id of ['moved','total']) $(id).removeAttribute('aria-invalid');
}

function cancelDrag() {
  if (!drag) return;
  drag.ghost?.remove();
  drag.token.classList.remove('lifted');
  $('drop-zone').classList.remove('is-target');
  drag = null;
}

function renderRound() {
  cancelDrag();
  document.querySelectorAll('.flying').forEach(el => el.remove());
  clearAnswers();
  $('open-form').reset();
  $('phrase-error').textContent = '';
  $('password').removeAttribute('aria-invalid');
  for (const tab of document.querySelectorAll('[data-level]')) {
    tab.setAttribute('aria-pressed', String(tab.dataset.level === level));
  }
  drawBoard();
  drawPhrase();
  drawKey();
  showMatch();
}

function floatingToken(rect) {
  const ghost = document.createElement('span');
  ghost.className = 'flying';
  ghost.setAttribute('aria-hidden', 'true');
  Object.assign(ghost.style, {left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px'});
  document.body.append(ghost);
  return ghost;
}

function animateMove(origin) {
  if (!origin || reduced.matches || !Element.prototype.animate) return;
  const arrivals = $('left-frames').querySelectorAll('.token.blue');
  const target = arrivals[arrivals.length - 1];
  const end = target.getBoundingClientRect();
  const flying = floatingToken(origin);
  target.classList.add('arriving');
  const motion = flying.animate([
    { transform: 'translate(0,0)' },
    { transform: 'translate(' + (end.left - origin.left) + 'px,' + (end.top - origin.top) + 'px)' }
  ], {duration: 245, easing: 'cubic-bezier(.22,.83,.32,1)',fill:'forwards'});
  motion.onfinish = motion.oncancel = () => {
    flying.remove();
    target.classList.remove('arriving');
  };
}

function transfer(origin, keyboard = false) {
  if ($('game').hidden || isSolved() || round().transferred >= clue().moved) return;
  round().transferred++;
  drawBoard();
  animateMove(origin);
  const ready = round().transferred === clue().moved;
  announce($('left-count').textContent + ' on the left. ' + $('right-count').textContent + ' on the right.' + (ready ? ' Enter how many you moved and the total.' : ''));
  if (keyboard) {
    if (ready) $('moved').focus();
    else $('right-frames').querySelector('[tabindex="0"]').focus({preventScroll:true});
  } else if (ready) scrollToView($('answers'));
}

function inside(rect, x, y) {
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

const source = $('right-frames');
source.addEventListener('pointerdown', event => {
  const token = event.target.closest('button.token');
  if (!token || !event.isPrimary || event.button !== 0 || drag) return;
  const rect = token.getBoundingClientRect();
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, rect, token, ghost: null };
  token.setPointerCapture(event.pointerId);
});
source.addEventListener('pointermove', event => {
  if (!drag || event.pointerId !== drag.id) return;
  const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
  if (!drag.ghost && Math.hypot(dx, dy) < 5) return;
  if (!drag.ghost) {
    drag.ghost = floatingToken(drag.rect);
    drag.token.classList.add('lifted');
  }
  drag.ghost.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.05)';
  $('drop-zone').classList.toggle('is-target', inside($('drop-zone').getBoundingClientRect(), event.clientX, event.clientY));
});
source.addEventListener('pointerup', event => {
  if (!drag || event.pointerId !== drag.id) return;
  const isDrop = inside($('drop-zone').getBoundingClientRect(), event.clientX, event.clientY);
  const isTap = !drag.ghost && inside(drag.rect, event.clientX, event.clientY);
  const origin = drag.ghost?.getBoundingClientRect() || drag.rect;
  cancelDrag();
  if (isDrop || isTap) transfer(origin);
});
for (const type of ['pointercancel', 'lostpointercapture']) {
  source.addEventListener(type, event => { if (drag?.id === event.pointerId) cancelDrag(); });
}
source.addEventListener('click', event => {
  const token = event.target.closest('button.token');
  if (token && (event.detail === 0 || !('PointerEvent' in window))) transfer(token.getBoundingClientRect(), event.detail === 0);
});

$('undo').addEventListener('click', () => {
  if (isSolved() || !round().transferred) return;
  round().transferred--;
  clearAnswers();
  drawBoard();
  announce('Move undone. ' + $('left-count').textContent + ' on the left and ' + $('right-count').textContent + ' on the right.');
});

$('answers').addEventListener('submit', event => {
  event.preventDefault();
  if (isSolved() || round().transferred !== clue().moved) return;
  const q = clue();
  const correct = (id, number) => /^\d+$/.test($(id).value.trim()) && Number($(id).value.trim()) === number;
  const movedOK = correct('moved', q.moved);
  const totalOK = correct('total', q.total);
  $('moved').setAttribute('aria-invalid', String(!movedOK));
  $('total').setAttribute('aria-invalid', String(!totalOK));
  if (!movedOK || !totalOK) {
    $('answer-error').textContent = !movedOK
      ? 'Count only the blue counters that moved to the left.'
      : 'Add the counters on the left to the counters still on the right.';
    const input = $(movedOK ? 'total' : 'moved');
    input.focus(); input.select();
    return;
  }
  round().solved++;
  drawBoard();
  drawPhrase(true);
  showMatch(true);
  announce(q.moved + ' moved and ' + q.total + ' total. The highlighted row gives ' + q.letter + '.');
  (narrow.matches ? $('chart-next') : $('next-clue')).focus({preventScroll:true});
});

function advance() {
  if (!isSolved()) return;
  if (round().opened) { openCelebration(); return; }
  if (isComplete()) {
    scrollToView($('phrase-panel')); $('password').focus({preventScroll:true}); return;
  }
  round().index++;
  round().transferred = 0;
  clearAnswers();
  drawBoard(); drawPhrase(); showMatch();
  $('equation').focus({preventScroll:true});
  scrollToView($('equation'));
}
$('next-clue').addEventListener('click', advance);
$('chart-next').addEventListener('click', advance);

function openCelebration() {
  $('victory-phrase').textContent = round().phrase;
  $('victory').showModal();
  $('play-again').focus({preventScroll:true});
  if (!reduced.matches) celebrate($('confetti'));
}

$('open-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!isComplete()) return;
  if (normal($('password').value) !== normal(round().phrase)) {
    $('phrase-error').textContent = 'Read the gold letter tiles from left to right and try again.';
    $('password').setAttribute('aria-invalid','true'); $('password').focus(); return;
  }
  round().opened = true;
  drawBoard(); drawPhrase(); showMatch();
  openCelebration();
});
$('victory').addEventListener('close', stopCelebration);
$('review').addEventListener('click', () => { $('victory').close(); scrollToView($('phrase-panel')); $('next-clue').focus({preventScroll:true}); });
$('play-again').addEventListener('click', () => {
  $('victory').close(); newRound(); renderRound(); scrollToView($('equation')); $('equation').focus({preventScroll:true});
});
$('new-code').addEventListener('click', () => { newRound(); renderRound(); announce('New secret phrase. Clue one.'); });
document.querySelector('.levels').addEventListener('click', event => {
  const selected = event.target.closest('[data-level]')?.dataset.level;
  if (!selected || selected === level) return;
  level = selected;
  if (!round()) newRound();
  renderRound();
  announce(level + ' difficulty. ' + $('equation').textContent);
});

$('gate-form').addEventListener('submit', event => {
  event.preventDefault();
  if ($('pin').value !== '2526') {
    $('pin-error').textContent = 'That PIN didn’t open the vault. Try again.'; $('pin').select(); return;
  }
  $('pin').value = ''; $('pin-error').textContent = '';
  $('gate').hidden = true; $('game').hidden = false; $('relock').hidden = false;
  newRound(); renderRound(); $('equation').focus({preventScroll:true}); window.scrollTo(0,0);
});
$('relock').addEventListener('click', () => {
  cancelDrag(); stopCelebration(); rounds.clear(); level = 'easy';
  $('game').hidden = true; $('gate').hidden = false; $('relock').hidden = true;
  $('pin').focus({preventScroll:true}); window.scrollTo(0,0);
});
