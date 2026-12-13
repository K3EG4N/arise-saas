import { useMemo, useState } from "react";
import { Avatar } from "antd";
import { CustomTable } from "@/components/ui/CustomTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { useEmployees } from "@/hooks/employee/useEmployees";
import { usePagination } from "@/hooks/usePagination";
import { resolveIcon } from "@/icons/resolveIcon";
import { CreateEmployeeModal } from "./modals/CreateEmployeeModal";
import { MenuDropdown } from "@/components/ui/MenuDropdown";
import { EmployeeDescriptionModal } from "./modals/EmployeeDescriptionModal";
import { useDepartmentOptions } from "@/hooks/department/useDepartmentOptions";
import { useAreaOptions } from "@/hooks/areas/useAreaOptions";
import { usePositionOptions } from "@/hooks/position/usePositionOptions";
import type { ITableButtons } from "@/interfaces/ui/ICustomTable";
import type { IEmployees } from "@/interfaces/employee/IEmployee";
import type {
  FilterValue,
  FilterValues,
  IFilterDefinition,
} from "@/interfaces/ui/IFilters";

export const Employees = () => {
  const [filterValues, setFilterValues] = useState<FilterValues>({});
  const [openCreate, setOpenCreate] = useState(false);
  const [openDetail, setOpenDetail] = useState(false);
  const [employee, setEmployee] = useState<IEmployees>();
  const { departmentOptions } = useDepartmentOptions();
  const { areaOptions } = useAreaOptions();
  const { positionOptions } = usePositionOptions();
  const { pagination, setPagination } = usePagination();
  const { employees, getEmployees, loading } = useEmployees(
    pagination,
    filterValues,
  );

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
        render: (employee: IEmployees) => (
          <div className="flex items-center gap-3">
            <Avatar
              size={36}
              shape="square"
              draggable={false}
              src={employee.photo || undefined}
              icon={resolveIcon("user")?.element}
              className="border-jade-100! bg-jade-50! text-jade-600! shrink-0 rounded border text-lg"
            />
            <div className="flex flex-col gap-0.5">
              <span className="truncate">{employee.name}</span>
            </div>
          </div>
        ),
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
          <div className="flex items-center justify-center gap-1.5">
            <div
              className={`mr-1 size-1.5 rounded-full ${
                employee.statusCode === "PEN"
                  ? "bg-yellow-500"
                  : employee.statusCode === "INA"
                    ? "bg-red-500"
                    : "bg-green-500"
              } inline-block`}
            />
            <span>{employee.status}</span>
          </div>
          //   <Tag
          //     color={
          //       employee.statusCode === "PEN"
          //         ? "warning"
          //         : employee.statusCode === "INA"
          //           ? "error"
          //           : "success"
          //     }
          //   >
          //     {employee.status}
          //   </Tag>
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

  const filters: IFilterDefinition[] = [
    {
      key: "genders",
      label: "Género",
      options: [
        { value: "Female", label: "Femenino" },
        { value: "Male", label: "Masculino" },
      ],
    },
    {
      key: "status",
      label: "Estado",
      options: [
        { value: "ACT", label: "Activo" },
        { value: "PEN", label: "Pendiente" },
        { value: "INA", label: "Inactivo" },
      ],
    },
    {
      key: "birthDate",
      label: "Fecha de nacimiento",
      type: "dateRange",
    },
    {
      key: "departmentId",
      label: "Departamento",
      options: departmentOptions,
    },
    {
      key: "areaId",
      label: "Área",
      options: areaOptions,
    },
    {
      key: "positionId",
      label: "Puesto",
      options: positionOptions,
    },
  ];

  //   const isFiltering =
  //     !!pagination.search ||
  //     Object.values(filterValues).some((v) => v && v.length > 0);

  const handleFilterChange = (key: string, value: FilterValue | undefined) => {
    setFilterValues((prev) => ({ ...prev, [key]: value }));
    setPagination((prev) => ({ ...prev, page: 0 }));
  };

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
        placeholder="Buscar por nombre o dni"
        loading={loading}
        filters={{
          definitions: filters,
          values: filterValues,
          onChange: handleFilterChange,
        }}
        // emptyText={
        //   isFiltering ? "Ningún empleado coincide con los filtros." : undefined
        // }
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
        reload={getEmployees}
      />

      <EmployeeDescriptionModal
        open={openDetail}
        onClose={() => setOpenDetail(false)}
        employee={employee}
      />
    </section>
  );
};
