import { useEffect, useState } from "react";
import { DepartmentService } from "@/services/DepartmentService";
import { useApiRequest } from "../useApiRequest";
import type { ISelect } from "@/interfaces/ISelectOptions";

export const useDepartmentOptions = () => {
  const { execute, loading } = useApiRequest();
  const [departmentOptions, setOptions] = useState<ISelect[]>([]);

  useEffect(() => {
    getOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getOptions = async () => {
    const response = await execute(() =>
      DepartmentService.GetDepartmentOptions(),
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

  return { loading, departmentOptions };
};
