import { StatusPage } from "@/components/ui/StatusPage";
import UnderConstruction from "@/assets/illustrations/under-construction.svg?react";

export const NotFound = () => (
  <StatusPage
    code="404"
    title="Sección en construcción"
    description="Estará disponible muy pronto."
    illustration={UnderConstruction}
  />
);
