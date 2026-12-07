import { useMemo } from "react";
import { useListUsers } from "./hooks/useListUsers";
import { CustomTable } from "@/components/ui/CustomTable";
import { resolveIcon } from "@/icons/resolveIcon";
import { PageHeader } from "@/components/ui/PageHeader";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";

export const Users = () => {
  const { loading, users, getUsers } = useListUsers();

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
        title: "Email",
        dataIndex: "email",
        key: "email",
      },
      {
        title: "Username",
        dataIndex: "username",
        key: "username",
      },
      {
        title: "Código de empleado",
        dataIndex: "employeeCode",
        key: "employeeCode",
      },
    ],
    [],
  );

  const buttons: ITableButtons[] = [
    {
      type: "primary",
      label: "Registrar",
      icon: resolveIcon("add")?.element,
      onClick: () => {},
    },
    {
      label: "Refrescar",
      icon: resolveIcon("refresh")?.element,
      onClick: getUsers,
    },
  ];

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
        loading={false}
        columns={columns}
        data={users?.data || []}
        buttons={buttons}
        rowKey={(t) => t.userId}
      />
    </section>
  );
};
