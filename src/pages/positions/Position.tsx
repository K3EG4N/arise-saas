import { useMemo, useState } from "react";
import { CustomTable } from "@/components/ui/CustomTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { MenuDropdown } from "@/components/ui/MenuDropdown";
import { resolveIcon } from "@/utils/resolveIcon";
import { usePositions } from "@/hooks/position/usePositions";
import { usePagination } from "@/hooks/usePagination";
import { CreatePositionModal } from "./modals/CreatePositionModal";
import { UpdatePositionModal } from "./modals/UpdatePositionModal";
import { DeletePositionModal } from "./modals/DeletePositionModal";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";
import type { IPosition } from "@/interfaces/positions/IPosition";

export const Position = () => {
  const { pagination, setPagination } = usePagination();
  const { getAlls, loading, position } = usePositions(pagination);
  const [openCreate, setOpenCreate] = useState(false);
  const [openUpdate, setOpenUpdate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [currentPosition, setCurrentPosition] = useState<IPosition>();

  const getOptions = (position: IPosition) => [
    {
      label: "Editar",
      key: "edit",
      icon: resolveIcon("edit")?.element,
      onClick: () => {
        setOpenUpdate(true);
        setCurrentPosition(position);
      },
    },
    {
      label: "Eliminar",
      key: "delete",
      icon: resolveIcon("delete")?.element,
      onClick: () => {
        setOpenDelete(true);
        setCurrentPosition(position);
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
        width: 120,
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
        title: "Área",
        dataIndex: "area",
        key: "area",
      },
      {
        title: "Puede liderar",
        dataIndex: "isLeadership",
        key: "isLeadership",
        width: 120,
        align: "center" as const,
        render: (position: IPosition) =>
          <span>{position.isLeadership ? "Sí" : "No"}</span>
      },
      {
        title: "Acciones",
        key: "actions",
        align: "center" as const,
        render: (position: IPosition) => (
          <MenuDropdown options={getOptions(position)} />
        ),
      },
    ],
    [],
  );

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title="Puestos"
        description="Gestione los puestos de la organización"
        breadcrumbItems={[
          {
            title: "Organización",
          },
          {
            title: "Puestos",
          },
        ]}
      />

      <CustomTable
        enableSearch
        loading={loading}
        data={position?.items ?? []}
        columns={columns}
        pagination={pagination}
        buttons={buttons}
        meta={position}
        rowKey={(record) => record.positionId}
        onPaginationChange={setPagination}
      />

      <CreatePositionModal
        reload={getAlls}
        open={openCreate}
        onClose={() => setOpenCreate(false)}
      />

      <UpdatePositionModal
        reload={getAlls}
        open={openUpdate}
        onClose={() => setOpenUpdate(false)}
        position={currentPosition}
      />

      <DeletePositionModal
        reload={getAlls}
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        position={currentPosition}
      />
    </section>
  );
};
