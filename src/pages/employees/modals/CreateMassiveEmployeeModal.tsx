import { UploadFileModal } from "@/components/ui/UploadFileModal";
import { useImportFile } from "@/hooks/imports/useImportFile";
import { useDownloadTemplate } from "@/hooks/template/useDownloadTemplate";
import type { IDisclosure } from "@/interfaces/IDisclosure";

export const CreateMassiveEmployeeModal = ({ onClose, open }: IDisclosure) => {
  const { downloadTemplate, loading } = useDownloadTemplate();
  const { uploadFile, loading: importLoading } = useImportFile();

  return (
    <UploadFileModal
      open={open}
      onClose={onClose}
      title="Carga masiva de empleados"
      type="excel"
      maxSizeMB={5}
      maxFiles={1}
      subtitle="Sube un archivo Excel (.xlsx) con la información de los empleados."
      primaryAction={{
        onClick: ([file]) => uploadFile(file, "Employees", onClose),
        label: "Subir archivo",
        loading: importLoading,
      }}
      secondaryAction={{
        label: "Descargar Plantilla",
        onClick: () => downloadTemplate("employees"),
        loading,
      }}
      popover={{
        title: "Tener en cuenta:",
        content: (
          <ul className="max-w-76 list-disc space-y-1.5 pl-4 text-[13px] text-pretty text-stone-600">
            <li>Solo se acepta la plantilla oficial.</li>
            <li>Puedes seguir usando la app mientras tanto.</li>
            <li>Te avisaremos cuando esté listo.</li>
          </ul>
        ),
      }}
    />
  );
};
