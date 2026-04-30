(function () {
  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function renderStats(stats) {
    if (!stats || !stats.length) {
      return "";
    }

    return `
      <div class="mini-stats">
        ${stats
          .map(
            (stat) => `
              <div class="mini-stat">
                <span>${escapeHtml(stat.label)}</span>
                <strong>${escapeHtml(stat.value)}</strong>
              </div>
            `,
          )
          .join("")}
      </div>
    `;
  }

  function renderCards(cards) {
    if (!cards || !cards.length) {
      return "";
    }

    return `
      <section class="card-grid">
        ${cards
          .map(
            (card) => `
              <article class="panel info-card">
                <p class="eyebrow">${escapeHtml(card.title)}</p>
                <ul class="detail-list">
                  ${card.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                </ul>
              </article>
            `,
          )
          .join("")}
      </section>
    `;
  }

  function renderTables(tables) {
    if (!tables || !tables.length) {
      return "";
    }

    return tables
      .map(
        (table) => `
          <section class="page-section">
            <div class="panel">
              <p class="eyebrow">${escapeHtml(table.title)}</p>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      ${table.columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}
                    </tr>
                  </thead>
                  <tbody>
                    ${table.rows
                      .map(
                        (row) => `
                          <tr>
                            ${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}
                          </tr>
                        `,
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        `,
      )
      .join("");
  }

  function renderMap(map) {
    if (!map) {
      return "";
    }

    return `
      <section class="page-section">
        <div class="map-panel panel">
          <div class="map-visual">
            <div class="map-ring ring-a"></div>
            <div class="map-ring ring-b"></div>
            <div class="map-dot dot-a"></div>
            <div class="map-dot dot-b"></div>
            <div class="map-dot dot-c"></div>
          </div>
          <div class="map-copy">
            <p class="eyebrow">Operational map summary</p>
            <h3>${escapeHtml(map.summary)}</h3>
            <div class="zone-list">
              ${map.zones
                .map(
                  (zone) => `
                    <article class="zone-item">
                      <strong>${escapeHtml(zone.name)}</strong>
                      <span>${escapeHtml(zone.status)}</span>
                      <p>${escapeHtml(zone.detail)}</p>
                    </article>
                  `,
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderPageContent(page) {
    return `
      <div class="page-layout">
        <section class="page-section hero-section">
          <div class="hero-main panel">
            <p class="eyebrow">${escapeHtml(page.title)}</p>
            <h2>${escapeHtml(page.hero && page.hero.headline ? page.hero.headline : page.title)}</h2>
            <p class="section-copy">${escapeHtml(page.hero && page.hero.description ? page.hero.description : page.subtitle)}</p>
            ${renderStats(page.hero && page.hero.stats ? page.hero.stats : [])}
          </div>
          <div class="hero-side panel panel-highlight">
            <p class="eyebrow">${escapeHtml(page.hero && page.hero.eyebrow ? page.hero.eyebrow : "Platform view")}</p>
            <h3>${escapeHtml(page.subtitle)}</h3>
          </div>
        </section>
        ${renderMap(page.map)}
        ${renderCards(page.cards)}
        ${renderTables(page.tables)}
      </div>
    `;
  }

  window.AppModules.renderPageContent = renderPageContent;
})();
