import { useMemo } from "react";
import { useUsers } from "../../hooks/users/useUsers";
import { CustomTable } from "@/components/ui/CustomTable";
import { resolveIcon } from "@/utils/resolveIcon";
import { PageHeader } from "@/components/ui/PageHeader";
import { usePagination } from "@/hooks/usePagination";
import { MenuDropdown } from "@/components/ui/MenuDropdown";
import type { IUser } from "../../interfaces/users/IUser";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";
// import type { FilterValues } from "@/interfaces/ui/IFilters";

export const Users = () => {
  //   const [filterValues, setFilterValues] = useState<FilterValues>({});
  const { pagination, setPagination } = usePagination();
  const { loading, users, getAlls } = useUsers(pagination);

  const getOptions = (user: IUser) => [
    {
      label: "Editar",
      key: "edit",
      icon: resolveIcon("edit")?.element,
      onClick: () => {
        console.log(user);
      },
    },
    {
      label: "Eliminar",
      key: "delete",
      icon: resolveIcon("delete")?.element,
      onClick: () => {},
    },
    {
      label: "Cambiar contraseña",
      key: "changePassword",
      icon: resolveIcon("changePassword")?.element,
      onClick: () => {},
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
        title: "Correo",
        dataIndex: "email",
        key: "email",
      },
      {
        title: "Nombre de usuario",
        dataIndex: "username",
        key: "username",
      },
      {
        title: "Código de empleado",
        dataIndex: "employeeCode",
        key: "employeeCode",
      },
      {
        title: "Acciones",
        key: "actions",
        align: "center" as const,
        render: (user: IUser) => <MenuDropdown options={getOptions(user)} />,
      },
    ],
    [],
  );

  const buttons: ITableButtons[] = [
    {
      label: "Refrescar",
      icon: resolveIcon("refresh")?.element,
      onClick: getAlls,
    },
    {
      label: "Exportar",
      icon: resolveIcon("download")?.element,
      onClick: () => {},
    },
  ];

  //   const filters: IFilterDefinition[] = [
  //     {
  //       key: "hasEmployee",
  //       label: "Empleado asignado",
  //       type: "single",
  //       options: [
  //         { value: "true", label: "Con empleado" },
  //         { value: "false", label: "Sin empleado" },
  //       ],
  //     },
  //   ];

  //   const handleFilterChange = (key: string, value: FilterValue | undefined) => {
  //     setFilterValues((prev) => ({ ...prev, [key]: value }));
  //     setPagination((prev) => ({ ...prev, page: 0 }));
  //   };

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title="Usuarios"
        description="Administre los usuarios de la organización"
        breadcrumbItems={[
          {
            title: "Usuarios",
          },
        ]}
      />

      <CustomTable
        enableSearch
        placeholder="Buscar por correo y nombre de usuario"
        loading={loading}
        columns={columns}
        data={users?.items || []}
        pagination={pagination}
        buttons={buttons}
        meta={users}
        rowKey={(t) => t.userId}
        onPaginationChange={setPagination}
        // filters={{
        //   definitions: filters,
        //   values: filterValues,
        //   onChange: handleFilterChange,
        // }}
      />
    </section>
  );
};
