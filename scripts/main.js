import { map, baseMaps } from "./mapConfig.js";
import { initLayers } from "./layers.js";

// Añadir capas base
Object.values(baseMaps)[0].addTo(map); // por defecto OSM

(async () => {
  const { hotelesLayer, parkingsLayer, zonasLayer } = await initLayers(map);

  // Control de capas
  L.control
    .layers(baseMaps, {
      Hoteles: hotelesLayer,
      Parkings: parkingsLayer,
      Zonas: zonasLayer,
    })
    .addTo(map);

  // Control de zoom
  L.control.zoom({ position: "topleft" }).addTo(map);

  // Escala
  L.control
    .scale({
      maxWidth: 200,
      metric: true,
      position: "bottomleft",
    })
    .addTo(map);
})();
