// Code goes here
//
// Blackjack
// by Ejay Ledesma
//

// Card variables
let suits = ['Hearts', 'Clubs', 'Diamonds', 'Spades'];
let values = ['Ace', 'King', 'Queen', 'Jack', 'Ten', 'Nine', 'Eight', 'Seven', 'Six', 'Five', 'Four', 'Three', 'Two'];

// DOM variables
let textArea = document.getElementById('text-area'),
    newGameButton = document.getElementById('new-game-button'),
    hitButton = document.getElementById('hit-button'),
    stayButton = document.getElementById('stay-button');

//Game variables
let gameStarted = false,
    gameOver = false,
    playerWon = false,
    isItATie = false,
    dealerCards = [],
    playerCards = [],
    dealerScore = 0,
    playerScore = 0,
    deck = [];

hitButton.style.display = 'none';
stayButton.style.display = 'none';
showStatus();

newGameButton.addEventListener('click', function() {
  gameStarted = true;
  gameOver = false;
  playerWon = false;
  isItATie = false;

  deck = createDeck();
  shuffleDeck(deck);
  dealerCards = [ getNextCard(), getNextCard() ];
  playerCards = [ getNextCard(), getNextCard() ];

  newGameButton.style.display = 'none';
  hitButton.style.display = 'inline';
  stayButton.style.display = 'inline';
  showStatus();
});

hitButton.addEventListener('click', function() {
  playerCards.push(getNextCard());
  checkForEndOfGame();
  showStatus();
});

stayButton.addEventListener('click', function() {
  gameOver = true;
  checkForEndOfGame();
  showStatus();
});

function createDeck() {
  let deck = [];
  for (let suitIdx = 0; suitIdx < suits.length; suitIdx++) {
    for (let valuesIdx = 0; valuesIdx < values.length; valuesIdx++) {
      let card = {
        suit: suits[suitIdx],
        value: values[valuesIdx]
      };
      deck.push(card);
    }
  }

  return deck;
}

function shuffleDeck(deck) {
   for (let i = 0; i < deck.length; i++) {
    let swapIdx = Math.trunc(Math.random() * deck.length);
    let temp = deck[swapIdx];
    deck[swapIdx] = deck[i];
    deck[i] = temp;
   }
}

function getCardString(card) {
  return card.value + ' of ' + card.suit;
}

function getCardNumericValue(card) {
  switch(card.value) {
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
    // let dealer take cards
    while(dealerScore < playerScore && playerScore <= 21 && dealerScore <= 21) {
      dealerCards.push(getNextCard());
      updateScores();
    }
  }

  if (playerScore > 21) {
    playerWon = false;
    gameOver = true;
  }
  else if (dealerScore > 21) {
    playerWon = true;
    gameOver = true;
  }
  else if (gameOver) {
    if (playerScore > dealerScore) {
      playerWon = true;
    }
    else if (playerScore == dealerScore) {
      playerWon = false;
      isItATie = true;
    }
    else {
      playerWon = false;
    }
  }
}

function showStatus() {
  if (!gameStarted) {
    textArea.innerText = "Welcome to Blackjack!";
    return;
  }

  let dealerCardString = '';
  for (let i = 0; i < dealerCards.length; i++) {
    // Hide the first card of dealer during play (the hole card)
    if (i === 0 && !gameOver) {
      dealerCardString += '<p>Hidden Card</p>\n';
    } else {
      let suitColor = (dealerCards[i].suit === 'Hearts' || dealerCards[i].suit === 'Diamonds') ? '#d40000' : '#1a1a1a';
      let cardValue = dealerCards[i].value.substring(0, 1);
      if (dealerCards[i].value !== 'Ace' && dealerCards[i].value !== 'Ten' && 
          dealerCards[i].value !== 'King' && dealerCards[i].value !== 'Queen' && 
          dealerCards[i].value !== 'Jack') {
        cardValue = dealerCards[i].value;
      } else {
        cardValue = dealerCards[i].value.substring(0, 1);
      }
      let fullCardName = dealerCards[i].value + ' of ' + dealerCards[i].suit.split(' ')[0];
      dealerCardString += '<p><div class="card-visual ' + ((dealerCards[i].suit === 'Hearts' || dealerCards[i].suit === 'Diamonds') ? 'red' : 'black') + '" style="background:linear-gradient(135deg,#fff 0%,#f0f0f0 100%);border-radius:8px;padding:8px;min-width:60px;display:inline-block;margin:5px;border:2px solid ' + suitColor + ';text-align:center;"><div style="color:' + suitColor + ';font-weight:bold;font-size:1.2rem;" class="card-corner">' + cardValue + '</div><div style="color:' + suitColor + ';font-size:0.85rem;font-weight:normal;" class="card-suit">' + fullCardName + '</div></div></p>\n';
    }
  }

  let playerCardString = '';
  for (let i = 0; i < playerCards.length; i++) {
    let suitColor = (playerCards[i].suit === 'Hearts' || playerCards[i].suit === 'Diamonds') ? '#d40000' : '#1a1a1a';
    let cardValue = playerCards[i].value.substring(0, 1);
    if (playerCards[i].value !== 'Ace' && playerCards[i].value !== 'Ten' && 
        playerCards[i].value !== 'King' && playerCards[i].value !== 'Queen' && 
        playerCards[i].value !== 'Jack') {
      cardValue = playerCards[i].value;
    } else {
      cardValue = playerCards[i].value.substring(0, 1);
    }
    let fullCardName = playerCards[i].value + ' of ' + playerCards[i].suit.split(' ')[0];
    playerCardString += '<p><div class="card-visual ' + ((playerCards[i].suit === 'Hearts' || playerCards[i].suit === 'Diamonds') ? 'red' : 'black') + '" style="background:linear-gradient(135deg,#fff 0%,#f0f0f0 100%);border-radius:8px;padding:8px;min-width:60px;display:inline-block;margin:5px;border:2px solid ' + suitColor + ';text-align:center;"><div style="color:' + suitColor + ';font-weight:bold;font-size:1.2rem;" class="card-corner">' + cardValue + '</div><div style="color:' + suitColor + ';font-size:0.85rem;font-weight:normal;" class="card-suit">' + fullCardName + '</div></div></p>\n';
  }

  updateScores();

  textArea.innerHTML = '<p style="font-size:1rem;">Dealer has:</p>\n' +
            dealerCardString +
            '<p style="font-size:1rem;">Score: ' + dealerScore + '</p>\n\n' +
            '<p style="font-size:1rem;">Player has:</p>\n' +
            playerCardString +
            '<p style="font-size:1rem;">Score: ' + playerScore + '</p>\n\n';

  if (gameOver) {
    if (playerWon) {
      textArea.innerText += 'YOU WIN!';
    }
    else if (isItATie) {
      textArea.innerText += 'It\'s a TIE';
    }
    else {
      textArea.innerText += 'DEALER WINS';
    }
    newGameButton.style.display = 'inline';
    hitButton.style.display = 'none';
    stayButton.style.display = 'none';
  }
}

function getNextCard() {
  return deck.shift();
}