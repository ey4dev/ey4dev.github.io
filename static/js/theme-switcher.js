/* theme-switcher.js — Selector de 10 estilos visuales para demostracion */
(function () {
    const THEMES = [
        { name: 'Brutalista',     href: 'static/styles/brutalist-style.css' },
        { name: 'Neobrutalismo',  href: 'static/styles/neobrutalism-style.css' },
        { name: 'Terminal',       href: 'static/styles/terminal-style.css' },
        { name: 'Glass Aurora',   href: 'static/styles/glass-aurora-style.css' },
        { name: 'Editorial',      href: 'static/styles/editorial-style.css' },
        { name: 'Cyberpunk',      href: 'static/styles/cyberpunk-style.css' },
        { name: 'Minimal Zen',    href: 'static/styles/minimal-zen-style.css' },
        { name: 'Synthwave',      href: 'static/styles/synthwave-style.css' },
        { name: 'Neumorfismo',    href: 'static/styles/neumorphism-style.css' },
        { name: 'Lujo Noir',      href: 'static/styles/luxury-noir-style.css' },
    ];

    const STORAGE_KEY = 'ey4-theme-index';
    const linkEl = document.getElementById('theme-stylesheet');
    const btnEl = document.getElementById('theme-toggle-btn');
    const labelEl = document.getElementById('theme-label');

    if (!linkEl || !btnEl || !labelEl) return;

    let currentIndex = 0;
    try {
        const saved = parseInt(localStorage.getItem(STORAGE_KEY), 10);
        if (!Number.isNaN(saved) && saved >= 0 && saved < THEMES.length) {
            currentIndex = saved;
        }
    } catch (_) {
        /* localStorage puede no estar disponible en contextos restringidos */
    }

    function applyTheme(index, persist) {
        const theme = THEMES[index];
        if (linkEl.getAttribute('href') !== theme.href) {
            linkEl.setAttribute('href', theme.href);
        }
        labelEl.textContent = `Estilo ${index + 1}/${THEMES.length} · ${theme.name}`;
        btnEl.setAttribute('title', `Cambiar estilo visual (actual: ${theme.name})`);

        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEY, String(index));
            } catch (_) {
                /* Ignorar error de almacenamiento */
            }
        }
    }

    linkEl.addEventListener('load', () => {
        window.dispatchEvent(new Event('themechange'));
    });

    btnEl.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % THEMES.length;
        applyTheme(currentIndex, true);
    });

    applyTheme(currentIndex, false);
})();
