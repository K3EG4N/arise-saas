import { httpClient } from "./api/axiosInstance";
import type { IResult } from "@/interfaces/IRequest";
import type { ISelectOptions } from "@/interfaces/ISelectOptions";

const getLeaderOptions = async (signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<ISelectOptions[]>>(
    "/teamleader/leaders/options",
    { signal },
  );

  return response.data;
};

export const TeamLeaderService = {
  getLeaderOptions,
};
