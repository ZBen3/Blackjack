// Pure game rules, shared by the page and the tests.
const SUITS = ['♠', '♥', '♦', '♣'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function newDeck(decks = 6) {
  const cards = [];
  for (let d = 0; d < decks; d++)
    for (const suit of SUITS) for (const rank of RANKS) cards.push({ rank, suit });
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

function handValue(hand) {
  let total = 0, aces = 0;
  for (const { rank } of hand) {
    if (rank === 'A') { total += 11; aces++; }
    else total += ['J', 'Q', 'K'].includes(rank) ? 10 : Number(rank);
  }
  while (total > 21 && aces) { total -= 10; aces--; }
  return total;
}

const isBlackjack = (hand) => hand.length === 2 && handValue(hand) === 21;

// Returns the amount the player gets back (0 = lost the bet).
// A 21 made from a split hand is not a blackjack.
function settle(player, dealer, bet, split = false) {
  const p = handValue(player), d = handValue(dealer), bj = !split && isBlackjack(player);
  if (p > 21) return 0;
  if (bj && !isBlackjack(dealer)) return bet * 2.5;
  if (isBlackjack(dealer) && !bj) return 0;
  if (d > 21 || p > d) return bet * 2;
  if (p === d) return bet;
  return 0;
}

// Insurance pays 2:1, so a winning side bet returns three times its stake.
const insurancePayout = (dealer, amount) => (isBlackjack(dealer) ? amount * 3 : 0);

const canSplit = (hand) => hand.length === 2 && handValue([hand[0]]) === handValue([hand[1]]);

// Basic strategy for these rules: six decks, dealer stands on soft 17, double after split, no surrender.
// Returns 'Hit', 'Stand', 'Double' or 'Split'.
function basicStrategy(hand, upCard, { canDouble = false, canSplit: splitOk = false } = {}) {
  const up = handValue([upCard]); // 2-11, ace counts 11
  const total = handValue(hand);
  const soft = hand.some((c) => c.rank === 'A') && hand.reduce((t, c) => t + (c.rank === 'A' ? 1 : Math.min(handValue([c]), 10)), 0) + 10 === total;
  const among = (lo, hi) => up >= lo && up <= hi;
  const double = (fallback) => (canDouble ? 'Double' : fallback);

  if (splitOk && canSplit(hand)) {
    const pair = handValue([hand[0]]);
    if (pair === 11 || pair === 8) return 'Split';
    if (pair === 9 && (among(2, 6) || among(8, 9))) return 'Split';
    if ((pair === 7 || pair === 3 || pair === 2) && among(2, 7)) return 'Split';
    if (pair === 6 && among(2, 6)) return 'Split';
    if (pair === 4 && among(5, 6)) return 'Split';
  }
  if (soft) {
    if (total >= 19) return 'Stand';
    if (total === 18) return among(3, 6) ? double('Stand') : among(2, 8) ? 'Stand' : 'Hit';
    if (total === 17) return among(3, 6) ? double('Hit') : 'Hit';
    if (total >= 15) return among(4, 6) ? double('Hit') : 'Hit';
    return among(5, 6) ? double('Hit') : 'Hit';
  }
  if (total >= 17) return 'Stand';
  if (total >= 13) return among(2, 6) ? 'Stand' : 'Hit';
  if (total === 12) return among(4, 6) ? 'Stand' : 'Hit';
  if (total === 11) return up === 11 ? 'Hit' : double('Hit');
  if (total === 10) return among(2, 9) ? double('Hit') : 'Hit';
  if (total === 9) return among(3, 6) ? double('Hit') : 'Hit';
  return 'Hit';
}

if (typeof module !== 'undefined') module.exports = { newDeck, handValue, isBlackjack, settle, insurancePayout, canSplit, basicStrategy };
