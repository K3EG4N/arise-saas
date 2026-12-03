import { AreaService } from "@/services/AreaService";
import { useApiRequest } from "../useApiRequest";

export const useDeleteArea = () => {
  const { execute, loading } = useApiRequest();

  const deleteArea = async (areaId: string, onSuccess: () => void) => {
    const response = await execute(() => AreaService.deleteArea(areaId));
    if (response?.isSuccess) {
      onSuccess();
    }
  };

  return { loading, deleteArea };
};
