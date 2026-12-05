import { PositionService } from "@/services/PositionService";
import { useApiRequest } from "../useApiRequest";
import type { ICreatePosition } from "@/interfaces/positions/IPosition";

export const useCreatePosition = () => {
  const { loading, execute } = useApiRequest();

  const createPosition = async (
    data: ICreatePosition,
    onSuccess?: () => void,
  ) => {
    const response = await execute(() =>
      PositionService.postCreatePosition(data),
    );

    if (response?.isSuccess) {
      onSuccess?.();
    }
  };

  return { createPosition, loading };
};
