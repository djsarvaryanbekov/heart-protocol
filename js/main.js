import { HeartAnimation } from './heart-animation.js';
import { HEART_PHRASES, HEART_ROWS } from './heart-layout.js';
import { renderHeart } from './heart-view.js';
import { Soundtrack } from './soundtrack.js';
import { StageScaler } from './stage-scaler.js';
import { revealInTelegram, watchAppActivity } from './telegram-shell.js';
import { TerminalIntro } from './terminal-intro.js';
import { delay } from './timing.js';

const TERMINAL_FONTS = ['400 1em "Fira Code"', '700 1em "Fira Code"'];
const FONT_SAMPLE = 'aЯ';
const FONT_WAIT_MS = 2000;
// The recording shows the page for a moment before the first character is typed.
const INTRO_DELAY_MS = 300;
// The heart starts drawing while the terminal is still fading away.
const HEART_DELAY_MS = 100;

// Typing in a fallback font and swapping mid-line would look broken, so wait for
// the terminal font, but never for long: the page must start on a bad connection too.
function terminalFontsReady() {
  const loading = Promise.allSettled(
    TERMINAL_FONTS.map((font) => document.fonts.load(font, FONT_SAMPLE)),
  );

  return Promise.race([loading, delay(FONT_WAIT_MS)]);
}

async function run() {
  const heartRoot = document.getElementById('heart');

  new StageScaler(document.getElementById('stage')).attach();

  const heart = new HeartAnimation(heartRoot, renderHeart(heartRoot, HEART_PHRASES, HEART_ROWS));
  const intro = new TerminalIntro({
    root: document.getElementById('terminal'),
    systemLine: document.getElementById('system-line'),
    ready: document.getElementById('ready'),
    invite: document.getElementById('invite'),
    openButton: document.getElementById('open-button'),
  });
  const soundtrack = new Soundtrack(document.getElementById('soundtrack'));

  watchAppActivity((inFront) => soundtrack.setInFront(inFront));

  await terminalFontsReady();
  revealInTelegram();

  await delay(INTRO_DELAY_MS);
  await intro.play();
  await intro.waitForOpen(() => soundtrack.start());

  intro.dismiss();
  await delay(HEART_DELAY_MS);
  heart.start();
}

run();
