import { delay, nextFrame } from './timing.js';

// Timings measured on the reference recording.
const TYPE_INTERVAL_MS = 36;
const READY_DELAY_MS = 130;
const INVITE_DELAY_MS = 110;
const OPEN_DELAY_MS = 1300;

const READY_SHOWN_CLASS = 'terminal__ready--shown';
const INVITE_SHOWN_CLASS = 'terminal__invite--shown';
const BUTTON_OPENING_CLASS = 'secret-button--opening';
const DISMISSED_CLASS = 'terminal--dismissed';
const AWAITING_OPEN_CLASS = 'is-awaiting-open';

/** The terminal screen: types the boot line, then invites the viewer to open the message. */
export class TerminalIntro {
  #root;
  #systemLine;
  #ready;
  #invite;
  #openButton;

  constructor({ root, systemLine, ready, invite, openButton }) {
    this.#root = root;
    this.#systemLine = systemLine;
    this.#ready = ready;
    this.#invite = invite;
    this.#openButton = openButton;
  }

  async play() {
    await this.#typeSystemLine();
    await delay(READY_DELAY_MS);
    this.#ready.classList.add(READY_SHOWN_CLASS);
    await delay(INVITE_DELAY_MS);
    this.#invite.classList.add(INVITE_SHOWN_CLASS);
  }

  /**
   * Resolves once the viewer has tapped anywhere and the button has had its moment.
   * `onTap` runs inside the tap handler itself: the only moment a phone lets a page start sound.
   */
  async waitForOpen(onTap) {
    const page = document.documentElement;

    page.classList.add(AWAITING_OPEN_CLASS);
    await new Promise((resolve) => {
      document.addEventListener(
        'click',
        () => {
          resolve();
          onTap();
        },
        { once: true },
      );
    });
    page.classList.remove(AWAITING_OPEN_CLASS);

    this.#openButton.classList.add(BUTTON_OPENING_CLASS);
    await delay(OPEN_DELAY_MS);
  }

  dismiss() {
    this.#root.classList.add(DISMISSED_CLASS);
  }

  // Driven by elapsed time rather than one timer per character, so a slow frame
  // makes the line catch up instead of stretching the whole intro.
  async #typeSystemLine() {
    const text = this.#systemLine.dataset.text;
    const startedAt = performance.now();
    let typed = 0;

    while (typed < text.length) {
      const elapsed = performance.now() - startedAt;
      const due = Math.min(text.length, Math.floor(elapsed / TYPE_INTERVAL_MS) + 1);

      if (due !== typed) {
        typed = due;
        this.#systemLine.textContent = text.slice(0, typed);
      }

      await nextFrame();
    }
  }
}
