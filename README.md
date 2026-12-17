# Blackjack

Blackjack in the browser, dealt on a green-felt table. Play it at https://zben3.github.io/Blackjack/ on a computer or phone. There is nothing to install.

![A hand in progress: the dealer shows a 6, the player holds an ace and a 7, and the strategy hint suggests doubling down](assets/screenshot.jpg)

## How to play

Build a bet with the chips or type an amount, then press Deal (Enter works too). During a hand you can hit, stand, double down on your first two cards, or split a pair. When the dealer shows an ace, you are offered insurance before the hand goes on.

The Settings menu in the top corner has three things:

- A strategy hint, off until you turn it on, that shows the basic-strategy move for your hand.
- A switch for the card and chip sounds.
- Your stats: hands played, won, lost and pushed, and your best bankroll.

Your bankroll, settings and stats stay in your browser between visits.

## House rules

- You start with $1000. If you go broke, the next deal gives you a fresh $1000.
- Six decks, reshuffled when fewer than 52 cards are left.
- The dealer stands on all 17s.
- Blackjack pays 3 to 2 and beats a 21 made with three or more cards.
- You can double down on any first two cards, including after a split.
- You can split any two cards of the same value, up to four hands. Split aces get one card each, and a 21 on a split hand pays even money.
- Insurance costs half your bet and pays 2 to 1.

## Playing offline

Download the repository (Code, then Download ZIP), unzip it, and open `index.html` in a browser.

## Code

The game is plain HTML, CSS and JavaScript with no build step. `index.html` holds the table and its controls, and `game.js` holds the rules: scoring, payouts and the basic-strategy chart.

## Tests

`test.js` checks scoring, payouts and the strategy chart:

```bash
node test.js
```

`e2e.js` plays scripted hands in a real browser, covering splits, insurance, chips, the strategy hint, stats, two open tabs and page reloads. It needs [Playwright](https://playwright.dev):

```bash
npm install playwright && npx playwright install chromium
```

```bash
node e2e.js
```

GitHub runs both on every push.

## License

MIT, see [LICENSE](LICENSE). The Cormorant Garamond font in `fonts/` is under the SIL Open Font License, see [fonts/OFL.txt](fonts/OFL.txt).
