/* ============================================================
   DevOps Roadmap 2026 — Interactive Script
   ============================================================ */

(function () {
    'use strict';

    // ===== Phase Data =====
    const PHASES = [
        { id: 1,  icon: '🐧', title: 'Linux & OS Fundamentals' },
        { id: 2,  icon: '🌐', title: 'Networking & Security' },
        { id: 3,  icon: '🐍', title: 'Programming & Scripting' },
        { id: 4,  icon: '📦', title: 'Version Control (Git)' },
        { id: 5,  icon: '🐳', title: 'Containerization' },
        { id: 6,  icon: '☸️', title: 'Kubernetes' },
        { id: 7,  icon: '🔄', title: 'CI/CD Pipelines' },
        { id: 8,  icon: '🏗️', title: 'Infrastructure as Code' },
        { id: 9,  icon: '☁️', title: 'Cloud Providers' },
        { id: 10, icon: '📊', title: 'Monitoring & Observability' },
        { id: 11, icon: '🚀', title: 'GitOps & Delivery' },
        { id: 12, icon: '🛡️', title: 'DevSecOps' },
        { id: 13, icon: '🏭', title: 'Platform Eng. & SRE' },
        { id: 14, icon: '🤖', title: 'AI-Powered DevOps' },
    ];

    // ===== DOM References =====
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const navbar = $('#navbar');
    const searchInput = $('#searchInput');
    const overviewGrid = $('#overviewGrid');
    const sidebarList = $('#sidebarList');
    const backToTop = $('#backToTop');
    const progressRing = $('#progressRing');
    const progressText = $('#progressText');
    const toggleTheme = $('#toggleTheme');
    const particlesContainer = $('#particles');

    // ===== Particles =====
    function createParticles() {
        const count = Math.min(35, Math.floor(window.innerWidth / 40));
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            p.style.left = `${Math.random() * 100}%`;
            p.style.width = p.style.height = `${2 + Math.random() * 3}px`;
            p.style.animationDuration = `${12 + Math.random() * 20}s`;
            p.style.animationDelay = `${Math.random() * 15}s`;
            p.style.background = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'][Math.floor(Math.random() * 5)];
            particlesContainer.appendChild(p);
        }
    }

    // ===== Overview Grid =====
    function buildOverview() {
        overviewGrid.innerHTML = PHASES.map(p =>
            `<a href="#phase-${p.id}" class="overview-item">
                <div class="overview-num">${String(p.id).padStart(2, '0')}</div>
                <span class="overview-label">${p.title}</span>
            </a>`
        ).join('');
    }

    // ===== Sidebar =====
    function buildSidebar() {
        sidebarList.innerHTML = PHASES.map(p =>
            `<li>
                <a href="#phase-${p.id}" data-phase="${p.id}">
                    <span class="sidebar-num">${String(p.id).padStart(2, '0')}</span>
                    ${p.title}
                </a>
            </li>`
        ).join('');
    }

    // ===== Card Toggle =====
    function initCards() {
        $$('.card-header').forEach(header => {
            header.addEventListener('click', () => {
                const card = header.closest('.card');
                card.classList.toggle('open');
            });
        });
    }

    // ===== Checkbox / Progress =====
    function initCheckboxes() {
        const checks = $$('.card-check input[type="checkbox"]');
        const total = checks.length;

        // Load saved state
        checks.forEach(cb => {
            const id = cb.dataset.id;
            if (localStorage.getItem(`devops-${id}`) === '1') {
                cb.checked = true;
                cb.closest('.card').classList.add('completed');
            }
        });

        // Save on change
        checks.forEach(cb => {
            cb.addEventListener('change', () => {
                const id = cb.dataset.id;
                if (cb.checked) {
                    localStorage.setItem(`devops-${id}`, '1');
                    cb.closest('.card').classList.add('completed');
                } else {
                    localStorage.removeItem(`devops-${id}`);
                    cb.closest('.card').classList.remove('completed');
                }
                updateProgress();
            });
        });

        function updateProgress() {
            const done = $$('.card-check input:checked').length;
            const pct = Math.round((done / total) * 100);
            const circumference = 2 * Math.PI * 18;
            const offset = circumference - (pct / 100) * circumference;
            progressRing.style.strokeDashoffset = offset;
            progressText.textContent = `${pct}%`;
        }
        updateProgress();
    }

    // ===== Search =====
    function initSearch() {
        let debounceTimer;
        searchInput.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(performSearch, 200);
        });

        // Ctrl+K shortcut
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput.focus();
            }
            if (e.key === 'Escape') {
                searchInput.value = '';
                performSearch();
                searchInput.blur();
            }
        });

        function performSearch() {
            const query = searchInput.value.trim().toLowerCase();
            const cards = $$('.card');

            if (!query) {
                cards.forEach(c => {
                    c.classList.remove('search-highlight', 'search-hidden');
                });
                $$('.phase').forEach(p => p.style.display = '');
                return;
            }

            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(query)) {
                    card.classList.add('search-highlight');
                    card.classList.remove('search-hidden');
                    card.classList.add('open');
                } else {
                    card.classList.add('search-hidden');
                    card.classList.remove('search-highlight');
                }
            });

            // Hide phases that have no visible cards
            $$('.phase').forEach(phase => {
                const visibleCards = phase.querySelectorAll('.card:not(.search-hidden)');
                phase.style.display = visibleCards.length ? '' : 'none';
            });
        }
    }

    // ===== Scroll Animations =====
    function initScrollObserver() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
        );

        $$('.phase').forEach(phase => observer.observe(phase));
    }

    // ===== Active Phase Tracking =====
    function initPhaseTracking() {
        const phases = $$('.phase');
        const sidebarLinks = $$('.sidebar-list a');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.dataset.phase;
                        sidebarLinks.forEach(a => a.classList.remove('active'));
                        const active = $(`.sidebar-list a[data-phase="${id}"]`);
                        if (active) active.classList.add('active');
                    }
                });
            },
            { threshold: 0.2, rootMargin: '-80px 0px -60% 0px' }
        );

        phases.forEach(p => observer.observe(p));
    }

    // ===== Navbar Scroll Effect =====
    function initNavbarScroll() {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    navbar.classList.toggle('scrolled', window.scrollY > 60);
                    backToTop.classList.toggle('visible', window.scrollY > 600);
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // ===== Back to Top =====
    function initBackToTop() {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== Theme Toggle =====
    function initTheme() {
        const saved = localStorage.getItem('devops-theme');
        if (saved) {
            document.documentElement.setAttribute('data-theme', saved);
        }

        toggleTheme.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('devops-theme', next);
        });
    }

    // ===== Counter Animation =====
    function initCounters() {
        const counters = $$('.stat-number');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const target = parseInt(el.dataset.count);
                        animateCounter(el, target);
                        observer.unobserve(el);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach(c => observer.observe(c));
    }

    function animateCounter(el, target) {
        const duration = 1500;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * ease) + (target >= 100 ? '+' : '');
            if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
    }

    // ===== Smooth Anchor Scrolling =====
    function initSmoothScroll() {
        document.addEventListener('click', (e) => {
            const anchor = e.target.closest('a[href^="#"]');
            if (!anchor) return;
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    // ===== Keyboard Navigation =====
    function initKeyboardNav() {
        document.addEventListener('keydown', (e) => {
            // Press 'T' to toggle all cards
            if (e.key === 't' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
                const cards = $$('.card');
                const allOpen = [...cards].every(c => c.classList.contains('open'));
                cards.forEach(c => c.classList.toggle('open', !allOpen));
            }
        });
    }

    // ===== Smooth Reveal on Scroll for Cert Cards =====
    function initCertAnimation() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, idx) => {
                    if (entry.isIntersecting) {
                        entry.target.style.transitionDelay = `${idx * 0.05}s`;
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        $$('.cert-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(24px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(card);
        });
    }

    // ===== Initialize Everything =====
    function init() {
        createParticles();
        buildOverview();
        buildSidebar();
        initCards();
        initCheckboxes();
        initSearch();
        initScrollObserver();
        initPhaseTracking();
        initNavbarScroll();
        initBackToTop();
        initTheme();
        initCounters();
        initSmoothScroll();
        initKeyboardNav();
        initCertAnimation();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
