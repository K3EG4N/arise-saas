import {
  CloudUploadOutlined,
  DeleteOutlined,
  FileExcelOutlined,
  FilePdfOutlined,
  FileZipOutlined,
  PictureOutlined,
} from "@ant-design/icons";
import { message } from "antd";
import {
  useRef,
  useState,
  type ChangeEvent,
  type ComponentType,
  type DragEvent,
} from "react";

export type FileKind = "image" | "pdf" | "excel" | "zip" | "any";

interface DropZoneConfig {
  icon: ComponentType<{ className?: string }>;
  label: string;
  hint: string;
  accept: string[];
}

const CONFIG: Record<FileKind, DropZoneConfig> = {
  image: {
    icon: PictureOutlined,
    label: "Arrastra tu imagen aquí",
    hint: "PNG, JPG o WEBP",
    accept: [".png", ".jpg", ".jpeg", ".webp"],
  },
  pdf: {
    icon: FilePdfOutlined,
    label: "Arrastra tu archivo aquí",
    hint: "PDF",
    accept: [".pdf"],
  },
  excel: {
    icon: FileExcelOutlined,
    label: "Arrastra tu archivo aquí",
    hint: "XLSX o CSV",
    accept: [".xlsx", ".csv"],
  },
  zip: {
    icon: FileZipOutlined,
    label: "Arrastra tu archivo aquí",
    hint: "ZIP o RAR",
    accept: [".zip", ".rar"],
  },
  any: {
    icon: CloudUploadOutlined,
    label: "Arrastra tus archivos aquí",
    hint: "PDF, XLSX o imágenes",
    accept: [],
  },
};

interface DropZoneProps {
  type?: FileKind;
  preview?: string;
  onSelect?: (file: File) => void;
  onRemove?: () => void;
}

const isAccepted = (file: File, accept: string[]) =>
  accept.length === 0 ||
  accept.some((extension) => file.name.toLowerCase().endsWith(extension));

export const DropZone = ({
  type = "any",
  preview,
  onSelect,
  onRemove,
}: DropZoneProps) => {
  const { icon: Icon, label, hint, accept } = CONFIG[type];
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file?: File) => {
    if (!file) return;
    if (!isAccepted(file, accept)) {
      message.error(`Formato no permitido. Usa ${hint}.`);
      return;
    }
    onSelect?.(file);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(true);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    handleFile(event.dataTransfer.files[0]);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          inputRef.current?.click();
        }
      }}
      onDragOver={handleDragOver}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`group relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded border-2 border-dashed transition-colors ${
        dragging
          ? "border-jade-500 bg-jade-50"
          : "border-jade-300 bg-jade-50/40 hover:border-jade-400 hover:bg-jade-50"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept.join(",")}
        onChange={handleChange}
      />

      {preview ? (
        <>
          <img
            src={preview}
            alt="Vista previa"
            className="h-full w-full object-contain"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
            Cambiar imagen
          </div>
          {onRemove && (
            <button
              type="button"
              aria-label="Quitar imagen"
              onClick={(event) => {
                event.stopPropagation();
                onRemove();
              }}
              className="absolute top-2 right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/90 text-neutral-600 shadow transition-colors hover:text-red-500"
            >
              <DeleteOutlined />
            </button>
          )}
        </>
      ) : (
        <>
          <div className="bg-jade-100 flex h-12 w-12 items-center justify-center rounded-full transition-transform group-hover:scale-105">
            <Icon className="text-jade-600 text-xl" />
          </div>

          <div className="flex flex-col items-center gap-0.5">
            <span className="text-jade-700 text-sm font-medium">{label}</span>
            <span className="text-jade-400 text-xs">{hint}</span>
          </div>
        </>
      )}
    </div>
  );
};
