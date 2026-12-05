import { useEffect, useState } from "react";
import { AreaService } from "@/services/AreaService";
import { useApiRequest } from "../useApiRequest";
import type { ISelect } from "@/interfaces/ISelectOptions";

export const useAreaOptions = () => {
  const { execute, loading } = useApiRequest();
  const [areaOptions, setOptions] = useState<ISelect[]>([]);

  useEffect(() => {
    getOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getOptions = async () => {
    const response = await execute(() => AreaService.getAreaOptions());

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
