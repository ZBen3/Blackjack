// Run with: node test.js
const assert = require('assert');
const { newDeck, handValue, isBlackjack, settle, insurancePayout, canSplit, basicStrategy } = require('./game.js');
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
const bs = (cards, up, opts = { canDouble: true, canSplit: true }) =>
  basicStrategy(h(...cards), { rank: up, suit: '♠' }, opts);
assert.strictEqual(bs(['8', '8'], 'A'), 'Split');
assert.strictEqual(bs(['K', 'Q'], '6'), 'Stand');               // never split tens
assert.strictEqual(bs(['5', '5'], '6'), 'Double');              // a pair of fives is a hard 10
assert.strictEqual(bs(['9', '9'], '7'), 'Stand');
assert.strictEqual(bs(['8', '8'], '10', { canDouble: true, canSplit: false }), 'Hit'); // can't afford the split: hard 16
assert.strictEqual(bs(['10', '6'], '6'), 'Stand');
assert.strictEqual(bs(['10', '6'], '7'), 'Hit');
assert.strictEqual(bs(['10', '2'], '3'), 'Hit');
assert.strictEqual(bs(['10', '2'], '4'), 'Stand');
assert.strictEqual(bs(['6', '5'], '10'), 'Double');
assert.strictEqual(bs(['6', '5'], 'A'), 'Hit');
assert.strictEqual(bs(['4', '3', '4'], '5', { canDouble: false }), 'Hit'); // three-card 11 can't double
assert.strictEqual(bs(['A', '7'], '4'), 'Double');
assert.strictEqual(bs(['A', '7'], '4', { canDouble: false }), 'Stand'); // soft 18 falls back to stand
assert.strictEqual(bs(['A', '7'], '9'), 'Hit');
assert.strictEqual(bs(['A', '7'], '7'), 'Stand');
assert.strictEqual(bs(['A', '2', '4'], '5', { canDouble: false }), 'Hit'); // three-card soft 17
assert.strictEqual(bs(['A', '6', '10'], '10', { canDouble: false }), 'Stand'); // A+6+10 is a hard 17
assert.strictEqual(bs(['A', 'A', '9'], '6', { canDouble: false }), 'Stand'); // soft 21
console.log('All tests passed');
