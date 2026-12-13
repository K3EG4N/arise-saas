import { httpClient } from "./api/axiosInstance";
import type { IResult } from "@/interfaces/IRequest";
import type { IPagedResult } from "@/interfaces/IPagination";
import type { ISelectOptions } from "@/interfaces/ISelectOptions";
import type {
  ITeamMember,
  ITeamMemberFilter,
} from "@/interfaces/teams/ITeamMember";

const getMembers = async (
  teamId: string,
  filter: ITeamMemberFilter,
  signal?: AbortSignal,
) => {
  const response = await httpClient.get<IResult<IPagedResult<ITeamMember>>>(
    `/teammember/${teamId}`,
    { params: filter, signal },
  );
  return response.data;
};

const getOptions = async (signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<ISelectOptions[]>>(
    `/teammember/members/options`,
    { signal },
  );
  return response.data;
};

export const TeamMemberService = {
  getMembers,
  getOptions,
};
