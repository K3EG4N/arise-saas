import { AreaService } from "@/services/AreaService";
import { useApiRequest } from "../useApiRequest";
import type { ICreateArea } from "@/interfaces/areas/IArea";

export const useCreateArea = () => {
  const { loading, execute } = useApiRequest();

  const createArea = async (data: ICreateArea, onSuccess?: () => void) => {
    const response = await execute(() => AreaService.postCreateArea(data));

    if (response?.isSuccess) {
      onSuccess?.();
    }
  };

  return { createArea, loading };
};
