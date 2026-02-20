// Shogi Educational Website - Animations & Interactivity

document.addEventListener('DOMContentLoaded', () => {
    initSnowfall();
    initParticles();
    initScrollAnimations();
    initNavigation();
    initHeroAnimations();
});

// ============================================
// Snowfall Effect
// ============================================
function initSnowfall() {
    const canvas = document.getElementById('snowfall');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let snowflakes = [];
    const snowflakeCount = 150;
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createSnowflake() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            radius: Math.random() * 3 + 1,
            speed: Math.random() * 1 + 0.5,
            wind: Math.random() * 0.5 - 0.25,
            opacity: Math.random() * 0.5 + 0.3,
            oscillation: Math.random() * Math.PI * 2
        };
    }
    
    function initSnowflakes() {
        snowflakes = [];
        for (let i = 0; i < snowflakeCount; i++) {
            const flake = createSnowflake();
            flake.y = Math.random() * canvas.height;
            snowflakes.push(flake);
        }
    }
    
    function drawSnowflake(flake) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();
        
        // Add glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
    }
    
    function updateSnowflake(flake) {
        flake.y += flake.speed;
        flake.x += Math.sin(flake.oscillation) * 0.3 + flake.wind;
        flake.oscillation += 0.02;
        
        // Reset snowflake when it goes off screen
        if (flake.y > canvas.height + 10) {
            flake.y = -10;
            flake.x = Math.random() * canvas.width;
        }
        if (flake.x > canvas.width + 10) {
            flake.x = -10;
        }
        if (flake.x < -10) {
            flake.x = canvas.width + 10;
        }
    }
    
    function animateSnowfall() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        snowflakes.forEach(flake => {
            updateSnowflake(flake);
            drawSnowflake(flake);
        });
        
        ctx.shadowBlur = 0;
        requestAnimationFrame(animateSnowfall);
    }
    
    // Initialize
    resizeCanvas();
    initSnowflakes();
    animateSnowfall();
    
    // Handle resize
    window.addEventListener('resize', () => {
        resizeCanvas();
    });
}

// ============================================
// Floating Particles
// ============================================
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 4 + 2;
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 10;
        
        particle.style.cssText = `
            left: ${left}%;
            width: ${size}px;
            height: ${size}px;
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
        `;
        
        container.appendChild(particle);
    }
}

// ============================================
// Scroll Animations
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Select all elements with animation classes
    const animatedElements = document.querySelectorAll('.glass-card, .section-header, .piece-category, .timeline-item, .rule-box, .strategy-card, .zone-card, .info-box');
    
    animatedElements.forEach((el, index) => {
        el.classList.add('animate-on-scroll');
        el.style.transitionDelay = `${(index % 5) * 0.1}s`;
        observer.observe(el);
    });
}

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Toggle mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.glass-nav').offsetHeight;
                const targetPosition = target.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navbar background on scroll
    const navbar = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(26, 26, 46, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.1)';
            navbar.style.backdropFilter = 'blur(20px)';
        }
    });
}

// ============================================
// Hero Animations
// ============================================
function initHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');
    if (!heroContent) return;
    
    // Animate title
    const title = heroContent.querySelector('h1');
    if (title) {
        title.style.opacity = '0';
        title.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            title.style.transition = 'all 1s ease-out';
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Animate subtitle
    const subtitle = heroContent.querySelector('h2');
    if (subtitle) {
        subtitle.style.opacity = '0';
        subtitle.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            subtitle.style.transition = 'all 1s ease-out';
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translateY(0)';
        }, 600);
    }
    
    // Animate tagline
    const tagline = heroContent.querySelector('.tagline');
    if (tagline) {
        tagline.style.opacity = '0';
        tagline.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            tagline.style.transition = 'all 1s ease-out';
            tagline.style.opacity = '1';
            tagline.style.transform = 'translateY(0)';
        }, 900);
    }
    
    // Animate buttons
    const buttons = heroContent.querySelector('.hero-buttons');
    if (buttons) {
        buttons.style.opacity = '0';
        buttons.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            buttons.style.transition = 'all 1s ease-out';
            buttons.style.opacity = '1';
            buttons.style.transform = 'translateY(0)';
        }, 1200);
    }
    
    // Animate floating pieces
    const floatingPieces = document.querySelectorAll('.floating-piece');
    floatingPieces.forEach((piece, index) => {
        piece.style.opacity = '0';
        piece.style.transform = 'scale(0.5)';
        
        setTimeout(() => {
            piece.style.transition = 'all 0.8s ease-out';
            piece.style.opacity = '0.15';
            piece.style.transform = 'scale(1)';
        }, 1500 + (index * 200));
    });
}

// ============================================
// Parallax Effect for Hero Decoration
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const floatingPieces = document.querySelectorAll('.floating-piece');
    
    floatingPieces.forEach((piece, index) => {
        const speed = 0.1 + (index * 0.05);
        piece.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================================
// Smooth reveal for sections
// ============================================
const revealSections = document.querySelectorAll('.content-section');

window.addEventListener('scroll', () => {
    revealSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight * 0.85) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// ============================================
// Add hover effects to pieces
// ============================================
document.querySelectorAll('.piece-display').forEach(piece => {
    piece.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    piece.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// ============================================
// Timeline animation on scroll
// ============================================
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// Trigger timeline animation when history section is visible
const historySection = document.getElementById('history');
if (historySection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateTimeline();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(historySection);
}

// ============================================
// Console welcome message
// ============================================
console.log(`
    將棋 - Shogi
    ====================
    Welcome to the Shogi educational website!
    
    基本的な將棋のルール:
    - 9x9の盤面
    - 先行 (Sente) が先手
    - 相手の王手を掛ければ勝利
    - 取った駒を自分の駒として再利用可
    
    Have fun learning Shogi!
`);
