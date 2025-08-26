let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(n) {
    slides[currentSlide].classList.remove('active');
    currentSlide = n;
    slides[currentSlide].classList.add('active');
    
    document.getElementById('current-slide').textContent = currentSlide + 1;
    
    // Update navigation buttons
    document.getElementById('prev-btn').disabled = currentSlide === 0;
    document.getElementById('next-btn').disabled = currentSlide === totalSlides - 1;
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        showSlide(currentSlide + 1);
    }
}

function previousSlide() {
    if (currentSlide > 0) {
        showSlide(currentSlide - 1);
    }
}

// Initialize the presentation when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Show the first slide
    showSlide(0);
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'ArrowRight':
            case ' ':
                e.preventDefault();
                nextSlide();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                previousSlide();
                break;
            case 'Home':
                e.preventDefault();
                showSlide(0);
                break;
            case 'End':
                e.preventDefault();
                showSlide(totalSlides - 1);
                break;
        }
    });
});

// Add touch/swipe support for mobile devices
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - go to next slide
            nextSlide();
        } else {
            // Swipe right - go to previous slide
            previousSlide();
        }
    }
}

// Add click navigation on slide content (optional)
document.addEventListener('click', function(e) {
    // Only navigate if clicking on the slide content, not buttons
    if (e.target.classList.contains('slide') || e.target.closest('.slide')) {
        if (!e.target.classList.contains('nav-btn') && !e.target.closest('.nav-btn')) {
            const rect = e.target.getBoundingClientRect ? e.target.getBoundingClientRect() : e.target.closest('.slide').getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const slideWidth = rect.width;
            
            // Click on right half = next slide, left half = previous slide
            if (clickX > slideWidth / 2) {
                nextSlide();
            } else {
                previousSlide();
            }
        }
    }
});