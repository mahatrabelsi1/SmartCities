(function () {
  const renderPlacementMapWidget = window.AppModules.renderPlacementMapWidget;

  function renderStandaloneTechnicianMap(session, currentPath, page) {
    return `
      <section class="page-section">
        ${renderPlacementMapWidget({
          title: "Solar placement intelligence",
          subtitle: "Real OpenStreetMap scoring view for panel installation",
          data: page.placementMap || {},
          compact: false,
        })}
      </section>
    `;
  }

  window.AppModules.technicianMapPage = {
    path: "/technician/map",
    renderStandalone: renderStandaloneTechnicianMap,
    afterRender: function () {
      if (window.AppModules.initPlacementMaps) {
        window.AppModules.initPlacementMaps();
      }
    },
  };
})();
