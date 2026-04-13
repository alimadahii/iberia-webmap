require([
  "esri/WebMap",
  "esri/views/MapView",
  "esri/widgets/LayerList",
  "esri/widgets/Legend",
  "esri/widgets/Search"
], function (
  WebMap,
  MapView,
  LayerList,
  Legend,
  Search
) {
  const WEBMAP_ID = window.__WEBMAP_ID__;

  const webmap = new WebMap({
    portalItem: {
      id: WEBMAP_ID
    }
  });

  const view = new MapView({
    container: "viewDiv",
    map: webmap
  });

  function setInitialVisibility(layer) {
    const keepVisible = ["Peninsula Boundary", "Peninsula_Boundary"];

    if (layer.layers && layer.layers.length > 0) {
      layer.layers.forEach(setInitialVisibility);

      const hasVisibleChild = layer.layers.some(child => child.visible);
      layer.visible = hasVisibleChild;
    } else {
      layer.visible = keepVisible.includes(layer.title);
    }
  }

  view.when(async () => {
    await webmap.load();
    await webmap.loadAll();

    webmap.layers.forEach(setInitialVisibility);

    const searchWidget = new Search({
      view: view
    });

    const layerListWidget = new LayerList({
      view: view,
      container: "layerListDiv"
    });

    const legendWidget = new Legend({
      view: view,
      container: "legendDiv"
    });

    view.ui.add(searchWidget, "top-right");
  });
});