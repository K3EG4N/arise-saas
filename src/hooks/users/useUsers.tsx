import { useEffect, useState } from "react";
import { UserService } from "@/services/UserService";
import { useAbortController } from "@/hooks/useAbortControler";
import { useApiRequest } from "@/hooks/useApiRequest";
import type { IUser } from "../../interfaces/users/IUser";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import type { FilterValues } from "@/interfaces/ui/IFilters";

export const useUsers = (
  pagination: IPagination,
  filters?: FilterValues,
) => {
  const { getSignal } = useAbortController();
  const { loading, execute } = useApiRequest();
  const [users, setUsers] = useState<IPagedResult<IUser>>();

  useEffect(() => {
    if (pagination) {
      getAlls();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination, filters]);

  const getAlls = async () => {
    const [hasEmployee] = (filters?.hasEmployee as string[] | undefined) ?? [];

    const response = await execute(() =>
      UserService.getAllUsers(
        {
          ...pagination,
          hasEmployee: hasEmployee ? hasEmployee === "true" : undefined,
        },
        getSignal(),
      ),
    );

    if (response?.isSuccess) {
      setUsers(response.value);
    }
  };

  return { loading, users, getAlls };
};
