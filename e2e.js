// Browser test for splitting, insurance and the saved bankroll.
// Needs Playwright: npm install playwright && npx playwright install chromium, then: node e2e.js
const { chromium, devices } = require('playwright');
const assert = require('assert');
const url = 'file://' + require('path').resolve(__dirname, 'index.html');

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext(devices['iPhone 13'])).newPage();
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

  assert.deepStrictEqual(errors, []);
  await browser.close();
  console.log('Browser test passed');
})().catch((e) => { console.error(e); process.exit(1); });
