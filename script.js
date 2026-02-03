// Simple script for button navigation (Page 1 to Page 2)
document.addEventListener('DOMContentLoaded', function() {
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            window.location.href = 'page2.html';
        });
    }
    
    // Optional: Ensure music plays on Page 2 (handles browser autoplay restrictions)
    const bgMusic = document.getElementById('bgMusic');
    if (bgMusic) {
        bgMusic.volume = 0.3; // Low volume for subtlety
        // Note: Autoplay may be blocked; this is a fallback
        document.addEventListener('click', function() {
            bgMusic.play();
        });
    }
});