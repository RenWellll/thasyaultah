document.addEventListener('DOMContentLoaded', () => {
    const introScreen = document.getElementById('intro-screen');
    const mainScreen = document.getElementById('main-screen');
    const giftBtn = document.getElementById('open-gift-btn');

    // Handle Gift Click
    giftBtn.addEventListener('click', () => {
        // Play the birthday song
        const song = document.getElementById('hbd-song');
        if (song) {
            song.play().catch(e => console.log("Audio play failed:", e));
        }

        // Add open animation to gift
        giftBtn.classList.add('opened');

        // Shoot confetti from bottom center
        fireConfetti();

        // Wait a bit, then transition screens
        setTimeout(() => {
            introScreen.classList.remove('active');
            introScreen.classList.add('hidden');

            setTimeout(() => {
                // Remove intro from DOM flow
                introScreen.style.display = 'none';

                // Show main screen
                mainScreen.classList.remove('hidden');
                mainScreen.classList.add('active');

                // Start background floating hearts
                createFloatingHearts();
            }, 500); // Wait for fade out

        }, 800);
    });

    // Confetti Function
    function fireConfetti() {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // Fire from bottom left and right
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#b366ff', '#ffd54f', '#ffffff']
            }));
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#b366ff', '#ffd54f', '#ffffff']
            }));
        }, 250);

        // Center burst
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#b366ff', '#ffd54f', '#ffffff']
        });
    }

    // Floating Hearts Background
    function createFloatingHearts() {
        const container = document.getElementById('hearts-container');
        const heartSymbols = ['❤️', '💖', '✨', '💕'];

        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');

            // Randomize heart properties
            const randomSymbol = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.innerText = randomSymbol;

            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4s to 7s
            heart.style.fontSize = Math.random() * 15 + 10 + 'px'; // 10px to 25px

            container.appendChild(heart);

            // Remove after animation completes to keep DOM clean
            setTimeout(() => {
                heart.remove();
            }, 7000);

        }, 400); // create a heart every 400ms
    }
});
