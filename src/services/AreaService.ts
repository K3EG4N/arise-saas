import { httpClient } from "./api/axiosInstance";
import type { IResult } from "@/interfaces/IRequest";
import type { ISelectOptions } from "@/interfaces/ISelectOptions";
import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import type { IArea, ICreateArea, IUpdateArea } from "@/interfaces/areas/IArea";

const getAllAreas = async (filter: IPagination, signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<IPagedResult<IArea>>>("/area", {
    params: filter,
    signal,
  });
  return response.data;
};

const postCreateArea = async (data: ICreateArea) => {
  const response = await httpClient.post<IResult<IArea>>("/area", data);
  return response.data;
};

const putUpdateArea = async (data: IUpdateArea) => {
  const response = await httpClient.put<IResult<IArea>>("/area", data);
  return response.data;
};

const deleteArea = async (areaId: string) => {
  const response = await httpClient.delete<IResult<IArea>>(`/area/${areaId}`);
  return response.data;
};

const getAreaOptions = async (departmentId?: string, signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<ISelectOptions[]>>(
    "/area/options",
    { params: { departmentId }, signal },
  );
  return response.data;
};

export const AreaService = {
  getAllAreas,
  getAreaOptions,
  postCreateArea,
  putUpdateArea,
  deleteArea,
};
