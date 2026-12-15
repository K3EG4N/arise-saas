import { httpClient } from "./api/axiosInstance";
import type { IResult } from "@/interfaces/IRequest";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import type { ITeam } from "@/interfaces/teams/ITeam";

const getAllTeams = async (pagination: IPagination, signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<IPagedResult<ITeam>>>("/team", {
    params: pagination,
    signal,
  });
  return response.data;
};

export const TeamService = { getAllTeams };
