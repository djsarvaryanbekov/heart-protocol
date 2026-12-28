const SCALE_PROPERTY = '--stage-scale';

/** Scales the fixed-size stage so that it always fits the viewport. */
export class StageScaler {
  #stage;

  constructor(stage) {
    this.#stage = stage;
  }

  attach() {
    this.#fit();
    window.addEventListener('resize', this.#fit);
  }

  #fit = () => {
    const viewport = document.documentElement;
    const scale = Math.min(
      viewport.clientWidth / this.#stage.offsetWidth,
      viewport.clientHeight / this.#stage.offsetHeight,
    );

    this.#stage.style.setProperty(SCALE_PROPERTY, String(scale));
  };
}
