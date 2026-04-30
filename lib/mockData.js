(function () {
  function placementScoreLabel(score) {
    if (score >= 80) return "Prime";
    if (score >= 65) return "Good";
    if (score >= 45) return "Fair";
    return "Poor";
  }

  function withLighting(site) {
    return {
      priority: placementScoreLabel(site.score),
      lightingHours: (site.solar / 10).toFixed(1),
      band: site.score >= 80 ? "prime" : site.score >= 65 ? "good" : site.score >= 45 ? "fair" : "poor",
      ...site,
    };
  }

  const placementSites = [
    withLighting({ name: "Sidi Abdellah Tech Park", type: "Research rooftop", lat: 36.6776, lng: 2.8882, score: 91, demand: 92, solar: 84, yieldMwh: 1820 }),
    withLighting({ name: "University Housing Spine", type: "Residential canopy", lat: 36.6814, lng: 2.8949, score: 88, demand: 88, solar: 79, yieldMwh: 1415 }),
    withLighting({ name: "Innovation Boulevard West", type: "Mixed-use roofline", lat: 36.676, lng: 2.8796, score: 84, demand: 84, solar: 82, yieldMwh: 1560 }),
    withLighting({ name: "Health Services Campus", type: "Critical facility", lat: 36.6843, lng: 2.9018, score: 82, demand: 95, solar: 75, yieldMwh: 1330 }),
    withLighting({ name: "Southern Mobility Corridor", type: "Transport canopy", lat: 36.6708, lng: 2.8863, score: 74, demand: 79, solar: 73, yieldMwh: 980 }),
    withLighting({ name: "Logistics Edge South", type: "Industrial rooftop", lat: 36.6674, lng: 2.8932, score: 69, demand: 81, solar: 77, yieldMwh: 1490 }),
    withLighting({ name: "Open Plateau Reserve", type: "Ground-mount solar", lat: 36.6888, lng: 2.8736, score: 66, demand: 55, solar: 93, yieldMwh: 2210 }),
    withLighting({ name: "Low-density Fringe East", type: "Peripheral block", lat: 36.6897, lng: 2.9087, score: 43, demand: 39, solar: 61, yieldMwh: 540 }),
  ];

  const placementMap = {
    center: { lat: 36.6776, lng: 2.8882 },
    weights: [
      { key: "demand", label: "High demand", weight: 0.32 },
      { key: "solar", label: "Good lighting", weight: 0.28 },
      { key: "population", label: "Population density", weight: 0.18 },
      { key: "rooftop", label: "Rooftop suitability", weight: 0.12 },
      { key: "grid", label: "Grid proximity", weight: 0.1 },
    ],
    sites: placementSites,
  };

  const adminBrain = {
    brain_status: { engine: "Link ai BRAIN", mode: "Predictive", confidence_pct: 91 },
    forecast: {
      city_consumption_mwh: 1568.8,
      peak_window: "18:00-21:00",
      renewable_cover_pct: 33.6,
      next_hour_solar_kw: 4.8,
      next_hour_load_kw: 3.9,
      surplus_kw: 0.9,
      best_shift_window: "12:30-15:00",
      savings_opportunity_pct: 16,
    },
    recommendations: [
      { type: "city", title: "Shift flexible load to 12:30-15:00", impact: "-16% cost", confidence: 0.91 },
      { type: "trade", title: "Route surplus to nearby cluster", impact: "+25 pts", confidence: 0.84 },
      { type: "maintenance", title: "Clean PV-47 before haze cycle", impact: "+9% yield", confidence: 0.78 },
    ],
    trading: {
      match_confidence_pct: 84,
      best_match: "Sidi Abdellah Cluster Buyers",
      daily_trades: 2318,
      trade_failure_rate_pct: 4,
      same_city_fee_pct: 1.5,
      cross_city_fee_pct: 4.8,
    },
    maintenance: {
      dispatch_eta_min: 16,
      meter_health_pct: 98,
      service_queue: 17,
      public_uptime_pct: 99.8,
      alerts: [
        { title: "Peak corridor pressure", detail: "Sector B demand rises at 18:00-20:30.", level: "warning" },
        { title: "PV-47 dust event", detail: "Dust index 68 detected on rooftop string.", level: "critical" },
        { title: "Kinetic support stable", detail: "Public lighting uptime remains 99.8%.", level: "good" },
      ],
    },
    scores: { trust_score: 96, eco_score: 880, reward_points: 1282, neighborhood_rank: 4, green_streak_days: 6, carbon_offset_kg: 214 },
  };

  const technicianBrain = {
    brain_status: { engine: "Link ai BRAIN", mode: "Live routing", confidence_pct: 90 },
    forecast: {
      city_consumption_mwh: 1501.5,
      peak_window: "18:00-20:30",
      renewable_cover_pct: 34.2,
      next_hour_solar_kw: 5.5,
      next_hour_load_kw: 4.7,
      surplus_kw: 2.2,
      best_shift_window: "11:30-14:30",
      savings_opportunity_pct: 12,
    },
    recommendations: [
      { type: "city", title: "Shift flexible load to 11:30-14:30", impact: "-15% cost", confidence: 0.9 },
      { type: "trade", title: "Open P2P sell window", impact: "+12% margin", confidence: 0.82 },
      { type: "maintenance", title: "Prioritize dusty solar assets", impact: "+9% yield", confidence: 0.79 },
    ],
    trading: {
      best_match: "Sector B Cooperative",
      match_confidence_pct: 82,
      daily_trades: 2318,
      daily_credit_points: 7218,
      suggested_trade_kwh: 5,
      suggested_reward_points: 25,
      credit_points_per_kwh: 5,
      same_city_fee_pct: 1.5,
      cross_city_fee_pct: 4.8,
    },
    maintenance: {
      meter_health_pct: 98,
      dispatch_eta_min: 16,
      public_uptime_pct: 99.8,
      sensors: {
        irradiance: 847,
        pv_temp_deg: 43,
        humidity_pct: 38,
        dust_status: "High",
      },
      alerts: [
        { title: "Demand spike", detail: "Sector B peaks during 18:00-20:30.", level: "warning" },
        { title: "PV cleaning", detail: "Dust index 68 on PV-47.", level: "critical" },
        { title: "Kinetic support", detail: "99.8% uptime with street harvest support active.", level: "good" },
      ],
    },
    scores: { trust_score: 95, eco_score: 910, reward_points: 1380, neighborhood_rank: 3, green_streak_days: 7, carbon_offset_kg: 260 },
  };

  const userBrain = {
    brain_status: { engine: "Link ai BRAIN", mode: "Smart home coach", confidence_pct: 88 },
    forecast: {
      city_consumption_mwh: 1480,
      peak_window: "19:00-21:00",
      renewable_cover_pct: 36.4,
      next_hour_solar_kw: 4.7,
      next_hour_load_kw: 2.7,
      surplus_kw: 2.0,
      best_shift_window: "13:00-15:00",
      savings_opportunity_pct: 15,
    },
    recommendations: [
      {
        type: "shift",
        title: "Shift flexible load to 13:00-15:00",
        impact: "-15% cost",
        confidence: 0.88,
        estimated_savings_eur: 0.72,
        reward_points_if_followed: 36,
        target_device: "Cooling",
        avoid_window: "19:00-21:00",
        use_window: "13:00-15:00",
        based_on: ["User habits", "Weather data", "Device availability"],
      },
      {
        type: "city",
        title: "Reduce demand during the evening peak",
        impact: "-12% grid pull",
        confidence: 0.81,
        message: "Demand rises sharply in the evening. Reducing usage now lowers pressure on the grid.",
      },
      {
        type: "trade",
        title: "Trade surplus with the nearby home cluster",
        impact: "+25 pts",
        confidence: 0.79,
        sell_window: "10:00-14:00",
        buyer_target: "Nearby home cluster",
        based_on: ["Consumption patterns", "Behavior score", "Available surplus"],
        estimated_reward_points: 25,
        fallback_steps: ["Switch to local grid", "Find another buyer instantly"],
      },
    ],
    trading: {
      buyer_mix: ["Nearby home cluster", "Local shop", "Community clinic"],
      best_match: "Nearby home cluster",
      match_confidence_pct: 79,
      sell_window: "10:00-14:00",
      daily_trades: 2318,
      credit_points_per_kwh: 5,
      suggested_trade_kwh: 5,
      suggested_reward_points: 25,
      daily_credit_points: 1282,
      same_city_fee_pct: 1.5,
      cross_city_fee_pct: 4.8,
      fallback: "Grid auto-route",
    },
    maintenance: {
      meter_health_pct: 98,
      dispatch_eta_min: 12,
      public_uptime_pct: 99.9,
      alerts: [],
    },
    scores: {
      eco_score: 880,
      reward_points: 1282,
      neighborhood_rank: 4,
      green_streak_days: 6,
      trust_score: 95,
      carbon_offset_kg: 176,
    },
  };

  const monitoring = {
    realtime_consumption_kw: 2.7,
    realtime_production_kw: 4.7,
    daily_consumption_kwh: 20,
    daily_production_kwh: 32,
    weekly_consumption_kwh: 133.7,
    weekly_production_kwh: 208.2,
    insights: [
      "Daily load is strongest during 19:00-21:00.",
      "Solar surplus improves in 13:00-15:00.",
      "Weekly savings opportunity is 15.0%.",
    ],
  };

  const platform = {
    name: "Link energy suite",
    tagline: "A mock frontend demo of the AI-powered smart energy platform for admin, B2B / B2G, and user flows.",
    heroStats: [
      { label: "Grid independence", value: "68%", tone: "primary" },
      { label: "Mechanical harvest", value: "11 MW", tone: "secondary" },
      { label: "P2P trades", value: "2,481", tone: "accent" },
      { label: "Public uptime", value: "99.9%", tone: "primary" },
    ],
    loginMessage: "This demo uses local mock data only. Pick a role and enter the showcase.",
    credentials: [
      { username: "admin", password: "admin123", role: "Admin" },
      { username: "technician", password: "tech123", role: "B2B / B2G" },
      { username: "user", password: "user123", role: "User" },
    ],
  };

  const users = {
    admin: { password: "admin123", role: "admin", name: "Amina Bello", title: "Platform Admin", city: "Sidi Abdellah Smart Energy Corridor" },
    technician: { password: "tech123", role: "technician", name: "Nadia Systems", title: "B2B / B2G Operator", city: "Sidi Abdellah Smart Energy Corridor" },
    user: { password: "user123", role: "user", name: "Zara Ahmed", title: "Smart Home User", city: "Sidi Abdellah Smart Energy Corridor" },
  };

  const sessions = {
    admin: {
      user: { username: "admin", name: users.admin.name, role: users.admin.role, title: users.admin.title, city: users.admin.city },
      platform,
      navigation: [
        { path: "/admin/overview", label: "Statistics", icon: "dashboard" },
        { path: "/admin/users", label: "Users", icon: "person" },
      ],
      defaultRoute: "/admin/overview",
    },
    technician: {
      user: { username: "technician", name: users.technician.name, role: users.technician.role, title: users.technician.title, city: users.technician.city },
      platform,
      navigation: [
        { path: "/technician/overview", label: "B2B / B2G Dashboard", icon: "handyman" },
        { path: "/technician/map", label: "Solar Placement", icon: "map" },
      ],
      defaultRoute: "/technician/overview",
    },
    user: {
      user: { username: "user", name: users.user.name, role: users.user.role, title: users.user.title, city: users.user.city },
      platform,
      navigation: [
        { path: "/user/home", label: "Dashboard", icon: "home" },
        { path: "/user/analytics", label: "Analytics", icon: "monitoring" },
        { path: "/user/trading", label: "Energy Trading", icon: "bolt" },
        { path: "/user/rewards", label: "Rewards", icon: "stars" },
      ],
      defaultRoute: "/user/home",
    },
  };

  const pages = {
    admin: {
      "/admin/overview": {
        title: "Admin Statistics",
        cards: [
          { title: "Platform", items: ["New accounts today: 182", "Verified meters: 94%", "Role activity stable"] },
          { title: "Tracking", items: ["Admins online: 4", "B2B / B2G accounts: 23", "Users flagged: 9"] },
        ],
        hero: {
          stats: [
            { label: "Total users", value: "12,482" },
            { label: "Renewable cover", value: "33.6%" },
            { label: "Brain confidence", value: "91%" },
          ],
        },
        tables: [
          {
            title: "Overall Statistics",
            columns: ["Metric", "Value", "Trend"],
            rows: [
              ["City load", "1568.8 MWh", "18:00-21:00"],
              ["Daily trades", "2318", "84% match"],
              ["Dispatch ETA", "16 min", "BRAIN routed"],
            ],
          },
        ],
        brain: adminBrain,
      },
      "/admin/users": {
        title: "User Tracking",
        cards: [
          { title: "Account Actions", items: ["Approve smart meters / 91% AI confidence", "Create municipality account", "Review 17 flagged items"] },
          { title: "Roles", items: ["Admin", "B2B / B2G", "User"] },
        ],
        tables: [
          {
            title: "Recent Accounts",
            columns: ["Name", "Role", "Status", "Last activity"],
            rows: [
              ["Amina Bello", "Admin", "Active", "2 min ago"],
              ["Nadia Systems", "B2B / B2G", "Verified", "7 min ago"],
              ["Zara Ahmed", "User", "Trust 95/100", "1 min ago"],
            ],
          },
        ],
        brain: adminBrain,
      },
    },
    technician: {
      "/technician/overview": {
        title: "B2B / B2G Platform",
        subtitle: "Link pro live operations.",
        placementMap,
        brain: technicianBrain,
      },
      "/technician/map": {
        title: "Solar Placement Intelligence",
        subtitle: "Leaflet map with AI-scored placement priorities.",
        placementMap,
        brain: technicianBrain,
      },
    },
    user: {
      "/user/home": {
        title: "Citizen Energy Dashboard",
        monitoring,
        aiNotification: {},
        brain: userBrain,
      },
      "/user/analytics": {
        title: "Energy Analytics",
        monitoring,
        brain: userBrain,
      },
      "/user/trading": {
        title: "P2P Energy Marketplace",
        tradeAssistant: {
          headline: "AI Trading Assistant",
          sell_window: "10:00-14:00",
          best_match: "Nearby home cluster",
          match_confidence_pct: 79,
          based_on: ["Consumption patterns", "Behavior score", "Available surplus"],
          estimated_reward_points: 25,
          fallback_steps: ["Switch to local grid", "Find another buyer instantly"],
        },
        brain: userBrain,
      },
      "/user/rewards": {
        title: "Gamification Rewards",
        brain: userBrain,
      },
    },
  };

  window.AppModules.mockData = {
    platform,
    users,
    sessions,
    pages,
  };
})();
