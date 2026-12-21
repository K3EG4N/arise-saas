import { DeleteOutlined } from "@ant-design/icons";
import { message } from "antd";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";

export type FileKind = "image" | "pdf" | "excel" | "zip" | "any";

interface DropZoneConfig {
  badges: string[];
  label: string;
  hint: string;
  accept: string[];
}

const CONFIG: Record<FileKind, DropZoneConfig> = {
  image: {
    badges: ["JPG", "PNG", "WEBP"],
    label: "Arrastra tu imagen aquí",
    hint: "PNG, JPG o WEBP",
    accept: [".png", ".jpg", ".jpeg", ".webp"],
  },
  pdf: {
    badges: ["PDF"],
    label: "Arrastra tu archivo aquí",
    hint: "PDF",
    accept: [".pdf"],
  },
  excel: {
    badges: ["CSV", "XLSX", "XLS"],
    label: "Arrastra tu archivo aquí",
    hint: "XLSX, CSV o XLS",
    accept: [".xlsx", ".csv", ".xls"],
  },
  zip: {
    badges: ["RAR", "ZIP"],
    label: "Arrastra tu archivo aquí",
    hint: "ZIP o RAR",
    accept: [".zip", ".rar"],
  },
  any: {
    badges: ["PDF", "XLSX", "PNG"],
    label: "Arrastra tus archivos aquí",
    hint: "PDF, XLSX o imágenes",
    accept: [],
  },
};

interface DropZoneProps {
  type?: FileKind;
  preview?: string;
  maxSizeMB?: number;
  onSelect?: (file: File) => void;
  onRemove?: () => void;
}

const FAN_LAYOUTS: Record<number, { className: string; primary: boolean }[]> = {
  1: [
    {
      className: "left-[36px] top-[2px] z-10 h-[54px] w-[44px]",
      primary: true,
    },
  ],
  2: [
    {
      className: "left-[20px] top-[10px] h-[48px] w-[38px] -rotate-12",
      primary: false,
    },
    {
      className: "left-[52px] top-[4px] z-10 h-[52px] w-[42px] rotate-6",
      primary: true,
    },
  ],
  3: [
    {
      className: "left-[6px] top-[12px] h-[48px] w-[38px] -rotate-[14deg]",
      primary: false,
    },
    {
      className: "left-[36px] top-[2px] z-10 h-[54px] w-[44px]",
      primary: true,
    },
    {
      className: "left-[72px] top-[12px] h-[48px] w-[38px] rotate-[14deg]",
      primary: false,
    },
  ],
};

const FileCard = ({
  label,
  primary,
  className,
}: {
  label: string;
  primary: boolean;
  className: string;
}) => {
  const border = primary ? "border-jade-300" : "border-jade-200";
  return (
    <span
      className={`absolute flex flex-col items-center justify-end gap-1 rounded-md border bg-white pb-[7px] shadow-[0_2px_8px_rgba(0,124,82,0.10)] ${border} ${className}`}
    >
      <span
        className={`bg-jade-50 absolute -top-px -right-px size-[11px] rounded-bl border-b border-l ${border}`}
      />
      <span className="h-0.5 w-[55%] rounded-full bg-stone-200" />
      <span className="h-0.5 w-[55%] rounded-full bg-stone-200" />
      <span
        className={`mt-0.5 rounded-[3px] px-1 py-[3px] text-[9px] leading-none font-bold tracking-wide ${
          primary ? "bg-jade-600 text-white" : "bg-jade-100 text-jade-700"
        }`}
      >
        {label}
      </span>
    </span>
  );
};

const FileFan = ({ badges }: { badges: string[] }) => {
  const items = badges.slice(0, 3);
  const layout = FAN_LAYOUTS[items.length] ?? [];
  return (
    <span
      aria-hidden="true"
      className="relative block h-[62px] w-[116px] transition-transform group-hover:-translate-y-0.5"
    >
      {items.map((badge, index) => (
        <FileCard key={badge} label={badge} {...layout[index]} />
      ))}
    </span>
  );
};

const isAccepted = (file: File, accept: string[]) =>
  accept.length === 0 ||
  accept.some((extension) => file.name.toLowerCase().endsWith(extension));

export const DropZone = ({
  type = "any",
  preview,
  maxSizeMB,
  onSelect,
  onRemove,
}: DropZoneProps) => {
  const { badges, label, hint, accept } = CONFIG[type];
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file?: File) => {
    if (!file) return;
    if (!isAccepted(file, accept)) {
      message.error(`Formato no permitido. Usa ${hint}.`);
      return;
    }
    if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
      message.error(`El archivo supera el máximo de ${maxSizeMB} MB.`);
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
          <FileFan badges={badges} />

          <div className="flex flex-col items-center gap-0.5">
            <span className="text-jade-700 text-sm font-semibold">{label}</span>
            <span className="text-xs text-stone-600">
              o{" "}
              <span className="text-jade-700 font-semibold underline underline-offset-2">
                haz clic para seleccionar
              </span>
            </span>
          </div>

          <span className="text-jade-700 border-jade-200 rounded-full border bg-white px-2.5 py-0.5 text-[11px] font-semibold">
            {maxSizeMB ? `Máximo ${maxSizeMB} MB por archivo` : hint}
          </span>
        </>
      )}
    </div>
  );
};
