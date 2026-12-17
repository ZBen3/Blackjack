// Run with: node test.js
const assert = require('assert');
const { newDeck, handValue, isBlackjack, settle } = require('./game.js');
const h = (...ranks) => ranks.map((rank) => ({ rank, suit: '♠' }));

assert.strictEqual(newDeck(1).length, 52);
assert.strictEqual(handValue(h('A', 'K')), 21);
assert.strictEqual(handValue(h('A', 'A', '9')), 21);
assert.strictEqual(handValue(h('A', 'A', 'A', 'A')), 14);
assert.strictEqual(handValue(h('K', 'Q', '5')), 25);
assert(isBlackjack(h('A', 'J')));
assert(!isBlackjack(h('7', '7', '7')));

assert.strictEqual(settle(h('A', 'K'), h('10', '9'), 10), 25);     // blackjack pays 3:2
assert.strictEqual(settle(h('A', 'K'), h('A', 'Q'), 10), 10);      // both blackjack: push
assert.strictEqual(settle(h('7', '7', '7'), h('A', 'Q'), 10), 0);  // 21 loses to blackjack
assert.strictEqual(settle(h('K', 'Q', '5'), h('K', 'Q', '5'), 10), 0); // player bust loses first
assert.strictEqual(settle(h('K', '8'), h('K', 'Q', '5'), 10), 20); // dealer bust
assert.strictEqual(settle(h('K', '8'), h('K', '8'), 10), 10);      // push
assert.strictEqual(settle(h('K', '7'), h('K', '8'), 10), 0);
console.log('All tests passed');
