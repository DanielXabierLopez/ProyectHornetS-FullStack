import SpainMap from "../components/SpainMap.tsx";
import { usePageTitle } from "../hooks/usePageTitle.ts";

// Pantalla principal: el mapa de España (la capa de calor llegará con los datos de Data Science)
export default function MapPage() {
  usePageTitle("Mapa");

  return (
    <section className="page page--map">
      <h1>Mapa de pymes</h1>
      <SpainMap />
    </section>
  );
}
