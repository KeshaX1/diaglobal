Object.assign(HOME_TRANSLATIONS.tr.nav, {
    generalTrade: 'Genel Ticaret', tradeSolutions: 'Dış Ticaret Çözümleri'
});
Object.assign(HOME_TRANSLATIONS.en.nav, {
    generalTrade: 'General Trade', tradeSolutions: 'International Trade Solutions'
});

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.dg-header');
    const toggle = document.querySelector('.dg-menu-toggle');
    const nav = document.querySelector('.dg-navigation');
    // The homepage owns its slider translations; inner pages share this switcher.
    if (!document.body.classList.contains('modern-home')) {
        applyHomeLanguage(currentLanguage);
        header.querySelectorAll('[data-lang-option]').forEach(button => {
            button.addEventListener('click', () => {
                saveLanguage(button.dataset.langOption);
                applyHomeLanguage(button.dataset.langOption);
            });
        });
    }
    const activities = nav.querySelector('.dg-activities');
    const areaToggle = activities.querySelector('button');
    const areas = activities.querySelector('#dg-areas');
    const setAreas = open => {
        areas.hidden = !open;
        areaToggle.setAttribute('aria-expanded', String(open));
    };
    activities.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') setAreas(true);
    });
    activities.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !areas.contains(document.activeElement)) setAreas(false);
    });
    activities.addEventListener('focusout', event => {
        if (!activities.contains(event.relatedTarget)) setAreas(false);
    });
    areaToggle.addEventListener('click', () => setAreas(areas.hidden));
    activities.querySelector('.dg-activities-row a').addEventListener('click', event => {
        if (areas.hidden && event.detail && !matchMedia('(hover: hover)').matches) {
            event.preventDefault();
            setAreas(true);
        }
    });
    const closeMenu = () => {
        setAreas(false);
        nav.classList.remove('is-open');
        nav.inert = true;
        toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') !== 'true';
        if (!open) return closeMenu();
        nav.classList.add('is-open');
        nav.inert = !open;
        toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', event => { if (!header.contains(event.target)) closeMenu(); });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            if (!areas.hidden) {
                setAreas(false);
                areaToggle.focus();
                return;
            }
            closeMenu();
            toggle.focus();
        }
    });
    nav.addEventListener('click', event => {
        if (!event.defaultPrevented && event.target.closest('a')) closeMenu();
    });

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let displayed = 0;
    let frame = 0;
    let lastTime = 0;
    const targetProgress = () => Math.min(1, Math.max(0, window.scrollY / 320));
    const draw = progress => {
        const mobile = window.innerWidth <= 640;
        const viewport = document.documentElement.clientWidth;
        const initialInset = mobile ? 12 : Math.max(24, viewport * .088, (viewport - 1320) / 2);
        const eased = progress * progress * (3 - 2 * progress);
        header.style.setProperty('--header-inset', initialInset * (1 - eased) + 'px');
        header.style.setProperty('--header-top', (mobile ? 12 : 14) * (1 - eased) + 'px');
        header.style.setProperty('--header-radius', 48 * (1 - eased) + 'px');
    };
    const animate = time => {
        frame = 0;
        const target = targetProgress();
        const elapsed = lastTime ? Math.min(64, time - lastTime) : 16;
        lastTime = time;
        displayed += (target - displayed) * (1 - Math.exp(-elapsed / 95));
        if (Math.abs(target - displayed) < .0001) displayed = target;
        draw(displayed);
        if (displayed !== target) frame = requestAnimationFrame(animate);
        else lastTime = 0;
    };
    const update = () => {
        if (motion.matches) {
            cancelAnimationFrame(frame);
            frame = 0;
            lastTime = 0;
            draw(0);
        } else if (!frame) {
            frame = requestAnimationFrame(animate);
        }
    };
    displayed = targetProgress();
    draw(motion.matches ? 0 : displayed);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('pageshow', update);
    motion.addEventListener('change', update);
    const currentPath = location.pathname.replace(/\/$/, '/index.html');
    nav.querySelectorAll('a:not([href*="#"])').forEach(link => {
        const path = new URL(link.href).pathname.replace(/\/$/, '/index.html');
        if (path === currentPath) link.setAttribute('aria-current', 'page');
    });
    const markArea = () => {
        areas.querySelectorAll('a').forEach(link => {
            if (link.pathname === location.pathname && link.hash === location.hash) {
                link.setAttribute('aria-current', 'location');
            } else link.removeAttribute('aria-current');
        });
    };
    markArea();
    window.addEventListener('hashchange', markArea);
});
