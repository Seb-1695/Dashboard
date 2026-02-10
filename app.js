window.addEventListener("load", () => {

  // Mapa centrado en Bogotá
  const map = L.map("map").setView([4.7110, -74.0721], 10);

  // Capa base
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors"
  }).addTo(map);

  // 🔽 CARGAR GEOJSON LOCAL
  fetch("Colombia.geojson")   // ← CAMBIA ESTE NOMBRE SI ES NECESARIO
    .then(response => response.json())
    .then(geojson => {
      const layer = L.geoJSON(geojson).addTo(map);
      map.fitBounds(layer.getBounds());
    })
    .catch(err => console.error("Error cargando GeoJSON:", err));

    
});