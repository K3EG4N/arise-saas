import { useEffect, useState } from "react";
import { useApiRequest } from "../useApiRequest";
import { AreaService } from "@/services/AreaService";
import type { IArea } from "@/interfaces/areas/IArea";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import { useAbortController } from "../useAbortControler";

export const useAreas = (pagination: IPagination) => {
  const { getSignal } = useAbortController();
  const { loading, execute } = useApiRequest();
  const [areas, setAreas] = useState<IPagedResult<IArea>>();

  useEffect(() => {
    if (pagination) {
      getAlls();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination]);

  const getAlls = async () => {
    const response = await execute(() =>
      AreaService.getAllAreas(pagination, getSignal()),
    );

    if (response?.isSuccess) {
      setAreas(response.value);
    }
  };

  return { loading, getAlls, areas };
};
