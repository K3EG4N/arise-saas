import { httpClient } from "./api/axiosInstance";
import type { IResult } from "@/interfaces/IRequest";
import { toFormData } from "@/utils/formData";

export type ImportType = "Employees";

const uploadFile = async (file: File, type: ImportType) => {
  const response = await httpClient.post<IResult>(
    "/import",
    toFormData({ file, type }),
  );
  return response.data;
};

export const ImportService = {
  uploadFile,
};
