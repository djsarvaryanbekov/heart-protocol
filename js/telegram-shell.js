const SHELL_COLOR = '#000000';

const VERSION = Object.freeze({
  colors: '6.9',
  verticalSwipes: '7.7',
  bottomBar: '7.10',
});

/**
 * Tells Telegram the page is ready and blends its frame into the black page.
 * Outside Telegram (or if its script failed to load) there is nothing to do.
 */
export function revealInTelegram() {
  const webApp = window.Telegram?.WebApp;
  if (!webApp) {
    return;
  }

  if (supports(webApp, VERSION.colors)) {
    webApp.setHeaderColor(SHELL_COLOR);
    webApp.setBackgroundColor(SHELL_COLOR);
  }

  if (supports(webApp, VERSION.bottomBar)) {
    webApp.setBottomBarColor(SHELL_COLOR);
  }

  // A tap that drifts a little must not drag the app closed.
  if (supports(webApp, VERSION.verticalSwipes)) {
    webApp.disableVerticalSwipes();
  }

  webApp.expand();
  webApp.ready();
}

function supports(webApp, version) {
  return typeof webApp.isVersionAtLeast === 'function' && webApp.isVersionAtLeast(version);
}
