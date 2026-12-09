import { useEffect, useState } from "react";
import { EmployeeService } from "@/services/EmployeeService";
import { useApiRequest } from "../useApiRequest";
import { useAbortController } from "../useAbortControler";
import type { IEmployees } from "@/interfaces/employee/IEmployee";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import { hasFilterValue, type FilterValues } from "@/interfaces/ui/IFilters";

export const useEmployees = (
  pagination: IPagination,
  filters?: FilterValues,
) => {
  const { getSignal } = useAbortController();
  const { execute, loading } = useApiRequest();
  const [employees, setEmployees] = useState<IPagedResult<IEmployees>>();

  useEffect(() => {
    if (pagination) {
      getEmployees();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination, filters]);

  const getEmployees = async () => {
    const activeFilters = Object.entries(filters ?? {})
      .filter(([, value]) => hasFilterValue(value))
      .reduce<Record<string, string | string[] | undefined>>(
        (params, [key, value]) => {
          if (Array.isArray(value)) {
            params[key] = value;
          } else {
            params[`${key}From`] = value?.from;
            params[`${key}To`] = value?.to;
          }
          return params;
        },
        {},
      );

    const response = await execute(() =>
      EmployeeService.getAllEmployees(
        { ...pagination, ...activeFilters },
        getSignal(),
      ),
    );

    if (response?.isSuccess) {
      setEmployees(response.value);
    }
  };

  return { loading, employees, getEmployees };
};
