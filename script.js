const quotes = [
    { text: "The quieter you become, the more you can hear.", author: "Ram Dass" },
    { text: "An unexamined life is not worth living.", author: "Socrates" },
    { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "Cybersecurity is not a product, but a process.", author: "Bruce Schneier" },
    { text: "Hack your habits before someone hacks your future.", author: "Unknown" },
    { text: "Rest is not quitting. It is fueling the mission.", author: "Unknown" },
    { text: "Your brain is the most powerful system you'll ever secure.", author: "Unknown" },
    { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Security is always excessive until it's not enough.", author: "Robbie Sinclair" },
    { text: "The harder I work, the luckier I get.", author: "Gary Player" },
    { text: "Your limitation—it's only your imagination.", author: "Unknown" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "Encryption works. Properly implemented, it is one of the few things you can rely on.", author: "Edward Snowden" },
    { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
    { text: "The mind is everything. What you think you become.", author: "Buddha" },
    { text: "There are no shortcuts to any place worth going.", author: "Beverly Sills" },
    { text: "Progress, not perfection, is the goal.", author: "Unknown" }
];

let lastQuoteIndex = -1;

function showRandomQuote() {
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');

    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';

    setTimeout(() => {
        let index;
        do {
            index = Math.floor(Math.random() * quotes.length);
        } while (index === lastQuoteIndex);
        lastQuoteIndex = index;

        const quote = quotes[index];
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `— ${quote.author}`;

        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 400);
}

document.getElementById('newQuoteBtn').addEventListener('click', showRandomQuote);

// Breathing Exercise
let breathingActive = false;
let breathingInterval = null;

function toggleBreathing() {
    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');
    const btn = document.getElementById('breathingBtn');

    if (breathingActive) {
        breathingActive = false;
        clearInterval(breathingInterval);
        circle.classList.remove('inhale', 'exhale');
        text.textContent = 'Press Start';
        btn.textContent = 'Start';
    } else {
        breathingActive = true;
        btn.textContent = 'Stop';
        breathe();
        breathingInterval = setInterval(breathe, 8000);
    }
}

function breathe() {
    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');

    circle.classList.remove('exhale');
    circle.classList.add('inhale');
    text.textContent = 'Inhale...';

    setTimeout(() => {
        if (!breathingActive) return;
        circle.classList.remove('inhale');
        circle.classList.add('exhale');
        text.textContent = 'Exhale...';
    }, 4000);
}

document.getElementById('breathingBtn').addEventListener('click', toggleBreathing);

// Hamburger Menu
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('active');
    });
});

// Scroll Reveal with Intersection Observer
const revealElements = document.querySelectorAll('.quote-card, .tip-card, .breathing-container, .section-title');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Footer Year
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Initialize
showRandomQuote();
