export const map = L.map("map", {
  center: [39.47649, -6.37224],
  zoom: 14,
  zoomControl: false,
  minZoom: 10,
  maxZoom: 19,
});

export const baseMaps = {
  "Open Street Map": L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution:
        '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }
  ),

  "CartoDB Voyager": L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    { attribution: "CARTO" }
  ),

  "Satélite ArcGIS": L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}/",
    { attribution: "Esri" }
  ),
};
