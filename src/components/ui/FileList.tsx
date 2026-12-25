import { DeleteOutlined } from "@ant-design/icons";
import type { IFileList } from "@/interfaces/ui/IFileList";

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const getExtension = (name: string) => {
  const index = name.lastIndexOf(".");
  return index > 0 ? name.slice(index + 1).toUpperCase() : "—";
};

export const FileList = ({
  files,
  onRemove,
  onClear,
  disabled = false,
}: IFileList) => {
  if (files.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold tracking-wide text-stone-600 uppercase">
          {files.length === 1
            ? "1 archivo listo"
            : `${files.length} archivos listos`}
        </p>
        {onClear && files.length > 1 && (
          <button
            type="button"
            onClick={onClear}
            disabled={disabled}
            className="text-jade-700 hover:text-jade-800 cursor-pointer text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          >
            Quitar todos
          </button>
        )}
      </div>

      <ul className="flex max-h-56 flex-col gap-2 overflow-y-auto">
        {files.map((file, index) => (
          <li
            key={`${file.name}-${file.size}-${file.lastModified}`}
            className="flex items-center gap-3 rounded-lg border border-stone-200 bg-white py-2 pr-2 pl-2.5"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-stone-100 text-[10px] font-bold tracking-wide text-stone-600">
              {getExtension(file.name)}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <p className="truncate text-sm font-semibold text-stone-800">
                {file.name}
              </p>
              <p className="text-xs text-stone-600">{formatSize(file.size)}</p>
            </div>
            <button
              type="button"
              aria-label={`Quitar ${file.name}`}
              onClick={() => onRemove(index)}
              disabled={disabled}
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-stone-500 transition-colors hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <DeleteOutlined />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
