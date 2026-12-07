import { useEffect, useState } from "react";
import { useAbortController } from "../useAbortControler";
import { useApiRequest } from "../useApiRequest";
import { DepartmentService } from "@/services/DepartmentService";
import type { IDepartment } from "@/interfaces/departments/IDepartment";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";

export const useDepartments = (pagination: IPagination) => {
  const { getSignal } = useAbortController();
  const { loading, execute } = useApiRequest();
  const [department, setDepartment] = useState<IPagedResult<IDepartment>>();

  useEffect(() => {
    if (pagination) {
      getAlls();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination]);

  const getAlls = async () => {
    const response = await execute(() =>
      DepartmentService.getAllDepartments(pagination, getSignal()),
    );

    if (response?.isSuccess) {
      setDepartment(response.value);
    }
  };

  return { loading, getAlls, department };
};
