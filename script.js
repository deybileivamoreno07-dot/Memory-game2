// Array con 12 objetos de cartas (6 pares)
const cardsArray = [
    { name: 'apple', image: '🍎' },
    { name: 'apple', image: '🍎' },
    { name: 'banana', image: '🍌' },
    { name: 'banana', image: '🍌' },
    { name: 'cherry', image: '🍒' },
    { name: 'cherry', image: '🍒' },
    { name: 'grapes', image: '🍇' },
    { name: 'grapes', image: '🍇' },
    { name: 'orange', image: '🍊' },
    { name: 'orange', image: '🍊' },
    { name: 'watermelon', image: '🍉' },
    { name: 'watermelon', image: '🍉' }
];

// Mostrar todos los objetos de cartas en la consola del navegador
console.log('All card objects:', cardsArray);

// Dos variables document.querySelector() para interacción con HTML
const gameBoard = document.querySelector('#gameBoard');
const movesDisplay = document.querySelector('#moves');

// Tres variables para almacenar el estado del juego
let selectedCards = [];
let selectedCardsId = [];
let cardsWon = [];

// Variables adicionales del juego
let moves = 0;

// Función para mezclar el array
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Crear el tablero de juego
function createBoard() {
    const shuffledCards = shuffle(cardsArray);
    
    shuffledCards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.setAttribute('data-id', index);
        cardElement.setAttribute('data-name', card.name);
        cardElement.textContent = '❓';
        cardElement.addEventListener('click', flipCard);
        gameBoard.appendChild(cardElement);
    });
}

// Función para voltear carta
function flipCard() {
    const cardId = this.getAttribute('data-id');
    const cardName = this.getAttribute('data-name');

    if (selectedCards.length < 2 && !selectedCardsId.includes(cardId)) {
        this.textContent = cardsArray[cardId].image;
        this.classList.add('flipped');
        
        selectedCards.push(cardName);
        selectedCardsId.push(cardId);

        if (selectedCards.length === 2) {
            moves++;
            movesDisplay.textContent = moves;
            setTimeout(checkMatch, 500);
        }
    }
}

// Verificar si hay coincidencia
function checkMatch() {
    const cards = document.querySelectorAll('.card');
    const [firstId, secondId] = selectedCardsId;
    const [firstName, secondName] = selectedCards;

    if (firstName === secondName) {
        cards[firstId].classList.add('matched');
        cards[secondId].classList.add('matched');
        cards[firstId].removeEventListener('click', flipCard);
        cards[secondId].removeEventListener('click', flipCard);
        cardsWon.push(selectedCards);
        
        document.querySelector('#matches').textContent = cardsWon.length;

        if (cardsWon.length === cardsArray.length / 2) {
            setTimeout(() => alert('🎉 ¡Felicitaciones! ¡Ganaste!'), 300);
        }
    } else {
        cards[firstId].textContent = '❓';
        cards[secondId].textContent = '❓';
        cards[firstId].classList.remove('flipped');
        cards[secondId].classList.remove('flipped');
    }

    selectedCards = [];
    selectedCardsId = [];
}

// Inicializar el juego
createBoard();