import { useEffect, useState } from "react";
import { useAbortController } from "../useAbortControler";
import { useApiRequest } from "../useApiRequest";
import { PositionService } from "@/services/PositionService";
import type { IPosition } from "@/interfaces/positions/IPosition";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";

export const usePositions = (pagination: IPagination) => {
  const { getSignal } = useAbortController();
  const { loading, execute } = useApiRequest();
  const [position, setPosition] = useState<IPagedResult<IPosition>>();

  useEffect(() => {
    if (pagination) {
      getAlls();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination]);

  const getAlls = async () => {
    const response = await execute(() =>
      PositionService.getAllPositions(pagination, getSignal()),
    );

    if (response?.isSuccess) {
      setPosition(response.value);
    }
  };

  return { loading, getAlls, position };
};
