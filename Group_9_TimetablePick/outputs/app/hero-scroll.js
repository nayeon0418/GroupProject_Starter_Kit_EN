/* ============================================================
   KUration Hero Scroll — hero-scroll.js
   Handles:
     1. Entry reveal (adds .kuration-revealed on load)
     2. Scroll-driven exit: content translates up, fades,
        blurs as user scrolls into the app section.
     3. Parallax on the background layer.
     4. Fully reversible — works on scroll up too.
   Isolated: touches only #kuration-hero and its children.
   ============================================================ */

(function () {
  'use strict';

  const hero     = document.getElementById('kuration-hero');
  if (!hero) return;                 // guard: hero not present

  const bg       = hero.querySelector('.hero-bg');
  const content  = hero.querySelector('.hero-content');
  const ghost    = hero.querySelector('.hero-ghost');
  const accentLn = hero.querySelector('.hero-accent-line');

  // ── 1. Entry reveal ─────────────────────────────────────────
  // rAF after first paint so CSS transitions fire correctly
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      hero.classList.add('kuration-revealed');
    });
  });

  // ── 2. Scroll-driven exit ────────────────────────────────────
  // The hero occupies 100svh. We start the exit when the user
  // has scrolled past 8% of the hero height and complete it
  // at 65% — giving a generous overlap into the app section.

  const SCROLL_START = 0.08;   // fraction of heroH to begin exit
  const SCROLL_END   = 0.65;   // fraction of heroH to finish exit

  const MAX_TRANSLATE_Y = -60;  // px content moves up
  const MAX_BLUR        = 6;    // px blur at full exit
  const PARALLAX_BG     = 0.3;  // bg moves at 30% of scroll speed

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp01(v)     { return Math.max(0, Math.min(1, v)); }

  // prefer CSS scroll-driven animations when supported
  const supportsScrollTimeline = CSS.supports('animation-timeline', 'scroll()');

  function onScroll() {
    const heroH   = hero.offsetHeight;
    const scrollY = window.scrollY;

    // progress 0→1 through the exit window
    const raw  = (scrollY - heroH * SCROLL_START) / (heroH * (SCROLL_END - SCROLL_START));
    const prog = clamp01(raw);

    // ── content: translate-up + fade + blur ─────────────────
    const ty      = lerp(0, MAX_TRANSLATE_Y, prog);
    const opacity = lerp(1, 0, prog);
    const blur    = lerp(0, MAX_BLUR, prog);

    content.style.transform = `translateY(${ty}px)`;
    content.style.opacity   = opacity;
    content.style.filter    = blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : '';

    // accent line mirrors content fade
    if (accentLn) {
      accentLn.style.opacity = Math.max(0, 1 - prog * 2).toFixed(3);
    }

    // ghost drifts up slightly, fades
    if (ghost) {
      ghost.style.transform = `translateY(calc(-54% + ${lerp(0, -30, prog)}px))`;
      ghost.style.opacity   = lerp(1, 0, prog * 1.4);
    }

    // ── background parallax ──────────────────────────────────
    // The background is fixed to the viewport (hero.css); it only drifts a
    // little (max 40px) so it never shows an edge.
    if (bg) {
      const bgShift = Math.max(-40, -(scrollY * PARALLAX_BG * 0.25));
      bg.style.transform = `translateY(${bgShift.toFixed(2)}px)`;
    }
  }

  // Use passive listener for perf; throttle with rAF
  let ticking = false;
  function scheduleScroll() {
    if (!ticking) {
      requestAnimationFrame(() => { onScroll(); ticking = false; });
      ticking = true;
    }
  }

  window.addEventListener('scroll', scheduleScroll, { passive: true });
  // Run once to set initial state correctly if page is loaded mid-scroll
  onScroll();

})();
