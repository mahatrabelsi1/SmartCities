(function () {
  function renderCityMapSection(options = {}) {
    const title = options.title || "City energy map";
    const subtitle = options.subtitle || "Live heatmap";
    const chips = options.chips || [];

    return `
      <section class="city-map-block panel">
        <div class="city-map-meta">
          <div>
            <p class="eyebrow">${title}</p>
            <h3>${subtitle}</h3>
          </div>
          ${
            chips.length
              ? `<div class="city-map-tags">${chips.map((chip) => `<span>${chip}</span>`).join("")}</div>`
              : ""
          }
        </div>
        <div class="city-map-frame">
          <img class="city-map-image" src="/assets/city-energy-map.png" alt="Municipal energy management heatmap" />
        </div>
      </section>
    `;
  }

  window.AppModules.renderCityMapSection = renderCityMapSection;
})();
