import { DepartmentService } from "@/services/DepartmentService";
import { useApiRequest } from "../useApiRequest";
import type { ICreateDepartment } from "@/interfaces/departments/IDepartment";

export const useCreateDepartment = () => {
  const { loading, execute } = useApiRequest();

  const createDepartment = async (
    data: ICreateDepartment,
    onSuccess?: () => void,
  ) => {
    const response = await execute(() =>
      DepartmentService.postCreateDepartment(data),
    );

    if (response?.isSuccess) {
      onSuccess?.();
    }
  };

  return { createDepartment, loading };
};
