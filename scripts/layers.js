import { hotelIcon, parkingIcon } from "./icons.js";
import { loadGeoJson } from "./dataLoader.js";

export async function initLayers(map) {
  const hotelesLayer = await loadGeoJson(map, "data/hoteles.geojson", {
    pointToLayer: (feature, latlng) =>
      L.marker(latlng, { icon: hotelIcon }).bindPopup(
        `<b>${feature.properties.nombre}</b>`
      ),
  });

  const parkingsLayer = await loadGeoJson(map, "data/parkings.geojson", {
    pointToLayer: (feature, latlng) =>
      L.marker(latlng, { icon: parkingIcon }).bindPopup(
        `<b>${feature.properties.nombre}</b>`
      ),
  });

  const zonasLayer = await loadGeoJson(map, "data/zonas.geojson", {
    style: () => ({ color: "green" }),
    onEachFeature: (feature, layer) => {
      if (feature.properties?.nombre) {
        layer.bindPopup(`<b>${feature.properties.nombre}</b>`);
      }
    },
  });

  return { hotelesLayer, parkingsLayer, zonasLayer };
}
