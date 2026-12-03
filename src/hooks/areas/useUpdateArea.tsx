import type { IUpdateArea } from "@/interfaces/areas/IArea";
import { useApiRequest } from "../useApiRequest";
import { AreaService } from "@/services/AreaService";

export const useUpdateArea = () => {
  const { loading, execute } = useApiRequest();

  const updateArea = async (data: IUpdateArea, onSuccess?: () => void) => {
    const response = await execute(() => AreaService.putUpdateArea(data));
    if (response?.isSuccess) {
      onSuccess?.();
    }
    return response;
  };

  return { loading, updateArea };
};
