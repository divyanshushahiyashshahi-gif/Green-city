
// Initialize Leaflet Map


var map = L.map('map').setView([28.61, 77.23], 10);

// Map Tile Layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);



// OXYGEN / POLLUTION ZONES


// HIGH Oxygen Zone - GREEN
L.circle([28.59, 77.23], {
    color: "green",
    fillColor: "#4CAF50",
    fillOpacity: 0.45,
    radius: 3000
})
.bindPopup("<b>High Oxygen Area</b><br>Lodhi Garden, Delhi 🌿")
.addTo(map);

// MEDIUM Oxygen Zone - YELLOW
L.circle([19.21, 72.97], {
    color: "yellow",
    fillColor: "#FFEB3B",
    fillOpacity: 0.45,
    radius: 3000
})
.bindPopup("<b>Medium Oxygen Area</b><br>Thane West, Mumbai 🙂")
.addTo(map);

// LOW Oxygen Zone - RED
L.circle([28.65, 77.32], {
    color: "red",
    fillColor: "#FF5252",
    fillOpacity: 0.45,
    radius: 3000
})
.bindPopup("<b>LOW Oxygen Area</b><br>Anand Vihar, Delhi ⚠️")
.addTo(map);


// =======================
// Add Markers (OPTIONAL)
// =======================

// Example Tree Marker
L.marker([28.60, 77.20])
    .bindPopup("<b>Tree Plantation Spot</b><br>Planted: Neem Tree 🌳")
    .addTo(map);

// Example Marker for Mumbai
L.marker([19.21, 72.87])
    .bindPopup("<b>Tree Plantation Spot</b><br>Mumbai Beach Road 🌿")
    .addTo(map);
