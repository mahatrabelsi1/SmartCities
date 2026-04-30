(function () {
  function renderLoginPage(platform) {
    const renderBrandWordmark = window.AppModules.renderBrandWordmark;

    return `
      <div class="shell login-shell">
        <div class="aurora aurora-a"></div>
        <div class="aurora aurora-b"></div>
        <div class="login-grid">
          <section class="hero-panel">
            <p class="eyebrow">Link energy suite</p>
            <h1>${platform.name}</h1>
            <p class="hero-copy">${platform.tagline}</p>
            <div class="brand-lineup">
              <div class="brand-lineup-card">
                ${renderBrandWordmark("admin", "brand-lineup-wordmark")}
                <span>Admin AI layer</span>
              </div>
              <div class="brand-lineup-card">
                ${renderBrandWordmark("technician", "brand-lineup-wordmark")}
                <span>B2B / B2G operations</span>
              </div>
              <div class="brand-lineup-card">
                ${renderBrandWordmark("user", "brand-lineup-wordmark")}
                <span>User energy coach</span>
              </div>
            </div>
            <div class="stat-grid">
              ${platform.heroStats
                .map(
                  (stat) => `
                    <article class="stat-card tone-${stat.tone}">
                      <span>${stat.label}</span>
                      <strong>${stat.value}</strong>
                    </article>
                  `,
                )
                .join("")}
            </div>
          <div class="feature-list">
              <p>Core system</p>
              <ul>
                <li>Link ai for platform intelligence</li>
                <li>Link pro for B2B / B2G operations</li>
                <li>Link for user energy coaching and trading</li>
              </ul>
            </div>
          </section>

          <section class="login-panel">
            <div class="panel-head">
              <p class="eyebrow">Role-based access</p>
              <h2>Sign in to the platform</h2>
              <p>${platform.loginMessage}</p>
            </div>

            <div class="demo-users">
              ${platform.credentials
                .map(
                  (item) => `
                    <button class="demo-user-card" data-password="${item.password}" data-username="${item.username}" type="button">
                      <span>${item.role}</span>
                      <strong>${item.username}</strong>
                      <small>${item.password}</small>
                    </button>
                  `,
                )
                .join("")}
            </div>

            <form class="login-form" id="login-form">
              <label>
                Username
                <input id="login-username" value="admin" />
              </label>
              <label>
                Password
                <input id="login-password" type="password" value="admin123" />
              </label>
              <div class="form-error" id="login-error" style="display:none;"></div>
              <button class="primary-button" id="login-submit" type="submit">Enter dashboard</button>
            </form>
          </section>
        </div>
      </div>
    `;
  }

  window.AppModules.renderLoginPage = renderLoginPage;
})();
