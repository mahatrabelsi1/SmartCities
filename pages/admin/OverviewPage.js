(function () {
  function renderAdminOverview(page) {
    const stats = (page.hero && page.hero.stats) || [];
    const cards = page.cards || [];
    const table = page.tables && page.tables[0];
    const brain = page.brain || {};
    const actions = brain.recommendations || [];
    const maintenanceAlerts = (brain.maintenance && brain.maintenance.alerts) || [];
    const forecast = brain.forecast || {};
    const trading = brain.trading || {};
    const scores = brain.scores || {};

    return `
      <div class="admin-lite">
        <section class="admin-hero panel panel-highlight">
          <div>
            <p class="eyebrow">${page.title}</p>
            <h2>Platform statistics</h2>
            <p class="section-copy">User tracking, account activity, live health.</p>
          </div>
          <div class="admin-chip-row">
            <span class="admin-chip">${brain.brain_status ? brain.brain_status.engine : "BRAIN"}</span>
            <span class="admin-chip">${brain.brain_status ? brain.brain_status.mode : "Predictive"}</span>
            <span class="admin-chip">${brain.brain_status ? brain.brain_status.confidence_pct : 0}% confidence</span>
          </div>
        </section>

        <section class="admin-kpis">
          ${stats
            .map(
              (stat) => `
                <article class="admin-kpi">
                  <span>${stat.label}</span>
                  <strong>${stat.value}</strong>
                </article>
              `,
            )
            .join("")}
          <article class="admin-kpi accent">
            <span>Account approvals</span>
            <strong>94%</strong>
          </article>
        </section>

        <section class="brain-module-grid">
          <article class="brain-module-card forecast">
            <p class="eyebrow">Forecast Engine</p>
            <strong>${forecast.city_consumption_mwh || 0} MWh</strong>
            <span>Peak ${forecast.peak_window || "-"}</span>
          </article>
          <article class="brain-module-card recommendations">
            <p class="eyebrow">Recommendation Engine</p>
            <strong>${actions[0] ? actions[0].impact : "-"}</strong>
            <span>${actions[0] ? actions[0].title : "AI actions ready"}</span>
          </article>
          <article class="brain-module-card trading">
            <p class="eyebrow">Trading Engine</p>
            <strong>${trading.match_confidence_pct || 0}%</strong>
            <span>${trading.best_match || "Best buyer route"}</span>
          </article>
          <article class="brain-module-card maintenance">
            <p class="eyebrow">Maintenance Engine</p>
            <strong>${brain.maintenance ? brain.maintenance.dispatch_eta_min : 0} min</strong>
            <span>${maintenanceAlerts[0] ? maintenanceAlerts[0].title : "Dispatch queue"}</span>
          </article>
          <article class="brain-module-card scoring">
            <p class="eyebrow">Scoring Engine</p>
            <strong>${scores.trust_score || 0}/100</strong>
            <span>Trust + eco weighting</span>
          </article>
        </section>

        <section class="admin-brain-grid">
          <article class="panel admin-brain-card">
            <p class="eyebrow">AI Actions</p>
            <div class="brain-stack">
              ${actions
                .map(
                  (action) => `
                    <div class="brain-item">
                      <strong>${action.title}</strong>
                      <span>${action.impact} / ${Math.round(action.confidence * 100)}%</span>
                    </div>
                  `,
                )
                .join("")}
            </div>
          </article>

          <article class="panel admin-brain-card">
            <p class="eyebrow">System Alerts</p>
            <div class="brain-stack">
              ${maintenanceAlerts
                .map(
                  (alert) => `
                    <div class="brain-item">
                      <strong>${alert.title}</strong>
                      <span>${alert.detail}</span>
                    </div>
                  `,
                )
                .join("")}
            </div>
          </article>
        </section>

        <section class="admin-actions">
          ${cards
            .map(
              (card) => `
                <article class="panel info-card">
                  <p class="eyebrow">${card.title}</p>
                  <ul class="detail-list">
                    ${card.items.map((item) => `<li>${item}</li>`).join("")}
                  </ul>
                </article>
              `,
            )
            .join("")}
        </section>

        ${
          table
            ? `
              <section class="page-section">
                <div class="panel">
                  <p class="eyebrow">${table.title}</p>
                  <div class="table-wrap">
                    <table>
                      <thead>
                        <tr>${table.columns.map((column) => `<th>${column}</th>`).join("")}</tr>
                      </thead>
                      <tbody>
                        ${table.rows
                          .map(
                            (row) => `
                              <tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>
                            `,
                          )
                          .join("")}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            `
            : ""
        }
      </div>
    `;
  }

  window.AppModules.adminOverviewPage = {
    path: "/admin/overview",
    renderPage: renderAdminOverview,
  };
})();
