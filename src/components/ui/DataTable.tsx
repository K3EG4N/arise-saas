import { memo, useMemo } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Spin } from "antd";

export interface DataTableColumn<T> {
  title: ReactNode;
  dataIndex?: keyof T | string;
  key?: string;
  className?: string;
  width?: number;
  align?: "left" | "center" | "right";
  render?: (record: T, index: number) => ReactNode;
}

type RowKey<T> = keyof T | ((record: T, index: number) => string | number);

interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  loading?: boolean;
  rowKey?: RowKey<T>;
  emptyText?: string;
}

const ALIGN_CLASS = {
  left: "justify-start text-left",
  center: "justify-center text-center",
  right: "justify-end text-right",
} as const;

const SCROLL_GUTTER: CSSProperties = { scrollbarGutter: "stable" };

const ROW_STYLE: CSSProperties = {
  contentVisibility: "auto",
  containIntrinsicSize: "auto 49px",
};

interface ColumnMeta<T> {
  key: string;
  col: DataTableColumn<T>;
  headerClassName: string;
  cellClassName: string;
  style?: CSSProperties;
}

function buildColumnMeta<T>(columns: DataTableColumn<T>[]): ColumnMeta<T>[] {
  return columns.map((col, index) => {
    const layout = col.className ?? (col.width ? "" : "flex-1");
    const align = ALIGN_CLASS[col.align ?? "left"];
    const style: CSSProperties | undefined =
      !col.className && col.width
        ? { width: col.width, flex: "0 0 auto" }
        : undefined;

    return {
      key: col.key ?? String(col.dataIndex ?? index),
      col,
      headerClassName: `shrink-0 truncate px-4 py-3.5 text-sm font-semibold text-stone-700 ${layout} ${align}`,
      cellClassName: `flex shrink-0 items-center overflow-hidden px-4 py-3.5 text-sm text-stone-700 ${layout} ${align}`,
      style,
    };
  });
}

function resolveRowKey<T>(
  record: T,
  index: number,
  rowKey?: RowKey<T>,
): string | number {
  if (typeof rowKey === "function") {
    return rowKey(record, index) ?? `__row_${index}`;
  }

  const field = String(rowKey ?? "id");
  const value = (record as Record<string, unknown>)[field];

  return typeof value === "string" || typeof value === "number"
    ? value
    : `__row_${index}`;
}

interface RowProps<T> {
  record: T;
  rowIndex: number;
  columns: ColumnMeta<T>[];
}

const DataTableRowInner = <T,>({ record, rowIndex, columns }: RowProps<T>) => (
  <div
    className="flex border-b border-stone-100 transition-colors last:border-b-0 hover:bg-stone-100"
    style={ROW_STYLE}
  >
    {columns.map(({ key, col, cellClassName, style }) => {
      const value = col.dataIndex
        ? (record as Record<string, unknown>)[col.dataIndex as string]
        : undefined;

      return (
        <div key={key} className={cellClassName} style={style}>
          {col.render ? col.render(record, rowIndex) : (value as ReactNode)}
        </div>
      );
    })}
  </div>
);

const DataTableRow = memo(DataTableRowInner) as typeof DataTableRowInner;

export const DataTable = <T,>({
  data,
  columns,
  loading,
  rowKey,
  emptyText = "Sin registros",
}: DataTableProps<T>) => {
  const columnMeta = useMemo(() => buildColumnMeta(columns), [columns]);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <div
        className="flex shrink-0 overflow-y-hidden border-b border-stone-200 bg-stone-50"
        style={SCROLL_GUTTER}
      >
        {columnMeta.map(({ key, col, headerClassName, style }) => (
          <div key={key} className={headerClassName} style={style}>
            {col.title}
          </div>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto" style={SCROLL_GUTTER}>
        {data.length === 0 && !loading ? (
          <div className="flex h-full items-center justify-center text-sm text-stone-400">
            {emptyText}
          </div>
        ) : (
          data.map((record, rowIndex) => (
            <DataTableRow
              key={resolveRowKey(record, rowIndex, rowKey)}
              record={record}
              rowIndex={rowIndex}
              columns={columnMeta}
            />
          ))
        )}
      </div>

      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60">
          <Spin />
        </div>
      )}
    </div>
  );
};
