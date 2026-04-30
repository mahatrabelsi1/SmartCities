(function () {
  const iconMap = window.AppModules.iconMap;
  const adminAllowedPaths = ["/admin/overview", "/admin/users"];

  function getRoleBrand(role) {
    if (role === "admin") {
      return {
        base: "Link",
        suffix: "ai",
        label: "AI Control Layer",
      };
    }

    if (role === "technician") {
      return {
        base: "Link",
        suffix: "pro",
        label: "B2B / B2G System",
      };
    }

    return {
      base: "Link",
      suffix: "",
      label: "Smart Home System",
    };
  }

  function renderBrandWordmark(role, className = "") {
    const brand = getRoleBrand(role);
    const ariaLabel = `${brand.base}${brand.suffix ? ` ${brand.suffix}` : ""}`;
    const suffix = brand.suffix ? `<span class="brand-wordmark-suffix">${brand.suffix}</span>` : "";

    return `
      <div class="brand-wordmark brand-${role} ${className}" aria-label="${ariaLabel}">
        <span class="brand-wordmark-mark">
          <span class="brand-wordmark-ring"></span>
          <span class="brand-wordmark-bolt">&#9889;</span>
        </span>
        <span class="brand-wordmark-main">${brand.base}</span>
        ${suffix}
      </div>
    `;
  }

  function normalizeNavigation(session, navigation) {
    if (session.user.role === "user") {
      return navigation.filter((item) => item.path !== "/user/profile");
    }

    if (session.user.role !== "admin") {
      return navigation;
    }

    return navigation.filter((item) => adminAllowedPaths.includes(item.path));
  }

  function renderNavigation(navigation, currentPath) {
    return navigation
      .map((item) => {
        const activeClass = item.path === currentPath ? "nav-item active" : "nav-item";
        const icon = iconMap[item.icon] || "..";

        return `
          <a class="${activeClass}" data-route="${item.path}" href="${item.path}">
            <span class="nav-icon">${icon}</span>
            <span>${item.label}</span>
          </a>
        `;
      })
      .join("");
  }

  function renderProtectedLayout(session, currentPath, pageHtml, runtimeMeta = {}) {
    const visibleNavigation = normalizeNavigation(session, session.navigation);
    const brand = getRoleBrand(session.user.role);
    const roleThemeClass =
      session.user.role === "admin"
        ? "role-admin-theme"
        : session.user.role === "technician"
          ? "role-b2b-theme"
          : "role-user-theme";

    return `
      <div class="app-shell ${roleThemeClass}">
        <button class="mobile-nav-toggle" id="mobile-nav-toggle" type="button" aria-label="Open navigation" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <aside class="sidebar">
          <div>
            <div class="sidebar-brand-block">
              ${renderBrandWordmark(session.user.role, "sidebar-brand-wordmark")}
              <p class="sidebar-brand-label">${brand.label}</p>
            </div>
            <p class="sidebar-copy">${session.user.city}</p>
            <div class="sidebar-clock-card">
              <span>City time</span>
              <strong id="global-clock">--:--</strong>
            </div>
          </div>

          <nav class="sidebar-nav">
            ${renderNavigation(visibleNavigation, currentPath)}
          </nav>

          <div class="profile-card">
            <span class="profile-role">${session.user.title}</span>
            <strong>${session.user.name}</strong>
            <button class="secondary-button" id="logout-button" type="button">Log out</button>
          </div>
        </aside>

        <main class="content-shell">
          ${pageHtml}
        </main>
      </div>
    `;
  }

  window.AppModules.getRoleBrand = getRoleBrand;
  window.AppModules.renderBrandWordmark = renderBrandWordmark;
  window.AppModules.renderProtectedLayout = renderProtectedLayout;
})();
