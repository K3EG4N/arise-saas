import { PageHeader } from "@/components/ui/PageHeader";

export const Team = () => {
  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title="Equipos"
        description="Visualice la estructura de los equipos de trabajo de la empresa"
        breadcrumbItems={[
          {
            title: "Equipos",
          },
        ]}
      />
    </section>
  );
};
