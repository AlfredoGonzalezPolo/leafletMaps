export async function loadGeoJson(map, url, options = {}) {
  try {
    const response = await fetch(url);
    const data = await response.json();

    const layer = L.geoJSON(data, options).addTo(map);
    map.fitBounds(layer.getBounds());

    return layer;
  } catch (error) {
    console.error(`Error cargando ${url}:`, error);
  }
}
