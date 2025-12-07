// FilmScope Website - Interactive Functionality

// ========================================
// Navigation
// ========================================

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ========================================
// Smooth Scroll
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Intersection Observer for Fade-in Animations
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once visible
        }
    });
}, observerOptions);

// Observe all fade-in elements
const fadeElements = document.querySelectorAll('.fade-in');
fadeElements.forEach(element => {
    observer.observe(element);
});

// ========================================
// Download Button
// ========================================

const downloadBtn = document.getElementById('downloadBtn');

downloadBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // APK download URL
    const apkUrl = 'apk/FilmScope.apk';

    // Track download (optional analytics)
    console.log('Download initiated');

    // You can add analytics tracking here
    // Example: gtag('event', 'download', { 'event_category': 'APK' });

    // Create temporary link and trigger download
    const link = document.createElement('a');
    link.href = apkUrl;
    link.download = 'FilmScope-v1.0.0.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show download notification (optional)
    showDownloadNotification();
});

// Download notification function
function showDownloadNotification() {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(135deg, #E8E8E8 0%, #D0D0D0 100%);
    color: #0D0D0D;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(232, 232, 232, 0.4);
    font-family: 'Inter', sans-serif;
    font-weight: 600;
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;
    notification.textContent = 'Download started! Check your downloads folder.';

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ========================================
// Parallax Effect for Hero Section
// ========================================

const heroMockup = document.querySelector('.hero-mockup');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;

    if (heroMockup && scrolled < window.innerHeight) {
        heroMockup.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
});

// ========================================
// Dynamic Year in Footer
// ========================================

const copyrightText = document.querySelector('.footer-copyright');
if (copyrightText) {
    const currentYear = new Date().getFullYear();
    copyrightText.innerHTML = copyrightText.innerHTML.replace('2024', currentYear);
}

// ========================================
// Prevent Default on Social Links (Update with Real Links)
// ========================================

const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Remove this preventDefault when you add real social media links
        e.preventDefault();
        console.log('Social link clicked - Add your social media URLs in HTML');
    });
});

// ========================================
// Loading Animation
// ========================================

window.addEventListener('load', () => {
    // Add loaded class to body for any CSS transitions
    document.body.classList.add('loaded');

    // Trigger initial animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.classList.add('visible');
        }, 100);
    }
});

// ========================================
// Performance Optimization
// ========================================

// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function () {
        const context = this;
        const args = arguments;
        const later = function () {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll handler if needed
// const debouncedScroll = debounce(() => { /* scroll logic */ });
// window.addEventListener('scroll', debouncedScroll);

// ========================================
// Console Message
// ========================================

console.log('%cFilmScope', 'font-size: 24px; font-weight: bold; color: #E8E8E8;');
console.log('%cPowered by Kurdlogs', 'font-size: 14px; color: #A0A0A0;');
console.log('%cDiscover movies instantly across Kurdish and international platforms.', 'font-size: 12px; color: #707070;');
