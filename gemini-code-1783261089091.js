// ==========================================================================
// CENTRAL CONTROLLER ENGINE & YT AUDIO CONFIGURATION
// ==========================================================================
let ytPlayer = null;

// Load the YouTube Iframe Player API script asynchronously
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// This function automatically runs once the YouTube API library downloads
function onYouTubeIframeAPIReady() {
    ytPlayer = new YT.Player('yt-player', {
        height: '0',
        width: '0',
        // ==================================================================
        // REPLACE MUSIC HERE
        // Swap out the videoId value below with your chosen audio track ID
        // ==================================================================
        videoId: 'kZFZEgOrGw0', 
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'playlist': 'kZFZEgOrGw0', // Required for native looping context
            'start': 12,               // Match the timestamp start constraints
            'modestbranding': 1
        },
        events: {
            'onReady': () => console.log("Ambient music track context mounted.")
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initPasswordGateway();
});

function navigateTo(targetPageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    const destination = document.getElementById(targetPageId);
    if (destination) {
        destination.classList.add('active');
        
        if (targetPageId === 'page-home') {
            triggerHomeSequence();
        } else if (targetPageId === 'page-ending') {
            triggerEndingSequence();
        }
    }
}

// ==========================================================================
// PAGE 1: PASSCODE CONTROLLER
// ==========================================================================
function initPasswordGateway() {
    const unlockBtn = document.getElementById('btn-unlock');
    const pinInput = document.getElementById('pin-input');
    const errorMsg = document.getElementById('password-error');
    const correctPin = "1707";

    const verifyAction = () => {
        if (pinInput.value === correctPin) {
            errorMsg.textContent = "";
            navigateTo('page-loading');
            startLoadingSequence();
        } else {
            errorMsg.textContent = "Oops... try today's date 🤍";
            pinInput.value = "";
            pinInput.focus();
        }
    };

    unlockBtn.addEventListener('click', verifyAction);
    pinInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') verifyAction(); });
}

// ==========================================================================
// PAGE 2: LOADER PIPELINE
// ==========================================================================
function startLoadingSequence() {
    setTimeout(() => {
        // Fire audio stream within a user-interaction block to clear mobile/desktop autoplay blocks
        if (ytPlayer && typeof ytPlayer.playVideo === 'function') {
            ytPlayer.playVideo();
        }
        navigateTo('page-home');
    }, 3000);
}

// ==========================================================================
// PAGE 3: HOME DASHBOARD CHRONOMETER
// ==========================================================================
let counterExecuted = false;

function triggerHomeSequence() {
    if (counterExecuted) return;
    counterExecuted = true;

    const counterElement = document.getElementById('age-counter');
    const tagline = document.getElementById('home-tagline');
    const menuGrid = document.getElementById('home-menu');
    
    let currentCount = 0;
    const maxTarget = 27;
    const duration = 1500; 
    const executionStep = duration / maxTarget;

    const counterInterval = setInterval(() => {
        currentCount++;
        counterElement.textContent = currentCount;
        
        if (currentCount >= maxTarget) {
            clearInterval(counterInterval);
            setTimeout(() => {
                tagline.classList.add('show');
                setTimeout(() => {
                    menuGrid.classList.remove('hidden');
                }, 600);
            }, 300);
        }
    }, executionStep);
}

// ==========================================================================
// PAGE 4: ENDING INTERACTION CANVAS
// ==========================================================================
function triggerEndingSequence() {
    const textLines = document.querySelectorAll('.ending-text');
    const finishBtn = document.getElementById('btn-finish');
    
    textLines.forEach(line => {
        const delay = parseFloat(line.getAttribute('data-delay')) || 0;
        setTimeout(() => line.classList.add('show'), delay * 1000);
    });

    initHeartsCanvasGenerator();
    setTimeout(() => {
        finishBtn.classList.remove('hidden');
        finishBtn.classList.add('fade-in');
    }, 5500);
}

function initHeartsCanvasGenerator() {
    const container = document.getElementById('hearts-container');
    if (!container || container.children.length > 0) return;

    setInterval(() => {
        if (document.getElementById('page-ending').classList.contains('active')) {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = Math.random() * 3 + 4 + 's'; 
            
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 7000);
        }
    }, 500);
}