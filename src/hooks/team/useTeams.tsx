import { useEffect, useState } from "react";
import { useApiRequest } from "../useApiRequest";
import { useAbortController } from "../useAbortControler";
import { TeamService } from "@/services/TeamService";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import type { ITeam } from "@/interfaces/teams/ITeam";

export const useTeams = (pagination: IPagination) => {
  const { getSignal } = useAbortController();
  const { loading, execute } = useApiRequest();
  const [teams, setTeams] = useState<IPagedResult<ITeam>>();

  useEffect(() => {
    if (pagination) {
      getAlls();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination]);

  const getAlls = async () => {
    const response = await execute(() =>
      TeamService.getAllTeams(pagination, getSignal()),
    );

    if (response?.isSuccess) {
      setTeams(response.value);
    }
  };

  return { loading, getAlls, teams };
};
