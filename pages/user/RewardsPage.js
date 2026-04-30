(function () {
  function renderUserRewards(page) {
    const brain = page.brain || {};
    const scores = brain.scores || {};
    const rewardPoints = scores.reward_points || 0;

    return `
      <div class="page-layout rewards-layout">
        <section class="rewards-section">
          <div class="user-fun-card-head">
            <h3>Old Badges / Services</h3>
            <p>What you already unlocked in the system</p>
          </div>

          <div class="rewards-owned-row">
            <article class="rewards-owned-card rewards-points-card">
              <p class="eyebrow">Current Credits</p>
              <h3>${rewardPoints}</h3>
              <p>You earned these credits through savings, AI actions, and energy trading.</p>
            </article>

            <div class="rewards-owned-pair">
              <article class="rewards-owned-card rewards-badges-card">
                <p class="eyebrow">Badges You Got</p>
                <div class="user-achievement-grid rewards-achievement-grid">
                  <div class="user-achievement-card">
                    <div class="user-achievement-icon sun">S</div>
                    <strong>Solar King</strong>
                    <span>10 sunny-day streak</span>
                  </div>
                  <div class="user-achievement-card">
                    <div class="user-achievement-icon moon">N</div>
                    <strong>Night Saver</strong>
                    <span>Low grid draw after 11 PM</span>
                  </div>
                  <div class="user-achievement-card">
                    <div class="user-achievement-icon market">M</div>
                    <strong>Market Maestro</strong>
                    <span>Top trading activity</span>
                  </div>
                </div>
              </article>

              <article class="rewards-owned-card rewards-services-card">
                <p class="eyebrow">Services You Unlocked</p>
                <ul class="detail-list">
                  <li>Priority cleaning slot unlocked</li>
                  <li>Energy examination request available</li>
                  <li>Maintenance access tier opened</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section class="rewards-section">
          <div class="user-fun-card-head">
            <h3>Things You Can Do Now</h3>
            <p>Your rank view and the service reward schedule</p>
          </div>

          <div class="rewards-now-grid">
            <div class="user-gamify-grid rewards-rank-grid">
              <article class="user-gamify-hero">
                <div class="user-gamify-head">
                  <p class="eyebrow">Global User Rank</p>
                  <span>LVL 14</span>
                </div>
                <h3>Eco Champion</h3>
                <div class="user-gamify-stats">
                  <div>
                    <strong>${rewardPoints}</strong>
                    <small>PTS</small>
                  </div>
                  <div>
                    <strong>15,000</strong>
                    <small>Next milestone</small>
                  </div>
                </div>
                <div class="user-gamify-progress">
                  <span style="width:${Math.min(Math.round((rewardPoints / 15000) * 100), 100)}%"></span>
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
                    <b>${(rewardPoints / 1000).toFixed(1)}k</b>
                  </div>
                </div>
              </article>
            </div>

            <article class="rewards-service-card rewards-service-card--large">
              <div class="user-fun-card-head">
                <h3>Service Reward Schedule</h3>
                <p>Use your credits for real services</p>
              </div>

              <div class="rewards-service-table">
                <div class="rewards-service-row header">
                  <span>Service</span>
                  <span>Credit Cost</span>
                  <span>Credit Value</span>
                </div>
                <div class="rewards-service-row">
                  <strong>Cleaning service</strong>
                  <span>2700 credits</span>
                  <span>${rewardPoints >= 2700 ? "Available now" : `${2700 - rewardPoints} more needed`}</span>
                </div>
                <div class="rewards-service-row">
                  <strong>Examination service</strong>
                  <span>4000 credits</span>
                  <span>${rewardPoints >= 4000 ? "Available now" : `${4000 - rewardPoints} more needed`}</span>
                </div>
                <div class="rewards-service-row">
                  <strong>Maintenance service</strong>
                  <span>5300 credits</span>
                  <span>${rewardPoints >= 5300 ? "Available now" : `${5300 - rewardPoints} more needed`}</span>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>

      <style>
        /* Top row */
        .rewards-owned-row {
          display: flex;
          gap: 1rem;
          align-items: stretch;
        }

        .rewards-owned-row .rewards-points-card {
          flex: 0 0 200px;
        }

        .rewards-owned-pair {
          flex: 1;
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 1rem;
        }

        .rewards-owned-row .rewards-badges-card,
        .rewards-owned-row .rewards-services-card {
          min-width: 0;
        }

        /* Shrink leaderboard card by ~30% relative to rank hero */
        .rewards-rank-grid .user-gamify-hero {
          flex: 1.4 !important;
        }

        .rewards-rank-grid .user-gamify-card {
          flex: 0.7 !important;
          min-width: 0 !important;
        }

        /* Wider Service Reward Schedule card */
        .rewards-service-card--large {
          flex: 4.2 !important;
          min-width: 700px;
          padding: 1.4rem;
        }

        .rewards-service-card--large .rewards-service-table {
          font-size: 1.06rem;
        }

        .rewards-service-card--large .rewards-service-row {
          padding: 1rem 0.65rem;
        }

        .rewards-service-card--large .rewards-service-row strong {
          font-size: 1.05rem;
        }

        .rewards-service-card--large .user-fun-card-head h3 {
          font-size: 1.3rem;
        }

        @media (max-width: 900px) {
          .rewards-owned-row {
            flex-direction: column;
          }

          .rewards-owned-pair {
            grid-template-columns: 1fr;
          }

          .rewards-service-card--large {
            min-width: 0;
          }
        }
      </style>
    `;
  }

  window.AppModules.userRewardsPage = {
    path: "/user/rewards",
    renderPage: renderUserRewards,
  };
})();
