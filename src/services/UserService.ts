import { httpClient } from "./api/axiosInstance";
import type { IPagedResult } from "@/interfaces/IPagination";
import type { IResult } from "@/interfaces/IRequest";
import type { IUser, IUserFilter } from "@/interfaces/users/IUser";

const getAllUsers = async (filter: IUserFilter, signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<IPagedResult<IUser>>>("/user", {
    params: filter,
    signal,
  });

  return response.data;
};

// const CreateUser = (data?: Partial<ICreateUserRequest>) => {
//   return httpClient.post("/user", data);
// };

export const UserService = {
  getAllUsers,
  //   CreateUser,
};
