(function () {
  let tradingPredictionApplied = false;

  function renderUserTrading(page) {
    const brain = page.brain || {};
    const forecast = brain.forecast || {};
    const trading = brain.trading || {};
    const assistant = page.tradeAssistant || {};
    const buyerMix = trading.buyer_mix || ["Zone B", "Zone C", "Grid"];
    const availableKwh = Math.max((forecast.surplus_kw || 0) * 4.2, 1.2);
    const bestWindow = assistant.sell_window || trading.sell_window || "-";
    const aiTradeKwh = Math.min(5, Math.max(availableKwh * 0.6, 2.5));
    const rewardPoints = Math.round(aiTradeKwh * 5);
    const totalTradePoints = Math.round(availableKwh * 5);
    const bestTrust = assistant.match_confidence_pct || trading.match_confidence_pct || 96;
    const bestMatchName = assistant.best_match || buyerMix[0] || "Nearby home cluster";

    return `
      <div class="page-layout energy-market-layout ${tradingPredictionApplied ? "energy-market-applied" : ""}" data-trading-root="true" data-trade-points="${rewardPoints}">
        <section class="energy-market-hero">
          <p class="eyebrow">Energy Market</p>
          <h2>Trade your extra solar energy through an AI-managed energy market.</h2>
          <p>The system chooses the best time and trading partner, then converts completed trades into platform credits.</p>
          <div class="energy-market-live">
            <span class="energy-market-live-dot"></span>
            <strong>Live market active</strong>
            <span>Last updated: 3 sec ago</span>
          </div>
        </section>

        <section class="energy-market-summary">
          <article class="energy-market-summary-card">
            <span>Energy available to trade</span>
            <strong>${availableKwh.toFixed(1)} kWh</strong>
          </article>
          <article class="energy-market-summary-card">
            <span>Best trading window</span>
            <strong>${bestWindow}</strong>
          </article>
          <article class="energy-market-summary-card">
            <span>AI match found</span>
            <strong>${buyerMix.length} buyers</strong>
          </article>
          <article class="energy-market-summary-card">
            <span>Points from trade</span>
            <strong>+${totalTradePoints} pts</strong>
          </article>
        </section>

        <section class="energy-market-main-grid">
          <section class="energy-market-recommendation energy-market-ai-core">
            <div class="energy-market-recommendation-main">
              <p class="eyebrow">AI Plan</p>
              <h3 class="energy-market-plan-title">${tradingPredictionApplied ? "AI prediction applied. No new recommendation now." : `Trade ${aiTradeKwh.toFixed(1)} kWh today between 12:00-14:00`}</h3>
            <div class="energy-market-reco-grid">
              <div>
                  <strong>Best trade match</strong>
                  <span class="energy-market-plan-match">${tradingPredictionApplied ? "Matched and queued" : `${bestMatchName} / Nearby cluster`}</span>
              </div>
              <div>
                  <strong>Reason</strong>
                  <span class="energy-market-plan-reason">${tradingPredictionApplied ? "AI route locked with the best available buyer" : "High demand + short route + stable credit return"}</span>
              </div>
              <div>
                  <strong>Trade volume</strong>
                  <span class="energy-market-plan-volume">${tradingPredictionApplied ? "Queued" : `${aiTradeKwh.toFixed(1)} kWh`}</span>
              </div>
              <div>
                  <strong>Credit rule</strong>
                  <span class="energy-market-plan-rule">1 kWh = 5 pts</span>
              </div>
              <div class="wide">
                  <strong>System reward</strong>
                  <span class="energy-market-plan-reward">${tradingPredictionApplied ? `+${rewardPoints} pts added to your account` : `+${rewardPoints} pts from this trade`}</span>
              </div>
              </div>
              <div class="energy-market-action-row">
                <button class="primary-button energy-market-apply-button" type="button" ${tradingPredictionApplied ? "disabled" : ""}>${tradingPredictionApplied ? "Prediction Applied" : "Use AI Prediction (based on your behavior)"}</button>
                <button class="secondary-button" type="button">Customize Trade</button>
                <button class="secondary-button energy-market-auto" type="button">Auto Mode ON</button>
              </div>
            </div>
            <div class="energy-market-labels">
              <div class="energy-market-pill">
                <strong>AI Energy Matching</strong>
                <span class="energy-market-plan-confidence">${tradingPredictionApplied ? "Trade path confirmed" : `${bestTrust}% confidence`}</span>
              </div>
              <div class="energy-market-pill">
                <strong>Your Energy, Your Credit</strong>
                <span class="energy-market-plan-credit-copy">Every 1 kWh traded = 5 credit points</span>
              </div>
              <div class="energy-market-mini-chart">
                <strong>Trade Volume Today</strong>
                <div class="energy-market-chart-bars">
                  <span style="height:28%"></span>
                  <span style="height:54%"></span>
                  <span class="best" style="height:88%"></span>
                  <span style="height:46%"></span>
                  <span class="risk" style="height:78%"></span>
                </div>
                <div class="energy-market-chart-labels">
                  <span>10AM</span>
                  <span>12PM</span>
                  <span>Best</span>
                  <span>16PM</span>
                  <span>19PM</span>
                </div>
              </div>
            </div>
          </section>

          <section class="energy-market-marketplace-wrap">
            <div class="user-fun-card-head">
              <h3>Best matching 2 buyers</h3>
            </div>
            <section class="energy-market-marketplace">
            <article class="energy-market-buyer-card primary">
              <p class="eyebrow">Needs Energy</p>
              <h3>${bestMatchName}</h3>
              <p class="energy-market-best-tag">${tradingPredictionApplied ? "Prediction applied" : "AI matching recommendation"}</p>
              <ul class="energy-market-card-list">
                <li>${aiTradeKwh.toFixed(1)} kWh needed</li>
                <li>Gives +${Math.round(aiTradeKwh * 5)} pts</li>
                <li>Nearby cluster / low friction</li>
                <li>${bestTrust}% trust</li>
                <li>Best for fast rewards and low risk</li>
              </ul>
              <button class="primary-button energy-market-apply-button" type="button" ${tradingPredictionApplied ? "disabled" : ""}>${tradingPredictionApplied ? "Prediction Applied" : "Use AI Prediction (based on your behavior)"}</button>
            </article>

            <article class="energy-market-buyer-card risk">
              <p class="eyebrow">Needs Energy</p>
              <h3>${buyerMix[1] || "Zone C homes"}</h3>
              <ul class="energy-market-card-list">
                <li>${Math.max(aiTradeKwh - 2, 2).toFixed(1)} kWh needed</li>
                <li>Gives +${Math.round(Math.max(aiTradeKwh - 2, 2) * 5)} pts</li>
                <li>Longer route / slower match</li>
                <li>${Math.max(bestTrust - 8, 80)}% trust</li>
                <li>Lower AI score than the best match</li>
              </ul>
              <button class="secondary-button" type="button">Customize Trade</button>
            </article>

            <article class="energy-market-buyer-card energy-market-buyer-card empty" aria-hidden="true"></article>
            <article class="energy-market-buyer-card energy-market-buyer-card empty" aria-hidden="true"></article>
          </section>
          </section>
        </section>
      </div>
    `;
  }

  function applyTradingPrediction() {
    const root = document.querySelector("[data-trading-root='true']");
    if (!root || root.classList.contains("energy-market-applied")) {
      return;
    }

    const rewardPoints = Number(root.getAttribute("data-trade-points") || "0");
    root.classList.add("energy-market-applying");

    const burst = document.createElement("div");
    burst.className = "energy-market-points-burst";
    burst.textContent = `+${rewardPoints} pts`;
    root.appendChild(burst);

    window.setTimeout(() => {
      tradingPredictionApplied = true;
      root.classList.remove("energy-market-applying");
      root.classList.add("energy-market-applied");

      const planTitle = root.querySelector(".energy-market-plan-title");
      if (planTitle) {
        planTitle.textContent = "AI prediction applied. No new recommendation now.";
      }

      const textUpdates = [
        [".energy-market-plan-match", "Matched and queued"],
        [".energy-market-plan-reason", "AI route locked with the best available buyer"],
        [".energy-market-plan-volume", "Queued"],
        [".energy-market-plan-reward", `+${rewardPoints} pts added to your account`],
        [".energy-market-plan-confidence", "Trade path confirmed"],
        [".energy-market-plan-credit-copy", "Every 1 kWh traded = 5 credit points"],
      ];

      textUpdates.forEach(([selector, text]) => {
        const node = root.querySelector(selector);
        if (node) {
          node.textContent = text;
        }
      });

      root.querySelectorAll(".energy-market-apply-button").forEach((button) => {
        button.textContent = "Prediction Applied";
        button.disabled = true;
      });

      const bestTag = root.querySelector(".energy-market-best-tag");
      if (bestTag) {
        bestTag.textContent = "Prediction applied";
      }
    }, 700);
  }

  function bindUserTrading() {
    document.querySelectorAll(".energy-market-apply-button").forEach((button) => {
      if (!button.disabled) {
        button.addEventListener("click", applyTradingPrediction, { once: true });
      }
    });
  }

  window.AppModules.userTradingPage = {
    path: "/user/trading",
    renderPage: renderUserTrading,
    afterRender: bindUserTrading,
  };
})();
