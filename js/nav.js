/**
 * Nav
 * - Hides the header on scroll down, reveals it on scroll up
 * - Highlights the nav link for the section currently in view
 * - Drives the scroll progress bar
 */
const Nav = (() => {
  const HIDE_AFTER_PX = 120;

  function initHideOnScroll(nav) {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate(self) {
        const hide = self.direction === 1 && self.scroll() > HIDE_AFTER_PX;
        gsap.to(nav, {
          yPercent: hide ? -100 : 0,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: true,
        });
      },
    });
  }

  function initActiveLinks() {
    document.querySelectorAll('section[id]').forEach((section) => {
      const link = document.querySelector(`[data-nav-link][href="#${section.id}"]`);
      if (!link) return;

      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => link.classList.toggle('is-active', self.isActive),
      });
    });
  }

  function initProgress() {
    gsap.to('[data-progress]', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });
  }

  /**
   * @param {{ reduceMotion: boolean }} options
   */
  function init({ reduceMotion }) {
    initActiveLinks();

    if (!reduceMotion) {
      initHideOnScroll(document.querySelector('[data-nav]'));
      initProgress();
    }
  }

  return { init };
})();