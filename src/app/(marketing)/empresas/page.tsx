import type { Metadata } from "next";
import EmpresasClient from "./EmpresasClient";

export const metadata: Metadata = {
  title: "Para empresas / For businesses",
  description:
    "Convierte el espacio sin usar de tu negocio en ingresos extra guardando el equipaje de viajeros. / Turn your unused space into extra income by storing travelers' luggage.",
  // Not for crawlers yet — overrides the marketing layout's index:true.
  robots: { index: false, follow: false },
};

export default function EmpresasPage() {
  return <EmpresasClient />;
}
