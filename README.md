# Blackjack

A browser blackjack game in plain HTML, CSS and JavaScript. It has no dependencies and no build step.

## Play

Open `index.html` in a browser. To host it online, turn on GitHub Pages for this repository (Settings → Pages → deploy from the `main` branch).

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

The browser test plays split, insurance, multi-tab and reload scenarios. GitHub runs both tests on every push. To run the browser test yourself, install [Playwright](https://playwright.dev):

```bash
npm install playwright && npx playwright install chromium
```

```bash
node e2e.js
```

## License

MIT. See [LICENSE](LICENSE).

The Cormorant Garamond font in `fonts/` is under the SIL Open Font License. See [fonts/OFL.txt](fonts/OFL.txt).
