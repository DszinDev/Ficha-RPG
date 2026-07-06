/* ============================================
   ALEX ZHUKOV RPG - INTERACTIVE SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollAnimations();
    initHeader();
    initMobileNav();
    initRedacted();
    initNavHighlight();
    initAttributeAnimations();
    initSkillAnimations();
    initEditableSaving();
});

/* --- PARTICLE SYSTEM --- */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.3;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.fadeDirection = Math.random() > 0.5 ? 1 : -1;
            this.fadeSpeed = Math.random() * 0.005 + 0.001;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.opacity += this.fadeDirection * this.fadeSpeed;

            if (this.opacity >= 0.5) this.fadeDirection = -1;
            if (this.opacity <= 0.05) this.fadeDirection = 1;

            if (this.x < 0 || this.x > canvas.width ||
                this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(212, 166, 54, ${this.opacity})`;
            ctx.fill();
        }
    }

    const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(212, 166, 54, ${0.03 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }

        animationId = requestAnimationFrame(animate);
    }

    animate();
}

/* --- SCROLL ANIMATIONS --- */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const delay = index * 100;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
            }
        });
    }, observerOptions);

    // Observe elements
    const animElements = document.querySelectorAll(
        '.attr-card, .skill-category, .trait-card, .note-card, .combat-stat-card, .timeline-item'
    );

    animElements.forEach(el => observer.observe(el));
}

/* --- HEADER SCROLL EFFECT --- */
function initHeader() {
    const header = document.getElementById('main-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

/* --- MOBILE NAV --- */
function initMobileNav() {
    const toggle = document.getElementById('menu-toggle');
    const overlay = document.getElementById('mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        overlay.classList.toggle('open');
        document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* --- REDACTED TEXT --- */
function initRedacted() {
    const redactedElements = document.querySelectorAll('.redacted');

    redactedElements.forEach(el => {
        el.addEventListener('click', () => {
            el.classList.toggle('revealed');
        });
    });
}

/* --- NAV HIGHLIGHT --- */
function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-80px 0px 0px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.dataset.section === sectionId);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/* --- ATTRIBUTE BAR ANIMATIONS --- */
function initAttributeAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.attr-fill, .skill-fill');
                fills.forEach(fill => {
                    const width = fill.dataset.width;
                    setTimeout(() => {
                        fill.style.width = width + '%';
                    }, 300);
                });
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('#attributes, #skills').forEach(section => {
        observer.observe(section);
    });
}

/* --- SKILL ANIMATIONS --- */
function initSkillAnimations() {
    // Skill items hover effect with description expand
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        const desc = item.querySelector('.skill-desc');
        if (desc) {
            desc.style.maxHeight = '0';
            desc.style.overflow = 'hidden';
            desc.style.transition = 'max-height 0.4s ease, opacity 0.4s ease';
            desc.style.opacity = '0';
        }

        item.addEventListener('mouseenter', () => {
            if (desc) {
                desc.style.maxHeight = '200px';
                desc.style.opacity = '1';
            }
        });

        item.addEventListener('mouseleave', () => {
            if (desc) {
                desc.style.maxHeight = '0';
                desc.style.opacity = '0';
            }
        });
    });
}

/* --- TYPEWRITER EFFECT for Mission Text --- */
function typeWriter(element, text, speed = 30) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Apply typewriter to mission text when visible
const missionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const missionText = entry.target.querySelector('.mission-text');
            if (missionText && !missionText.dataset.typed) {
                const text = missionText.textContent;
                missionText.dataset.typed = 'true';
                typeWriter(missionText, text, 25);
            }
            missionObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const mysteryNote = document.querySelector('.mystery-note');
if (mysteryNote) {
    missionObserver.observe(mysteryNote);
}

/* --- LOCAL STORAGE SAVING --- */
function initEditableSaving() {
    const editables = document.querySelectorAll('[contenteditable="true"]');
    
    // Load saved data
    editables.forEach(el => {
        const key = el.getAttribute('data-save');
        if (key && localStorage.getItem(key)) {
            el.innerHTML = localStorage.getItem(key);
        }
        
        // Save on input/blur
        el.addEventListener('blur', () => {
            localStorage.setItem(key, el.innerHTML);
            
            // Special handling for HP/MP bars to update visually
            if (key === 'stat-hp' || key === 'stat-hp-max' || key === 'stat-mp' || key === 'stat-mp-max') {
                updateBars();
            }
        });
    });

    // Load toggle state
    const toggles = document.querySelectorAll('.skill-trained');
    toggles.forEach(el => {
        const key = el.getAttribute('data-save');
        if (key && localStorage.getItem(key)) {
            const isTrained = localStorage.getItem(key) === 'true';
            if (isTrained) {
                el.innerText = '[+]';
                el.closest('.skill-row').classList.add('trained');
            } else {
                el.innerText = '[ ]';
                el.closest('.skill-row').classList.remove('trained');
            }
        }
    });

    // Initial bar update
    updateBars();
}

window.toggleTrained = function(element) {
    const row = element.closest('.skill-row');
    const isTrained = row.classList.toggle('trained');
    element.innerText = isTrained ? '[+]' : '[ ]';
    
    const key = element.getAttribute('data-save');
    if (key) {
        localStorage.setItem(key, isTrained);
    }
}

function updateBars() {
    const hpCurrent = parseFloat(document.querySelector('[data-save="stat-hp"]').innerText) || 0;
    const hpMax = parseFloat(document.querySelector('[data-save="stat-hp-max"]').innerText) || 1;
    const hpPercent = Math.max(0, Math.min(100, (hpCurrent / hpMax) * 100));
    
    const hpFill = document.querySelector('.hp-card .combat-ring-fill');
    if (hpFill) {
        // Circumference is ~327 for r=52
        const offset = 327 - (327 * hpPercent / 100);
        hpFill.style.strokeDashoffset = offset;
    }

    const mpCurrent = parseFloat(document.querySelector('[data-save="stat-mp"]').innerText) || 0;
    const mpMax = parseFloat(document.querySelector('[data-save="stat-mp-max"]').innerText) || 1;
    const mpPercent = Math.max(0, Math.min(100, (mpCurrent / mpMax) * 100));
    
    const mpFill = document.querySelector('.mp-card .combat-ring-fill');
    if (mpFill) {
        const offset = 327 - (327 * mpPercent / 100);
        mpFill.style.strokeDashoffset = offset;
    }
}
