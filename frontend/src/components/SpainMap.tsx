import "leaflet/dist/leaflet.css";
import { useState } from "react";
import type { LeafletEvent, Map as LeafletMap, TileLayer as LeafletTileLayer } from "leaflet";
import { MapContainer, TileLayer } from "react-leaflet";
import { canariasBounds, peninsulaBounds, tileAttribution, tileUrl } from "../utils/mapViews.ts";
import MapErrorBoundary from "./MapErrorBoundary.tsx";
import StatusMessage from "./StatusMessage.tsx";

// Mensaje que sustituye al mapa si no se puede cargar
function MapError() {
  return (
    <StatusMessage type="error" title="Mapa no disponible">
      No se pudo cargar el mapa. Comprueba tu conexión e inténtalo de nuevo.
    </StatusMessage>
  );
}

// Mapa de España con OpenStreetMap. Todavía sin datos: la capa de calor
// llegará cuando Data Science entregue las empresas.
function SpainMapInner() {
  const [map, setMap] = useState<LeafletMap | null>(null);
  const [showCanarias, setShowCanarias] = useState(false);
  const [tilesFailed, setTilesFailed] = useState(false);

  // Cambia entre la vista de la península y la de Canarias
  function toggleView() {
    const next = !showCanarias;
    setShowCanarias(next);
    map?.fitBounds(next ? canariasBounds : peninsulaBounds);
  }

  // Cuando Leaflet termina de cargar la vista, miramos si llegó al menos una tesela
  // (Leaflet marca las que cargan bien con la clase "leaflet-tile-loaded")
  function checkTiles(event: LeafletEvent) {
    const layer = event.target as LeafletTileLayer;
    if (!layer.getContainer()?.querySelector(".leaflet-tile-loaded")) {
      setTilesFailed(true);
    }
  }

  if (tilesFailed) {
    return <MapError />;
  }

  return (
    <div className="spain-map" role="region" aria-label="Mapa de España">
      <div className="spain-map__toolbar">
        <button type="button" className="btn btn--ghost" onClick={toggleView}>
          {showCanarias ? "Ver península" : "Ver Canarias"}
        </button>
      </div>
      <MapContainer ref={setMap} bounds={peninsulaBounds} className="spain-map__canvas" scrollWheelZoom>
        <TileLayer
          url={tileUrl}
          attribution={tileAttribution}
          // OpenStreetMap pide saber desde qué web se usa: enviamos solo el dominio
          referrerPolicy="strict-origin-when-cross-origin"
          eventHandlers={{ load: checkTiles }}
        />
      </MapContainer>
    </div>
  );
}

export default function SpainMap() {
  return (
    <MapErrorBoundary fallback={<MapError />}>
      <SpainMapInner />
    </MapErrorBoundary>
  );
}
