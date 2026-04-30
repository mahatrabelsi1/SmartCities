(function () {
  function renderStandaloneUser(session, currentPath, page) {
    const renderBrandWordmark = window.AppModules.renderBrandWordmark;
    const brain = page.brain || {};
    const forecast = brain.forecast || {};
    const trading = brain.trading || {};
    const scores = brain.scores || {};
    const maintenance = brain.maintenance || {};
    const recommendations = brain.recommendations || [];
    const monitoring = page.monitoring || {};

    return `
      <div class="user-fun-shell role-user-theme">
        <div class="user-fun-hero">
          <div>
            ${renderBrandWordmark("user", "user-hero-brand")}
            <h2>Good evening, ${session.user.name.split(" ")[0]}</h2>
            <p class="section-copy">${brain.brain_status ? brain.brain_status.engine : "BRAIN"} is optimizing your smart home in real time.</p>
          </div>
          <div class="user-fun-score">
            <span>Eco score</span>
            <strong>${scores.eco_score || 0}</strong>
            <small>+${Math.max((scores.reward_points || 0) - 900, 0)} pts today</small>
          </div>
        </div>

        <div class="user-fun-kpis">
          <div class="user-fun-kpi mint"><label>Solar</label><strong>${forecast.next_hour_solar_kw || 0} kW</strong></div>
          <div class="user-fun-kpi blue"><label>Home Load</label><strong>${forecast.next_hour_load_kw || 0} kW</strong></div>
          <div class="user-fun-kpi pink"><label>Sell Now</label><strong>${Math.max(forecast.surplus_kw || 0, 0).toFixed(1)} kW</strong></div>
          <div class="user-fun-kpi gold"><label>Rewards</label><strong>${scores.reward_points || 0} pts</strong></div>
        </div>

        <section class="brain-module-grid user-brain-grid">
          <article class="brain-module-card forecast">
            <p class="eyebrow">Forecast</p>
            <strong>${forecast.best_shift_window || "-"}</strong>
            <span>Best shift window</span>
          </article>
          <article class="brain-module-card recommendations">
            <p class="eyebrow">Recommendations</p>
            <strong>${recommendations[0] ? recommendations[0].impact : "-"}</strong>
            <span>${recommendations[0] ? recommendations[0].title : "AI ready"}</span>
          </article>
          <article class="brain-module-card trading">
            <p class="eyebrow">Trading</p>
            <strong>${trading.match_confidence_pct || 0}%</strong>
            <span>${trading.sell_window || "-"}</span>
          </article>
          <article class="brain-module-card maintenance">
            <p class="eyebrow">Maintenance</p>
            <strong>${maintenance.meter_health_pct || 0}%</strong>
            <span>Meter health</span>
          </article>
        </section>

        <section class="user-gamify-grid">
          <article class="user-gamify-hero">
            <div class="user-gamify-head">
              <p class="eyebrow">Global User Rank</p>
              <span>LVL 14</span>
            </div>
            <h3>Eco Champion</h3>
            <div class="user-gamify-stats">
              <div>
                <strong>${scores.reward_points || 0}</strong>
                <small>PTS</small>
              </div>
              <div>
                <strong>15,000</strong>
                <small>Next milestone</small>
              </div>
            </div>
            <div class="user-gamify-progress">
              <span style="width:${Math.min(Math.round(((scores.reward_points || 0) / 15000) * 100), 100)}%"></span>
            </div>
          </article>

          <article class="user-gamify-card">
            <div class="user-fun-card-head">
              <h3>Leaderboard</h3>
              <p>Global</p>
            </div>
            <div class="user-leaderboard">
              <div class="user-leader-row">
                <span class="user-leader-rank">1</span>
                <strong>ZeroCarbon_99</strong>
                <b>42k</b>
              </div>
              <div class="user-leader-row">
                <span class="user-leader-rank">2</span>
                <strong>GridMaster_X</strong>
                <b>38k</b>
              </div>
              <div class="user-leader-row">
                <span class="user-leader-rank">3</span>
                <strong>SolarSpark</strong>
                <b>33k</b>
              </div>
              <div class="user-leader-row you">
                <span class="user-leader-rank">${scores.neighborhood_rank || 4}</span>
                <strong>You</strong>
                <b>${((scores.reward_points || 0) / 1000).toFixed(1)}k</b>
              </div>
            </div>
          </article>
        </section>

        <section class="user-monitoring-card">
          <div class="user-fun-card-head">
            <h3>Energy Monitoring</h3>
            <p>Real-time consumption, production, and daily / weekly insight</p>
          </div>
          <div class="user-monitoring-grid">
            <article class="user-monitoring-metric">
              <span>Real-time consumption</span>
              <strong>${monitoring.realtime_consumption_kw || 0} kW</strong>
              <small>Home load live</small>
            </article>
            <article class="user-monitoring-metric">
              <span>Real-time production</span>
              <strong>${monitoring.realtime_production_kw || 0} kW</strong>
              <small>Solar live</small>
            </article>
            <article class="user-monitoring-metric">
              <span>Daily insight</span>
              <strong>${monitoring.daily_consumption_kwh || 0} / ${monitoring.daily_production_kwh || 0} kWh</strong>
              <small>Use / produce today</small>
            </article>
            <article class="user-monitoring-metric">
              <span>Weekly insight</span>
              <strong>${monitoring.weekly_consumption_kwh || 0} / ${monitoring.weekly_production_kwh || 0} kWh</strong>
              <small>Use / produce this week</small>
            </article>
          </div>
          <div class="user-monitoring-insights">
            ${(monitoring.insights || []).map((item) => `<div class="brain-item"><strong>Insight</strong><span>${item}</span></div>`).join("")}
          </div>
        </section>

      </div>
    `;
  }

  window.AppModules.userHomePage = {
    path: "/user/home",
    renderStandalone: renderStandaloneUser,
  };
})();
