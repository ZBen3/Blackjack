// Browser test for splitting, insurance and the saved bankroll.
// Needs Playwright: npm install playwright && npx playwright install chromium, then: node e2e.js
const { chromium, devices } = require('playwright');
const assert = require('assert');
const url = 'file://' + require('path').resolve(__dirname, 'index.html');

(async () => {
  const browser = await chromium.launch();
  // Reduced motion keeps results instant; the animated path is checked at the end.
  const page = await (await browser.newContext({ ...devices['iPhone 13'], reducedMotion: 'reduce' })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  // Put cards on top of the deck, listed in the order they are drawn.
  const stack = (ranks) => page.evaluate((r) => {
    deck = newDeck();
    deck.push(...r.reverse().map((rank) => ({ rank, suit: '♠' })));
  }, ranks);
  const bank = async () => Number((await page.textContent('#bank')).slice(1));

  // Split 8s against dealer 17. Hand 2 takes the 3 (11), then hand 1 takes the 2 (10). Both lose.
  await stack(['8', '8', '10', '7', '3', '2']);
  await page.click('#deal');
  await page.click('#split');
  assert.strictEqual(await page.locator('.seat').count(), 2);
  assert.strictEqual(await page.textContent('#message'), 'Hand 1: You have 10. Dealer shows 10. Hit or stand?');
  assert(await page.locator('#hit').isVisible() && (await page.locator('#hit').boundingBox()).y < page.viewportSize().height,
    'Hit button must stay on screen on a phone');
  await page.click('#stand');
  assert.strictEqual(await page.textContent('#message'), 'Hand 2: You have 11. Dealer shows 10. Hit or stand?');
  await page.click('#stand');
  assert.strictEqual(await bank(), 900);

  // Dealer shows an ace and has blackjack. Insurance (25) returns 75, so the 50 bet is covered.
  await stack(['10', '9', 'A', 'K']);
  await page.click('#deal');
  await page.click('#insure');
  assert.match(await page.textContent('#message'), /Insurance pays \$50/);
  assert.strictEqual(await bank(), 900);

  // Declined insurance, no dealer blackjack: play goes on. Dealer stands on soft 17, player 19 wins.
  await stack(['10', '9', 'A', '6']);
  await page.click('#deal');
  await page.click('#no-insure');
  await page.click('#stand');
  assert.strictEqual(await bank(), 950);

  // Blackjack on an odd bet pays half dollars, shown with cents.
  await page.fill('#bet', '25');
  await stack(['A', 'K', '10', '7']);
  await page.click('#deal');
  assert.match(await page.textContent('#message'), /Blackjack! You win \$37\.50\./);
  assert.strictEqual(await page.textContent('#bank'), '$987.50');
  await page.fill('#bet', '50');

  // A second tab sees this tab's losses instead of overwriting them.
  const other = await page.context().newPage();
  await other.goto(url);
  await stack(['10', '6', '10', '9']);
  await page.click('#deal'); await page.click('#stand'); // lose 50
  await other.waitForFunction(() => document.getElementById('bank').textContent === '$937.50');
  await other.close();
  assert.strictEqual(await bank(), 937.5);

  // The bankroll survives a reload.
  await page.reload();
  assert.strictEqual(await bank(), 937.5);

  // Chips add to the bet, Clear empties it.
  await page.click('#clear');
  await page.click('.chip[data-value="25"]');
  await page.click('.chip[data-value="25"]');
  assert.strictEqual(await page.inputValue('#bet'), '50');

  // The strategy hint is off until switched on in Settings, and the choice is remembered.
  await stack(['10', '6', '10', '9']);
  await page.click('#deal');
  assert(await page.isHidden('#hint'));
  await page.click('.settings summary');
  await page.check('#opt-hint');
  assert.strictEqual(await page.textContent('#hint'), 'Basic strategy: hit.');
  await page.click('#stand');
  assert(await page.isHidden('#hint'), 'no hint between hands');
  await page.reload();
  assert(await page.isChecked('#opt-hint'));

  // Stats count every settled hand: 2 split losses, 1 insured loss, 1 win, 1 blackjack, 1 loss, 1 loss.
  assert.strictEqual(await page.textContent('#st-played'), '7');
  assert.strictEqual(await page.textContent('#st-won'), '2');
  assert.strictEqual(await page.textContent('#st-lost'), '5');
  assert.strictEqual(await page.textContent('#st-best'), '$1000');

  // With motion on: Enter in the bet field deals, a blackjack result waits for the cards to land,
  // and the dealer's face-down card flips when it is revealed.
  const anim = await browser.newPage();
  anim.on('pageerror', (e) => errors.push(e.message));
  await anim.goto(url);
  assert.match(await anim.getAttribute('link[rel=icon]', 'href'), /^data:image\/svg\+xml/);
  await anim.evaluate(() => { deck = newDeck(); deck.push(...['A', 'K', '10', '7'].reverse().map((rank) => ({ rank, suit: '♠' }))); });
  await anim.focus('#bet');
  await anim.keyboard.press('Enter');
  assert.strictEqual(await anim.textContent('#message'), '', 'result must wait for the cards');
  await anim.waitForFunction(() => document.getElementById('message').textContent.includes('Blackjack!'));
  await anim.evaluate(() => { deck = newDeck(); deck.push(...['10', '9', '10', '8'].reverse().map((rank) => ({ rank, suit: '♠' }))); });
  await anim.click('#deal');
  await anim.click('#stand');
  assert.strictEqual(await anim.locator('#dealer .card.flip').count(), 1, 'hole card flips once');

  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log('Browser test passed');
})().catch((e) => { console.error(e); process.exit(1); });
