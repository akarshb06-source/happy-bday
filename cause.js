 // Reasons database
 const reasons = [
    { 
        text: "Happy Bday Pundaa 🫠 Aanganaa neeyum kelavii aayii 🤭 ", 
        emoji: "🌟",
        gif: "gif1.gif"
    },
    { 
        text: "Thanks machuu eeh parcha clg lee ellavarum umbi chapolum kudaa indayanee 🫠 ", 
        emoji: "💗",
        gif: "gif2.gif"
    },
    { 
        text: "Eeh varsham umbiyaa polee adutha varsham umbaderekan njn prarthikaa machuu 🤭 ✨ ", 
        emoji: "💕",
        gif: "gif1.gif"
    },
    { 
        text: "Thanks mwethaa enthaa life ill vanatenuu 🫠🫶🏻", 
        emoji: "🌟",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;
let isNavigating = false;

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    
    card.appendChild(text);
    card.appendChild(gifOverlay);
    
    if (typeof gsap !== 'undefined') {
        gsap.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.5,
            ease: "back.out"
        });
    }

    return card;
}

// Navigate cleanly to the memories page
function goToStorylane() {
    if (isNavigating) return;
    isNavigating = true;
    if (typeof gsap === 'undefined') {
        window.location.href = 'last.html';
        return;
    }
    gsap.to('body', {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            window.location.href = 'last.html';
        }
    });
}

// Display new reason
function displayNewReason() {
    if (isTransitioning || isNavigating) return;

    if (currentReasonIndex >= reasons.length) {
        goToStorylane();
        return;
    }

    isTransitioning = true;
    const card = createReasonCard(reasons[currentReasonIndex]);
    reasonsContainer.appendChild(card);
    
    // Update counter
    reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
    
    currentReasonIndex++;

    // Transform button after revealing the last reason
    if (currentReasonIndex === reasons.length) {
        const activateStoryMode = () => {
            shuffleButton.textContent = "Enter Our Storylane 💫";
            shuffleButton.classList.add('story-mode');
        };
        if (typeof gsap !== 'undefined') {
            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: activateStoryMode
            });
        } else {
            activateStoryMode();
        }
    }

    // Create floating elements
    createFloatingElement();
    
    setTimeout(() => {
        isTransitioning = false;
    }, 500);
}

// Single button click handler (avoids duplicate listeners and dead #storylane jump)
shuffleButton.addEventListener('click', () => {
    if (typeof gsap !== 'undefined') {
        gsap.to(shuffleButton, {
            scale: 0.9,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
    }
    displayNewReason();
});

// Floating elements function
function createFloatingElement() {
    if (typeof gsap === 'undefined') return;
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Custom cursor
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    if (!cursor) return;
    if (typeof gsap !== 'undefined') {
        gsap.to(cursor, {
            x: e.clientX - 15,
            y: e.clientY - 15,
            duration: 0.2
        });
    } else {
        cursor.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
    }
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);