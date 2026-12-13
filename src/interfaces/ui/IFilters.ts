import type { ISelect } from "../ISelectOptions";

interface IMultiFilterDefinition {
  key: string;
  label: string;
  type?: "multi";
  options: ISelect[];
}

interface ISingleFilterDefinition {
  key: string;
  label: string;
  type: "single";
  options: ISelect[];
}

interface IDateRangeFilterDefinition {
  key: string;
  label: string;
  type: "dateRange";
}

export type IFilterDefinition =
  | IMultiFilterDefinition
  | ISingleFilterDefinition
  | IDateRangeFilterDefinition;

export interface IDateRange {
  from?: string;
  to?: string;
}

export type FilterValue = string[] | IDateRange;

export type FilterValues = Record<string, FilterValue | undefined>;

export interface ITableFilters {
  definitions: IFilterDefinition[];
  values: FilterValues;
  onChange: (key: string, value: FilterValue | undefined) => void;
}

export const hasFilterValue = (value?: FilterValue) =>
  Array.isArray(value) ? value.length > 0 : !!(value?.from || value?.to);

export const countActiveFilters = (values: FilterValues) =>
  Object.values(values).filter(hasFilterValue).length;
