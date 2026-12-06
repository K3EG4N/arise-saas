import type { IUpdateDepartment } from "@/interfaces/departments/IDepartment";
import { useApiRequest } from "../useApiRequest";
import { DepartmentService } from "@/services/DepartmentService";

export const useUpdateDepartment = () => {
  const { loading, execute } = useApiRequest();

  const updateDepartment = async (
    data: IUpdateDepartment,
    onSuccess?: () => void,
  ) => {
    const response = await execute(() =>
      DepartmentService.putUpdateDepartment(data),
    );
    if (response?.isSuccess) {
      onSuccess?.();
    }
    return response;
  };

  return { loading, updateDepartment };
};
