import { getFileName } from "@/utils/downloadFile";
import { httpClient } from "./api/axiosInstance";

const getTemplate = async (code: string, signal: AbortSignal) => {
  const response = await httpClient.get<Blob>("/template", {
    params: { code },
    signal,
    responseType: "blob",
  });
  return {
    blob: response.data,
    fileName: getFileName(response.headers["content-disposition"]) ?? `plantilla-${code}.xlsx`,
  };
};

export const TemplateService = {
  getTemplate,
};
