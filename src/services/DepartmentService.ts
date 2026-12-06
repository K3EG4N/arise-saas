import { httpClient } from "./api/axiosInstance";
import type { ISelectOptions } from "@/interfaces/ISelectOptions";
import type { IResult } from "@/interfaces/IRequest";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import type {
  ICreateDepartment,
  IDepartment,
  IUpdateDepartment,
} from "@/interfaces/departments/IDepartment";

const getAllDepartments = async (filter: IPagination, signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<IPagedResult<IDepartment>>>(
    "/department",
    {
      params: filter,
      signal,
    },
  );
  return response.data;
};

const postCreateDepartment = async (data: ICreateDepartment) => {
  const response = await httpClient.post<IResult<IDepartment>>(
    "/department",
    data,
  );
  return response.data;
};

const putUpdateDepartment = async (data: IUpdateDepartment) => {
  const response = await httpClient.put<IResult<IDepartment>>(
    "/department",
    data,
  );
  return response.data;
};

const deleteDepartment = async (departmentId: string) => {
  const response = await httpClient.delete<IResult<IDepartment>>(
    `/department/${departmentId}`,
  );
  return response.data;
};

const GetDepartmentOptions = async () => {
  const response = await httpClient.get<IResult<ISelectOptions[]>>(
    "/department/options",
  );

  return response.data;
};

export const DepartmentService = {
  getAllDepartments,
  GetDepartmentOptions,
  postCreateDepartment,
  putUpdateDepartment,
  deleteDepartment,
};
