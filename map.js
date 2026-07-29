const map = L.map("map", {
  zoomControl: true
}).setView([36.465, 127.130], 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const bounds = L.latLngBounds([]);

places.forEach((place) => {
  const icon = L.divIcon({
    html: `<span class="emoji-marker">${place.emoji}</span>`,
    className: "emoji-marker-wrap",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18]
  });

  const marker = L.marker([place.lat, place.lng], { icon }).addTo(map);

  marker.bindPopup(`
    <div class="popup">
      <h2 class="popup__title">${place.name}</h2>
      <span class="popup__category">${place.category}</span>
      <p class="popup__intro">${place.intro}</p>
      <p class="popup__address">📍 ${place.address}</p>
    </div>
  `);

  bounds.extend([place.lat, place.lng]);
});

map.fitBounds(bounds, { padding: [60, 60] });
