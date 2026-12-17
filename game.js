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
function settle(player, dealer, bet) {
  const p = handValue(player), d = handValue(dealer);
  if (p > 21) return 0;
  if (isBlackjack(player) && !isBlackjack(dealer)) return bet * 2.5;
  if (isBlackjack(dealer) && !isBlackjack(player)) return 0;
  if (d > 21 || p > d) return bet * 2;
  if (p === d) return bet;
  return 0;
}

if (typeof module !== 'undefined') module.exports = { newDeck, handValue, isBlackjack, settle };
