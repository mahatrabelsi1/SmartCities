(function () {
  function renderAdminUsers(page) {
    const cards = page.cards || [];
    const table = page.tables && page.tables[0];
    const brain = page.brain || {};

    return `
      <div class="admin-lite">
        <section class="admin-hero panel">
          <div>
            <p class="eyebrow">${page.title}</p>
            <h2>User tracking</h2>
            <p class="section-copy">Create accounts, approve links, watch activity.</p>
          </div>
          <div class="admin-chip-row">
            <span class="admin-chip">Create</span>
            <span class="admin-chip">Approve</span>
            <span class="admin-chip">Review</span>
          </div>
        </section>

        <section class="admin-actions">
          ${cards
            .map(
              (card) => `
                <article class="panel info-card">
                  <p class="eyebrow">${card.title}</p>
                  <div class="admin-pill-wrap">
                    ${card.items.map((item) => `<span class="admin-pill">${item}</span>`).join("")}
                  </div>
                </article>
              `,
            )
            .join("")}
        </section>

        <section class="admin-brain-grid">
          <article class="panel admin-brain-card">
            <p class="eyebrow">BRAIN Review Queue</p>
            <div class="brain-stack">
              <div class="brain-item">
                <strong>Trust flags</strong>
                <span>${brain.trading ? brain.trading.trade_failure_rate_pct : 0}% trade failure rate monitored</span>
              </div>
              <div class="brain-item">
                <strong>Meter health</strong>
                <span>${brain.maintenance ? brain.maintenance.meter_health_pct : 0}% healthy</span>
              </div>
              <div class="brain-item">
                <strong>Routing confidence</strong>
                <span>${brain.brain_status ? brain.brain_status.confidence_pct : 0}% for approvals</span>
              </div>
            </div>
          </article>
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

  window.AppModules.adminUsersPage = {
    path: "/admin/users",
    renderPage: renderAdminUsers,
  };
})();
