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

if (typeof module !== 'undefined') module.exports = { newDeck, handValue, isBlackjack, settle, insurancePayout, canSplit };
