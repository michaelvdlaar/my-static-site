/* ============================================
   ReinBouw & Glas — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // --- Header scroll effect ---
    const header = document.getElementById('header');
    let lastScrollY = 0;

    function handleScroll() {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScrollY = scrollY;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();


    // --- Mobile navigation ---
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on nav link click
    document.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });


    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    // --- Scroll reveal animations ---
    var fadeElements = [];

    function setupFadeElements() {
        var selectors = [
            '.section-header',
            '.service-card',
            '.about-visual',
            '.about-content',
            '.process-step',
            '.cta-content',
            '.contact-info',
            '.contact-form-wrapper'
        ];

        selectors.forEach(function (selector) {
            document.querySelectorAll(selector).forEach(function (el) {
                el.classList.add('fade-in');
                fadeElements.push(el);
            });
        });

        // Add staggered delays to service cards
        document.querySelectorAll('.service-card').forEach(function (card, index) {
            card.classList.add('fade-in-delay-' + (index + 1));
        });

        // Add staggered delays to process steps
        document.querySelectorAll('.process-step').forEach(function (step, index) {
            step.classList.add('fade-in-delay-' + Math.min(index + 1, 3));
        });
    }

    function checkFadeElements() {
        fadeElements.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            var windowHeight = window.innerHeight;
            if (rect.top < windowHeight * 0.88) {
                el.classList.add('visible');
            }
        });
    }

    setupFadeElements();
    window.addEventListener('scroll', checkFadeElements, { passive: true });
    checkFadeElements();


    // --- Active nav link on scroll ---
    var sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        var scrollPos = window.scrollY + 120;
        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            var link = document.querySelector('.nav-link[href="#' + id + '"]');
            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    link.style.color = '';
                    link.style.fontWeight = '600';
                } else {
                    link.style.color = '';
                    link.style.fontWeight = '';
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });


    // --- Contact form handling ---
    var contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var btn = contactForm.querySelector('.btn');
        var originalHTML = btn.innerHTML;

        btn.innerHTML = 'Versturen...';
        btn.disabled = true;

        // Simulate form submission (replace with actual endpoint)
        setTimeout(function () {
            btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" fill="currentColor"/></svg> Bericht verstuurd!';
            btn.style.background = '#38a169';
            btn.style.borderColor = '#38a169';

            setTimeout(function () {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.disabled = false;
                contactForm.reset();
            }, 3000);
        }, 1000);
    });

});
