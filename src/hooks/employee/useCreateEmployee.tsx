import { EmployeeService } from "@/services/EmployeeService";
import { useApiRequest } from "../useApiRequest";
import type { ICreateEmployee } from "@/interfaces/employee/IEmployee";

export const useCreateEmployee = () => {
  const { loading, execute } = useApiRequest();

  const createEmployee = async (
    data: ICreateEmployee,
    onSuccess?: () => void,
  ) => {
    const response = await execute(() =>
      EmployeeService.postCreateEmployee(data),
    );

    if (response?.isSuccess) {
      onSuccess?.();
    }
  };

  return { createEmployee, loading };
};
