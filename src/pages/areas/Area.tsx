import { useMemo, useState } from "react";
import { CustomTable } from "@/components/ui/CustomTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { useAreas } from "@/hooks/areas/useAreas";
import { resolveIcon } from "@/icons/resolveIcon";
import { usePagination } from "@/hooks/usePagination";
import { CreateAreaModal } from "./modals/CreateAreaModal";
import { MenuDropdown } from "@/components/ui/MenuDropdown";
import { UpdateAreaModal } from "./modals/UpdateAreaModal";
import { DeleteAreaModal } from "./modals/DeleteAreaModal";
import type { IArea } from "@/interfaces/areas/IArea";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";

export const Area = () => {
  const { pagination, setPagination } = usePagination();
  const { loading, getAlls, areas } = useAreas(pagination);
  const [openCreate, setOpenCreate] = useState(false);
  const [openUpdate, setOpenUpdate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [currentArea, setCurrentArea] = useState<IArea>();

  const getOptions = (area: IArea) => [
    {
      label: "Editar",
      key: "edit",
      icon: resolveIcon("edit")?.element,
      onClick: () => {
        setOpenUpdate(true);
        setCurrentArea(area);
      },
    },
    {
      label: "Eliminar",
      key: "delete",
      icon: resolveIcon("delete")?.element,
      onClick: () => {
        setOpenDelete(true);
        setCurrentArea(area);
      },
    },
  ];

  const buttons: ITableButtons[] = [
    {
      type: "primary",
      label: "Registrar",
      icon: resolveIcon("add")?.element,
      onClick: () => {
        setOpenCreate(true);
      },
    },
    {
      type: "default",
      label: "Refrescar",
      icon: resolveIcon("refresh")?.element,
      onClick: getAlls,
    },
  ];

  const columns = useMemo(
    () => [
      {
        title: "#",
        key: "index",
        width: 70,
        align: "center" as const,
        render: (_record: unknown, index: number) => index + 1,
      },
      {
        title: "Código",
        dataIndex: "code",
        key: "code",
      },
      {
        title: "Nombre",
        dataIndex: "name",
        key: "name",
      },
      {
        title: "Descripción",
        dataIndex: "description",
        key: "description",
        width: 480,
      },
      {
        title: "Departamento",
        dataIndex: "department",
        key: "department",
      },

      {
        title: "Acciones",
        key: "actions",
        align: "center" as const,
        render: (area: IArea) => <MenuDropdown options={getOptions(area)} />,
      },
    ],
    [],
  );

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title="Areas"
        description="Gestione las areas de la organización"
        breadcrumbItems={[
          {
            title: "Organización",
          },
          {
            title: "Areas",
          },
        ]}
      />

      <CustomTable
        enableSearch
        loading={loading}
        data={areas?.items ?? []}
        columns={columns}
        pagination={pagination}
        buttons={buttons}
        meta={areas}
        rowKey={(record) => record.areaId}
        onPaginationChange={setPagination}
      />

      <CreateAreaModal onClose={() => setOpenCreate(false)} open={openCreate} />

      <UpdateAreaModal
        reload={getAlls}
        onClose={() => setOpenUpdate(false)}
        open={openUpdate}
        area={currentArea}
      />

      <DeleteAreaModal
        reload={getAlls}
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        area={currentArea}
      />
    </section>
  );
};
