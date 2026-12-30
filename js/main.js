/* =========================================================
   Md. Sorup Rohan: portfolio scripts (no dependencies)
   ========================================================= */
(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Theme toggle ---------- */
    const themeBtn = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

    const currentTheme = () =>
        root.getAttribute('data-theme') || (prefersDark.matches ? 'dark' : 'light');

    const syncThemeLabel = () => {
        const next = currentTheme() === 'dark' ? 'light' : 'dark';
        themeBtn.setAttribute('aria-label', `Switch to ${next} mode`);
    };

    themeBtn.addEventListener('click', () => {
        const next = currentTheme() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
        syncThemeLabel();
    });
    syncThemeLabel();

    /* ---------- Mobile menu ---------- */
    const menuBtn = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    const setMenu = (open) => {
        navLinks.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('is-open')));
    navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav')) setMenu(false);
    });

    /* ---------- Header border + back-to-top on scroll ---------- */
    const header = document.querySelector('.site-header');
    const toTop = document.getElementById('to-top');

    const onScroll = () => {
        const y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 8);
        toTop.classList.toggle('is-visible', y > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

    /* ---------- Project filters + "show all" ---------- */
    const grid = document.getElementById('projects-grid');
    const projects = [...grid.querySelectorAll('.project')];
    const filterBtns = [...document.querySelectorAll('.filter')];
    const showMore = document.getElementById('show-more');
    let activeFilter = 'all';
    let expanded = false;

    const renderProjects = () => {
        projects.forEach((card) => {
            const cats = card.dataset.category.split(' ');
            const matches = activeFilter === 'all' || cats.includes(activeFilter);
            // In the "All" view, only featured projects show until expanded.
            const visible = matches && (activeFilter !== 'all' || expanded || card.classList.contains('featured'));
            card.hidden = !visible;
        });

        const hasHidden = projects.some((c) => !c.classList.contains('featured'));
        showMore.hidden = activeFilter !== 'all' || !hasHidden;
        showMore.textContent = expanded ? 'Show fewer projects' : 'Show all projects';
        showMore.setAttribute('aria-expanded', String(expanded));
    };

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            activeFilter = btn.dataset.filter;
            filterBtns.forEach((b) => {
                const on = b === btn;
                b.classList.toggle('is-active', on);
                b.setAttribute('aria-pressed', String(on));
            });
            renderProjects();
        });
    });

    showMore.addEventListener('click', () => {
        expanded = !expanded;
        renderProjects();
        if (!expanded) grid.scrollIntoView({ block: 'start' });
    });

    renderProjects();

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        revealEls.forEach((el) => io.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    /* ---------- Active nav link ---------- */
    const navAnchors = [...navLinks.querySelectorAll('a')];
    const sections = navAnchors
        .map((a) => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

    const setActive = () => {
        const line = window.innerHeight * 0.35;
        let current = null;
        sections.forEach((sec) => {
            if (sec.getBoundingClientRect().top <= line) current = sec.id;
        });
        // At the very bottom, the last section is the active one.
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
            current = sections[sections.length - 1].id;
        }
        navAnchors.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${current}`));
    };
    window.addEventListener('scroll', setActive, { passive: true });
    setActive();

    /* ---------- Contact form (opens the visitor's mail app) ---------- */
    const form = document.getElementById('contact-form');
    const note = document.getElementById('form-note');
    const defaultNote = note.textContent;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.elements.name;
        const subject = form.elements.subject;
        const message = form.elements.message;

        let firstInvalid = null;
        [name, message].forEach((field) => {
            const bad = !field.value.trim();
            field.classList.toggle('is-invalid', bad);
            field.setAttribute('aria-invalid', String(bad));
            if (bad && !firstInvalid) firstInvalid = field;
        });

        if (firstInvalid) {
            note.textContent = 'Please add your name and a message.';
            note.classList.add('is-error');
            firstInvalid.focus();
            return;
        }

        note.textContent = defaultNote;
        note.classList.remove('is-error');

        const subj = subject.value.trim() || `Hello from ${name.value.trim()}`;
        const body = `${message.value.trim()}\n\n${name.value.trim()}`;
        window.location.href =
            `mailto:sorupr5@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    });

    form.addEventListener('input', (e) => {
        if (e.target.classList.contains('is-invalid') && e.target.value.trim()) {
            e.target.classList.remove('is-invalid');
            e.target.setAttribute('aria-invalid', 'false');
        }
    });

    /* ---------- Footer year ---------- */
    document.getElementById('year').textContent = new Date().getFullYear();
})();
