/**
 * The background music. Phones refuse to start sound on their own, so `start()` has to be
 * called from inside a tap handler; after that the same element may be paused and resumed freely.
 */
export class Soundtrack {
  #audio;
  #started = false;
  #inFront = true;

  constructor(audio) {
    this.#audio = audio;
  }

  start() {
    this.#started = true;
    this.#sync();
  }

  /** Keeps the music from playing on while the page is hidden or minimised. */
  setInFront(inFront) {
    this.#inFront = inFront;
    this.#sync();
  }

  #sync() {
    if (!this.#started || !this.#inFront) {
      this.#audio.pause();
      return;
    }

    // A refused or failed start only costs the music: the heart must still be drawn.
    this.#audio.play()?.catch(() => {});
  }
}
