import { useEffect, useState } from "react";
import { useApiRequest } from "../useApiRequest";
import { EmployeeService } from "@/services/EmployeeService";
import type { IEmployeesStatistics } from "@/interfaces/employee/IEmployee";

export const useEmployeesStatistics = () => {
  const { execute, loading } = useApiRequest();
  const [statistics, setStatistics] = useState<IEmployeesStatistics>();

  useEffect(() => {
    getStatistics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getStatistics = async () => {
    const response = await execute(() =>
      EmployeeService.getEmployeesStatistics(),
    );

    if (response?.isSuccess) {
      setStatistics(response.value);
    }
  };

  return { loading, statistics };
};
