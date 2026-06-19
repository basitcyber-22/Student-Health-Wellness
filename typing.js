const typingParagraphs = [
    "A strong password is your first line of defense against unauthorized access. Use a combination of uppercase letters, lowercase letters, numbers, and special characters to create passwords that are difficult to crack.",
    "Phishing attacks trick users into revealing sensitive information by disguising as trustworthy entities. Always verify the sender before clicking links in emails and never share your credentials through unverified channels.",
    "Firewalls act as barriers between trusted internal networks and untrusted external networks. They monitor and filter incoming and outgoing traffic based on predetermined security rules to protect your system.",
    "Two-factor authentication adds an extra layer of security by requiring two forms of identification. Even if an attacker obtains your password, they cannot access your account without the second factor.",
    "Encryption transforms readable data into an unreadable format using algorithms and keys. Only authorized parties with the correct decryption key can convert the data back to its original form for secure communication."
];

let typingText = '';
let typingStartTime = null;
let typingActive = false;
let typingComplete = false;

function initTypingTest() {
    typingText = typingParagraphs[Math.floor(Math.random() * typingParagraphs.length)];
    typingStartTime = null;
    typingActive = true;
    typingComplete = false;

    document.getElementById('typingInput').value = '';
    document.getElementById('typingInput').disabled = false;
    document.getElementById('typingInput').focus();
    document.getElementById('typingWpm').textContent = '0';
    document.getElementById('typingAccuracy').textContent = '100';
    document.getElementById('typingMessage').textContent = '';
    document.getElementById('typingStart').textContent = 'Restart Test 🔄';

    renderTypingDisplay('');
}

function renderTypingDisplay(typed) {
    const display = document.getElementById('typingDisplay');
    let html = '';

    for (let i = 0; i < typingText.length; i++) {
        if (i < typed.length) {
            if (typed[i] === typingText[i]) {
                html += `<span class="correct">${escapeHtml(typingText[i])}</span>`;
            } else {
                html += `<span class="incorrect">${escapeHtml(typingText[i])}</span>`;
            }
        } else if (i === typed.length) {
            html += `<span class="current">${escapeHtml(typingText[i])}</span>`;
        } else {
            html += `<span class="pending">${escapeHtml(typingText[i])}</span>`;
        }
    }

    display.innerHTML = html;
}

function escapeHtml(char) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return map[char] || char;
}

function calculateResults(typed) {
    const timeElapsed = (Date.now() - typingStartTime) / 1000 / 60;
    const wordsTyped = typed.trim().split(/\s+/).length;
    const wpm = Math.round(wordsTyped / timeElapsed);

    let correctChars = 0;
    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === typingText[i]) correctChars++;
    }
    const accuracy = Math.round((correctChars / typed.length) * 100);

    return { wpm, accuracy };
}

document.getElementById('typingInput').addEventListener('input', (e) => {
    if (!typingActive || typingComplete) return;

    const typed = e.target.value;

    if (!typingStartTime) {
        typingStartTime = Date.now();
    }

    renderTypingDisplay(typed);

    if (typed.length > 0) {
        const { wpm, accuracy } = calculateResults(typed);
        document.getElementById('typingWpm').textContent = wpm || 0;
        document.getElementById('typingAccuracy').textContent = accuracy || 0;
    }

    if (typed.length >= typingText.length) {
        typingComplete = true;
        typingActive = false;
        document.getElementById('typingInput').disabled = true;

        const { wpm, accuracy } = calculateResults(typed);
        let message = `Done! ${wpm} WPM at ${accuracy}% accuracy. `;
        if (wpm >= 60 && accuracy >= 95) message += '🏆 Speed Daemon!';
        else if (wpm >= 40) message += '🛡️ Solid Typing!';
        else message += '💪 Keep Practicing!';

        document.getElementById('typingMessage').textContent = message;
        document.getElementById('typingStart').textContent = 'Try Again 📝';
    }
});

document.getElementById('typingStart').addEventListener('click', initTypingTest);

// Initial render
(function() {
    typingText = typingParagraphs[Math.floor(Math.random() * typingParagraphs.length)];
    renderTypingDisplay('');
})();
