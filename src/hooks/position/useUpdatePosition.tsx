import type { IUpdatePosition } from "@/interfaces/positions/IPosition";
import { useApiRequest } from "../useApiRequest";
import { PositionService } from "@/services/PositionService";

export const useUpdatePosition = () => {
  const { loading, execute } = useApiRequest();

  const updatePosition = async (
    data: IUpdatePosition,
    onSuccess?: () => void,
  ) => {
    const response = await execute(() =>
      PositionService.putUpdatePosition(data),
    );
    if (response?.isSuccess) {
      onSuccess?.();
    }
    return response;
  };

  return { loading, updatePosition };
};
