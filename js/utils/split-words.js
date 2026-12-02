/**
 * SplitWords
 * Wraps each word of an element in a masked span so words can animate up
 * from behind a clip. Preserves the text for screen readers via aria-label.
 */
const SplitWords = (() => {
  /**
   * @param {HTMLElement} el
   * @returns {HTMLElement[]} the inner word elements, in order
   */
  function split(el) {
    const text = el.textContent.trim();

    // Screen readers get the full phrase; the visual spans are hidden from them.
    el.setAttribute('aria-label', text);
    el.textContent = '';

    return text.split(/\s+/).map((word) => {
      const mask = document.createElement('span');
      mask.className = 'word-mask';

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.setAttribute('aria-hidden', 'true');
      inner.textContent = word;

      mask.appendChild(inner);
      el.append(mask, ' ');
      return inner;
    });
  }

  return { split };
})();