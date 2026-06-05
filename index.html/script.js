document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Variables
    const bgMusic = document.getElementById('bg-music');
    const startBtn = document.getElementById('start-btn');
    const mainLottie = document.getElementById('main-lottie');
    const familyVideo = document.getElementById('family-video');
    const nextButtons = document.querySelectorAll('.next-btn');

    // Game Variables
    let taps = 0;
    const requiredTaps = 23;
    const tapBtn = document.getElementById('tap-btn');
    const heartFill = document.getElementById('heart-fill');
    const scoreText = document.getElementById('score-text');
    const gameNextBtn = document.getElementById('game-next-btn');

    // 2. Navigation Function
    function goToPage(targetPageId) {
        // Hide all pages
        document.querySelectorAll('.page-section').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show target page
        const targetPage = document.getElementById(targetPageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Auto pause video if they leave Page 4
        if (targetPageId !== 'page-4' && familyVideo) {
            familyVideo.pause();
        }
    }

    // 3. Start Button Logic (Triggers Music & Animation)
    startBtn.addEventListener('click', () => {
        // Play audio (requires user interaction first, which this click satisfies)
        bgMusic.play().catch(error => {
            console.log("Audio autoplay prevented by browser:", error);
        });

        // Go to animation page
        goToPage('page-anim');
        
        // Play the Lottie animation
        mainLottie.play();

        // When Lottie is done, go to Page 2
        // NOTE: If your custom lottie loops infinitely, we set a fallback timer of 4 seconds here.
        setTimeout(() => {
            goToPage('page-2');
        }, 4000); // 4000ms = 4 seconds. Adjust if your animation is longer.
    });

    // 4. Standard "Next" Buttons Logic
    nextButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = btn.getAttribute('data-target');
            goToPage(target);
        });
    });

    // 5. Mini Game Logic (Page 5)
    tapBtn.addEventListener('click', () => {
        if (taps < requiredTaps) {
            taps++;
            scoreText.innerText = `${taps} / ${requiredTaps}`;
            
            // Calculate scale (from 0 to 1)
            const scaleAmount = taps / requiredTaps;
            heartFill.style.transform = `scale(${scaleAmount})`;

            // Add a tiny bounce effect on tap
            heartFill.style.transition = 'transform 0.1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            setTimeout(() => {
                heartFill.style.transition = 'transform 0.3s ease';
            }, 100);

            // Check win condition
            if (taps === requiredTaps) {
                scoreText.innerText = "Love Meter Full! ❤️";
                gameNextBtn.classList.add('unlocked');
                gameNextBtn.innerText = "Read Final Message";
            }
        }
    });
});