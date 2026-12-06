import FormItem from "antd/es/form/FormItem";
import { Controller, useFormContext, type FieldValues } from "react-hook-form";
import { FieldFooterError } from "../FieldFooterError";
import { Field } from "../Field";
import { Select } from "antd";
import type { IFormSelect } from "@/interfaces/ui/IFormItems";

export const FormSelect = <T extends FieldValues>({
  name,
  label,
  options,
  required,
  loading,
}: IFormSelect<T>) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  const error = errors[name]?.message as string | undefined;

  return (
    <FormItem
      style={{ flex: 1, minWidth: 0 }}
      help={error ? <FieldFooterError message={error} /> : undefined}
      validateStatus={error ? "error" : undefined}
    >
      <Field label={label} required={required}>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value === "" ? undefined : field.value}
              onChange={(value) => field.onChange(value ?? "")}
              allowClear
              options={options}
              placeholder=""
              style={{ height: 34, width: "100%" }}
              disabled={loading}
            />
          )}
        />
      </Field>
    </FormItem>
  );
};
