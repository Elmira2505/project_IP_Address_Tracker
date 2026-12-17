npm install leaflet@1.9.4
npm install -D @types/leaflet

## HTML 
<main>
  <div id="map" class="map-section"></div>
</main>

## css
.map-section {
  width: 100%;
  height: 70vh;
  min-height: 400px;
}

## map.ts
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export function initializeMap(): void {

  // Initial coordinates: Philadelphia
  const latitude = 39.9526;
  const longitude = -75.1652;

  // Create map
  const map = L.map("map").setView(
    [latitude, longitude],
    13
  );

  // Load OpenStreetMap
  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      attribution: "&copy; OpenStreetMap contributors"
    }
  ).addTo(map);

  // Add marker
  L.marker([latitude, longitude]).addTo(map);
}

Команда	Значение
"L.map(""map"")"	Создаёт карту в HTML-контейнере
L.tileLayer()	Загружает изображения карты
L.marker()	Добавляет маркер

## main.ts

import { initializeMap } from "./map/map.js";

async function main(): Promise<void> {
  initializeMap();

  // Здесь позже будет твоя работа с IP API
}

main();