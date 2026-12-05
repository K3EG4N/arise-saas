import { PositionService } from "@/services/PositionService";
import { useApiRequest } from "../useApiRequest";

export const useDeletePosition = () => {
  const { execute, loading } = useApiRequest();

  const deletePosition = async (positionId: string, onSuccess: () => void) => {
    const response = await execute(() =>
      PositionService.deletePosition(positionId),
    );
    if (response?.isSuccess) {
      onSuccess();
    }
  };

  return { loading, deletePosition };
};
