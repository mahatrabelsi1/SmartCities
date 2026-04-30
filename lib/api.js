(function () {
  const TOKEN_KEY = "link-demo-token";
  const mockData = window.AppModules.mockData;

  function getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  function setToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  function clearToken() {
    localStorage.removeItem(TOKEN_KEY);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function parseBody(options) {
    try {
      return JSON.parse(options.body || "{}");
    } catch (_) {
      return {};
    }
  }

  function getUsernameFromToken(token) {
    if (!token || !token.startsWith("demo-")) {
      return null;
    }

    const username = token.slice(5);
    return mockData.users[username] ? username : null;
  }

  function buildSession(username) {
    return clone(mockData.sessions[username]);
  }

  function buildPage(username, path) {
    const role = mockData.users[username].role;
    return clone(mockData.pages[role][path]);
  }

  function withDelay(result, rejectMessage) {
    return new Promise((resolve, reject) => {
      window.setTimeout(() => {
        if (rejectMessage) {
          reject(new Error(rejectMessage));
          return;
        }
        resolve(result);
      }, 220);
    });
  }

  async function apiFetch(path, options = {}) {
    const token = getToken();
    const url = new URL(path, window.location.origin);

    if (url.pathname === "/api/bootstrap") {
      return withDelay({ platform: clone(mockData.platform) });
    }

    if (url.pathname === "/api/login") {
      const body = parseBody(options);
      const user = mockData.users[(body.username || "").trim().toLowerCase()];

      if (!user || user.password !== (body.password || "").trim()) {
        return withDelay(null, "Invalid username or password.");
      }

      const nextToken = `demo-${body.username.trim().toLowerCase()}`;
      const session = buildSession(body.username.trim().toLowerCase());
      session.token = nextToken;
      return withDelay(session);
    }

    if (url.pathname === "/api/logout") {
      return withDelay({ ok: true });
    }

    const username = getUsernameFromToken(token);
    if (!username) {
      return withDelay(null, "Unauthorized");
    }

    if (url.pathname === "/api/me") {
      return withDelay(buildSession(username));
    }

    if (url.pathname === "/api/page") {
      const target = url.searchParams.get("path") || "";
      const page = buildPage(username, target);
      if (!page) {
        return withDelay(null, "Page not found");
      }
      return withDelay({ path: target, page });
    }

    return withDelay(null, "Request failed");
  }

  window.AppModules.api = { apiFetch, clearToken, getToken, setToken };
})();
