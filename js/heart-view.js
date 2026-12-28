const PHRASE_CLASS = 'heart__phrase';
const DELAY_PROPERTY = '--delay';
const REFERENCE_FONT_SIZE = 100;

/**
 * Builds the heart out of phrase elements and returns them.
 * The container must be rendered (not display: none) because phrases are measured.
 */
export function renderHeart(container, phrases, rows) {
  const elements = phrases.map((phrase) => createPhraseElement(phrase, rows));

  container.append(...elements);
  fitPhraseWidths(elements, phrases);

  return elements;
}

function createPhraseElement(phrase, rows) {
  const element = document.createElement('span');

  element.className = PHRASE_CLASS;
  element.textContent = phrase.text;
  element.style.left = `${phrase.centerX}px`;
  element.style.top = `${rows.firstCenterY + (phrase.row - 1) * rows.pitch}px`;
  element.style.fontSize = `${REFERENCE_FONT_SIZE}px`;
  element.style.setProperty(DELAY_PROPERTY, `${phrase.delay}s`);

  return element;
}

// Devices draw these scripts with different fonts, so each phrase gets the font size
// at which it is exactly as wide as in the layout. Measuring first and writing after
// keeps it to a single layout pass.
function fitPhraseWidths(elements, phrases) {
  const naturalWidths = elements.map((element) => element.offsetWidth);

  elements.forEach((element, index) => {
    const naturalWidth = naturalWidths[index];
    if (naturalWidth === 0) {
      return;
    }

    const fontSize = (REFERENCE_FONT_SIZE * phrases[index].width) / naturalWidth;
    element.style.fontSize = `${fontSize}px`;
  });
}
