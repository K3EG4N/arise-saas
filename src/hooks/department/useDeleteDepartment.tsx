import { DepartmentService } from "@/services/DepartmentService";
import { useApiRequest } from "../useApiRequest";

export const useDeleteDepartment = () => {
  const { execute, loading } = useApiRequest();

  const deleteDepartment = async (
    departmentId: string,
    onSuccess: () => void,
  ) => {
    const response = await execute(() =>
      DepartmentService.deleteDepartment(departmentId),
    );
    if (response?.isSuccess) {
      onSuccess();
    }
  };

  return { loading, deleteDepartment };
};
