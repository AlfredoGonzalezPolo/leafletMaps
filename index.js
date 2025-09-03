// const map = L.map("map").setView([39.47649, -6.37224], 14);

const map = L.map("map", {
  center: [39.47649, -6.37224],
  zoom: 14,
  zoomControl: false,
  minZoom: 10,
  maxZoom: 19,
});

const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const cartoDB = L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
  { attribution: "CARTO" }
).addTo(map);

var satelite = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}/",
  { attribution: "Esri" }
).addTo(map);

const hotelIcon = L.icon({
  iconUrl: "public/assets/hoteles.png",
});

const parkingIcon = L.icon({
  iconUrl: "public/assets/parking.png",
});

fetch("data/hoteles.geojson")
  .then((response) => response.json())
  .then((data) => {
    const hotelesLayer = L.geoJSON(data, {
      pointToLayer: function (feature, latlng) {
        return L.marker(latlng, { icon: hotelIcon }).bindPopup(
          feature.properties.nombre
        );
      },
      onEachFeature: function (feature, layer) {
        if (feature.properties && feature.properties.nombre) {
          layer.bindPopup(`<b>${feature.properties.nombre}</b>`);
        }
      },
    }).addTo(map);
    map.fitBounds(hotelesLayer.getBounds());
  })
  .catch((error) => console.log(error));

fetch("data/parkings.geojson")
  .then((response) => response.json())
  .then((data) => {
    const parkingsLayer = L.geoJSON(data, {
      pointToLayer: function (feature, latlng) {
        return L.marker(latlng, { icon: parkingIcon }).bindPopup(
          feature.properties.nombre
        );
      },
      onEachFeature: function (feature, layer) {
        if (feature.properties && feature.properties.nombre) {
          layer.bindPopup(`<b>${feature.properties.nombre}</b>`);
        }
      },
    }).addTo(map);
    map.fitBounds(parkingsLayer.getBounds());
  })
  .catch((error) => console.log(error));

fetch("data/zonas.geojson")
  .then((response) => response.json())
  .then((data) => {
    const zonasLayer = L.geoJSON(data, {
      style: function (feature) {
        return {
          color: "green",
        };
      },
      onEachFeature: function (feature, layer) {
        if (feature.properties && feature.properties.nombre) {
          layer.bindPopup(`<b>${feature.properties.nombre}</b>`);
        }
      },
    }).addTo(map);
    map.fitBounds(hotelesLayer.getBounds());
  })
  .catch((error) => console.log(error));

// const parkings = L.layerGroup([
//   L.marker([39.475504, -6.373733], {
//     icon: parkingIcon,
//   }).bindPopup("Parking Obispo Galarza"),
//   L.marker([39.477655, -6.371621], {
//     icon: parkingIcon,
//   }).bindPopup("Parking Don Manuel"),
//   L.marker([39.480643, -6.367512], {
//     icon: parkingIcon,
//   }).bindPopup("Parking Valhondo"),
// ]);

const baseMaps = {
  "Open Street Map": osm,
  "CartoDB Voyager": cartoDB,
  "Satelite ArcGIS": satelite,
};

const overLayMaps = {
  hoteles: hotels,
  parkings: parkings,
};

L.control.layers(baseMaps, overLayMaps).addTo(map);

//
// const interest = L.polygon(
//   [
//     [39.473372, -6.37312],
//     [39.471666, -6.371779],
//     [39.471947, -6.369547],
//     [39.474494, -6.368497],
//     [39.476581, -6.368872],
//     [39.475918, -6.371083],
//     [39.473372, -6.37312],
//   ],
//   { color: "blue" }
// )
//   .bindPopup("Parte antigua de Cáceres")
//   .addTo(map);

// interest
//   .on("mouseover", function (e) {
//     interest.setStyle({ color: "#8fabccff" });
//   })
//   .on("mouseout", function (e) {
//     interest.setStyle({ color: "blue" });
//   });

// //
// const comercialZone1 = L.circle([39.474216, -6.372863], {
//   color: "red",
//   fillColor: "#f03",
//   fillOpacity: 0.5,
//   radius: 200,
// }).addTo(map);

// comercialZone1
//   .on("mouseover", function (e) {
//     comercialZone1.setStyle({ color: "#cb7e7eff" });
//     comercialZone1.bindPopup("Zona comercial Plaza Mayor");
//   })
//   .on("mouseout", function (e) {
//     comercialZone1.setStyle({ color: "red" });
//   });

// //
// const comercialZone2 = L.circle([39.469959, -6.377325], {
//   color: "red",
//   fillColor: "#f03",
//   fillOpacity: 0.5,
//   radius: 350,
// }).addTo(map);

// comercialZone2
//   .on("mouseover", function (e) {
//     comercialZone2.setStyle({ color: "#cb7e7eff" });
//     comercialZone2.bindPopup("Zona comercial Cáceres centro");
//   })
//   .on("mouseout", function (e) {
//     comercialZone2.setStyle({ color: "red" });
//   });

// //
// const comercialZone3 = L.circle([39.468286, -6.392003], {
//   color: "red",
//   fillColor: "#f03",
//   fillOpacity: 0.5,
//   radius: 350,
// }).addTo(map);

// comercialZone3
//   .on("mouseover", function (e) {
//     comercialZone3.setStyle({ color: "#cb7e7eff" });
//     comercialZone3.bindPopup("Centros comerciales");
//   })
//   .on("mouseout", function (e) {
//     comercialZone3.setStyle({ color: "red" });
//   });

L.zoom({
  position: "topleft",
  zoomInText: "+",
  zoomOutText: "-",
  zoomInTitle: "acercar",
  zoomOutTitle: "alejar",
}).addTo(map);

L.control
  .scale({
    maxWidth: 200,
    metric: true,
    imperial: false,
    position: "bottomleft",
  })
  .addTo(map);
