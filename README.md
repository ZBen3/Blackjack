# Blackjack

A browser blackjack game in plain HTML, CSS and JavaScript. It has no dependencies and no build step.

## Play

Once GitHub Pages is on, the game is at `https://<your-username>.github.io/blackjack/`. Nothing to install: it works in any modern browser on a computer or phone.

To play offline, download the repository (Code → Download ZIP), unzip it, and open `index.html`.

To turn on GitHub Pages: in the repository, go to Settings → Pages, and under "Build and deployment" deploy from the `main` branch, `/ (root)` folder. The site is live a minute or two later.

## How to play

Click the chips to build your bet, or type an amount, then press Deal (or Enter). The buttons change with the hand: Hit, Stand, Double and Split while you play, and Insurance when the dealer shows an ace.

Under **Settings** you can:

- turn on the **strategy hint**, which shows the best move by basic strategy for your hand
- turn **sound** on or off
- see your stats: hands played, won, lost, pushed, and your best bankroll

Your bankroll, settings and stats are saved in your browser.

## Rules

- You start with $1000.
- Six decks, reshuffled when fewer than 52 cards remain.
- The dealer draws to 17 and stands on all 17s.
- Blackjack pays 3:2. A natural blackjack beats a three-card 21.
- You can double down on your first two cards, including after a split.
- Split any two cards of the same value, up to four hands. Split aces get one card each, and a 21 after a split is not a blackjack.
- When the dealer shows an ace you can buy insurance for half your bet. It pays 2:1 if the dealer has blackjack.
- Your bankroll is saved in your browser. If you run out, the next deal resets it to $1000.

## Tests

```bash
node test.js
```

The browser test plays split, insurance, chips, strategy hint, stats, multi-tab and reload scenarios. GitHub runs both tests on every push. To run the browser test yourself, install [Playwright](https://playwright.dev):

```bash
npm install playwright && npx playwright install chromium
```

```bash
node e2e.js
```

## License

MIT. See [LICENSE](LICENSE).

The Cormorant Garamond font in `fonts/` is under the SIL Open Font License. See [fonts/OFL.txt](fonts/OFL.txt).
