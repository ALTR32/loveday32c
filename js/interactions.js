/**
 * Interactions
 * Pointer-driven effects. Only enabled on devices with a fine pointer
 * (mouse/trackpad), so touch screens are left alone.
 * - Card tilt follows the cursor
 * - Magnetic buttons pull toward the cursor and spring back
 */
const Interactions = (() => {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function initCardTilt() {
    const MAX_TILT = 8; // degrees

    gsap.utils.toArray('[data-card]').forEach((card) => {
      gsap.set(card, { transformPerspective: 900, transformOrigin: 'center' });

      const rotateX = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power3.out' });
      const rotateY = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power3.out' });

      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;   // -0.5 .. 0.5
        const py = (e.clientY - r.top) / r.height - 0.5;

        rotateX(-py * MAX_TILT);
        rotateY(px * MAX_TILT);
      });

      card.addEventListener('pointerleave', () => {
        rotateX(0);
        rotateY(0);
      });
    });
  }

  function initMagnetic() {
    const STRENGTH = 0.25;

    gsap.utils.toArray('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.4)' });
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.4)' });

      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * STRENGTH);
        y((e.clientY - r.top - r.height / 2) * STRENGTH);
      });

      el.addEventListener('pointerleave', () => {
        x(0);
        y(0);
      });
    });
  }

  function init() {
    if (!canHover) return;
    initCardTilt();
    initMagnetic();
  }

  return { init };
})();