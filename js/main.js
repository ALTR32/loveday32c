/**
 * main.js
 * Entry point. Registers plugins once, decides what to enable based on the
 * user's motion preference, then boots each module.
 */
(() => {
  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Anchors always work, with or without motion.
  SmoothScroll.bindAnchors();

  // Motion-only features are skipped entirely for reduced-motion users.
  if (!reduceMotion) {
    SmoothScroll.init();
    HeroAnimation.init();
    Reveals.init();
    Interactions.init();
  }

  // Nav active state always works; hide-on-scroll and progress are motion-only.
  Nav.init({ reduceMotion });

  // Web fonts shift layout after load. Recalculate trigger positions once they land.
  document.fonts.ready.then(() => ScrollTrigger.refresh());
})();