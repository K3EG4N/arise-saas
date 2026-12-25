import { TemplateService } from "@/services/TemplateService";
import { useAbortController } from "../useAbortControler";
import { downloadFile } from "@/utils/downloadFile";
import { useApiRequest } from "../useApiRequest";

export const useDownloadTemplate = () => {
  const { getSignal } = useAbortController();
  const { execute, loading } = useApiRequest();

  const downloadTemplate = async (code: string) => {
    const file = await execute(() =>
      TemplateService.getTemplate(code, getSignal()),
    );

    if (file) downloadFile(file.blob, file.fileName);
  };

  return { downloadTemplate, loading };
};
