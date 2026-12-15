import { useEffect, useState } from "react";
import { useApiRequest } from "../useApiRequest";
import { useAbortController } from "../useAbortControler";
import { TeamMemberService } from "@/services/TeamMemberService";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import type { ITeamMember } from "@/interfaces/teams/ITeamMember";

export const useTeamMembers = (teamId: string, pagination: IPagination) => {
  const { getSignal } = useAbortController();
  const { loading, execute } = useApiRequest();
  const [members, setMembers] = useState<IPagedResult<ITeamMember>>();

  useEffect(() => {
    if (teamId && pagination) {
      getAlls();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teamId, pagination]);

  const getAlls = async () => {
    const response = await execute(() =>
      TeamMemberService.getMembers(teamId, pagination, getSignal()),
    );

    if (response?.isSuccess) {
      setMembers(response.value);
    }
  };

  return { loading, getAlls, members };
};
