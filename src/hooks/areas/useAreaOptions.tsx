import { useEffect, useState } from "react";
import { AreaService } from "@/services/AreaService";
import { useApiRequest } from "../useApiRequest";
import { useAbortController } from "../useAbortControler";
import type { ISelect } from "@/interfaces/ISelectOptions";

interface IAreaOptionsFilter {
  departmentId?: string;
}

/**
 * Sin filtro lista todas las áreas. Con filtro solo lista las del
 * departamento indicado y, mientras no haya departamento, no consulta al backend.
 */
export const useAreaOptions = (filter?: IAreaOptionsFilter) => {
  const { execute, loading } = useApiRequest();
  const { getSignal, abort } = useAbortController();
  const [areaOptions, setOptions] = useState<ISelect[]>([]);
  const isFiltered = filter !== undefined;
  const departmentId = filter?.departmentId;

  useEffect(() => {
    if (isFiltered && !departmentId) {
      abort();
      setOptions([]);
      return;
    }
    getOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFiltered, departmentId]);

  const getOptions = async () => {
    const response = await execute(
      () => AreaService.getAreaOptions(departmentId, getSignal()),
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

  return { loading, areaOptions };
};
