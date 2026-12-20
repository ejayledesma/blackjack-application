# Blackjack Application

This is a web-based Blackjack game application built with vanilla JavaScript and HTML/CSS.

## AI-Enhanced Development

*Note: This application was enhanced and extended using AI assistance from **OpenCode** (powered by Qwen 3.5:9b) to implement features including horizontal card layout, hole card hiding mechanics, code refactoring, CSS styling, and formatting improvements.*

## Features

- **PNG Card Images**: Uses actual PNG images for cards (stored in `cards/` directory) instead of CSS-rendered card visuals
- **Horizontal Card Layout**: Dealer's and player's cards are displayed horizontally on separate lines
- **Hole Card Hidden**: Dealer's first card is hidden during gameplay (revealed only when game ends or player stays)
- **Win/Loss/Tie Detection**: Automatically determines and displays the outcome
- **Interactive Gameplay**: Hit, Stay, and New Game buttons with proper state management

## Card Images

All 52 card images are stored in the `cards/` directory using a compact naming format:
- Values: `a-c.png`, `2-h.png`, `3-d.png`, `4-s.png`, `10-c.png`, etc.
- Suits: c (Clubs), d (Diamonds), h (Hearts), s (Spades)

## Files

- `index.html` - Main HTML structure
- `script.js` - Game logic and card rendering
- `style.css` - Styling for the application
- `cards/` - Directory containing PNG card images

## Development

This project started as a basic exercise from the *Javascript: Getting Started* course on Pluralsight. Feel free to continue building out additional features!

For ongoing development discussions and feature requests, visit the [issues page](https://github.com/ejayledesma/blackjack-application/issues).