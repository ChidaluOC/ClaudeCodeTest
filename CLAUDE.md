# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the Project

Open `tictactoe.html` directly in a browser — no build step, server, or package manager required.

## Architecture

This is a single-page, vanilla HTML/CSS/JS Tic-Tac-Toe game with no dependencies or framework:

- **`tictactoe.html`** — markup: 3×3 grid of `.cell` divs (indexed via `data-i`), scoreboard, status line, restart button
- **`tictactoe.js`** — all game logic; runs at page load, no modules
- **`tictactoe.css`** — dark-themed styling; visual state driven by CSS classes (`x`, `o`, `taken`, `win`) added by JS

### Game logic (`tictactoe.js`)

- `WINS` — hardcoded array of all 8 winning index triples
- `board` — flat 9-element array mirroring cell state (`''`, `'X'`, or `'O'`)
- `init()` — resets board, clears DOM classes/text, resets `current`/`gameOver`; called on load and on "Restart"
- Cell click handler — writes to `board`, updates DOM classes, calls `checkWin()`, updates scores in `scores` object (`{X, O, D}`)
- Score state lives in memory only; reloading the page resets scores
