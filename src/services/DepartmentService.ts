import { httpClient } from "./api/axiosInstance";
import type { ISelectOptions } from "@/interfaces/ISelectOptions";
import type { IResult } from "@/interfaces/IRequest";

const GetDepartmentOptions = async () => {
  const response = await httpClient.get<IResult<ISelectOptions[]>>(
    "/department/options",
  );

  return response.data;
};

export const DepartmentService = {
  GetDepartmentOptions,
};
