import { useMemo, useState } from "react";
import { Avatar, Tag } from "antd";
import { CustomTable } from "@/components/ui/CustomTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { useEmployees } from "@/hooks/employee/useEmployees";
import { usePagination } from "@/hooks/usePagination";
import { resolveIcon } from "@/icons/resolveIcon";
import { CreateEmployeeModal } from "./modals/CreateEmployeeModal";
import { getAvatarColors, getInitials } from "@/utils/avatar";
import { MenuDropdown } from "@/components/ui/MenuDropdown";
import { EmployeeDescriptionModal } from "./modals/EmployeeDescriptionModal";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";
import type { IEmployees } from "@/interfaces/employee/IEmployee";

export const Employees = () => {
  const { pagination, setPagination } = usePagination();
  const { employees, getEmployees, loading } = useEmployees(pagination);
  const [openCreate, setOpenCreate] = useState(false);
  const [openDetail, setOpenDetail] = useState(false);
  const [employee, setEmployee] = useState<IEmployees>();

  const buttons: ITableButtons[] = [
    {
      type: "primary",
      label: "Registrar",
      icon: resolveIcon("add")?.element,
      items: [
        {
          label: "Un registro",
          icon: resolveIcon("add")?.element,
          onClick: () => setOpenCreate(true),
        },
        {
          label: "Cargar archivo",
          icon: resolveIcon("upload")?.element,
          onClick: () => {},
        },
      ],
    },
    {
      type: "default",
      label: "Refrescar",
      icon: resolveIcon("refresh")?.element,
      onClick: getEmployees,
    },
    {
      type: "default",
      label: "Exportar",
      icon: resolveIcon("download")?.element,
      onClick: () => {},
    },
  ];

  const getOptions = (employee: IEmployees) => [
    {
      label: "Editar",
      key: "edit",
      icon: resolveIcon("edit")?.element,
      onClick: () => {
        console.log(employee);
      },
    },
    {
      label: "Eliminar",
      key: "delete",
      icon: resolveIcon("delete")?.element,
      //   onClick: () => {
      //     setSelectedEmployee(employee);
      //     setOpenDeleteModal(true);
      //   },
    },
    {
      label: "Detalle",
      key: "detail",
      icon: resolveIcon("detail")?.element,
      onClick: () => {
        setEmployee(employee);
        setOpenDetail(true);
      },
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
        title: "Nombre",
        dataIndex: "name",
        key: "name",
        width: 280,
        render: (employee: IEmployees) => {
          const hasPhoto = Boolean(employee.photo);
          const colors = getAvatarColors(employee.name);

          return (
            <div className="flex items-center gap-3">
              <Avatar
                size={40}
                shape="square"
                draggable={false}
                src={employee.photo || undefined}
                className="shrink-0 rounded font-semibold"
                style={
                  hasPhoto
                    ? undefined
                    : { backgroundColor: colors.bg, color: colors.text }
                }
              >
                {!hasPhoto && getInitials(employee.name)}
              </Avatar>
              <div className="flex flex-col gap-0.5">
                <span className="truncate">{employee.name}</span>
              </div>
            </div>
          );
        },
      },
      {
        title: "Código",
        dataIndex: "code",
        key: "code",
      },
      {
        title: "Dni",
        dataIndex: "dni",
        key: "dni",
        width: 90,
      },
      {
        title: "Género",
        dataIndex: "gender",
        key: "gender",
        align: "center" as const,
        render: (employee: IEmployees) => (
          <div
            className={`${employee.gender === 0 ? "text-blue-500" : "text-pink-500"}`}
          >
            {employee.gender === 0
              ? resolveIcon("male")?.element
              : resolveIcon("female")?.element}
          </div>
        ),
      },
      {
        title: "Fecha Nacimiento",
        dataIndex: "birthDate",
        key: "birthDate",
        width: 150,
      },
      {
        title: "Teléfono",
        dataIndex: "phone",
        key: "phone",
      },
      {
        title: "Puesto",
        dataIndex: "position",
        key: "position",
        width: 240,
      },
      {
        title: "Área",
        dataIndex: "area",
        key: "area",
        width: 200,
      },
      {
        title: "Estado",
        dataIndex: "status",
        key: "status",
        render: (employee: IEmployees) => (
          <Tag
            color={
              employee.statusCode === "PEN"
                ? "warning"
                : employee.statusCode === "INA"
                  ? "error"
                  : "success"
            }
          >
            {employee.status}
          </Tag>
        ),
      },
      {
        title: "Acciones",
        key: "actions",
        align: "center" as const,
        render: (employee: IEmployees) => (
          <MenuDropdown options={getOptions(employee)} />
        ),
      },
    ],
    [],
  );

  return (
    <section className="flex h-full min-h-0 w-full flex-col gap-4">
      <PageHeader
        title="Empleados"
        description="Administra los empleados de su organización y sus datos de contacto."
        breadcrumbItems={[
          {
            title: "Empleados",
          },
        ]}
      />

      {/* <EmployeeStatisticsCard /> */}

      <CustomTable
        enableSearch
        loading={loading}
        filters
        data={employees?.items ?? []}
        columns={columns}
        pagination={pagination}
        buttons={buttons}
        meta={employees}
        rowKey={(record) => record.employeeId}
        onPaginationChange={setPagination}
      />

      <CreateEmployeeModal
        open={openCreate}
        onCancel={() => setOpenCreate(false)}
      />

      <EmployeeDescriptionModal
        open={openDetail}
        onClose={() => setOpenDetail(false)}
        employee={employee}
      />
    </section>
  );
};
