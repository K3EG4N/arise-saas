import type { FieldValues, Path } from "react-hook-form";
import type { ReactNode } from "react";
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
  type?: "text" | "password" | "email";
  placeholder?: string;
  autoComplete?: string;
  rightLabel?: ReactNode;
  size?: "default" | "large";
}

export interface IFormSelect<T extends FieldValues> extends IFormFieldBase<T> {
  options:
    | { value: string; label: string }[]
    | {
        label: string | React.ReactNode;
        title: string;
        options: { value: string; label: string }[];
      }[];
  mode?: "multiple";
  disabled?: boolean;
  onChange?: (value: string | string[]) => void;
  tooltip?: string;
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
