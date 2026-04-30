(function () {
  const renderPlacementMapWidget = window.AppModules.renderPlacementMapWidget;

  function renderStandaloneB2B(session, currentPath, page) {
    const renderBrandWordmark = window.AppModules.renderBrandWordmark;
    const brain = page.brain || {};
    const forecast = brain.forecast || {};
    const trading = brain.trading || {};
    const maintenance = brain.maintenance || {};
    const alerts = maintenance.alerts || [];
    const sensors = maintenance.sensors || {};
    const placementMap = page.placementMap || {};

    return `
      <div class="b2b-shell role-b2b-theme">
        <div class="b2b-topbar">
          <div class="b2b-logo">
            <div>
              ${renderBrandWordmark("technician", "b2b-topbar-wordmark")}
              <span>${session.user.city}</span>
            </div>
          </div>
          <div class="b2b-pills">
            <span class="b2b-pill active">Dashboard</span>
            <span class="b2b-pill">P2P Market</span>
            <span class="b2b-pill">AI Prediction</span>
            <span class="b2b-pill">Maintenance</span>
          </div>
        </div>

        <div class="b2b-kpis">
          <div class="b2b-kpi"><label>Live solar</label><strong>${Math.round((forecast.next_hour_solar_kw || 0) * 335)} kW</strong><span>${brain.brain_status ? brain.brain_status.confidence_pct : 0}% confidence</span></div>
          <div class="b2b-kpi"><label>Injected grid</label><strong>${Math.round(Math.max(forecast.surplus_kw || 0, 0.8) * 1002)} kW</strong><span>Reverse meter active</span></div>
          <div class="b2b-kpi"><label>District load</label><strong>${forecast.city_consumption_mwh || 0} MWh</strong><span>Peak at ${forecast.peak_window || "-"}</span></div>
          <div class="b2b-kpi"><label>Credit points today</label><strong>${trading.daily_credit_points || 0} pts</strong><span>${trading.daily_trades || 0} live trades</span></div>
        </div>

        <div class="b2b-orbit-layout">
          <div class="b2b-orbit-side">
            <section class="b2b-card b2b-module-card forecast">
              <div class="b2b-card-head">
                <h3>Forecast Engine</h3>
                <p>Load + production projection</p>
              </div>
              <div class="b2b-prediction">
                <strong>${brain.brain_status ? brain.brain_status.confidence_pct : 0}%</strong>
                <span>${forecast.city_consumption_mwh || 0} MWh / peak ${forecast.peak_window || "-"}</span>
              </div>
            </section>

            <section class="b2b-card">
              <div class="b2b-card-head">
                <h3>Active Alerts</h3>
                <p>${alerts.length} live alerts</p>
              </div>
              ${alerts
                .map((alert) => `<div class="b2b-alert ${alert.level}">${alert.detail}</div>`)
                .join("")}
            </section>

            <section class="b2b-card">
              <div class="b2b-card-head">
                <h3>AI Prediction</h3>
                <p>Demand and maintenance logic</p>
              </div>
              <div class="b2b-prediction">
                <strong>${brain.brain_status ? brain.brain_status.confidence_pct : 0}%</strong>
                <span>confidence for ${forecast.peak_window || "peak routing"}</span>
              </div>
              <ul class="b2b-list">
                ${(brain.recommendations || [])
                  .slice(0, 3)
                  .map((item) => `<li>${item.title} / ${item.impact}</li>`)
                  .join("")}
              </ul>
            </section>
          </div>

          <div class="b2b-orbit-map">
            ${renderPlacementMapWidget({
              title: "Solar placement map",
              subtitle: "AI-ranked installation priorities",
              data: placementMap,
              compact: true,
            })}
          </div>

          <div class="b2b-orbit-side">
            <section class="b2b-card">
              <div class="b2b-card-head">
                <h3>Smart Metering</h3>
                <p>Connected devices and sensors</p>
              </div>
              <div class="b2b-sensors">
                <div><label>Irradiance</label><strong>${sensors.irradiance || 0}</strong><span>W/m2</span></div>
                <div><label>PV Temp</label><strong>${sensors.pv_temp_deg || 0} deg</strong><span>stable</span></div>
                <div><label>Humidity</label><strong>${sensors.humidity_pct || 0}%</strong><span>normal</span></div>
                <div><label>Dust</label><strong>${sensors.dust_status || "-"}</strong><span>service needed</span></div>
              </div>
            </section>

            <section class="b2b-card b2b-module-card trading">
              <div class="b2b-card-head">
                <h3>Trading Engine</h3>
                <p>${trading.best_match || "Market route"}</p>
              </div>
              <div class="brain-stack">
                <div class="brain-item">
                  <strong>Suggested reward</strong>
                  <span>+${trading.suggested_reward_points || 0} pts / ${trading.suggested_trade_kwh || 0} kWh</span>
                </div>
                <div class="brain-item">
                  <strong>Match confidence</strong>
                  <span>${trading.match_confidence_pct || 0}% / ${trading.daily_trades || 0} live trades</span>
                </div>
                <div class="brain-item">
                  <strong>Credit rule</strong>
                  <span>1 kWh = ${trading.credit_points_per_kwh || 5} pts</span>
                </div>
              </div>
            </section>

          </div>
        </div>

        <section class="b2b-card regulation-card regulation-horizontal">
          <div class="b2b-card-head">
            <h3>Regulation System</h3>
            <p>Rules, fees, and access policy</p>
          </div>
          <div class="regulation-horizontal-grid">
            <div class="brain-item">
              <strong>Trading rules</strong>
              <span>Same-city exchanges get routing priority.</span>
            </div>
            <div class="brain-item">
              <strong>Fees</strong>
              <span>${trading.same_city_fee_pct || 0}% same city / ${trading.cross_city_fee_pct || 0}% cross city</span>
            </div>
            <div class="brain-item">
              <strong>Access policies</strong>
              <span>Verified meters and trust-based matching required.</span>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  window.AppModules.technicianOverviewPage = {
    path: "/technician/overview",
    renderStandalone: renderStandaloneB2B,
    afterRender: function () {
      if (window.AppModules.initPlacementMaps) {
        window.AppModules.initPlacementMaps();
      }
    },
  };
})();
