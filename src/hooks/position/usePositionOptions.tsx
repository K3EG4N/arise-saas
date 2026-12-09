import { useEffect, useState } from "react";
import { PositionService } from "@/services/PositionService";
import { useApiRequest } from "../useApiRequest";
import { useAbortController } from "../useAbortControler";
import type { ISelect } from "@/interfaces/ISelectOptions";

interface IPositionOptionsFilter {
  areaId?: string;
}

export const usePositionOptions = (filter?: IPositionOptionsFilter) => {
  const { execute, loading } = useApiRequest();
  const { getSignal, abort } = useAbortController();
  const [positionOptions, setOptions] = useState<ISelect[]>([]);
  const isFiltered = filter !== undefined;
  const areaId = filter?.areaId;

  useEffect(() => {
    if (isFiltered && !areaId) {
      abort();
      setOptions([]);
      return;
    }
    getOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFiltered, areaId]);

  const getOptions = async () => {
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
