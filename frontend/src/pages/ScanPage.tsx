import StatusMessage from "../components/StatusMessage.tsx";
import { usePageTitle } from "../hooks/usePageTitle.ts";

// Escanear un dominio para saber si usa Microsoft 365 y qué productos ofrecer.
export default function ScanPage() {
  usePageTitle("Escanear dominio");

  return (
    <section className="page">
      <h1>Escanear dominio</h1>
      <StatusMessage type="info" title="Pendiente">
        Esta sección depende de la API de Data Science y de que Ciberseguridad apruebe qué datos públicos de un dominio se pueden consultar.
      </StatusMessage>
    </section>
  );
}
