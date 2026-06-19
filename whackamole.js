let whackScore = 0;
let whackTimeLeft = 30;
let whackGameActive = false;
let whackTimerInterval = null;
let whackBugInterval = null;
let lastHole = -1;

function startWhackGame() {
    whackScore = 0;
    whackTimeLeft = 30;
    whackGameActive = true;
    document.getElementById('whackScore').textContent = '0';
    document.getElementById('whackTimer').textContent = '30';
    document.getElementById('whackMessage').textContent = '';
    document.getElementById('whackStart').textContent = 'Playing... 🎯';
    document.getElementById('whackStart').disabled = true;

    clearAllBugs();

    whackTimerInterval = setInterval(() => {
        whackTimeLeft--;
        document.getElementById('whackTimer').textContent = whackTimeLeft;

        if (whackTimeLeft <= 0) {
            endWhackGame();
        }
    }, 1000);

    showBug();
    whackBugInterval = setInterval(showBug, getRandomInterval());
}

function getRandomInterval() {
    return Math.floor(Math.random() * 200) + 600;
}

function showBug() {
    if (!whackGameActive) return;

    clearAllBugs();

    let holeIndex;
    do {
        holeIndex = Math.floor(Math.random() * 9);
    } while (holeIndex === lastHole);
    lastHole = holeIndex;

    const holes = document.querySelectorAll('.whack-hole');
    holes[holeIndex].classList.add('active');

    setTimeout(() => {
        if (whackGameActive) {
            holes[holeIndex].classList.remove('active');
        }
    }, 900);
}

function clearAllBugs() {
    document.querySelectorAll('.whack-hole').forEach(hole => {
        hole.classList.remove('active');
        hole.classList.remove('whacked');
    });
}

function whackBug(hole) {
    if (!whackGameActive) return;
    if (!hole.classList.contains('active')) return;

    hole.classList.remove('active');
    hole.classList.add('whacked');
    whackScore++;
    document.getElementById('whackScore').textContent = whackScore;

    setTimeout(() => {
        hole.classList.remove('whacked');
    }, 200);
}

function endWhackGame() {
    whackGameActive = false;
    clearInterval(whackTimerInterval);
    clearInterval(whackBugInterval);
    clearAllBugs();

    let message = `Game Over! You patched ${whackScore} bugs! `;
    if (whackScore >= 20) message += '🏆 Elite Hacker!';
    else if (whackScore >= 15) message += '🛡️ Great Defense!';
    else if (whackScore >= 10) message += '💪 Solid Effort!';
    else message += '🔄 Keep Practicing!';

    document.getElementById('whackMessage').textContent = message;
    document.getElementById('whackStart').textContent = 'Play Again 🔄';
    document.getElementById('whackStart').disabled = false;
}

document.querySelectorAll('.whack-hole').forEach(hole => {
    hole.addEventListener('click', () => whackBug(hole));
});

document.getElementById('whackStart').addEventListener('click', startWhackGame);
