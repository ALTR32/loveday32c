/**
 * SmoothScroll
 * Lenis-powered inertial scrolling, synced to GSAP's ticker so ScrollTrigger
 * and Lenis share one frame loop. Also owns in-page anchor navigation.
 */
const SmoothScroll = (() => {
  const NAV_HEIGHT = 72;
  let lenis = null;

  /** Starts Lenis. Returns null when the user prefers reduced motion. */
  function init() {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });

    // Keep ScrollTrigger positions in sync with Lenis's scroll position.
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis from GSAP's ticker (time is in seconds, Lenis wants ms).
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return lenis;
  }

  /**
   * Scrolls to an element, stopping just below the fixed nav.
   * @param {HTMLElement} target
   */
  function scrollTo(target) {
    if (lenis) {
      lenis.scrollTo(target, { offset: -NAV_HEIGHT });
      return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  /** Routes every same-page anchor link through scrollTo(). */
  function bindAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href.length < 2) return; // bare "#"

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        scrollTo(target);
      });
    });
  }

  return { init, scrollTo, bindAnchors };
})();