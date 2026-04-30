(function () {
  const root = document.getElementById("root");
  const { apiFetch, clearToken, getToken, setToken } = window.AppModules.api;
  const renderMessage = window.AppModules.renderMessage;
  const renderPageContent = window.AppModules.renderPageContent;
  const renderProtectedLayout = window.AppModules.renderProtectedLayout;
  const renderSplashPage = window.AppModules.renderSplashPage;
  const renderLoginPage = window.AppModules.renderLoginPage;
  const allRolePages = []
    .concat(window.AppModules.adminPages || [])
    .concat(window.AppModules.technicianPages || [])
    .concat(window.AppModules.userPages || []);

  const state = {
    boot: null,
    session: null,
  };

  let clockTimer = null;
  let extensionCleanupObserver = null;
  const SPLASH_STORAGE_KEY = "radiant-grid-intro-seen";

  function removeInjectedExtensionNodes() {
    const selectors = [
      '.give-freely-root[data-extension-name="Volume Booster"]',
      '[data-extension-name="Volume Booster"]',
      '[id^="give-freely-root-"]',
    ];

    selectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((node) => node.remove());
    });
  }

  function ensureExtensionCleanup() {
    removeInjectedExtensionNodes();

    if (extensionCleanupObserver) {
      return;
    }

    extensionCleanupObserver = new MutationObserver(() => {
      removeInjectedExtensionNodes();
    });

    extensionCleanupObserver.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  function navigate(path, replace) {
    if (replace) {
      window.history.replaceState({}, "", path);
    } else {
      window.history.pushState({}, "", path);
    }
    renderApp();
  }

  function bindGlobalLinks() {
    root.querySelectorAll("[data-route]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const shell = root.querySelector(".app-shell");
        const mobileToggle = document.getElementById("mobile-nav-toggle");
        if (shell) {
          shell.classList.remove("mobile-nav-open");
        }
        if (mobileToggle) {
          mobileToggle.setAttribute("aria-expanded", "false");
        }
        navigate(link.getAttribute("data-route"));
      });
    });
  }

  function bindLogin() {
    const form = document.getElementById("login-form");
    const usernameInput = document.getElementById("login-username");
    const passwordInput = document.getElementById("login-password");
    const errorBox = document.getElementById("login-error");
    const submitButton = document.getElementById("login-submit");

    root.querySelectorAll(".demo-user-card").forEach((button) => {
      button.addEventListener("click", () => {
        usernameInput.value = button.getAttribute("data-username");
        passwordInput.value = button.getAttribute("data-password");
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      submitButton.disabled = true;
      submitButton.textContent = "Signing in...";
      errorBox.style.display = "none";
      errorBox.textContent = "";

      try {
        const payload = await apiFetch("/api/login", {
          method: "POST",
          body: JSON.stringify({
            password: passwordInput.value,
            username: usernameInput.value,
          }),
        });
        setToken(payload.token);
        state.session = payload;
        navigate(payload.defaultRoute, true);
      } catch (err) {
        errorBox.textContent = err.message;
        errorBox.style.display = "block";
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Enter dashboard";
      }
    });
  }

  function markSplashSeen() {
    window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "true");
  }

  function hasSeenSplash() {
    return window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === "true";
  }

  function bindSplash() {
    const video = document.getElementById("intro-video");
    const skipButton = document.getElementById("splash-skip-button");

    const completeSplash = () => {
      markSplashSeen();
      renderApp();
    };

    if (video) {
      video.addEventListener("ended", completeSplash, { once: true });
      video.addEventListener("error", completeSplash, { once: true });
    }

    if (skipButton) {
      skipButton.addEventListener("click", completeSplash, { once: true });
    }
  }

  function bindProtected() {
    const appShell = root.querySelector(".app-shell");
    const mobileNavToggle = document.getElementById("mobile-nav-toggle");
    if (appShell && mobileNavToggle) {
      mobileNavToggle.addEventListener("click", () => {
        const isOpen = appShell.classList.toggle("mobile-nav-open");
        mobileNavToggle.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const logoutButton = document.getElementById("logout-button");
    if (logoutButton) {
      logoutButton.addEventListener("click", async () => {
        try {
          await apiFetch("/api/logout", { method: "POST", body: "{}" });
        } catch (_) {
          // Keep logout local even if the request fails.
        }

        clearToken();
        state.session = null;
        navigate("/", true);
      });
    }

    bindGlobalLinks();
  }

  function runAfterRenderHook(currentPage) {
    if (currentPage && typeof currentPage.afterRender === "function") {
      currentPage.afterRender();
    }
  }

  function getCityTime() {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Africa/Algiers",
    });
    const formatted = formatter.format(new Date());
    const [hourText, minuteText] = formatted.split(":");
    return {
      display: formatted,
      hour: Number(hourText),
      minute: Number(minuteText),
    };
  }

  function updateRuntimeBar() {
    const clockNode = document.getElementById("global-clock");
    if (!clockNode) {
      return;
    }

    const cityTime = getCityTime();
    clockNode.textContent = cityTime.display;
  }

  function startRuntimeClock() {
    if (clockTimer) {
      window.clearInterval(clockTimer);
    }

    updateRuntimeBar();
    clockTimer = window.setInterval(updateRuntimeBar, 1000);
  }

  async function renderProtectedPage() {
    const allowedPaths = state.session.navigation.map((item) => item.path);
    const currentPath = window.location.pathname;
    const currentPage = allRolePages.find((page) => page.path === currentPath);

    if (!allowedPaths.includes(currentPath)) {
      navigate(state.session.defaultRoute, true);
      return;
    }

    root.innerHTML = renderProtectedLayout(
      state.session,
      currentPath,
      `
        <section class="page-section">
          <div class="panel">
            <p class="eyebrow">Loading</p>
            <h2>Fetching live role content...</h2>
          </div>
        </section>
      `,
      {},
    );
    bindProtected();

    try {
      const response = await apiFetch(`/api/page?path=${encodeURIComponent(currentPath)}`);
      if (currentPage && typeof currentPage.renderStandalone === "function") {
        const standaloneHtml = currentPage.renderStandalone(state.session, currentPath, response.page);
        root.innerHTML = renderProtectedLayout(state.session, currentPath, standaloneHtml, {});
      } else {
        const pageHtml =
          currentPage && typeof currentPage.renderPage === "function"
            ? currentPage.renderPage(response.page)
            : renderPageContent(response.page);
        root.innerHTML = renderProtectedLayout(state.session, currentPath, pageHtml, {});
      }
      bindProtected();
      startRuntimeClock();
      runAfterRenderHook(currentPage);
    } catch (err) {
      root.innerHTML = renderProtectedLayout(
        state.session,
        currentPath,
        `
          <section class="page-section">
            <div class="panel panel-error">
              <p class="eyebrow">Error</p>
              <h2>${err.message}</h2>
            </div>
          </section>
        `,
        {},
      );
      bindProtected();
      startRuntimeClock();
    }
  }

  async function renderApp() {
    ensureExtensionCleanup();

    const currentPath = window.location.pathname;

    if (!state.boot) {
      root.innerHTML = renderMessage("Booting platform", "Loading the smart energy control surface...");
      return;
    }

    if (!state.session) {
      if (currentPath !== "/") {
        navigate("/", true);
        return;
      }

      if (!hasSeenSplash()) {
        root.innerHTML = renderSplashPage(state.boot);
        bindSplash();
        return;
      }

      root.innerHTML = renderLoginPage(state.boot);
      bindLogin();
      return;
    }

    if (!allRolePages.some((page) => page.path === currentPath)) {
      navigate(state.session.defaultRoute, true);
      return;
    }

    await renderProtectedPage();
  }

  async function bootstrap() {
    root.innerHTML = renderMessage("Booting platform", "Loading the smart energy control surface...");

    try {
      const bootstrapData = await apiFetch("/api/bootstrap");
      state.boot = bootstrapData.platform;

      if (getToken()) {
        try {
          state.session = await apiFetch("/api/me");
        } catch (_) {
          clearToken();
          state.session = null;
        }
      }

      await renderApp();
    } catch (err) {
      root.innerHTML = renderMessage("Unable to start", err.message);
    }
  }

  window.addEventListener("popstate", () => {
    renderApp();
  });

  bootstrap();
})();
