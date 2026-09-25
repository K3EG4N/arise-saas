import { useEffect, useState } from "react";
import { useApiRequest } from "../useApiRequest";
import { RoleService } from "@/services/RoleService";
import type { ISelect } from "@/interfaces/ISelectOptions";

export const useRoleOptions = () => {
  const { execute, loading } = useApiRequest();
  const [roleOptions, setRoleOptions] = useState<ISelect[]>([]);

  useEffect(() => {
    getOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getOptions = async () => {
    const response = await execute(() => RoleService.getRoleOptions());
    if (response?.isSuccess) {
      setRoleOptions(
        response.value?.map((option) => ({
          label: option.name,
          value: option.key,
        })) ?? [],
      );
    }
  };

  return { loading, roleOptions, getOptions };
};
