const memoryIcons = ['🔐', '🛡️', '💻', '🔑', '🕵️', '🌐', '🔒', '⚠️'];
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;

function initMemoryGame() {
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;
    document.getElementById('moveCount').textContent = '0';
    document.getElementById('pairCount').textContent = '0';
    document.getElementById('memoryMessage').textContent = '';

    memoryCards = [...memoryIcons, ...memoryIcons];
    shuffleArray(memoryCards);

    memoryCards.forEach((icon, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.index = index;
        card.dataset.icon = icon;
        card.innerHTML = `<span class="card-front">${icon}</span><span class="card-back">🔒</span>`;
        card.addEventListener('click', () => flipCard(card));
        grid.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard) return;
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        document.getElementById('moveCount').textContent = moves;
        checkMatch();
    }
}

function checkMatch() {
    lockBoard = true;
    const [card1, card2] = flippedCards;

    if (card1.dataset.icon === card2.dataset.icon) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        document.getElementById('pairCount').textContent = matchedPairs;
        flippedCards = [];
        lockBoard = false;

        if (matchedPairs === 8) {
            document.getElementById('memoryMessage').textContent = 'System Secured! All pairs matched. 🛡️';
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            lockBoard = false;
        }, 800);
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

document.getElementById('memoryRestart').addEventListener('click', initMemoryGame);

initMemoryGame();
