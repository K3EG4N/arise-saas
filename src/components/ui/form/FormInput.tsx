import { Controller, useFormContext, type FieldValues } from "react-hook-form";
import { Input } from "antd";
import { FieldFooterError } from "../FieldFooterError";
import { Field } from "../Field";
import { Loading3QuartersOutlined } from "@ant-design/icons";
import FormItem from "antd/es/form/FormItem";
import type { IFormInput } from "@/interfaces/ui/IFormItems";

export function FormInput<T extends FieldValues>({
  name,
  label,
  required,
  loading,
  maxLength,
}: IFormInput<T>) {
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
            <Input
              {...field}
              style={{ height: 34 }}
              disabled={loading}
              maxLength={maxLength}
              suffix={
                loading ? (
                  <Loading3QuartersOutlined className="animate-spin" />
                ) : null
              }
            />
          )}
        />
      </Field>
    </FormItem>
  );
}
