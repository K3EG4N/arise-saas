import {
  CloudUploadOutlined,
  FileExcelOutlined,
  FilePdfOutlined,
  FileZipOutlined,
  PictureOutlined,
} from "@ant-design/icons";
import type { ComponentType } from "react";

export type FileKind = "image" | "pdf" | "excel" | "zip" | "any";

interface DropZoneConfig {
  icon: ComponentType<{ className?: string }>;
  label: string;
  hint: string;
}

const CONFIG: Record<FileKind, DropZoneConfig> = {
  image: {
    icon: PictureOutlined,
    label: "Arrastra tu imagen aquí",
    hint: "PNG, JPG o WEBP",
  },
  pdf: {
    icon: FilePdfOutlined,
    label: "Arrastra tu archivo aquí",
    hint: "PDF",
  },
  excel: {
    icon: FileExcelOutlined,
    label: "Arrastra tu archivo aquí",
    hint: "XLSX o CSV",
  },
  zip: {
    icon: FileZipOutlined,
    label: "Arrastra tu archivo aquí",
    hint: "ZIP o RAR",
  },
  any: {
    icon: CloudUploadOutlined,
    label: "Arrastra tus archivos aquí",
    hint: "PDF, XLSX o imágenes",
  },
};

interface DropZoneProps {
  type?: FileKind;
}

export const DropZone = ({ type = "any" }: DropZoneProps) => {
  const { icon: Icon, label, hint } = CONFIG[type];

  return (
    <div className="group flex h-full w-full flex-col items-center justify-center gap-3 rounded border-2 border-dashed border-jade-300 bg-jade-50/40 transition-colors hover:border-jade-400 hover:bg-jade-50">
      <div className="bg-jade-100 flex h-12 w-12 items-center justify-center rounded-full transition-transform group-hover:scale-105">
        <Icon className="text-jade-600 text-xl" />
      </div>

      <div className="flex flex-col items-center gap-0.5">
        <span className="text-jade-700 text-sm font-medium">{label}</span>
        <span className="text-jade-400 text-xs">{hint}</span>
      </div>
    </div>
  );
};
