import StatusMessage from "../components/StatusMessage.tsx";
import { usePageTitle } from "../hooks/usePageTitle.ts";

// Grupos de leads para atacarlos juntos (por producto o contra un competidor).
export default function CampaignsPage() {
  usePageTitle("Campañas");

  return (
    <section className="page">
      <h1>Campañas</h1>
      <StatusMessage type="info" title="Pendiente">
        Esta sección depende de los leads, que a su vez dependen de los datos de Data Science.
      </StatusMessage>
    </section>
  );
}
