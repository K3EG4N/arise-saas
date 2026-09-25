import { httpClient } from "./api/axiosInstance";
import type { IResult } from "@/interfaces/IRequest";
import type { ISelectOptions } from "@/interfaces/ISelectOptions";

const getRoleOptions = async () => {
  const response =
    await httpClient.get<IResult<ISelectOptions[]>>("/role/options");
  return response.data;
};

export const RoleService = { getRoleOptions };
