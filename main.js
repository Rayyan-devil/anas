// Designify Studio - Premium Core Interactive Engine

document.addEventListener('DOMContentLoaded', () => {

    // 1. FAQ Accordion Handling
    const faqHeaders = document.querySelectorAll('.faq-header');

    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const currentNode = header.parentElement;
            const body = currentNode.querySelector('.faq-body');
            const isActive = currentNode.classList.contains('active');

            // Close all nodes first
            document.querySelectorAll('.faq-node').forEach(node => {
                node.classList.remove('active');
                node.querySelector('.faq-body').style.maxHeight = null;
            });

            // Toggle current node
            if (!isActive) {
                currentNode.classList.add('active');
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });

    // 2. Client Lead Form Mock Verification Pipeline
    const leadForm = document.getElementById('leadForm');
    const successAlert = document.getElementById('formSuccess');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Form inputs fetch
            const name = document.getElementById('userName').value.trim();
            const email = document.getElementById('userEmail').value.trim();
            const message = document.getElementById('userMsg').value.trim();

            if (name && email && message) {
                // Simulate operational API post delay
                const submitBtn = leadForm.querySelector('.submit-btn');
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Processing Request...';

                setTimeout(() => {
                    leadForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Send Secure Message <i class="fa-solid fa-paper-plane"></i>';
                    
                    // Show success block with fluid display
                    successAlert.style.display = 'block';
                    
                    setTimeout(() => {
                        successAlert.style.display = 'none';
                    }, 5000);
                }, 1200);
            }
        });
    }

    // 3. Dynamic Navbar Scroll Tracking Feature
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '12px 40px';
            navbar.style.background = 'rgba(6, 7, 10, 0.95)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        } else {
            navbar.style.padding = '20px 40px';
            navbar.style.background = 'rgba(6, 7, 10, 0.85)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 4. Theme toggle (dark / light) persisted in localStorage
    const themeToggle = document.getElementById('themeToggle');
    const rootHtml = document.documentElement;
    const savedTheme = localStorage.getItem('designify-theme');

    function applyTheme(theme) {
        if (theme === 'light') {
            rootHtml.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            rootHtml.removeAttribute('data-theme');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    }

    if (savedTheme) applyTheme(savedTheme);

    themeToggle && themeToggle.addEventListener('click', () => {
        const isLight = rootHtml.getAttribute('data-theme') === 'light';
        const next = isLight ? 'dark' : 'light';
        applyTheme(next);
        localStorage.setItem('designify-theme', next === 'light' ? 'light' : 'dark');
    });

    // 5. Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    mobileMenuBtn && mobileMenuBtn.addEventListener('click', () => {
        const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        mobileMenuBtn.setAttribute('aria-expanded', (!expanded).toString());
        navLinks.classList.toggle('mobile-active');
        // prevent background scroll when menu open
        if (navLinks.classList.contains('mobile-active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu when a nav link is clicked (improves UX)
    navLinks && navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            if (navLinks.classList.contains('mobile-active')) {
                navLinks.classList.remove('mobile-active');
                mobileMenuBtn && mobileMenuBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    });

    // Close mobile nav when pressing Escape or clicking outside
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('mobile-active')) {
            navLinks.classList.remove('mobile-active');
            mobileMenuBtn && mobileMenuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('click', (e) => {
        if (!navLinks || !mobileMenuBtn) return;
        if (!navLinks.classList.contains('mobile-active')) return;
        const target = e.target;
        if (!navLinks.contains(target) && !mobileMenuBtn.contains(target)) {
            navLinks.classList.remove('mobile-active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });

    // 6. Reveal on scroll using IntersectionObserver
    const reveals = document.querySelectorAll('section, .service-card-premium, .portfolio-item-premium, .stat-card');
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach(el => {
        el.classList.add('reveal');
        io.observe(el);
    });

    // 7. Active nav link tracking (simple)
    const navAnchors = document.querySelectorAll('.nav-links a');
    const sections = Array.from(navAnchors).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

    function updateActiveLink() {
        let idx = sections.findIndex(sec => sec.getBoundingClientRect().top > 0 && sec.getBoundingClientRect().top < window.innerHeight / 2);
        if (idx === -1) {
            idx = sections.length - 1;
        }
        navAnchors.forEach(a => a.classList.remove('active'));
        if (navAnchors[idx]) navAnchors[idx].classList.add('active');
    }

    updateActiveLink();
    window.addEventListener('scroll', throttle(updateActiveLink, 150));

    // Lightweight throttle helper
    function throttle(fn, wait) {
        let last = 0;
        return function (...args) {
            const now = Date.now();
            if (now - last >= wait) {
                last = now;
                fn.apply(this, args);
            }
        };
    }

    // 8. Animated stats counters and layout transition
    (function initStatsCounters() {
        const duration = 8000; // 8 seconds
        const statEls = document.querySelectorAll('.stat-value');
        const statsGrid = document.getElementById('statsGrid');

        if (!statEls.length || !statsGrid) return;

        function animate() {
            const start = performance.now();

            function frame(now) {
                const elapsed = Math.min(now - start, duration);
                const t = elapsed / duration; // 0..1
                statEls.forEach(el => {
                    const target = parseFloat(el.getAttribute('data-target')) || 0;
                    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
                    const suffix = el.getAttribute('data-suffix') || '';

                    // easeOutCubic for pleasing motion
                    const eased = 1 - Math.pow(1 - t, 3);
                    const current = target * eased;

                    if (decimals > 0) {
                        el.textContent = current.toFixed(decimals) + suffix;
                    } else {
                        el.textContent = Math.round(current).toString() + suffix;
                    }
                });

                if (elapsed < duration) {
                    requestAnimationFrame(frame);
                } else {
                    // ensure final values exact
                    statEls.forEach(el => {
                        const target = parseFloat(el.getAttribute('data-target')) || 0;
                        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
                        const suffix = el.getAttribute('data-suffix') || '';
                        el.textContent = (decimals > 0 ? target.toFixed(decimals) : Math.round(target)) + suffix;
                    });

                    // After counting completes, switch layout to 2x2 (or responsive appropriate)
                    applyStatsLayoutAfter();
                }
            }

            requestAnimationFrame(frame);
        }

        function applyStatsLayoutAfter() {
            // For small screens, switch to 2 columns (2x2). For wider, prefer 4 columns.
            const w = window.innerWidth;
            if (w < 576) {
                statsGrid.style.gridTemplateColumns = 'repeat(2, 1fr)';
            } else if (w < 992) {
                statsGrid.style.gridTemplateColumns = 'repeat(2, 1fr)';
            } else {
                statsGrid.style.gridTemplateColumns = 'repeat(4, 1fr)';
            }
        }

        // Start as single column (CSS already sets this), then begin animation on load
        // Slight delay to ensure paint
        setTimeout(animate, 80);
    })();
});