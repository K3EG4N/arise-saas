import { ImportService, type ImportType } from "@/services/ImportService";
import { useApiRequest } from "../useApiRequest";

export const useImportFile = () => {
  const { execute, loading } = useApiRequest();

  const uploadFile = async (
    file: File,
    type: ImportType,
    onSuccess?: () => void,
  ) => {
    const result = await execute(() => ImportService.uploadFile(file, type));
    if (result?.isSuccess) onSuccess?.();
  };

  return { uploadFile, loading };
};
