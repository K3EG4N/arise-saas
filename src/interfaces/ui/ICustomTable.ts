import type { SizeType } from "antd/es/config-provider/SizeContext";
import type { IPagination } from "../IPagination";
import type { DataTableColumn } from "@/components/ui/DataTable";
import type { ITableFilters } from "./IFilters";

export interface ICustomTable<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  loading?: boolean;
  size?: SizeType;
  buttons?: ITableButtons[];
  enableSearch?: boolean;
  //   filters?: FilterConfig[];
  filters?: ITableFilters;
  customizable?: boolean;
  //   onFilter?: (values: FilterValues) => void;
  pagination?: IPagination;
  placeholder?: string;
  emptyText?: string;
  onPaginationChange?: React.Dispatch<React.SetStateAction<IPagination>>;
  meta?: { page?: number; pageSize?: number; count?: number; total?: number };
  rowKey: (record: T, index: number) => string | number;
}

export interface ITableButtonItem {
  key?: string;
  label: string;
  extra?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
}

interface ITableButtonBase {
  type?: "link" | "text" | "default" | "primary" | "dashed";
  icon?: React.ReactNode;
  label?: string;
  disabled?: boolean;
}

export interface ITableActionButton extends ITableButtonBase {
  onClick: () => void;
}

export interface ITableDropdownButton extends ITableButtonBase {
  items: ITableButtonItem[];
}

export type ITableButtons = ITableActionButton | ITableDropdownButton;
