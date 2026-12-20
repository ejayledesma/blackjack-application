// Code goes here
//
// Blackjack
// by Ejay Ledesma
//

// Card variables
const suits = ['Hearts', 'Clubs', 'Diamonds', 'Spades'];
const values = [
  'Ace', 'King', 'Queen', 'Jack', 'Ten',
  'Nine', 'Eight', 'Seven', 'Six', 'Five',
  'Four', 'Three', 'Two'
];

// DOM variables
let textArea, newGameButton, hitButton, stayButton;

// Game variables
let gameStarted = false;
let gameOver = false;
let playerWon = false;
let isItATie = false;
let dealerCards = [];
let playerCards = [];
let dealerScore = 0;
let playerScore = 0;
let deck = [];

function init() {
  textArea = document.getElementById('text-area');
  newGameButton = document.getElementById('new-game-button');
  hitButton = document.getElementById('hit-button');
  stayButton = document.getElementById('stay-button');

  hitButton.style.display = 'none';
  stayButton.style.display = 'none';

  showStatus();
}

init();

// Event listeners for game buttons
newGameButton.addEventListener('click', newGameHandler);
hitButton.addEventListener('click', hitHandler);
stayButton.addEventListener('click', stayHandler);

function newGameHandler() {
  gameStarted = true;
  gameOver = false;
  playerWon = false;
  isItATie = false;

  deck = createDeck();
  shuffleDeck(deck);
  dealerCards = [getNextCard(), getNextCard()];
  playerCards = [getNextCard(), getNextCard()];

  newGameButton.style.display = 'none';
  hitButton.style.display = 'inline';
  stayButton.style.display = 'inline';

  showStatus();
}

function hitHandler() {
  playerCards.push(getNextCard());
  checkForEndOfGame();
  showStatus();
}

function stayHandler() {
  gameOver = true;
  checkForEndOfGame();
  showStatus();
}

// Deck functions
function createDeck() {
  let deckArray = [];

  for (let suitIdx = 0; suitIdx < suits.length; suitIdx++) {
    for (let valuesIdx = 0; valuesIdx < values.length; valuesIdx++) {
      let card = {
        suit: suits[suitIdx],
        value: values[valuesIdx]
      };

      deckArray.push(card);
    }
  }

  return deckArray;
}

function shuffleDeck(deckArray) {
  for (let i = 0; i < deckArray.length; i++) {
    let swapIdx = Math.trunc(Math.random() * deckArray.length);
    let temp = deckArray[swapIdx];
    deckArray[swapIdx] = deckArray[i];
    deckArray[i] = temp;
  }
}

function getNextCard() {
  return deck.shift();
}

// Card string and value functions
function getCardString(card) {
  return card.value + ' of ' + card.suit;
}

function getCardNumericValue(card) {
  switch (card.value) {
    case 'Ace':
      return 1;
    case 'Two':
      return 2;
    case 'Three':
      return 3;
    case 'Four':
      return 4;
    case 'Five':
      return 5;
    case 'Six':
      return 6;
    case 'Seven':
      return 7;
    case 'Eight':
      return 8;
    case 'Nine':
      return 9;
    default:
      return 10;
  }
}

function getImageUrl(card) {
  let value = card.value.toLowerCase();
  let suit = card.suit;

  // Map suit to the filename suffix (h=hearts, c=clubs, d=diamonds, s=spades)
  let suitCode = '';

  if (suit === 'Hearts') {
    suitCode = 'h';
  } else if (suit === 'Diamonds') {
    suitCode = 'd';
  } else if (suit === 'Clubs') {
    suitCode = 'c';
  } else if (suit === 'Spades') {
    suitCode = 's';
  }

  // Map value to the filename prefix
  let valueCode = '';

  if (value === 'ace') {
    valueCode = 'a';
  } else if (value === 'jack') {
    valueCode = 'j';
  } else if (value === 'queen') {
    valueCode = 'q';
  } else if (value === 'king') {
    valueCode = 'k';
  } else {
    valueCode = getCardNumericValue(card).toString();
  }

  return 'cards/' + valueCode + '-' + suitCode + '.png';
}

function getCardVisual(card, hide = false) {
  let imageUrl = getImageUrl(card);
  let suitColor = (card.suit === 'Hearts' || card.suit === 'Diamonds')
    ? '#d40000'
    : '#1a1a1a';
  let displayValue = '';

  // Get the first letter or value for display
  if (card.value === 'Ace') {
    displayValue = 'A';
  } else if (['King', 'Queen', 'Jack'].includes(card.value)) {
    displayValue = card.value.substring(0, 1);
  } else {
    displayValue = card.value;
  }

  let visualHTML;

  if (hide) {
    visualHTML = '<div class="hidden-card"></div>';
  } else {
    visualHTML = '<img src="' + imageUrl + '" style="display:inline-block;width:auto;">';
  }

  return visualHTML;
}

function getScore(cards) {
  let score = 0;
  let hasAce = false;

  for (let i = 0; i < cards.length; i++) {
    let card = cards[i];
    score += getCardNumericValue(card);

    if (card.value === 'Ace') {
      hasAce = true;
    }
  }

  if (hasAce && score + 10 <= 21) {
    return score + 10;
  }

  return score;
}

function updateScores() {
  dealerScore = getScore(dealerCards);
  playerScore = getScore(playerCards);
}

function checkForEndOfGame() {
  updateScores();

  if (gameOver) {
    // Let dealer take cards until bust or beats player
    while (dealerScore < playerScore && playerScore <= 21 && dealerScore <= 21) {
      dealerCards.push(getNextCard());
      updateScores();
    }
  }

  if (playerScore > 21) {
    playerWon = false;
    gameOver = true;
  } else if (dealerScore > 21) {
    playerWon = true;
    gameOver = true;
  } else if (gameOver) {
    if (playerScore > dealerScore) {
      playerWon = true;
    } else if (playerScore === dealerScore) {
      playerWon = false;
      isItATie = true;
    } else {
      playerWon = false;
    }
  }
}

function showStatus() {
  if (!gameStarted) {
    textArea.innerText = 'Welcome to Blackjack!';
    return;
  }

  let dealerCardString = '';

  for (let i = 0; i < dealerCards.length; i++) {
    // Hide the first card of dealer during play (the hole card), but show all if game over
    if (i === 0 && !gameOver) {
      dealerCardString += getCardVisual(dealerCards[i], true) + ' ';
    } else {
      dealerCardString += getCardVisual(dealerCards[i]) + ' ';
    }
  }

  let playerCardString = '';

  for (let i = 0; i < playerCards.length; i++) {
    playerCardString += getCardVisual(playerCards[i]) + ' ';
  }

  updateScores();
  textArea.innerHTML = `<div style="display:flex;flex-wrap:wrap;text-align:center">Dealer has:</div>
            ${dealerCardString}

            <div style="display:flex;flex-wrap:wrap;margin-top:8px;text-align:center">Player has:</div>
            ${playerCardString}`;

  if (gameOver) {
    // Display the final results and buttons
    if (playerWon) {
      textArea.innerHTML += '<div style="font-size:1.5rem;text-align:center;">YOU WIN!</div>';
    } else if (isItATie) {
      textArea.innerHTML += '<div style="font-size:1.5rem;text-align:center;">It\'s a TIE</div>';
    } else {
      textArea.innerHTML += '<div style="font-size:1.5rem;text-align:center;">DEALER WINS</div>';
    }

    newGameButton.style.display = 'inline';
    hitButton.style.display = 'none';
    stayButton.style.display = 'none';
  }
}

// Start the game
init();