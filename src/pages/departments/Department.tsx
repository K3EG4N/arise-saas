import { useMemo, useState } from "react";
import { CustomTable } from "@/components/ui/CustomTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { MenuDropdown } from "@/components/ui/MenuDropdown";
import { resolveIcon } from "@/icons/resolveIcon";
import { useDepartments } from "@/hooks/department/useDepartments";
import { usePagination } from "@/hooks/usePagination";
import { CreateDepartmentModal } from "./modals/CreateDepartmentModal";
import { UpdateDepartmentModal } from "./modals/UpdateDepartmentModal";
import { DeleteDepartmentModal } from "./modals/DeleteDepartmentModal";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";
import type { IDepartment } from "@/interfaces/departments/IDepartment";

export const Department = () => {
  const { pagination, setPagination } = usePagination();
  const { getAlls, loading, department } = useDepartments(pagination);
  const [openCreate, setOpenCreate] = useState(false);
  const [openUpdate, setOpenUpdate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [currentDepartment, setCurrentDepartment] = useState<IDepartment>();

  const getOptions = (department: IDepartment) => [
    {
      label: "Editar",
      key: "edit",
      icon: resolveIcon("edit")?.element,
      onClick: () => {
        setOpenUpdate(true);
        setCurrentDepartment(department);
      },
    },
    {
      label: "Eliminar",
      key: "delete",
      icon: resolveIcon("delete")?.element,
      onClick: () => {
        setOpenDelete(true);
        setCurrentDepartment(department);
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
        title: "Acciones",
        key: "actions",
        align: "center" as const,
        render: (department: IDepartment) => (
          <MenuDropdown options={getOptions(department)} />
        ),
      },
    ],
    [],
  );

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title="Departamentos"
        description="Gestione los departamentos de la organización"
        breadcrumbItems={[
          {
            title: "Organización",
          },
          {
            title: "Departamentos",
          },
        ]}
      />

      <CustomTable
        enableSearch
        loading={loading}
        data={department?.items ?? []}
        columns={columns}
        pagination={pagination}
        buttons={buttons}
        meta={department}
        rowKey={(record) => record.departmentId}
        onPaginationChange={setPagination}
      />

      <CreateDepartmentModal
        reload={getAlls}
        open={openCreate}
        onClose={() => setOpenCreate(false)}
      />

      <UpdateDepartmentModal
        reload={getAlls}
        open={openUpdate}
        onClose={() => setOpenUpdate(false)}
        department={currentDepartment}
      />

      <DeleteDepartmentModal
        reload={getAlls}
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        department={currentDepartment}
      />
    </section>
  );
};
