import { useEffect, useState } from "react";
import { PositionService } from "@/services/PositionService";
import { useApiRequest } from "../useApiRequest";
import { useAbortController } from "../useAbortControler";
import type { ISelect } from "@/interfaces/ISelectOptions";

/** Lista los puestos del área indicada; sin área no consulta al backend. */
export const usePositionOptions = (areaId?: string) => {
  const { execute, loading } = useApiRequest();
  const { getSignal, abort } = useAbortController();
  const [positionOptions, setOptions] = useState<ISelect[]>([]);

  useEffect(() => {
    if (!areaId) {
      abort();
      setOptions([]);
      return;
    }
    getOptions(areaId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaId]);

  const getOptions = async (areaId: string) => {
    const response = await execute(
      () => PositionService.getPositionOptions(areaId, getSignal()),
      { silentSuccess: true },
    );

    if (response?.isSuccess) {
      setOptions(
        response.value?.map((option) => ({
          label: option.name,
          value: option.key,
        })) ?? [],
      );
    }
  };

  return { loading, positionOptions };
};
