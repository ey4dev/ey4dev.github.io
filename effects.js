/* ── Animaciones de entrada al hacer scroll ── */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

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

    let W, H, particles, mouse = { x: -9999, y: -9999 };
    let particleRGB = '111, 171, 255';
    const COUNT = 70;
    const MAX_DIST = 130;
    const MOUSE_DIST = 110;
    const SPEED = 0.35;

    function updateParticleColor() {
        const val = getComputedStyle(document.documentElement)
            .getPropertyValue('--particle-rgb')
            .trim();
        particleRGB = val || '111, 171, 255';
    }

    function resize() {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function initParticles() {
        particles = Array.from({ length: COUNT }, () => ({
            x: rand(0, W),
            y: rand(0, H),
            vx: rand(-SPEED, SPEED),
            vy: rand(-SPEED, SPEED),
            r: rand(1.2, 2.4),
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);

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
                    ctx.strokeStyle = `rgba(${particleRGB},${0.18 * (1 - d / MAX_DIST)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        /* Puntos */
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${particleRGB},0.55)`;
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
    const section = canvas.parentElement;
    section.addEventListener('mousemove', e => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    section.addEventListener('mouseleave', () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });

    /* Touch */
    section.addEventListener('touchmove', e => {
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