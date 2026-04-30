(function () {
  function renderSplashPage(platform) {
    const renderBrandWordmark = window.AppModules.renderBrandWordmark;

    return `
      <div class="splash-shell" data-splash-root="true">
        <video
          class="splash-video"
          id="intro-video"
          autoplay
          muted
          playsinline
          preload="auto"
        >
          <source src="/assets/intro.mp4" type="video/mp4" />
        </video>

        <div class="splash-overlay">
          <div class="splash-brand">
            <div class="splash-brand-stack">
              ${renderBrandWordmark("user", "splash-brand-wordmark")}
              ${renderBrandWordmark("admin", "splash-brand-wordmark")}
              ${renderBrandWordmark("technician", "splash-brand-wordmark")}
            </div>
            <h1>${platform.name}</h1>
            <p>${platform.tagline}</p>
          </div>

          <button class="secondary-button splash-skip-button" id="splash-skip-button" type="button">
            Skip intro
          </button>
        </div>
      </div>
    `;
  }

  window.AppModules.renderSplashPage = renderSplashPage;
})();
