import { useEffect } from "react";

// Pone el título de la pestaña del navegador: "Mapa · Hornet Leads"
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · Hornet Leads`;
  }, [title]);
}
