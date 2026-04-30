(function () {
  let widgetCounter = 0;

  function getScoreTone(score) {
    if (score >= 80) return "prime";
    if (score >= 65) return "good";
    if (score >= 45) return "fair";
    return "poor";
  }

  function registerWidget(options) {
    const id = `placement-map-${widgetCounter++}`;
    window.AppModules.placementMapRegistry = window.AppModules.placementMapRegistry || {};
    window.AppModules.placementMapRegistry[id] = options;
    return id;
  }

  function renderWeightRows(weights = []) {
    return weights
      .map(
        (weight) => `
          <div class="placement-weight-row">
            <span>
              <i class="${weight.key}"></i>
              ${weight.label}
            </span>
            <strong>${Math.round(weight.weight * 100)}%</strong>
          </div>
        `,
      )
      .join("");
  }

  function renderSiteRows(sites = []) {
    return sites
      .slice(0, 6)
      .map(
        (site) => `
          <button class="placement-site-card ${site.band}" type="button" data-placement-focus="${site.name}">
            <div class="placement-site-card-top">
              <div>
                <div class="placement-site-name">${site.name}</div>
                <div class="placement-site-type">${site.type}</div>
              </div>
              <div class="placement-site-score ${site.band}">${site.score}</div>
            </div>
            <div class="placement-site-metrics">
              <div><span>Demand</span><strong>${site.demand}%</strong></div>
              <div><span>Light</span><strong>${site.lightingHours}h</strong></div>
              <div><span>Priority</span><strong>${site.priority}</strong></div>
            </div>
          </button>
        `,
      )
      .join("");
  }

  function renderPlacementMapWidget(options = {}) {
    const data = options.data || {};
    const sites = data.sites || [];
    const weights = data.weights || [];
    const compact = options.compact !== false;
    const id = registerWidget({
      compact,
      data,
      title: options.title || "Placement Intelligence",
    });

    return `
      <section class="placement-widget ${compact ? "compact" : "full"}" data-placement-root="${id}">
        <div class="placement-widget-head">
          <div>
            <p class="eyebrow">${options.title || "Placement Intelligence"}</p>
            <h3>${options.subtitle || "AI-scored solar and kinetic map"}</h3>
          </div>
          <div class="placement-legend">
            <span><i class="prime"></i> Prime</span>
            <span><i class="good"></i> Good</span>
            <span><i class="fair"></i> Fair</span>
            <span><i class="poor"></i> Poor</span>
          </div>
        </div>

        <div class="placement-widget-layout">
          <div class="placement-map-pane">
            <div class="placement-map-live">
              <span class="placement-live-dot"></span>
              OpenStreetMap live view
            </div>
            <div class="placement-leaflet" id="${id}"></div>
          </div>

          <aside class="placement-side-pane">
            <div class="placement-score-card">
              <div class="placement-side-title">Scoring Model</div>
              <div class="placement-score-scale"></div>
              <div class="placement-score-labels">
                <span>Red = poor</span>
                <span>Green = prime</span>
              </div>
              <div class="placement-weight-list">
                ${renderWeightRows(weights)}
              </div>
            </div>

            <div class="placement-score-card">
              <div class="placement-side-title">Top Priority Sites</div>
              <div class="placement-site-list">
                ${renderSiteRows(sites)}
              </div>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  function buildPopup(site) {
    return `
      <div class="placement-popup">
        <strong>${site.name}</strong>
        <span>${site.type}</span>
        <div class="placement-popup-grid">
          <div><label>Score</label><b>${site.score}</b></div>
          <div><label>Demand</label><b>${site.demand}%</b></div>
          <div><label>Light</label><b>${site.lightingHours}h</b></div>
          <div><label>Yield</label><b>${site.yieldMwh} MWh</b></div>
        </div>
      </div>
    `;
  }

  function buildMarkerIcon(site, color) {
    return window.L.divIcon({
      className: "placement-custom-pin-wrapper",
      html: `
        <div class="placement-custom-pin" style="--pin-color:${color}">
          <span>${site.score}</span>
        </div>
      `,
      iconSize: [34, 46],
      iconAnchor: [17, 40],
      popupAnchor: [0, -34],
    });
  }

  function initOneMap(id, config) {
    const mapNode = document.getElementById(id);
    if (!mapNode || mapNode.dataset.mapReady === "true") {
      return;
    }

    if (!window.L) {
      mapNode.innerHTML = `<div class="placement-map-fallback">Leaflet failed to load.</div>`;
      return;
    }

    const data = config.data || {};
    const center = data.center || { lat: 6.5244, lng: 3.3792 };
    const sites = data.sites || [];
    const leafletMap = window.L.map(id, {
      zoomControl: true,
      scrollWheelZoom: false,
    }).setView([center.lat, center.lng], config.compact ? 11 : 11);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(leafletMap);

    const bounds = [];
    const markerByName = {};

    sites.forEach((site) => {
      const tone = getScoreTone(site.score);
      const colorMap = {
        prime: "#39ff14",
        good: "#ffb800",
        fair: "#ff6b00",
        poor: "#ff2d2d",
      };
      window.L.circle([site.lat, site.lng], {
        radius: 180 + site.score * 9,
        color: colorMap[tone],
        weight: tone === "poor" ? 2 : 1,
        opacity: tone === "poor" ? 0.4 : 0.24,
        fillColor: colorMap[tone],
        fillOpacity: tone === "poor" ? 0.14 : 0.08,
      }).addTo(leafletMap);

      const marker = window.L.marker([site.lat, site.lng], {
        icon: buildMarkerIcon(site, colorMap[tone]),
      })
        .addTo(leafletMap)
        .bindPopup(buildPopup(site));

      markerByName[site.name] = marker;
      bounds.push([site.lat, site.lng]);
    });

    if (bounds.length) {
      leafletMap.fitBounds(bounds, { padding: [24, 24] });
    }

    const root = document.querySelector(`[data-placement-root="${id}"]`);
    if (root) {
      root.querySelectorAll("[data-placement-focus]").forEach((button) => {
        button.addEventListener("click", () => {
          const targetName = button.getAttribute("data-placement-focus");
          const marker = markerByName[targetName];
          if (marker) {
            leafletMap.setView(marker.getLatLng(), 13, { animate: true });
            marker.openPopup();
          }
        });
      });
    }

    mapNode.dataset.mapReady = "true";
    window.setTimeout(() => leafletMap.invalidateSize(), 120);
  }

  function initPlacementMaps() {
    const registry = window.AppModules.placementMapRegistry || {};
    Object.entries(registry).forEach(([id, config]) => initOneMap(id, config));
  }

  window.AppModules.renderPlacementMapWidget = renderPlacementMapWidget;
  window.AppModules.initPlacementMaps = initPlacementMaps;
})();
