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
  mode,
  disabled,
  onChange,
  tooltip,
}: IFormSelect<T>) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  const error = errors[name]?.message as string | undefined;

  const flatOptions = options.flatMap((option) =>
    "options" in option ? option.options : [option],
  );

  return (
    <FormItem
      style={{ flex: 1, minWidth: 0 }}
      help={error ? <FieldFooterError message={error} /> : undefined}
      validateStatus={error ? "error" : undefined}
    >
      <Field label={label} required={required} tooltip={tooltip}>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              mode={mode}
              value={field.value === "" ? undefined : field.value}
              onChange={(value) => {
                const next = value ?? (mode === "multiple" ? [] : "");
                field.onChange(next);
                onChange?.(next);
              }}
              allowClear
              showSearch={{ optionFilterProp: "label" }}
              options={options}
              labelRender={({ value, label }) =>
                flatOptions.some((option) => option.value === value)
                  ? label
                  : null
              }
              placeholder=""
              style={{ minHeight: 34, width: "100%" }}
              loading={loading}
              disabled={loading || disabled}
            />
          )}
        />
      </Field>
    </FormItem>
  );
};
