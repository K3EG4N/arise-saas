import type { IPagedResult, IPagination } from "@/interfaces/IPagination";
import type { IResult } from "@/interfaces/IRequest";
import { httpClient } from "./api/axiosInstance";
import type { ISelectOptions } from "@/interfaces/ISelectOptions";
import type {
  ICreatePosition,
  IPosition,
  IUpdatePosition,
} from "@/interfaces/positions/IPosition";

const getAllPositions = async (filter: IPagination, signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<IPagedResult<IPosition>>>(
    "/position",
    {
      params: filter,
      signal,
    },
  );
  return response.data;
};

const postCreatePosition = async (data: ICreatePosition) => {
  const response = await httpClient.post<IResult<IPosition>>("/position", data);
  return response.data;
};

const putUpdatePosition = async (data: IUpdatePosition) => {
  const response = await httpClient.put<IResult<IPosition>>("/position", data);
  return response.data;
};

const deletePosition = async (positionId: string) => {
  const response = await httpClient.delete<IResult<IPosition>>(
    `/position/${positionId}`,
  );
  return response.data;
};

const getPositionOptions = async (areaId?: string, signal?: AbortSignal) => {
  const response = await httpClient.get<IResult<ISelectOptions[]>>(
    "/position/options",
    { params: { areaId }, signal },
  );
  return response.data;
};

export const PositionService = {
  getPositionOptions,
  getAllPositions,
  postCreatePosition,
  putUpdatePosition,
  deletePosition,
};
