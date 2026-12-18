import * as L from "leaflet";
import "leaflet/dist/leaflet.css";
// Store map and marker
let map = null;
let marker = null;
// Initialize or update map
export function initializeMap(latitude, longitude) {
    // First call: create map
    if (!map) {
        map = L.map("map").setView([latitude, longitude], 13);
        // Load map tiles
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors",
        }).addTo(map);
        // Custom marker icon
        const customIcon = L.icon({
            iconUrl: "./images/icon-location.svg",
            iconSize: [30, 36],
            iconAnchor: [15, 36],
        });
        marker = L.marker([latitude, longitude], {
            icon: customIcon,
        }).addTo(map);
    }
    else {
        // Next calls: update existing map
        map.flyTo([latitude, longitude], map.getZoom(), {
            duration: 1.5,
        });
        marker?.setLatLng([latitude, longitude]);
    }
}
//# sourceMappingURL=map.js.map