import { useEffect, useState } from "react";
import { useAbortController } from "../useAbortControler";
import { useApiRequest } from "../useApiRequest";
import { TeamLeaderService } from "@/services/TeamLeaderService";
import type { ISelect } from "@/interfaces/ISelectOptions";

export const useLeaderOptions = () => {
  const { execute, loading } = useApiRequest();
  const { getSignal } = useAbortController();
  const [leaderOptions, setLeaderOptions] = useState<ISelect[]>([]);

  useEffect(() => {
    getOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getOptions = async () => {
    const response = await execute(
      () => TeamLeaderService.getLeaderOptions(getSignal()),
      { silentSuccess: true },
    );
    if (response?.isSuccess) {
      setLeaderOptions(
        response.value?.map((option) => ({
          label: option.name,
          value: option.key,
        })) ?? [],
      );
    }
  };

  return { loading, leaderOptions };
};
