# Blackjack

A browser blackjack game in plain HTML, CSS and JavaScript. It has no dependencies and no build step.

## Play

Open `index.html` in a browser. To host it online, turn on GitHub Pages for this repository (Settings → Pages → deploy from the `main` branch).

## Rules

- You start with $1000.
- Six decks, reshuffled when fewer than 52 cards remain.
- The dealer draws to 17 and stands on all 17s.
- Blackjack pays 3:2. A natural blackjack beats a three-card 21.
- You can double down on your first two cards.

## Tests

```bash
node test.js
```
