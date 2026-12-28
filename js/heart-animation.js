const DRAWING_CLASS = 'heart--drawing';
const TWINKLE_CLASS = 'heart__phrase--twinkle';
const TWINKLE_DELAY_PROPERTY = '--twinkle-delay';
const CYCLE_END_ANIMATION = 'heart-cycle-fade';

// Seconds from the start of a cycle, measured on the reference recording:
// once the heart is complete, a few random phrases flash before it fades out.
const TWINKLE_WINDOW = Object.freeze({ from: 12.87, until: 13.65 });
const TWINKLE_GAP = Object.freeze({ min: 0.15, max: 0.4 });

/** Runs the heart's drawing cycle in a loop. The motion itself lives in heart.css. */
export class HeartAnimation {
  #root;
  #phrases;
  #twinkling = [];

  constructor(root, phraseElements) {
    this.#root = root;
    this.#phrases = phraseElements;
  }

  start() {
    this.#root.addEventListener('animationend', this.#onAnimationEnd);
    this.#beginCycle();
  }

  #onAnimationEnd = (event) => {
    const cycleEnded = event.target === this.#root && event.animationName === CYCLE_END_ANIMATION;
    if (cycleEnded) {
      this.#beginCycle();
    }
  };

  #beginCycle() {
    this.#clearTwinkles();
    this.#root.classList.remove(DRAWING_CLASS);
    // Reading layout between the two class changes makes the CSS animations start over.
    void this.#root.offsetWidth;
    this.#scheduleTwinkles();
    this.#root.classList.add(DRAWING_CLASS);
  }

  #scheduleTwinkles() {
    let startsAt = TWINKLE_WINDOW.from;

    while (startsAt <= TWINKLE_WINDOW.until) {
      const phrase = this.#pickIdlePhrase();
      phrase.style.setProperty(TWINKLE_DELAY_PROPERTY, `${startsAt.toFixed(3)}s`);
      phrase.classList.add(TWINKLE_CLASS);
      this.#twinkling.push(phrase);

      startsAt += TWINKLE_GAP.min + Math.random() * (TWINKLE_GAP.max - TWINKLE_GAP.min);
    }
  }

  #pickIdlePhrase() {
    let phrase;

    do {
      phrase = this.#phrases[Math.floor(Math.random() * this.#phrases.length)];
    } while (this.#twinkling.includes(phrase));

    return phrase;
  }

  #clearTwinkles() {
    for (const phrase of this.#twinkling) {
      phrase.classList.remove(TWINKLE_CLASS);
      phrase.style.removeProperty(TWINKLE_DELAY_PROPERTY);
    }

    this.#twinkling = [];
  }
}
