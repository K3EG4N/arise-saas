import { StatusPage } from "@/components/ui/StatusPage";
import AccessDenied from "@/assets/illustrations/access-denied.svg?react";

export const Forbidden = () => (
  <StatusPage
    code="403"
    title="Acceso restringido"
    description="Tu rol no tiene permisos para esta sección."
    illustration={AccessDenied}
  />
);
