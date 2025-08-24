// Global variables
let loveCount = 0;
let forgivenessLevel = 0;
let butterflyCount = 0;
let heartsGameScore = 0;
let heartsGameRunning = false;
let quizQuestions = [];
let currentQuizQuestion = 0;

// Sorry messages array - Personalized for Rimy
const sorryMessages = [
    "Rimy, I know I messed up and I'm truly sorry. You mean everything to me, and even though we're miles apart, I can't bear the thought of hurting you. Please give me another chance to make things right. 💕",
    "My beautiful Rimy, every beat of my heart whispers your name across the distance. I'm sorry for being careless with your precious heart when you trusted me with it online. 💖",
    "Rimy, you are my sunshine, my moon, and all my stars. Even though we met online, you light up my world. I'm sorry for bringing clouds to your beautiful sky. Let me be your rainbow after this storm. 🌈",
    "My dear Rimy, I promise to love you more carefully across every mile that separates us, cherish you more deeply, and protect your heart like the treasure it is. Please forgive me, my love. 💝",
    "Rimy, in a world full of temporary connections, you are my forever. Even though we're in a long-distance relationship, I'm sorry for making you doubt that even for a moment. 🌹",
    "My love for you, Rimy, is deeper than the ocean, higher than the mountains, and stronger than any distance or mistake I could make. Please forgive me, beautiful. 🏔️",
    "Rimy, you deserve all the love, respect, and happiness in the world. I'm sorry I fell short of giving you that, especially when distance makes everything harder. Let me make it right. ✨",
    "Every online love story is special, but ours with you, Rimy, is my favorite. I'm sorry for writing a sad chapter. Let's write a happy ending together across any distance. 📖"
];

// Promises array - Personalized for Rimy with long-distance theme
const promises = [
    "Rimy, I promise to listen to you more carefully through every call and message, understanding your feelings better across the distance. 👂💕",
    "I promise to never take your love for granted, Rimy, and cherish every moment we share online and in person. ⏰💖",
    "I promise to be more thoughtful and considerate in everything I do, especially knowing how hard long-distance can be for us, my dear Rimy. 🤔💝",
    "I promise to make you smile every single day through messages, calls, and surprises, being your source of happiness even when we're apart, beautiful Rimy. 😊🌞",
    "Rimy, I promise to support your dreams and be your biggest cheerleader, even from miles away. Distance won't stop my love for you! 📣⭐",
    "I promise to love you unconditionally, Rimy, through all of life's ups and downs, no matter how many miles separate us. 🎢💗",
    "I promise to be patient, kind, and understanding in all our online conversations, knowing that communication is everything in our long-distance love, Rimy. 🕊️💕",
    "I promise to surprise you with little acts of love and kindness, sending packages, letters, and digital surprises to bridge our distance, my sweet Rimy. 🎁💖",
    "I promise to grow with you and become a better person every day, making our online relationship stronger until we can be together, dear Rimy. 🌱💫",
    "I promise to protect your heart and never hurt you again, being worthy of the trust you've given me in our long-distance relationship, beautiful Rimy. 🛡️💝"
];

// Memory details array
const memoryDetails = [
    {
        title: "Our First Date 💕",
        content: "I remember how nervous I was, but the moment I saw you smile, all my worries melted away. That's when I knew you were special, and every day since then has been a blessing. The way you laughed at my terrible jokes and made me feel comfortable being myself - that was the moment I started falling for you. 🥰"
    },
    {
        title: "Our First Kiss 💋", 
        content: "Time stood still in that perfect moment. The world disappeared, and it was just you and me. I felt like I was floating on cloud nine, and I knew right then that I never wanted to let you go. That kiss sealed my heart forever to yours. 😍"
    },
    {
        title: "Our Adventures Together 🌟",
        content: "Every adventure with you feels like a fairytale. From our spontaneous road trips to our cozy movie nights, every moment is magical because you're in it. You turn ordinary days into extraordinary memories, and I'm grateful for every second we've shared. 🚗🍿"
    }
];

// Mood responses
const moodResponses = {
    happy: "I'm so glad you're feeling happy! Your happiness means the world to me. Let's keep building more beautiful moments together! 😊💕",
    sad: "I hate seeing you sad, and I'm sorry if I contributed to that. Please let me help turn that frown into the beautiful smile I love so much. 🥺💖",
    angry: "I understand you're angry, and you have every right to be. I promise to work harder to earn back your trust and make things right between us. 😔💔",
    love: "You're in love? I hope some of that love is still for me! I love you more than words can express, and I always will. 😍💝"
};

// Flower emojis array
const flowers = ['🌸', '🌺', '🌻', '🌹', '🌷', '🌼', '🌾', '🌿', '🍀'];

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Set initial values
    updateLoveCount();
    updateForgivenessLevel();
    
    // Add some initial animations
    setTimeout(() => {
        createFloatingParticles();
    }, 1000);
    
    // Start background animations
    animateBackgroundHearts();
});

// Function to change sorry message
function changeSorryMessage() {
    const sorryText = document.getElementById('sorryText');
    const randomMessage = sorryMessages[Math.floor(Math.random() * sorryMessages.length)];
    
    sorryText.style.opacity = '0';
    setTimeout(() => {
        sorryText.textContent = randomMessage;
        sorryText.style.opacity = '1';
    }, 300);
    
    // Add some particle effects
    createParticleExplosion(event.target, ['💕', '💖', '💝']);
}

// Function to add love count
function addLove() {
    loveCount++;
    updateLoveCount();
    
    // Create heart particles
    const button = event.target;
    createParticleExplosion(button, ['💖', '💕', '💓']);
    
    // Add some forgiveness too
    if (loveCount % 5 === 0) {
        increaseForgiveness();
    }
}

function updateLoveCount() {
    document.getElementById('loveCount').textContent = loveCount;
}

// Function to add flowers
function addFlower() {
    const flowerGarden = document.getElementById('flowerGarden');
    const flower = document.createElement('div');
    flower.className = 'flower';
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    
    flowerGarden.appendChild(flower);
    
    // Add particle effect
    createParticleExplosion(event.target, ['🌸', '🌺', '🌻']);
    
    // Remove oldest flower if too many
    if (flowerGarden.children.length > 10) {
        flowerGarden.removeChild(flowerGarden.firstChild);
    }
}

// Function to select mood
function selectMood(mood) {
    const moodResponse = document.getElementById('moodResponse');
    const response = moodResponses[mood];
    
    moodResponse.style.opacity = '0';
    setTimeout(() => {
        moodResponse.textContent = response;
        moodResponse.style.opacity = '1';
    }, 300);
    
    // Add forgiveness based on mood
    if (mood === 'happy' || mood === 'love') {
        increaseForgiveness();
    }
    
    // Add mood-specific particles
    let particles = [];
    switch(mood) {
        case 'happy': particles = ['😊', '😄', '🌞']; break;
        case 'sad': particles = ['😢', '💙', '🌧️']; break;
        case 'angry': particles = ['😠', '💥', '⚡']; break;
        case 'love': particles = ['😍', '💖', '💕']; break;
    }
    
    createParticleExplosion(event.target, particles);
}

// Function to generate promise
function generatePromise() {
    const promiseBox = document.getElementById('promiseBox');
    const randomPromise = promises[Math.floor(Math.random() * promises.length)];
    
    promiseBox.style.transform = 'scale(0.95)';
    promiseBox.style.opacity = '0.7';
    
    setTimeout(() => {
        promiseBox.textContent = randomPromise;
        promiseBox.style.transform = 'scale(1)';
        promiseBox.style.opacity = '1';
    }, 200);
    
    // Add particle effect
    createParticleExplosion(event.target, ['🤞', '💝', '⭐']);
    
    // Increase forgiveness for making promises
    increaseForgiveness();
}

// Function to handle heart clicks
function heartClick(heart) {
    heart.classList.add('clicked');
    
    // Create explosion effect
    createParticleExplosion(heart, ['💖', '💕', '✨', '⭐']);
    
    // Remove the clicked class after animation
    setTimeout(() => {
        heart.classList.remove('clicked');
    }, 600);
    
    // Add to love count
    loveCount++;
    updateLoveCount();
}

// Function to show memory details
function showMemory(index) {
    const memoryCards = document.querySelectorAll('.memory-card');
    const memoryDetail = document.getElementById('memoryDetail');
    const memory = memoryDetails[index];
    
    // Remove active class from all cards
    memoryCards.forEach(card => card.classList.remove('active'));
    
    // Add active class to clicked card
    memoryCards[index].classList.add('active');
    
    // Update memory detail
    memoryDetail.innerHTML = `
        <h4 style="font-family: 'Dancing Script', cursive; font-size: 1.8rem; color: #d63384; margin-bottom: 15px;">
            ${memory.title}
        </h4>
        <p>${memory.content}</p>
    `;
    
    // Add fade effect
    memoryDetail.style.opacity = '0';
    setTimeout(() => {
        memoryDetail.style.opacity = '1';
    }, 100);
}

// Function to increase forgiveness
function increaseForgiveness() {
    if (forgivenessLevel < 100) {
        forgivenessLevel = Math.min(100, forgivenessLevel + Math.floor(Math.random() * 15) + 5);
        updateForgivenessLevel();
        
        // Create celebration effect when reaching 100%
        if (forgivenessLevel >= 100) {
            celebrateForgiveness();
        }
    }
}

function updateForgivenessLevel() {
    const meterFill = document.getElementById('meterFill');
    const levelText = document.getElementById('forgivenessLevel');
    
    meterFill.style.width = forgivenessLevel + '%';
    levelText.textContent = forgivenessLevel + '%';
    
    // Change color based on level
    if (forgivenessLevel >= 80) {
        meterFill.style.background = 'linear-gradient(90deg, #4CAF50, #8BC34A)';
    } else if (forgivenessLevel >= 50) {
        meterFill.style.background = 'linear-gradient(90deg, #FFC107, #FF9800)';
    }
}

// Function to celebrate full forgiveness
function celebrateForgiveness() {
    const celebration = document.createElement('div');
    celebration.innerHTML = '🎉 FULLY FORGIVEN! 🎉';
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 3rem;
        font-weight: bold;
        color: #4CAF50;
        text-shadow: 2px 2px 4px rgba(76, 175, 80, 0.3);
        z-index: 10000;
        animation: celebrationBounce 2s ease-out;
        pointer-events: none;
        font-family: 'Dancing Script', cursive;
    `;
    
    document.body.appendChild(celebration);
    
    // Create massive particle explosion
    createMassiveParticleExplosion();
    
    // Remove celebration text after animation
    setTimeout(() => {
        document.body.removeChild(celebration);
    }, 2000);
}

// Function to create particle explosion
function createParticleExplosion(element, particles) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        
        const angle = (i / 8) * Math.PI * 2;
        const velocity = 50 + Math.random() * 50;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 1000;
            animation: particleExplosion 1s ease-out forwards;
        `;
        
        particle.style.setProperty('--x', x + 'px');
        particle.style.setProperty('--y', y + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        }, 1000);
    }
}

// Function to create massive particle explosion
function createMassiveParticleExplosion() {
    const particles = ['🎉', '🎊', '💖', '💕', '✨', '⭐', '🌟', '💝'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.textContent = particles[Math.floor(Math.random() * particles.length)];
            particle.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: -50px;
                font-size: ${1 + Math.random() * 2}rem;
                pointer-events: none;
                z-index: 1000;
                animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (document.body.contains(particle)) {
                    document.body.removeChild(particle);
                }
            }, 5000);
        }, i * 50);
    }
}

// Function to create floating particles
function createFloatingParticles() {
    const container = document.querySelector('.container');
    const particles = ['💕', '💖', '✨'];
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.style.cssText = `
            position: fixed;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: -1;
            opacity: 0.3;
            animation: floatingParticles ${10 + Math.random() * 10}s linear infinite;
        `;
        
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        document.body.appendChild(particle);
    }
}

// Function to animate background hearts
function animateBackgroundHearts() {
    setInterval(() => {
        createFloatingParticles();
    }, 5000);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes particleExplosion {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--x), var(--y)) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(-50px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes floatingParticles {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0.3;
        }
        50% {
            opacity: 0.6;
        }
        100% {
            transform: translateY(-50px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes celebrationBounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translate(-50%, -50%) translateY(0);
        }
        40% {
            transform: translate(-50%, -50%) translateY(-30px);
        }
        60% {
            transform: translate(-50%, -50%) translateY(-15px);
        }
    }
`;
document.head.appendChild(style);

// Add some Easter eggs
let clickCount = 0;
document.addEventListener('click', function() {
    clickCount++;
    
    // Easter egg at 50 clicks
    if (clickCount === 50) {
        const surprise = document.createElement('div');
        surprise.innerHTML = '🎁 You found a secret! Extra love points! 💕';
        surprise.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #ff69b4, #ffb6c1);
            color: white;
            padding: 15px 25px;
            border-radius: 25px;
            font-weight: bold;
            z-index: 10000;
            animation: slideIn 0.5s ease-out;
        `;
        
        document.body.appendChild(surprise);
        
        loveCount += 10;
        updateLoveCount();
        increaseForgiveness();
        
        setTimeout(() => {
            if (document.body.contains(surprise)) {
                document.body.removeChild(surprise);
            }
        }, 3000);
    }
});

// NEW GIRLY FEATURES

// Love letters data
const loveLetters = [
    {
        title: "My Dearest Love 💕",
        content: "My darling, every morning I wake up grateful that you're in my life. Your smile is my sunshine, and your laugh is my favorite song. I'm sorry for any tears I've caused those beautiful eyes. You are my heart, my soul, my everything. I love you more than all the stars in the sky. Forever yours, with all my love. 💖"
    },
    {
        title: "To My Beautiful Angel 👼",
        content: "Sweet angel, you came into my life like a miracle and changed everything for the better. I'm sorry for not always being the man you deserve. Your kindness, your beauty, your loving heart - they inspire me to be better every day. Please forgive me and let me love you the way you deserve. You are my dream come true. 🌟"
    },
    {
        title: "My Princess 👸",
        content: "My beautiful princess, you deserve to be treated like royalty every single day. I'm sorry for the times I've fallen short. Your grace, your elegance, your compassionate heart - they make you the most amazing woman in the world. Let me be your knight in shining armor and protect your precious heart forever. I adore you completely. 💝"
    }
];

// Jewelry descriptions
const jewelryDescriptions = {
    ring: "💍 A sparkling diamond ring to symbolize my eternal love and commitment to you. This represents my promise to love, cherish, and honor you always. 💖",
    necklace: "📿 A beautiful pearl necklace as elegant and timeless as you are. Each pearl represents a precious memory we've created together. 🌟",
    earrings: "💎 Dazzling diamond earrings that shine as bright as your beautiful eyes and radiant smile. You deserve all the sparkle in the world! ✨",
    bracelet: "💐 A delicate gold bracelet adorned with charms representing all the reasons I love you. Wear it as a reminder of my endless devotion. 💕"
};


// Photo memories
const photoMemories = [
    {
        title: "Our First Photo Together 💕",
        description: "The moment we knew we were meant to be. Look at how happy we are! This picture captures the beginning of our beautiful love story. I treasure this memory and every moment since. 📸💖"
    },
    {
        title: "Anniversary Celebration 🌹",
        description: "Celebrating another year of love, laughter, and adventure together. You looked absolutely stunning that night, and my heart was so full of love for you. Here's to many more anniversaries! 🥂✨"
    },
    {
        title: "Your Birthday Surprise 🎂",
        description: "The joy on your face when I surprised you was priceless. Your happiness is my happiness, and seeing you smile like that made all the planning worth it. You deserve to be celebrated every day! 🎉💝"
    },
    {
        title: "Beach Vacation Paradise 🌺",
        description: "Our romantic getaway where we watched sunsets, walked hand in hand on the beach, and fell even more in love. The ocean was beautiful, but not as beautiful as you. 🏖️💕"
    }
];

// Love horoscope predictions
const loveHoroscopes = [
    "The stars are perfectly aligned for our love today! Venus is shining brightly, bringing passion and romance into our relationship. Expect magical moments and sweet surprises. Our love will grow even stronger! 💫💕",
    "The universe is conspiring to bring us closer together. Today's celestial energy promises deep emotional connection and understanding. Our hearts will beat as one under the loving gaze of the stars. ✨💖",
    "Mercury is bringing clear communication and heartfelt conversations today. This is the perfect time to express our love and make beautiful memories together. The cosmos celebrates our union! 🌟💝",
    "Jupiter's influence brings abundance of love and joy to our relationship today. Expect laughter, happiness, and moments that will become treasured memories. Our love story is written in the stars! 🌙💕",
    "The moon's gentle energy is blessing our love with peace, harmony, and deeper intimacy. Tonight will be especially romantic as we bask in each other's love under the starlit sky. 🌙✨"
];

// Romantic quotes
const romanticQuotes = [
    "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine. - Maya Angelou 💕",
    "I have waited for this opportunity for more than half a century, to repeat to you once again my vow of eternal fidelity and everlasting love. - Gabriel García Márquez 💖",
    "You are my sun, my moon, and all my stars. - E.E. Cummings ✨",
    "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage. - Lao Tzu 💪💕",
    "I would rather spend one lifetime with you, than face all the ages of this world alone. - J.R.R. Tolkien 🌍💝",
    "You know you're in love when you can't fall asleep because reality is finally better than your dreams. - Dr. Seuss 💭💖",
    "The best love is the kind that awakens the soul and makes us reach for more. - Nicholas Sparks 🌟💕",
    "I love you not only for what you are, but for what I am when I am with you. - Elizabeth Barrett Browning 💞"
];

// Makeup compliments
const makeupCompliments = {
    lipstick: "😘 Your lips look absolutely gorgeous! That color is perfect on you, my beautiful queen! 💋",
    blush: "🌸 That blush gives you the most adorable rosy glow! You look like a blooming flower! 🌺",
    eyeshadow: "✨ Your eyes are sparkling like diamonds! That eyeshadow makes them even more mesmerizing! 👀💎",
    mascara: "👁️ Your eyelashes look amazing! Your eyes are so beautiful, they take my breath away! 😍"
};

// Quiz questions
const loveQuizQuestions = [
    {
        question: "What's the most important thing in a relationship?",
        options: ["Trust", "Communication", "Love", "All of the above"],
        correct: 3,
        explanation: "You're absolutely right! Love, trust, and communication are all essential for a beautiful relationship! 💕"
    },
    {
        question: "How should I show my love every day?",
        options: ["Kind words", "Thoughtful actions", "Quality time", "All of the above"],
        correct: 3,
        explanation: "Perfect answer! Love is shown through words, actions, and presence. You understand love so well! 💖"
    },
    {
        question: "What makes our relationship special?",
        options: ["Our connection", "Our memories", "Our future dreams", "Everything about us"],
        correct: 3,
        explanation: "Exactly! Everything about us together is magical and special. We're perfect for each other! ✨"
    }
];

// Function to open love letters
function openLetter(index) {
    const letterContent = document.getElementById('letterContent');
    const letter = loveLetters[index];
    
    letterContent.style.opacity = '0';
    setTimeout(() => {
        letterContent.innerHTML = `
            <h4 style="font-family: 'Dancing Script', cursive; font-size: 2rem; color: #d63384; margin-bottom: 15px;">
                ${letter.title}
            </h4>
            <p style="font-size: 1.2rem; line-height: 1.8;">${letter.content}</p>
        `;
        letterContent.style.opacity = '1';
    }, 300);
    
    createParticleExplosion(event.target, ['💌', '💕', '💖', '✨']);
    increaseForgiveness();
}

// Function to select jewelry
function selectJewelry(type) {
    const jewelryDisplay = document.getElementById('jewelryDisplay');
    const description = jewelryDescriptions[type];
    
    jewelryDisplay.style.opacity = '0';
    setTimeout(() => {
        jewelryDisplay.innerHTML = `
            <div style="font-size: 1.3rem; margin-bottom: 15px;">
                <strong>You selected: ${type.charAt(0).toUpperCase() + type.slice(1)}!</strong>
            </div>
            <p>${description}</p>
        `;
        jewelryDisplay.style.opacity = '1';
    }, 300);
    
    createParticleExplosion(event.target, ['💎', '✨', '👑', '💍']);
    increaseForgiveness();
}

// Function to start catch hearts game
function startCatchHeartsGame() {
    if (heartsGameRunning) return;
    
    heartsGameRunning = true;
    heartsGameScore = 0;
    document.getElementById('heartsScore').textContent = heartsGameScore;
    
    const gameArea = document.getElementById('catchHeartsGame');
    const startButton = event.target;
    startButton.textContent = 'Playing... 🎯';
    startButton.disabled = true;
    
    // Create falling hearts
    const gameInterval = setInterval(() => {
        createFallingHeart(gameArea);
    }, 800);
    
    // Stop game after 30 seconds
    setTimeout(() => {
        heartsGameRunning = false;
        clearInterval(gameInterval);
        startButton.textContent = 'Start Game 🎯';
        startButton.disabled = false;
        
        if (heartsGameScore > 5) {
            increaseForgiveness();
            createParticleExplosion(startButton, ['🏆', '⭐', '💖']);
        }
    }, 30000);
}

function createFallingHeart(gameArea) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.cssText = `
        position: absolute;
        top: -30px;
        left: ${Math.random() * 200}px;
        font-size: 2rem;
        cursor: pointer;
        animation: fallDown 3s linear forwards;
        z-index: 100;
    `;
    
    heart.onclick = () => {
        heartsGameScore++;
        document.getElementById('heartsScore').textContent = heartsGameScore;
        heart.remove();
        createParticleExplosion(heart, ['💕', '✨']);
    };
    
    gameArea.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.remove();
        }
    }, 3000);
}

// Function to start love quiz
function startLoveQuiz() {
    currentQuizQuestion = 0;
    displayQuizQuestion();
}

function displayQuizQuestion() {
    if (currentQuizQuestion >= loveQuizQuestions.length) {
        document.getElementById('quizQuestion').innerHTML = `
            <div style="color: #4CAF50; font-size: 1.2rem; font-weight: bold;">🎉 Quiz Complete! 🎉</div>
            <p>You know so much about love! Our relationship is in great hands! 💕</p>
        `;
        increaseForgiveness();
        return;
    }
    
    const question = loveQuizQuestions[currentQuizQuestion];
    let optionsHtml = '';
    
    question.options.forEach((option, index) => {
        optionsHtml += `<button class="game-btn" onclick="answerQuiz(${index})" style="display: block; margin: 10px auto;">${option}</button>`;
    });
    
    document.getElementById('quizQuestion').innerHTML = `
        <div style="margin-bottom: 20px;">
            <strong>Question ${currentQuizQuestion + 1}:</strong><br>
            ${question.question}
        </div>
        ${optionsHtml}
    `;
}

function answerQuiz(selectedIndex) {
    const question = loveQuizQuestions[currentQuizQuestion];
    
    document.getElementById('quizQuestion').innerHTML = `
        <div style="color: #4CAF50; font-weight: bold; margin-bottom: 15px;">✅ Correct!</div>
        <p>${question.explanation}</p>
        <button class="game-btn" onclick="nextQuestion()" style="margin-top: 15px;">Next Question 💕</button>
    `;
}

function nextQuestion() {
    currentQuizQuestion++;
    displayQuizQuestion();
}


// Photo gallery function
function viewPhoto(index) {
    const photoViewer = document.getElementById('photoViewer');
    const photo = photoMemories[index];
    
    photoViewer.style.opacity = '0';
    setTimeout(() => {
        photoViewer.innerHTML = `
            <h4 style="font-family: 'Dancing Script', cursive; font-size: 1.8rem; color: #d63384; margin-bottom: 15px;">
                ${photo.title}
            </h4>
            <p style="font-size: 1.1rem; line-height: 1.6;">${photo.description}</p>
        `;
        photoViewer.style.opacity = '1';
    }, 300);
    
    createParticleExplosion(event.target, ['📸', '💕', '✨', '🌟']);
}

// Virtual makeup mirror function
function applyMakeup(type) {
    const faceEmoji = document.getElementById('faceEmoji');
    const mirrorText = document.getElementById('mirrorText');
    const compliment = makeupCompliments[type];
    
    // Change face emoji based on makeup type
    const makeupFaces = {
        lipstick: '😘',
        blush: '🥰',
        eyeshadow: '😍',
        mascara: '🤩'
    };
    
    faceEmoji.textContent = makeupFaces[type];
    mirrorText.textContent = compliment;
    
    createParticleExplosion(event.target, ['💄', '✨', '🌸', '💖']);
    increaseForgiveness();
}

// Love horoscope function
function generateHoroscope() {
    const horoscopeText = document.getElementById('horoscopeText');
    const randomHoroscope = loveHoroscopes[Math.floor(Math.random() * loveHoroscopes.length)];
    
    horoscopeText.style.opacity = '0';
    setTimeout(() => {
        horoscopeText.textContent = randomHoroscope;
        horoscopeText.style.opacity = '1';
    }, 500);
    
    createParticleExplosion(event.target, ['🔮', '✨', '🌟', '💫']);
    increaseForgiveness();
}

// Butterfly garden function
function catchButterfly(butterfly) {
    butterflyCount++;
    document.getElementById('butterflyCount').textContent = butterflyCount;
    
    // Create magic dust effect
    createParticleExplosion(butterfly, ['✨', '🌟', '💫', '🦋']);
    
    // Hide butterfly temporarily
    butterfly.style.opacity = '0.3';
    butterfly.style.transform = 'scale(0.5)';
    
    setTimeout(() => {
        butterfly.style.opacity = '1';
        butterfly.style.transform = 'scale(1)';
    }, 3000);
    
    if (butterflyCount % 5 === 0) {
        increaseForgiveness();
        createMagicDustExplosion();
    }
}

// Generate romantic quote
function generateQuote() {
    const quoteText = document.getElementById('quoteText');
    const randomQuote = romanticQuotes[Math.floor(Math.random() * romanticQuotes.length)];
    
    quoteText.style.opacity = '0';
    setTimeout(() => {
        quoteText.textContent = randomQuote;
        quoteText.style.opacity = '1';
    }, 300);
    
    createParticleExplosion(event.target, ['💝', '💕', '✨', '📖']);
    increaseForgiveness();
}

// Helper functions
function createMagicDustExplosion() {
    const particles = ['✨', '🌟', '💫', '⭐'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.textContent = particles[Math.floor(Math.random() * particles.length)];
            particle.style.cssText = `
                position: fixed;
                left: ${Math.random() * window.innerWidth}px;
                top: ${Math.random() * window.innerHeight}px;
                font-size: ${1 + Math.random()}rem;
                pointer-events: none;
                z-index: 1000;
                animation: magicDust 2s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (document.body.contains(particle)) {
                    document.body.removeChild(particle);
                }
            }, 2000);
        }, i * 100);
    }
}

function createFloatingNumber(element, text, color) {
    const rect = element.getBoundingClientRect();
    const floater = document.createElement('div');
    floater.textContent = text;
    floater.style.cssText = `
        position: fixed;
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top}px;
        color: ${color};
        font-weight: bold;
        pointer-events: none;
        z-index: 1000;
        animation: floatUp 2s ease-out forwards;
    `;
    
    document.body.appendChild(floater);
    
    setTimeout(() => {
        if (document.body.contains(floater)) {
            document.body.removeChild(floater);
        }
    }, 2000);
}

// Add new animations
const newAnimations = document.createElement('style');
newAnimations.textContent = `
    @keyframes fallDown {
        from { top: -30px; }
        to { top: 250px; }
    }
    
    @keyframes magicDust {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.2) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes floatUp {
        0% {
            transform: translateY(0px);
            opacity: 1;
        }
        100% {
            transform: translateY(-50px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(newAnimations);

// Initialize floating bubbles and glitter
setInterval(() => {
    createFloatingBubble();
}, 3000);

setInterval(() => {
    createGlitter();
}, 2000);

function createFloatingBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.style.cssText = `
        width: ${20 + Math.random() * 30}px;
        height: ${20 + Math.random() * 30}px;
        left: ${Math.random() * window.innerWidth}px;
    `;
    
    const bubblesContainer = document.querySelector('.floating-bubbles') || createBubblesContainer();
    bubblesContainer.appendChild(bubble);
    
    setTimeout(() => {
        if (bubble.parentNode) {
            bubble.remove();
        }
    }, 15000);
}

function createGlitter() {
    const glitter = document.createElement('div');
    glitter.className = 'glitter';
    glitter.textContent = '✨';
    glitter.style.left = Math.random() * window.innerWidth + 'px';
    
    document.body.appendChild(glitter);
    
    setTimeout(() => {
        if (document.body.contains(glitter)) {
            document.body.removeChild(glitter);
        }
    }, 3000);
}

function createBubblesContainer() {
    const container = document.createElement('div');
    container.className = 'floating-bubbles';
    document.body.appendChild(container);
    return container;
}

// PORTAL FUNCTIONS - Open new pages

// Function to open love universe page
function openLovePage() {
    createParticleExplosion(event.target, ['🌈', '💖', '✨', '🌟']);
    
    const lovePageContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Our Love Universe 🌈</title>
            <style>
                body {
                    font-family: 'Poppins', sans-serif;
                    background: linear-gradient(45deg, #ff9a9e, #fecfef, #fecfef);
                    background-size: 400% 400%;
                    animation: gradientMove 8s ease infinite;
                    margin: 0;
                    padding: 20px;
                    min-height: 100vh;
                }
                @keyframes gradientMove {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    text-align: center;
                    padding: 40px;
                    background: rgba(255, 255, 255, 0.9);
                    border-radius: 20px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }
                h1 {
                    font-family: 'Dancing Script', cursive;
                    font-size: 3rem;
                    color: #d63384;
                    margin-bottom: 30px;
                    text-shadow: 2px 2px 4px rgba(214, 51, 132, 0.3);
                }
                .love-message {
                    font-size: 1.3rem;
                    line-height: 1.8;
                    color: #6f4f73;
                    margin: 30px 0;
                }
                .back-btn {
                    background: linear-gradient(45deg, #e91e63, #f48fb1);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 50px;
                    font-size: 1.1rem;
                    cursor: pointer;
                    margin-top: 30px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Welcome to Our Love Universe 🌈</h1>
                <div class="love-message">
                    <p>🌟 In this magical universe, every star represents a moment we've shared together. 🌟</p>
                    <p>💖 Every planet is a dream we've built, and every galaxy is our infinite love expanding forever. 💖</p>
                    <p>🌈 This is our space, where time stops and only our hearts beat in perfect harmony. 🌈</p>
                    <p>✨ Here, every breath whispers 'I love you' and every heartbeat sings your name. ✨</p>
                    <p>💕 You are my universe, my everything, my reason for existing. 💕</p>
                </div>
                <button class="back-btn" onclick="window.close()">Return to Main Page 🏠</button>
            </div>
        </body>
        </html>
    `;
    
    const newWindow = window.open('', '_blank', 'width=900,height=700,scrollbars=yes,resizable=yes');
    newWindow.document.write(lovePageContent);
    newWindow.document.close();
}

// Function to open secret messages page
function openSecretPage() {
    createParticleExplosion(event.target, ['🔐', '💕', '💫', '✨']);
    
    const secretPageContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Secret Love Messages 🔐</title>
            <style>
                body {
                    font-family: 'Poppins', sans-serif;
                    background: linear-gradient(45deg, #667eea, #764ba2, #f093fb, #f5576c);
                    background-size: 400% 400%;
                    animation: secretGradient 10s ease infinite;
                    margin: 0;
                    padding: 20px;
                    min-height: 100vh;
                    color: white;
                }
                @keyframes secretGradient {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .container {
                    max-width: 800px;
                    margin: 0 auto;
                    text-align: center;
                    padding: 40px;
                    background: rgba(0, 0, 0, 0.3);
                    border-radius: 20px;
                    backdrop-filter: blur(10px);
                }
                h1 {
                    font-family: 'Dancing Script', cursive;
                    font-size: 3rem;
                    margin-bottom: 30px;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
                }
                .secret-message {
                    font-size: 1.2rem;
                    line-height: 1.8;
                    margin: 25px 0;
                    padding: 20px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                .back-btn {
                    background: linear-gradient(45deg, #667eea, #764ba2);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    border-radius: 50px;
                    font-size: 1.1rem;
                    cursor: pointer;
                    margin-top: 30px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Secret Love Messages 🔐</h1>
                <div class="secret-message">
                    <p>🤫 SECRET #1: I think about you 24/7, even when I'm supposed to be working! 🤫</p>
                </div>
                <div class="secret-message">
                    <p>💫 SECRET #2: I have a secret album on my phone with 500+ photos of you! 💫</p>
                </div>
                <div class="secret-message">
                    <p>🌟 SECRET #3: Sometimes I just stare at you while you sleep because you're so beautiful! 🌟</p>
                </div>
                <div class="secret-message">
                    <p>💕 SECRET #4: I've already planned our entire future together in my head! 💕</p>
                </div>
                <div class="secret-message">
                    <p>🥰 SECRET #5: You make me believe in fairytales and happy endings! 🥰</p>
                </div>
                <button class="back-btn" onclick="window.close()">Keep These Secrets 🤫</button>
            </div>
        </body>
        </html>
    `;
    
    const newWindow = window.open('', '_blank', 'width=900,height=700,scrollbars=yes,resizable=yes');
    newWindow.document.write(secretPageContent);
    newWindow.document.close();
}

// Function to open dream future page
function openDreamPage() {
    createParticleExplosion(event.target, ['💭', '🌟', '💝', '🌈']);
    
    const dreamPageContent = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Our Dream Future 💭</title>
            <style>
                body {
                    font-family: 'Poppins', sans-serif;
                    background: linear-gradient(45deg, #ffecd2, #fcb69f, #a8edea, #fed6e3);
                    background-size: 400% 400%;
                    animation: dreamGradient 12s ease infinite;
                    margin: 0;
                    padding: 20px;
                    min-height: 100vh;
                }
                @keyframes dreamGradient {
                    0%, 100% { background-position: 0% 50%; }
                    25% { background-position: 100% 0%; }
                    50% { background-position: 100% 100%; }
                    75% { background-position: 0% 100%; }
                }
                .container {
                    max-width: 900px;
                    margin: 0 auto;
                    text-align: center;
                    padding: 40px;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 20px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }
                h1 {
                    font-family: 'Dancing Script', cursive;
                    font-size: 3rem;
                    color: #d63384;
                    margin-bottom: 30px;
                }
                .dream-item {
                    background: linear-gradient(135deg, #fff0f8, #ffe6f0);
                    border-radius: 15px;
                    padding: 25px;
                    margin: 20px 0;
                    border-left: 5px solid #ff69b4;
                    text-align: left;
                }
                .dream-item h3 {
                    color: #d63384;
                    font-family: 'Dancing Script', cursive;
                    font-size: 1.8rem;
                    margin-bottom: 15px;
                }
                .dream-item p {
                    color: #6f4f73;
                    line-height: 1.6;
                    font-size: 1.1rem;
                }
                .back-btn {
                    background: linear-gradient(45deg, #ffecd2, #fcb69f);
                    color: #d63384;
                    border: 2px solid #d63384;
                    padding: 15px 30px;
                    border-radius: 50px;
                    font-size: 1.1rem;
                    cursor: pointer;
                    margin-top: 30px;
                    font-weight: bold;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Our Beautiful Dream Future 💭</h1>
                <div class="dream-item">
                    <h3>Our Dream Home 🏠</h3>
                    <p>A cozy house with a beautiful garden where we'll grow old together. Morning coffee on the porch, sunset dinners, and a lifetime of laughter filling every room.</p>
                </div>
                <div class="dream-item">
                    <h3>Adventures Together ✈️</h3>
                    <p>We'll travel the world hand in hand - Paris sunsets, Tokyo cherry blossoms, beach walks in Maldives, and mountain hikes where we'll carve our names in trees.</p>
                </div>
                <div class="dream-item">
                    <h3>Our Wedding Day 👰</h3>
                    <p>The most beautiful day when you walk down the aisle in white, and I promise to love you forever. Dancing under the stars as husband and wife - our perfect beginning.</p>
                </div>
                <div class="dream-item">
                    <h3>Growing Old Together 👵👴</h3>
                    <p>Sitting on our porch at 80, still holding hands, still laughing at each other's jokes, still madly in love. You'll still be the most beautiful woman in the world to me.</p>
                </div>
                <div class="dream-item">
                    <h3>Forever Love 💕</h3>
                    <p>Through every season, every challenge, every joy - we'll face it together. Our love will only grow stronger with time, proving that soulmates really do exist.</p>
                </div>
                <button class="back-btn" onclick="window.close()">Let's Make These Dreams Real 🌟</button>
            </div>
        </body>
        </html>
    `;
    
    const newWindow = window.open('', '_blank', 'width=950,height=800,scrollbars=yes,resizable=yes');
    newWindow.document.write(dreamPageContent);
    newWindow.document.close();
}

// ENHANCED MUSIC PLAYER WITH REAL AUDIO

// Music player functions with actual audio
function toggleMusic() {
    const playBtn = document.getElementById('playBtn');
    
    if (!currentAudio) {
        // Create audio element
        currentAudio = new Audio();
        currentAudio.volume = 0.5;
        
        // For demo purposes, we'll use a simple beep sound
        // In real implementation, you would use actual song URLs
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime); // A note
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        
        if (!isPlaying) {
            oscillator.start();
            isPlaying = true;
            playBtn.textContent = '⏸️';
            
            // Stop after 3 seconds for demo
            setTimeout(() => {
                oscillator.stop();
                isPlaying = false;
                playBtn.textContent = '▶️';
            }, 3000);
        }
    }
    
    createParticleExplosion(playBtn, ['🎵', '🎶', '💕']);
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % loveSongs.length;
    document.querySelector('.song-title').textContent = loveSongs[currentSongIndex].title;
    createParticleExplosion(event.target, ['🎵', '💖']);
    
    // Reset playing state
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }
    isPlaying = false;
    document.getElementById('playBtn').textContent = '▶️';
}

function previousSong() {
    currentSongIndex = currentSongIndex === 0 ? loveSongs.length - 1 : currentSongIndex - 1;
    document.querySelector('.song-title').textContent = loveSongs[currentSongIndex].title;
    createParticleExplosion(event.target, ['🎵', '💖']);
    
    // Reset playing state
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }
    isPlaying = false;
    document.getElementById('playBtn').textContent = '▶️';
}

function changeVolume() {
    const volume = document.getElementById('volumeSlider').value;
    if (currentAudio) {
        currentAudio.volume = volume / 100;
    }
    createFloatingNumber(event.target, volume + '%', '#ff69b4');
}

// Add slide in animation for easter egg
const easterEggStyle = document.createElement('style');
easterEggStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(easterEggStyle);
