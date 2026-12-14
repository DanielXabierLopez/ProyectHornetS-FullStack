import StatusMessage from "../components/StatusMessage.tsx";
import { usePageTitle } from "../hooks/usePageTitle.ts";

// Lista de empresas a las que se hace seguimiento, con su estado de venta.
export default function LeadsPage() {
  usePageTitle("Leads");

  return (
    <section className="page">
      <h1>Leads</h1>
      <StatusMessage type="info" title="Pendiente">
        Esta sección depende de los datos de empresas que entregue Data Science.
      </StatusMessage>
    </section>
  );
}
