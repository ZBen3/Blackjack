// Run with: node test.js
const assert = require('assert');
const { newDeck, handValue, isBlackjack, settle, insurancePayout, canSplit } = require('./game.js');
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
assert.strictEqual(settle(h('A', 'K'), h('10', '9'), 10, true), 20); // split 21 pays even money
assert.strictEqual(settle(h('A', 'K'), h('A', 'Q'), 10, true), 0);  // split 21 loses to blackjack
assert.strictEqual(insurancePayout(h('A', 'K'), 5), 15);
assert.strictEqual(insurancePayout(h('A', '9'), 5), 0);
assert(canSplit(h('8', '8')) && canSplit(h('K', '10')) && canSplit(h('A', 'A')));
assert(!canSplit(h('8', '9')) && !canSplit(h('8', '8', '8')));
console.log('All tests passed');
