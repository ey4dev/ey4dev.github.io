/* site-config.js — Variables globales del sitio
 * Definir aqui: el cambio se propaga automaticamente a todas las paginas.
 * Para agregar una nueva variable: declararla en SITE e inyectarla abajo. */
const SITE = {
  anio:      2026,
  autor:     'Ey4dev',
  github:    'https://github.com/ey4dev',
  instagram: 'https://www.instagram.com/ey4dev/',
  tiktok:    'https://www.tiktok.com/@ey4dev',
  reddit:    'https://www.reddit.com/user/Ey40_0/',
  x:         'https://x.com/como_m_llmo',
  whatsapp:  'https://wa.me/56954945120',
};

/* SVG icons (inline, sin dependencias externas) */
const _ICONS = {
  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>`,
  instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
  tiktok: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z"/></svg>`,
  reddit: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
};

document.addEventListener('DOMContentLoaded', () => {
  /* data-site="copyright" → texto del pie de pagina */
  document.querySelectorAll('[data-site="copyright"]').forEach(el => {
    el.textContent = `© ${SITE.anio} ${SITE.autor}.`;
  });

  /* data-site="github-link" → href del enlace de GitHub */
  document.querySelectorAll('[data-site="github-link"]').forEach(el => {
    el.href = SITE.github;
  });

  /* data-site="whatsapp-link" → href del enlace de WhatsApp */
  document.querySelectorAll('[data-site="whatsapp-link"]').forEach(el => {
    el.href = SITE.whatsapp;
  });

  /* data-site="contact-socials" → inyecta botones de redes en la sección Contacto */
  document.querySelectorAll('[data-site="contact-socials"]').forEach(el => {
    el.className = 'social-links';
    el.innerHTML = `
      <a href="${SITE.instagram}" class="social-btn social-btn--instagram" target="_blank" rel="noopener" aria-label="Instagram de ${SITE.autor}">${_ICONS.instagram} Instagram</a>
      <a href="${SITE.tiktok}"    class="social-btn social-btn--tiktok"    target="_blank" rel="noopener" aria-label="TikTok de ${SITE.autor}">${_ICONS.tiktok} TikTok</a>
      <a href="${SITE.github}"    class="social-btn social-btn--github"    target="_blank" rel="noopener" aria-label="GitHub de ${SITE.autor}">${_ICONS.github} GitHub</a>
      <a href="${SITE.reddit}"    class="social-btn social-btn--reddit"    target="_blank" rel="noopener" aria-label="Reddit de ${SITE.autor}">${_ICONS.reddit} Reddit</a>
      <a href="${SITE.x}"         class="social-btn social-btn--x"         target="_blank" rel="noopener" aria-label="X (Twitter) de ${SITE.autor}">${_ICONS.x} X</a>
    `;
  });

  /* data-site="footer-socials" → inyecta los iconos de redes sociales
   * Agregar <div data-site="footer-socials"></div> en cualquier footer
   * para que aparezcan automaticamente. */
  document.querySelectorAll('[data-site="footer-socials"]').forEach(el => {
    el.className = 'footer-socials';
    el.innerHTML = `
      <a href="${SITE.github}"    target="_blank" rel="noopener" aria-label="GitHub">${_ICONS.github}</a>
      <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${_ICONS.instagram}</a>
      <a href="${SITE.tiktok}"    target="_blank" rel="noopener" aria-label="TikTok">${_ICONS.tiktok}</a>
      <a href="${SITE.reddit}"    target="_blank" rel="noopener" aria-label="Reddit">${_ICONS.reddit}</a>
      <a href="${SITE.x}"        target="_blank" rel="noopener" aria-label="X (Twitter)">${_ICONS.x}</a>
    `;
  });
});
