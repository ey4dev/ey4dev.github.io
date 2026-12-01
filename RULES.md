# Reglas de Trabajo con IA

Este documento define las normas obligatorias para cualquier asistente de IA que colabore en este repositorio.

---

## 1. Commits y Control de Versiones

- **Formato obligatorio:** `YYMMDD Descripción breve del cambio.`
  - Ejemplo: `261124 Se agrega enfoque técnico, reglas de IA y corrección de rutas.`
  - Fecha en formato `YYMMDD`, primera letra en mayúscula, en español y terminada en punto final.
- **Commits atómicos:** Agrupar cambios relacionados en un mismo commit sin mezclar tareas no vinculadas.
- **Seguridad:** No ejecutar `git push`, `reset --hard`, `force push` ni comandos destructivos salvo indicación explícita del usuario.

---

## 2. Guía de Escritura CSS

Todo archivo CSS del proyecto (en especial los ubicados en `static/styles/`) debe seguir exactamente la misma estructura y convención que `static/styles/brutalist-style.css`:

1. **Encabezado:** Iniciar con `/* Codigo hecho por Ey40-0 */`.
2. **Separadores de sección:** Usar el formato `/* ─── Nombre de sección ─────────────────────────────────────────── */`.
3. **Orden estándar de secciones:**
   1. `Tokens de diseño` (`:root`)
   2. `Reset`
   3. `Base`
   4. `Header`
   5. `Layout base`
   6. `Portada`
   7. `Botón con Ripple` (y controles globales como el selector de temas)
   8. `Separador de sección`
   9. `Sobre mí / Servicios` (`.prose-section`, `.prose-grid`, `.prose-card`)
   10. `Tecnologías`
   11. `Aplicaciones`
   12. `Contacto`
   13. `Footer`
   14. `Accesibilidad: focus visible`
   15. `Animaciones de entrada con stagger` (`.fade-up`, `.visible`)
   16. `Responsive` (`@media`)
   17. `Movimiento reducido` (`@media (prefers-reduced-motion: reduce)`)
4. **Tokens obligatorios:** Definir colores, tipografías, radios, sombras y transiciones en `:root`.
5. **Sin estilos inline:** No agregar atributos `style="..."` en HTML salvo valores calculados dinámicamente por JavaScript.

---

## 3. Diseño 100% Responsivo

- **Compatibilidad total:** Toda interfaz debe verse y operar correctamente desde móviles pequeños (`320px`) hasta pantallas grandes (`1440px+`), sin desbordamiento horizontal ni elementos superpuestos.
- **Breakpoints consistentes:** Mantener puntos de quiebre claros (`860px`, `700px`, `480px`) y apoyarse en `clamp()`, `minmax()`, `auto-fit`/`auto-fill` y `flex-wrap`.
- **Usabilidad móvil:** Botones, enlaces y controles interactivos deben tener tamaño cómodo para tacto y buena legibilidad sin necesidad de hacer zoom.

---

## 4. HTML Semántico, Rutas y Compatibilidad

- **Semántica:** Usar correctamente `header`, `nav`, `main`, `section`, `article` y `footer`, respetando la jerarquía de encabezados (`h1` → `h2` → `h3`).
- **Rutas relativas:** Usar siempre rutas relativas (`static/styles/brutalist-style.css`, `static/js/effects.js`, `apps/supo/assets/...`) y evitar barras iniciales (`/`) para asegurar compatibilidad tanto en GitHub Pages como al abrir los archivos localmente (`file://`).
- **Integridad de scripts:** Conservar los atributos y selectores usados por `site-config.js` (`data-site="..."`) y `effects.js` (`#particles-canvas`, `.fade-up`, `.btn`).
- **SEO y metadatos:** Mantener actualizados `lang="es"`, `<meta name="description">`, Open Graph, Twitter Cards y JSON-LD cuando cambie el enfoque del contenido.

---

## 5. Accesibilidad y Rendimiento

- **Contraste:** Todos los temas y estados (`:hover`, `:focus-visible`) deben mantener contraste legible (estándar WCAG AA).
- **Navegación por teclado:** Todo elemento interactivo debe incluir estilos visibles de `:focus-visible`.
- **Movimiento reducido:** Respetar siempre `@media (prefers-reduced-motion: reduce)` desactivando animaciones y asegurando visibilidad inmediata de `.fade-up`.
- **Cero bloat:** Priorizar HTML, CSS y JavaScript vanilla liviano; no introducir frameworks ni librerías externas innecesarias.

---

## 6. Protocolo de Trabajo para la IA

- **Contexto primero:** Leer los archivos relevantes antes de editar; nunca asumir rutas, clases o comportamiento sin verificarlos.
- **Respetar el trabajo existente:** No revertir ni borrar cambios del usuario que estén fuera del alcance solicitado.
- **Idioma:** Redactar comentarios, commits, documentación y textos de interfaz en español claro y natural.
- **Verificación:** Revisar sintaxis, rutas, responsividad y ausencia de errores antes de reportar una tarea como completada.
