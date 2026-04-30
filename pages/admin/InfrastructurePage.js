(function () {
  const iconMap = window.AppModules.iconMap;
  const adminAllowedPaths = ["/admin/overview", "/admin/map", "/admin/trading"];
  const renderBrandWordmark = window.AppModules.renderBrandWordmark;

  function renderPrimaryNav(session, currentPath) {
    return session.navigation
      .filter((item) => adminAllowedPaths.includes(item.path))
      .map((item) => {
        const activeClass = item.path === currentPath ? "optimizer-main-nav-item active" : "optimizer-main-nav-item";
        const icon = iconMap[item.icon] || "..";
        return `
          <a class="${activeClass}" data-route="${item.path}" href="${item.path}">
            <span class="optimizer-main-nav-icon">${icon}</span>
            <span>${item.label}</span>
          </a>
        `;
      })
      .join("");
  }

  function renderInfrastructurePage(page) {
    const goals = (page.cards && page.cards[0] && page.cards[0].items) || [];
    const rows = (page.tables && page.tables[0] && page.tables[0].rows) || [];

    return `
      <section class="optimizer-shell">
        <div class="optimizer-frame">
          <aside class="optimizer-left">
            <div class="optimizer-brand">
              <div>
                ${renderBrandWordmark("admin", "optimizer-wordmark")}
                <div class="optimizer-brand-sub">SECTOR 7G PLANNING OFFICE</div>
              </div>
            </div>

            <div class="optimizer-left-title">
              <span class="optimizer-dot"></span>
              <div>
                <h2>Infrastructure</h2>
                <p>${page.subtitle}</p>
              </div>
            </div>

            <nav class="optimizer-subnav">
              <div class="optimizer-subnav-item">City Overview</div>
              <div class="optimizer-subnav-item">KPI Hub</div>
              <div class="optimizer-subnav-item">Predictive</div>
              <div class="optimizer-subnav-item active">Infrastructure</div>
              <div class="optimizer-subnav-item">Policy</div>
              <div class="optimizer-subnav-item">Systems</div>
            </nav>

            <div class="optimizer-operator">
              <div class="optimizer-avatar">CO</div>
              <div class="optimizer-operator-copy">
                <strong>City Operative</strong>
                <span>v12.0 Active</span>
              </div>
              <div class="optimizer-operator-bar">
                <span></span>
              </div>
            </div>
          </aside>

          <div class="optimizer-center">
            <header class="optimizer-center-top">
              <div class="optimizer-tab-row">
                <span>GRID</span>
                <span>TRADE</span>
                <span>PULSE</span>
                <span class="active">RANK</span>
                <span>STATS</span>
              </div>
              <div class="optimizer-user-badge">OP</div>
            </header>

            <div class="optimizer-stage">
              <div class="optimizer-layer-card">
                <p>AI LAYER ANALYSIS</p>
                <button class="layer-chip active" type="button">Speed Bump Harvesters</button>
                <button class="layer-chip" type="button">Solar Irradiance Zones</button>
              </div>

              <div class="optimizer-grid-visual">
                <div class="grid-core"></div>
                <div class="grid-line line-a"></div>
                <div class="grid-line line-b"></div>
                <div class="grid-line line-c"></div>
                <div class="grid-line line-d"></div>
                <div class="grid-line line-e"></div>
                <div class="grid-line line-f"></div>
              </div>

              <div class="optimizer-legend">
                <span><i class="green"></i> Harvest Yield Zone</span>
                <span><i class="yellow"></i> Optimal Deployment</span>
              </div>
            </div>
          </div>

          <aside class="optimizer-right">
            <div class="optimizer-right-head">
              <h3>Scenario Simulator</h3>
              <p>Deployment: <strong>NE-QUADRANT-ACTIVE</strong></p>
            </div>

            <div class="optimizer-yield">
              <span>EXPECTED ANNUAL YIELD</span>
              <strong>842.5 <small>MWh</small></strong>
            </div>

            <div class="optimizer-chart">
              <span style="height: 28%;"></span>
              <span style="height: 42%;"></span>
              <span style="height: 37%;"></span>
              <span style="height: 55%;"></span>
              <span style="height: 64%;"></span>
              <span style="height: 51%;"></span>
              <span style="height: 31%;"></span>
            </div>

            <div class="optimizer-metrics">
              <div class="optimizer-metric-card">
                <label>ROI Timeline</label>
                <strong>3.2 <small>Years</small></strong>
              </div>
              <div class="optimizer-metric-card">
                <label>Carbon Offset</label>
                <strong>1.4k <small>Tons</small></strong>
              </div>
            </div>

            <div class="optimizer-proposals">
              <p>PROPOSED PLACEMENTS</p>
              ${(rows.length ? rows : [["Harvester Node A-14", "Main Arterial", "Ideal", "Ready"], ["Solar Canopy S-09", "Open Plaza", "High Irradiance", "Review"]])
                .slice(0, 2)
                .map(
                  (row, index) => `
                    <div class="proposal-item ${index === 0 ? "selected" : ""}">
                      <div class="proposal-radio"></div>
                      <div class="proposal-copy">
                        <strong>${row[0]}</strong>
                        <span>${row[1]} / ${row[2]}</span>
                      </div>
                      <div class="proposal-status ${index === 0 ? "ok" : ""}"></div>
                    </div>
                  `,
                )
                .join("")}
            </div>

            <div class="optimizer-goals">
              ${goals
                .slice(0, 3)
                .map((goal) => `<div class="optimizer-goal">${goal}</div>`)
                .join("")}
            </div>

            <button class="optimizer-deploy" type="button">Deploy Virtual Project</button>
            <div class="optimizer-footer-note">SIMULATION ENGINE v4.0 POWERED BY LINK AI</div>
          </aside>
        </div>
      </section>
    `;
  }

  function renderStandaloneInfrastructure(session, currentPath, page) {
    const goals = (page.cards && page.cards[0] && page.cards[0].items) || [];
    const rows = (page.tables && page.tables[0] && page.tables[0].rows) || [];

    return `
      <div class="optimizer-standalone">
        <div class="optimizer-outer-frame">
          <aside class="optimizer-main-sidebar">
            <div class="optimizer-main-brand">
              ${renderBrandWordmark("admin", "optimizer-main-wordmark")}
              <h1>Link ai Control</h1>
              <span>${session.user.city}</span>
            </div>

            <nav class="optimizer-main-nav">
              ${renderPrimaryNav(session, currentPath)}
            </nav>

            <div class="optimizer-main-profile">
              <p>${session.user.title}</p>
              <strong>${session.user.name}</strong>
              <button class="secondary-button" id="logout-button" type="button">Log out</button>
            </div>
          </aside>

          <main class="optimizer-main-canvas">
            <div class="optimizer-frame standalone">
              <aside class="optimizer-left">
                <div class="optimizer-brand">
                  <div>
                    ${renderBrandWordmark("admin", "optimizer-wordmark")}
                    <div class="optimizer-brand-sub">SECTOR 7G PLANNING OFFICE</div>
                  </div>
                </div>

                <div class="optimizer-left-title">
                  <span class="optimizer-dot"></span>
                  <div>
                    <h2>Infrastructure</h2>
                    <p>${page.subtitle}</p>
                  </div>
                </div>

                <nav class="optimizer-subnav">
                  <div class="optimizer-subnav-item">City Overview</div>
                  <div class="optimizer-subnav-item">KPI Hub</div>
                  <div class="optimizer-subnav-item">Predictive</div>
                  <div class="optimizer-subnav-item active">Infrastructure</div>
                  <div class="optimizer-subnav-item">Policy</div>
                  <div class="optimizer-subnav-item">Systems</div>
                </nav>

                <div class="optimizer-operator">
                  <div class="optimizer-avatar">CO</div>
                  <div class="optimizer-operator-copy">
                    <strong>City Operative</strong>
                    <span>v12.0 Active</span>
                  </div>
                  <div class="optimizer-operator-bar">
                    <span></span>
                  </div>
                </div>
              </aside>

              <div class="optimizer-center">
                <header class="optimizer-center-top">
                  <div class="optimizer-tab-row">
                    <span>GRID</span>
                    <span>TRADE</span>
                    <span>PULSE</span>
                    <span class="active">RANK</span>
                    <span>STATS</span>
                  </div>
                  <div class="optimizer-user-badge">OP</div>
                </header>

                <div class="optimizer-stage">
                  <div class="optimizer-layer-card">
                    <p>AI LAYER ANALYSIS</p>
                    <button class="layer-chip active" type="button">Speed Bump Harvesters</button>
                    <button class="layer-chip" type="button">Solar Irradiance Zones</button>
                  </div>

                  <div class="optimizer-grid-visual">
                    <div class="grid-core"></div>
                    <div class="grid-line line-a"></div>
                    <div class="grid-line line-b"></div>
                    <div class="grid-line line-c"></div>
                    <div class="grid-line line-d"></div>
                    <div class="grid-line line-e"></div>
                    <div class="grid-line line-f"></div>
                  </div>

                  <div class="optimizer-legend">
                    <span><i class="green"></i> Harvest Yield Zone</span>
                    <span><i class="yellow"></i> Optimal Deployment</span>
                  </div>
                </div>
              </div>

              <aside class="optimizer-right">
                <div class="optimizer-right-head">
                  <h3>Scenario Simulator</h3>
                  <p>Deployment: <strong>NE-QUADRANT-ACTIVE</strong></p>
                </div>

                <div class="optimizer-yield">
                  <span>EXPECTED ANNUAL YIELD</span>
                  <strong>842.5 <small>MWh</small></strong>
                </div>

                <div class="optimizer-chart">
                  <span style="height: 28%;"></span>
                  <span style="height: 42%;"></span>
                  <span style="height: 37%;"></span>
                  <span style="height: 55%;"></span>
                  <span style="height: 64%;"></span>
                  <span style="height: 51%;"></span>
                  <span style="height: 31%;"></span>
                </div>

                <div class="optimizer-metrics">
                  <div class="optimizer-metric-card">
                    <label>ROI Timeline</label>
                    <strong>3.2 <small>Years</small></strong>
                  </div>
                  <div class="optimizer-metric-card">
                    <label>Carbon Offset</label>
                    <strong>1.4k <small>Tons</small></strong>
                  </div>
                </div>

                <div class="optimizer-proposals">
                  <p>PROPOSED PLACEMENTS</p>
                  ${(rows.length ? rows : [["Harvester Node A-14", "Main Arterial", "Ideal", "Ready"], ["Solar Canopy S-09", "Open Plaza", "High Irradiance", "Review"]])
                    .slice(0, 2)
                    .map(
                      (row, index) => `
                        <div class="proposal-item ${index === 0 ? "selected" : ""}">
                          <div class="proposal-radio"></div>
                          <div class="proposal-copy">
                            <strong>${row[0]}</strong>
                            <span>${row[1]} / ${row[2]}</span>
                          </div>
                          <div class="proposal-status ${index === 0 ? "ok" : ""}"></div>
                        </div>
                      `,
                    )
                    .join("")}
                </div>

                <div class="optimizer-goals">
                  ${goals
                    .slice(0, 3)
                    .map((goal) => `<div class="optimizer-goal">${goal}</div>`)
                    .join("")}
                </div>

                <button class="optimizer-deploy" type="button">Deploy Virtual Project</button>
                <div class="optimizer-footer-note">SIMULATION ENGINE v4.0 POWERED BY LINK AI</div>
              </aside>
            </div>
          </main>
        </div>
      </div>
    `;
  }

  window.AppModules.adminInfrastructurePage = {
    path: "/admin/infrastructure",
    renderPage: renderInfrastructurePage,
    renderStandalone: renderStandaloneInfrastructure,
  };
})();
