import FormItem from "antd/es/form/FormItem";
import { Controller, useFormContext, type FieldValues } from "react-hook-form";
import { Input } from "antd";
import { FieldFooterError } from "../FieldFooterError";
import { Field } from "../Field";
import type { IFormTextarea } from "@/interfaces/ui/IFormItems";

export function FormTextarea<T extends FieldValues>({
  name,
  label,
  required,
  loading,
  maxLength,
}: IFormTextarea<T>) {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  const error = errors[name]?.message as string | undefined;

  return (
    <FormItem
      style={{ flex: 1 }}
      help={error ? <FieldFooterError message={error} /> : undefined}
      validateStatus={error ? "error" : undefined}
    >
      <Field label={label} required={required}>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Input.TextArea
              {...field}
              showCount
              autoSize={{ maxRows: 10, minRows: 6 }}
              disabled={loading}
              maxLength={maxLength}
            />
          )}
        />
      </Field>
    </FormItem>
  );
}
