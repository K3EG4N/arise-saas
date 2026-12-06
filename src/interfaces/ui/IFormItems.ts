import type { FieldValues, Path } from "react-hook-form";
import type { Dayjs } from "dayjs";

export interface IFormFieldBase<T extends FieldValues> {
  name: Path<T>;
  label: string;
  required?: boolean;
  loading?: boolean;
}

export interface IFormInput<T extends FieldValues> extends IFormFieldBase<T> {
  maxLength?: number;
  onBlur?: () => void;
  success?: boolean;
}

export interface IFormSelect<T extends FieldValues> extends IFormFieldBase<T> {
  options: { value: string; label: string }[];
}

export interface IFormDate<T extends FieldValues> extends IFormFieldBase<T> {
  minDate?: Dayjs;
  maxDate?: Dayjs;
  format?: string;
}

export interface IFormTextarea<
  T extends FieldValues,
> extends IFormFieldBase<T> {
  maxLength?: number;
}
