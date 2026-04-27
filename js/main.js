// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') !== '#') {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// Project Card Interactions
// ============================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach((card, index) => {
    // Staggered animation on load
    card.style.animation = `fadeInUp 0.8s ease ${index * 0.1}s both`;
});

// ============================================
// Clickable Card Navigation
// ============================================
const clickableCards = document.querySelectorAll('.clickable-card');

clickableCards.forEach(card => {
    card.addEventListener('click', function() {
        const targetSection = this.getAttribute('data-target');
        if (targetSection) {
            showSection(targetSection);
        }
    });
});

// ============================================
// Section Navigation Functions
// ============================================
function showSection(sectionId) {
    // Hide all sections
    const allSections = document.querySelectorAll('.section');
    allSections.forEach(section => {
        section.classList.add('hidden-section');
        section.classList.remove('main-section');
    });
    
    // Show target section
    const targetSection = document.querySelector(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden-section');
        targetSection.classList.add('main-section');
        
        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

function showMainSection() {
    // Hide project sections
    const projectSections = document.querySelectorAll('#games-section, #films-section');
    projectSections.forEach(section => {
        section.classList.add('hidden-section');
        section.classList.remove('main-section');
    });
    
    // Show main content sections
    const mainSections = document.querySelectorAll('.section:not(#games-section):not(#films-section)');
    mainSections.forEach(section => {
        section.classList.remove('hidden-section');
        section.classList.add('main-section');
    });
    
    // Smooth scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ============================================
// Skills Filter (Interactive)
// ============================================
const skillItems = document.querySelectorAll('.skills-list li');

skillItems.forEach(skill => {
    skill.addEventListener('click', function() {
        const category = this.className;
        
        // Toggle highlighting
        this.style.opacity = this.style.opacity === '0.5' ? '1' : '0.5';
        
        // Optional: Could filter projects by skill category here
        console.log(`Selected skill category: ${category}`);
    });
});

// ============================================
// Intersection Observer for Scroll Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections and cards
document.querySelectorAll('.section, .card').forEach(element => {
    observer.observe(element);
});

// ============================================
// Timeline Item Animations
// ============================================
const timelineItems = document.querySelectorAll('.timeline-item');

timelineItems.forEach((item, index) => {
    item.style.animation = `fadeInUp 0.8s ease ${index * 0.2}s both`;
});

// ============================================
// Keyboard Navigation (Improved Accessibility)
// ============================================
document.addEventListener('keydown', (e) => {
    // Skip to main content with 's' key
    if (e.key === 's' || e.key === 'S') {
        document.querySelector('.container').focus();
    }
});

// ============================================
// Performance Optimization
// ============================================
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll handlers here
    });
});

console.log('✨ Portfolio JavaScript loaded successfully!');
