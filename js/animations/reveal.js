/**
 * Reveals
 * Scroll-triggered entrance animations for everything below the hero.
 * - [data-reveal-heading]: headings split into words and rise
 * - [data-reveal]:         blocks fade up
 * - [data-card]:           project cards stagger in as a group
 */
const Reveals = (() => {
  const TRIGGER_START = 'top 85%';

  function initHeadings() {
    gsap.utils.toArray('[data-reveal-heading]').forEach((el) => {
      const words = SplitWords.split(el);

      gsap.from(words, {
        yPercent: 110,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: TRIGGER_START },
      });
    });
  }

  function initBlocks() {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: TRIGGER_START },
      });
    });
  }

  function initCards() {
    // batch() groups cards that enter the viewport together into one stagger.
    ScrollTrigger.batch('[data-card]', {
      start: TRIGGER_START,
      once: true,
      onEnter: (batch) => {
        gsap.from(batch, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
        });
      },
    });
  }

  function init() {
    initHeadings();
    initBlocks();
    initCards();
  }

  return { init };
})();