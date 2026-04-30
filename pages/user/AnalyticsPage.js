(function () {
  let analyticsOptimized = false;

  function renderUserAnalytics(page) {
    const brain = page.brain || {};
    const forecast = brain.forecast || {};
    const scores = brain.scores || {};
    const recommendations = brain.recommendations || [];
    const shiftRecommendation = recommendations.find((item) => item.type === "shift") || recommendations[0] || {};
    const cityRecommendation = recommendations.find((item) => item.type === "city") || recommendations[1] || {};
    const savings = Number(shiftRecommendation.estimated_savings_eur || 0).toFixed(2);
    const rewardPoints = shiftRecommendation.reward_points_if_followed || 0;
    const progress = Math.min(Math.round((forecast.savings_opportunity_pct || 0) * 3.1), 100);

    return `
      <div class="page-layout analytics-coach-layout ${analyticsOptimized ? "analytics-optimized" : ""}" data-analytics-root="true" data-reward-points="${rewardPoints}">
        <section class="user-ai-plan-card">
          <div class="user-ai-plan-copy">
            <p class="eyebrow">AI Today Plan</p>
            <h3 class="analytics-plan-title">${analyticsOptimized ? "No recommendation now." : "Use the solar window. Avoid the evening peak."}</h3>
            <div class="user-ai-plan-list analytics-plan-list">
              <div><strong>Peak</strong><span>${analyticsOptimized ? "-" : forecast.peak_window || "-"}</span></div>
              <div><strong>Best time</strong><span>${analyticsOptimized ? "-" : forecast.best_shift_window || "-"}</span></div>
              <div><strong>You can save</strong><span>${analyticsOptimized ? "-" : `EUR ${savings}`}</span></div>
              <div><strong>Reward</strong><span>${analyticsOptimized ? "Applied" : `+${rewardPoints} pts`}</span></div>
            </div>
            <div class="user-ai-action-row analytics-action-row">
              <span class="user-ai-action-chip analytics-action-chip">${analyticsOptimized ? "No recommendation now" : `Action: ${shiftRecommendation.title || "Shift usage to solar window"}`}</span>
              <button class="primary-button analytics-optimize-button" type="button" ${analyticsOptimized ? "disabled" : ""}>
                ${analyticsOptimized ? "Optimized" : "Optimize Now"}
              </button>
            </div>
          </div>
          <div class="user-ai-why-card analytics-why-card">
            <p class="eyebrow">Why</p>
            ${
              analyticsOptimized
                ? `<div class="analytics-empty-state"><strong>BRAIN is monitoring.</strong><span>No action is needed right now.</span></div>`
                : `
                  <ul class="user-ai-why-list">
                    <li>Peak demand detected for ${forecast.peak_window || "-"}</li>
                    <li>Weather shifts solar strength after the afternoon window</li>
                    <li>Your cooling and flexible loads trend higher at this time</li>
                  </ul>
                `
            }
          </div>
        </section>

        <section class="user-ai-timeline-card">
          <div class="user-fun-card-head">
            <h3>Use / Avoid Timeline</h3>
            <p>Green = use, red = avoid</p>
          </div>
          <div class="user-ai-timeline">
            <div class="user-ai-time good"><span>12</span><i></i></div>
            <div class="user-ai-time good"><span>13</span><i></i></div>
            <div class="user-ai-time good"><span>14</span><i></i></div>
            <div class="user-ai-time good"><span>15</span><i></i></div>
            <div class="user-ai-time mid"><span>16</span><i></i></div>
            <div class="user-ai-time mid"><span>17</span><i></i></div>
            <div class="user-ai-time bad"><span>18</span><i></i></div>
            <div class="user-ai-time bad"><span>19</span><i></i></div>
            <div class="user-ai-time bad"><span>20</span><i></i></div>
          </div>
          <div class="user-ai-timeline-labels">
            <span>Use -> ${forecast.best_shift_window || "-"}</span>
            <span>Avoid -> ${forecast.peak_window || "-"}</span>
          </div>
        </section>

        <section class="analytics-notification-grid">
          <article class="user-notification-card before">
            <p class="eyebrow">Before Peak</p>
            <h3>Peak starts in 30 min</h3>
            <ul class="detail-list">
              <li>Turn off: Cooling</li>
              <li>Turn off: Laundry</li>
              <li>Save: EUR ${savings}</li>
              <li>Earn: +${rewardPoints} pts</li>
            </ul>
          </article>

          <article class="user-notification-card during">
            <p class="eyebrow">Live Notification</p>
            <h3>You are in peak hour</h3>
            <p>${cityRecommendation.message || `Demand rises during ${forecast.peak_window || "-"}.`}</p>
            <strong>Still save EUR ${(Math.max(Number(savings) - 0.22, 0.3)).toFixed(2)} if you reduce usage now.</strong>
          </article>

          <article class="user-notification-card after">
            <p class="eyebrow">Next Day Reward</p>
            <h3>Great job</h3>
            <p>You reduced your consumption by ${Math.round(forecast.savings_opportunity_pct || 0)}%.</p>
            <div class="user-notification-reward">
              <span>Saved: EUR ${(Number(savings) + 0.54).toFixed(2)}</span>
              <span>Points: +${rewardPoints}</span>
            </div>
          </article>
        </section>

        <section class="analytics-bottom-grid">
          <article class="user-reward-progress-card">
            <div class="user-fun-card-head">
              <h3>Rewards Progress</h3>
              <p>Daily energy saving goal</p>
            </div>
            <div class="user-reward-progress-head">
              <strong class="analytics-progress-value">${progress}%</strong>
              <span class="analytics-streak-value">${scores.green_streak_days || 0} day streak</span>
            </div>
            <div class="user-gamify-progress user-reward-progress-bar">
              <span class="analytics-progress-bar" style="width:${progress}%"></span>
            </div>
            <div class="user-ai-notice-tags">
              <span>Goal: 70%</span>
              <span class="analytics-points-chip">Now: ${progress}%</span>
              <span>Coach active</span>
            </div>
          </article>

          <article class="panel info-card">
            <p class="eyebrow">AI Coach Summary</p>
            <ul class="detail-list">
              <li>Based on: User habits</li>
              <li>Based on: Weather data</li>
              <li>Suggests: when to use energy</li>
              <li>Suggests: when to avoid usage</li>
              <li>Suggests: how to reduce consumption</li>
            </ul>
          </article>
        </section>
      </div>
    `;
  }

  function applyAnalyticsOptimization() {
    const root = document.querySelector("[data-analytics-root='true']");
    if (!root || root.classList.contains("analytics-optimized")) {
      return;
    }

    const rewardPoints = Number(root.getAttribute("data-reward-points") || "0");
    root.classList.add("analytics-optimizing");

    const burst = document.createElement("div");
    burst.className = "analytics-points-burst";
    burst.textContent = `+${rewardPoints} pts`;
    root.appendChild(burst);

    window.setTimeout(() => {
      root.classList.remove("analytics-optimizing");
      root.classList.add("analytics-optimized");

      const title = root.querySelector(".analytics-plan-title");
      if (title) {
        title.textContent = "No recommendation now.";
      }

      root.querySelectorAll(".analytics-plan-list span").forEach((node, index) => {
        node.textContent = index === 3 ? "Applied" : "-";
      });

      const actionChip = root.querySelector(".analytics-action-chip");
      if (actionChip) {
        actionChip.textContent = "No recommendation now";
      }

      const button = root.querySelector(".analytics-optimize-button");
      if (button) {
        button.textContent = "Optimized";
        button.disabled = true;
      }

      const whyCard = root.querySelector(".analytics-why-card");
      if (whyCard) {
        whyCard.innerHTML = `
          <p class="eyebrow">Why</p>
          <div class="analytics-empty-state">
            <strong>BRAIN is monitoring.</strong>
            <span>No action is needed right now.</span>
          </div>
        `;
      }

      const progressValue = root.querySelector(".analytics-progress-value");
      if (progressValue) {
        progressValue.textContent = "70%";
      }

      const progressBar = root.querySelector(".analytics-progress-bar");
      if (progressBar) {
        progressBar.style.width = "70%";
      }

      const pointsChip = root.querySelector(".analytics-points-chip");
      if (pointsChip) {
        pointsChip.textContent = `Now: 70%`;
      }

      const streakValue = root.querySelector(".analytics-streak-value");
      if (streakValue) {
        streakValue.textContent = "7 day streak";
      }
    }, 700);
  }

  function bindUserAnalytics() {
    const button = document.querySelector(".analytics-optimize-button");
    if (!button || button.disabled) {
      return;
    }

    button.addEventListener("click", applyAnalyticsOptimization, { once: true });
  }

  window.AppModules.userAnalyticsPage = {
    path: "/user/analytics",
    renderPage: renderUserAnalytics,
    afterRender: bindUserAnalytics,
  };
})();
