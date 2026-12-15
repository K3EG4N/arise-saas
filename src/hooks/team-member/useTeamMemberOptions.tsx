import { useEffect, useState } from "react";
import { useAbortController } from "../useAbortControler";
import { useApiRequest } from "../useApiRequest";
import { TeamMemberService } from "@/services/TeamMemberService";
import type { ISelect } from "@/interfaces/ISelectOptions";

export const useTeamMemberOptions = () => {
  const { execute, loading } = useApiRequest();
  const { getSignal } = useAbortController();
  const [memberOptions, setMemberOptions] = useState<ISelect[]>([]);

  useEffect(() => {
    getOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getOptions = async () => {
    const response = await execute(
      () => TeamMemberService.getOptions(getSignal()),
      { silentSuccess: true },
    );
    if (response?.isSuccess) {
      setMemberOptions(
        response.value?.map((option) => ({
          label: option.name,
          value: option.key,
        })) ?? [],
      );
    }
  };

  return { loading, memberOptions };
};
