/**
 * HeroAnimation
 * - Intro timeline on page load (title words rise, then subcopy, then CTA)
 * - Scroll-scrubbed parallax on the background and fade on the content
 */
const HeroAnimation = (() => {
  /** Shared ScrollTrigger config for the hero scroll effects. */
  const heroScroll = () => ({
    trigger: '[data-hero]',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  });

  function init() {
    // --- Intro ---------------------------------------------------------
    const words = SplitWords.split(document.querySelector('[data-hero-title]'));

    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from(words, { yPercent: 110, duration: 1.1, stagger: 0.08 })
      .from('[data-hero-sub]', { y: 24, opacity: 0, duration: 0.9 }, '-=0.6')
      .from('[data-hero-cta]', { y: 16, opacity: 0, duration: 0.7 }, '-=0.6');

    // --- Scroll --------------------------------------------------------
    // Background drifts slower than the page.
    gsap.to('[data-hero-bg]', {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: heroScroll(),
    });

    // Content lifts and fades as the hero leaves the viewport.
    gsap.to('[data-hero-content]', {
      yPercent: -25,
      opacity: 0,
      ease: 'none',
      scrollTrigger: heroScroll(),
    });
  }

  return { init };
})();