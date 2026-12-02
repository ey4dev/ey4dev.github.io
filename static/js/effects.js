/* ── Animaciones de entrada y reactividad al hacer scroll ── */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => {
    if (reducedMotion) {
        el.classList.add('visible');
    } else {
        revealObserver.observe(el);
    }
});

/* ── Seguimiento de sección activa + barra de progreso + parallax suave ── */
(function () {
    const root = document.documentElement;
    const header = document.querySelector('.header-bar');
    const hero = document.querySelector('.seccion-portada');
    const sections = Array.from(document.querySelectorAll('main article[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    let ticking = false;

    function updateOnScroll() {
        ticking = false;
        const scrollTop = window.scrollY || window.pageYOffset;
        const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));

        root.style.setProperty('--scroll-progress', progress.toFixed(4));

        if (header) {
            header.classList.toggle('scrolled', scrollTop > 24);
        }

        if (hero && !reducedMotion) {
            const heroH = Math.max(1, hero.offsetHeight);
            const heroProgress = Math.min(1, Math.max(0, scrollTop / heroH));
            root.style.setProperty('--hero-progress', heroProgress.toFixed(4));
        }

        /* Sección activa en viewport */
        const probeY = scrollTop + window.innerHeight * 0.35;
        let activeId = '';
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const bottom = top + sec.offsetHeight;
            const inView = probeY >= top && probeY < bottom;
            sec.classList.toggle('in-view', inView);
            if (inView) activeId = sec.id;
        });

        navLinks.forEach(link => {
            const target = link.getAttribute('href').slice(1);
            link.classList.toggle('active', target === activeId);
        });
    }

    function requestUpdate() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateOnScroll);
        }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    window.addEventListener('themechange', requestUpdate);
    updateOnScroll();
})();

/* ── Ripple effect en botones ── */
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
        this.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
    });
});

/* ── Partículas interactivas ── */
(function () {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H, particles = [], stars = [], mouse = { x: -9999, y: -9999 };
    let particleRGB = '111, 171, 255';
    let isGalactic = false;
    const COUNT = 72;
    const STAR_COUNT = 135;
    const MAX_DIST = 135;
    const MOUSE_DIST = 120;
    const SPEED = 0.32;
    const GALACTIC_PALETTE = ['111, 171, 255', '167, 139, 250', '56, 189, 248'];
    const STAR_PALETTE = ['240, 244, 255', '240, 244, 255', '111, 171, 255', '167, 139, 250'];

    function updateParticleColor() {
        const styles = getComputedStyle(document.documentElement);
        particleRGB = styles.getPropertyValue('--particle-rgb').trim() || '111, 171, 255';
        isGalactic = styles.getPropertyValue('--particle-galactic').trim() === '1';
    }

    function resize() {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function initParticles() {
        particles = Array.from({ length: COUNT }, (_, idx) => ({
            x: rand(0, W),
            y: rand(0, H),
            vx: rand(-SPEED, SPEED),
            vy: rand(-SPEED, SPEED),
            r: isGalactic && idx % 6 === 0 ? rand(2.2, 3.3) : rand(1.1, 2.2),
            rgb: isGalactic ? GALACTIC_PALETTE[idx % GALACTIC_PALETTE.length] : particleRGB,
            glow: isGalactic && idx % 6 === 0,
        }));

        stars = isGalactic
            ? Array.from({ length: STAR_COUNT }, (_, idx) => ({
                x: rand(0, W),
                y: rand(0, H),
                r: rand(0.5, 1.45),
                baseAlpha: rand(0.22, 0.78),
                phase: rand(0, Math.PI * 2),
                speed: rand(0.012, 0.032),
                rgb: STAR_PALETTE[idx % STAR_PALETTE.length],
            }))
            : [];
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);

        /* Estrellas de fondo */
        if (isGalactic) {
            stars.forEach(s => {
                s.phase += s.speed;
                const alpha = Math.max(0.08, Math.min(0.92, s.baseAlpha + Math.sin(s.phase) * 0.25));
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${s.rgb},${alpha.toFixed(3)})`;
                ctx.fill();
            });
        }

        /* Conexiones */
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const p1 = particles[i], p2 = particles[j];
                const dx = p1.x - p2.x, dy = p1.y - p2.y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < MAX_DIST) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    const lineRgb = isGalactic ? p1.rgb : particleRGB;
                    const lineAlpha = (isGalactic ? 0.22 : 0.18) * (1 - d / MAX_DIST);
                    ctx.strokeStyle = `rgba(${lineRgb},${lineAlpha.toFixed(3)})`;
                    ctx.lineWidth = isGalactic ? 0.75 : 0.8;
                    ctx.stroke();
                }
            }
        }

        /* Puntos / Nodos */
        particles.forEach(p => {
            const rgb = isGalactic ? p.rgb : particleRGB;
            if (p.glow) {
                const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.6);
                halo.addColorStop(0, `rgba(${rgb},0.5)`);
                halo.addColorStop(1, `rgba(${rgb},0)`);
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r * 3.6, 0, Math.PI * 2);
                ctx.fillStyle = halo;
                ctx.fill();
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb},${p.glow ? 0.9 : 0.58})`;
            ctx.fill();
        });
    }

    function update() {
        particles.forEach(p => {
            /* Repulsión suave del cursor */
            const dx = p.x - mouse.x, dy = p.y - mouse.y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < MOUSE_DIST && d > 0) {
                const force = (MOUSE_DIST - d) / MOUSE_DIST * 0.8;
                p.vx += (dx / d) * force * 0.08;
                p.vy += (dy / d) * force * 0.08;
            }

            /* Fricción para que no se aceleren demasiado */
            p.vx *= 0.98;
            p.vy *= 0.98;

            /* Clamp de velocidad */
            const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
            if (speed > SPEED * 3) {
                p.vx = (p.vx / speed) * SPEED * 3;
                p.vy = (p.vy / speed) * SPEED * 3;
            }

            p.x += p.vx;
            p.y += p.vy;

            /* Rebote en bordes */
            if (p.x < 0) { p.x = 0; p.vx *= -1; }
            if (p.x > W) { p.x = W; p.vx *= -1; }
            if (p.y < 0) { p.y = 0; p.vy *= -1; }
            if (p.y > H) { p.y = H; p.vy *= -1; }
        });
    }

    function loop() {
        update();
        draw();
        requestAnimationFrame(loop);
    }

    /* Posición del mouse relativa al canvas */
    window.addEventListener('mousemove', e => {
        const rect = canvas.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        } else {
            mouse.x = -9999;
            mouse.y = -9999;
        }
    }, { passive: true });
    document.addEventListener('mouseleave', () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });

    /* Touch */
    window.addEventListener('touchmove', e => {
        if (!e.touches.length) return;
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.touches[0].clientX - rect.left;
        mouse.y = e.touches[0].clientY - rect.top;
    }, { passive: true });

    /* Init */
    updateParticleColor();
    resize();
    initParticles();
    loop();
    window.addEventListener('resize', () => { resize(); initParticles(); });
    window.addEventListener('themechange', () => {
        updateParticleColor();
        resize();
        initParticles();
    });

    /* Respetar prefers-reduced-motion */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        canvas.style.display = 'none';
    }
})();