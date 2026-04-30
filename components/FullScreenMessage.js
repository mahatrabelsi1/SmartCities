(function () {
  function renderMessage(title, detail) {
    const renderBrandWordmark = window.AppModules.renderBrandWordmark;

    return `
      <div class="shell shell-center">
        <div class="message-card">
          ${renderBrandWordmark("admin", "message-brand-wordmark")}
          <h1>${title}</h1>
          <p>${detail}</p>
        </div>
      </div>
    `;
  }

  window.AppModules.renderMessage = renderMessage;
})();
