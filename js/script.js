// Portfolio interactions: mobile menu, theme toggle, filters, modal, scroll reveal

(function () {
    const doc = document.documentElement;
    const byId = (id) => document.getElementById(id);
    const qs = (sel, el = document) => el.querySelector(sel);
    const qsa = (sel, el = document) => Array.from(el.querySelectorAll(sel));

    // Year in footer
    const yearEl = byId('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile menu toggle
    const menuBtn = byId('menuToggle');
    const navList = byId('navList');
    if (menuBtn && navList) {
        const toggleMenu = () => {
            const open = navList.classList.toggle('is-open');
            menuBtn.setAttribute('aria-expanded', String(open));
        };
        menuBtn.addEventListener('click', toggleMenu);
        qsa('a', navList).forEach((a) => a.addEventListener('click', () => {
            navList.classList.remove('is-open');
            menuBtn.setAttribute('aria-expanded', 'false');
        }));
    }

    // Theme toggle persisted in localStorage
    const THEME_KEY = 'preferred-theme';
    const themeBtn = byId('themeToggle');
    const setTheme = (mode) => { doc.setAttribute('data-theme', mode); localStorage.setItem(THEME_KEY, mode); };
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) setTheme(saved);
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = doc.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            setTheme(current);
        });
    }

    // Project filters
    const filterButtons = qsa('.filter');
    const cards = qsa('.project');
    const applyFilter = (tag) => {
        cards.forEach((card) => {
            const tags = (card.getAttribute('data-tags') || '').split(/\s+/);
            const visible = tag === 'all' || tags.includes(tag);
            card.style.display = visible ? '' : 'none';
        });
    };
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            applyFilter(btn.dataset.filter || 'all');
        });
    });

    // Modal for project details
    const modal = byId('projectModal');
    const modalClose = modal ? qs('.modal__close', modal) : null;
    const modalImg = modal ? qs('.modal__img', modal) : null;
    const modalTitle = modal ? qs('#modalTitle', modal) : null;
    const modalDesc = modal ? qs('#modalDesc', modal) : null;
    const modalLive = modal ? qs('#modalLive', modal) : null;
    const modalCode = modal ? qs('#modalCode', modal) : null;

    const PROJECTS = {
        1: { title: 'Projet Web 1', desc: 'Application e-commerce rapide et accessible.', img: 'assets/project-1.svg', live: '#', code: '#' },
        2: { title: 'Projet Mobile', desc: 'App mobile multiplateforme.', img: 'assets/project-2.svg', live: '#', code: '#' },
        3: { title: 'Projet Web 2', desc: 'Site vitrine optimisé SEO.', img: 'assets/project-3.svg', live: '#', code: '#' },
    };

    const openModal = (id) => {
        const data = PROJECTS[id];
        if (!modal || !data) return;
        modalImg.src = data.img;
        modalImg.alt = data.title;
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;
        modalLive.href = data.live;
        modalCode.href = data.code;
        modal.hidden = false;
        modalClose?.focus();
        document.body.style.overflow = 'hidden';
    };
    const closeModal = () => { if (!modal) return; modal.hidden = true; document.body.style.overflow = ''; };

    qsa('.open-modal').forEach((btn) => btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-project');
        openModal(id);
    }));
    modalClose?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

    // Scroll reveal using IntersectionObserver
    const revealEls = qsa('[data-reveal]');
    if ('IntersectionObserver' in window && revealEls.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        revealEls.forEach((el) => io.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }
})();


