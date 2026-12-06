import { useEffect, useState } from "react";
import { PositionService } from "@/services/PositionService";
import { useApiRequest } from "../useApiRequest";
import type { ISelect } from "@/interfaces/ISelectOptions";

export const usePositionOptions = () => {
  const { execute, loading } = useApiRequest();
  const [positionOptions, setOptions] = useState<ISelect[]>([]);

  useEffect(() => {
    getOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getOptions = async () => {
    const response = await execute(() => PositionService.getPositionOptions());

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
