// Audio elements
const ambientAudio = document.getElementById('ambient-audio');
const timerEndSound = document.getElementById('timer-end-sound');
const playPauseBtn = document.getElementById('play-pause');
const volumeSlider = document.getElementById('volume-slider');

// Timer elements
const timerDisplay = document.getElementById('timer-display');
const timerToggleBtn = document.getElementById('timer-toggle');

let isPlaying = false;
let timerInterval;
let timeLeft = 25 * 60; // 25 minutes in seconds
let isTimerRunning = false;

// Play/Pause Logic
playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        ambientAudio.pause();
        playPauseBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
            </svg>`;
    } else {
        ambientAudio.play();
        playPauseBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>`;
    }
    isPlaying = !isPlaying;
});

// Volume Control
volumeSlider.addEventListener('input', (e) => {
    ambientAudio.volume = e.target.value;
});

// Timer Logic
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    isTimerRunning = true;
    timerToggleBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
        </svg>`;

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            isTimerRunning = false;
            timerEndSound.play();
            handleFocusComplete();
            alert("Focus session complete! Take a break.");
            resetTimer();
        }
    }, 1000);
}

function pauseTimer() {
    isTimerRunning = false;
    clearInterval(timerInterval);
    timerToggleBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M12 20c4.4 0 8-3.6 8-8s-3.6-8-8-8-8 3.6-8 8 3.6 8 8 8zm0-18c5.5 0 10 4.5 10 10s-4.5 10-10 10S2 17.5 2 12 6.5 2 12 2zM11 7h2v5.4l4.5 2.7-.8 1.2L11 13.3V7z"/>
        </svg>`;
}

function resetTimer() {
    timeLeft = 25 * 60;
    updateTimerDisplay();
    pauseTimer();
}

timerToggleBtn.addEventListener('click', () => {
    if (isTimerRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
});

// Initial load
updateTimerDisplay();
ambientAudio.volume = 0.5;

// Idle Companion Interaction
const companion = document.getElementById('companion');
const messages = [
    "How was your day? ✨",
    "What is your goal for today? 🎯",
    "You're doing great! 🌸",
    "Take a deep breath... 💨",
    "Remember to stay hydrated! 💧",
    "Small steps lead to big things. 🌱"
];

const bubble = document.createElement('div');
bubble.className = 'speech-bubble';
document.querySelector('.companion-container').appendChild(bubble);

companion.addEventListener('click', () => {
    // Jump animation
    companion.style.animation = 'none';
    void companion.offsetWidth;
    companion.style.animation = 'jump 0.5s ease-in-out';

    // Show random message
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    bubble.textContent = randomMsg;
    bubble.classList.add('visible');

    setTimeout(() => {
        bubble.classList.remove('visible');
    }, 3000);

    setTimeout(() => {
        companion.style.animation = 'bounce 4s ease-in-out infinite';
    }, 500);
});

// Sticky Note System
const stickyContainer = document.getElementById('sticky-container');
const addNoteBtn = document.getElementById('add-note');
const noteColors = ['#fce7d2', '#e4f1ee', '#e6e6fa', '#fff9f0', '#fde2e4'];

function createNote() {
    const note = document.createElement('div');
    note.className = 'sticky-note';
    note.style.backgroundColor = noteColors[Math.floor(Math.random() * noteColors.length)];

    // Random position
    const x = Math.random() * (window.innerWidth - 200);
    const y = Math.random() * (window.innerHeight - 300);
    note.style.left = `${x}px`;
    note.style.top = `${y}px`;

    note.innerHTML = `
        <div class="note-header">
            <button class="delete-note">×</button>
        </div>
        <textarea placeholder="Write something..."></textarea>
    `;

    const deleteBtn = note.querySelector('.delete-note');
    deleteBtn.addEventListener('click', () => note.remove());

    // Simple drag logic
    let isDragging = false;
    let offset = { x: 0, y: 0 };

    note.querySelector('.note-header').addEventListener('mousedown', (e) => {
        isDragging = true;
        offset.x = e.clientX - note.offsetLeft;
        offset.y = e.clientY - note.offsetTop;
        note.style.zIndex = 1000;
        // Reset other notes z-index
        document.querySelectorAll('.sticky-note').forEach(n => {
            if (n !== note) n.style.zIndex = 100;
        });
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        note.style.left = `${e.clientX - offset.x}px`;
        note.style.top = `${e.clientY - offset.y}px`;
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });

    stickyContainer.appendChild(note);
}

addNoteBtn.addEventListener('click', createNote);

// Mood Sync Logic
const moodBtns = document.querySelectorAll('.mood-btn');
const deskScene = document.querySelector('.desk-scene');

moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        moodBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const mood = btn.dataset.mood;
        deskScene.className = `desk-scene theme-${mood}`;
    });
});

// Companion Switching
const switchBtns = document.querySelectorAll('.switch-btn');
const companionEl = document.getElementById('companion');

switchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        switchBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const type = btn.dataset.type;
        companionEl.className = `companion type-${type}`;
    });
});

// Focus Growth (Plant)
let completedSessions = parseInt(localStorage.getItem('completedSessions') || '0');
const plantContainer = document.getElementById('desk-plant');

function updatePlant() {
    // Stage 0: Pot only
    // Stage 1: Small stem (1 session)
    // Stage 2: Leaves (3 sessions)
    // Stage 3: Flower (5 sessions)
    let stage = 0;
    if (completedSessions >= 5) stage = 3;
    else if (completedSessions >= 3) stage = 2;
    else if (completedSessions >= 1) stage = 1;

    plantContainer.className = `plant-container stage-${stage}`;
}

function handleFocusComplete() {
    completedSessions++;
    localStorage.setItem('completedSessions', completedSessions);
    updatePlant();
}

// Initial update
updatePlant();
updateOrnaments();
autoSyncMood();

// Weather Switching
const weatherBtns = document.querySelectorAll('.weather-btn');
const weatherOverlay = document.getElementById('weather-overlay');

weatherBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        weatherBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        weatherOverlay.className = `weather-${btn.dataset.weather}`;
    });
});

// Guided Breathing
const breatheBtn = document.getElementById('breathe-btn');
let isBreathing = false;

breatheBtn.addEventListener('click', () => {
    isBreathing = !isBreathing;
    if (isBreathing) {
        document.body.classList.add('breathing');
        breatheBtn.style.background = 'rgba(255, 255, 255, 0.8)';
        setTimeout(() => {
            isBreathing = false;
            document.body.classList.remove('breathing');
            breatheBtn.style.background = '';
        }, 60000); // 1 minute
    } else {
        document.body.classList.remove('breathing');
        breatheBtn.style.background = '';
    }
});

// Petting & Happiness
companionEl.addEventListener('click', (e) => {
    // Create particles
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = Math.random() > 0.5 ? '❤️' : '✨';
    particle.style.left = `${e.clientX}px`;
    particle.style.top = `${e.clientY}px`;

    const tx = (Math.random() - 0.5) * 200;
    const ty = -Math.random() * 200;
    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);

    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
});

// Time Sync Logic
function autoSyncMood() {
    const hours = new Date().getHours();
    let mood = 'day';
    if (hours >= 5 && hours < 11) mood = 'morning';
    else if (hours >= 11 && hours < 18) mood = 'day';
    else mood = 'night';

    // Set initial mood
    deskScene.className = `desk-scene theme-${mood}`;
    // Update active button
    moodBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mood === mood);
    });
}

// Ornament Unlocking
function updateOrnaments() {
    if (completedSessions >= 2) document.getElementById('tea-cup').classList.remove('hidden');
    if (completedSessions >= 10) document.getElementById('bonsai').classList.remove('hidden');
}

// Extra animation for companion jump
const style = document.createElement('style');
style.textContent = `
    @keyframes jump {
        0%, 100% { transform: translateY(0) scale(1.05); }
        50% { transform: translateY(-30px) scale(0.95); }
    }
    @keyframes float {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50% { transform: translateY(-10px) rotate(2deg); }
    }
`;
document.head.appendChild(style);
