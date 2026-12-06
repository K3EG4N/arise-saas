import { Controller, useFormContext, type FieldValues } from "react-hook-form";
import { Input } from "antd";
import { FieldFooterError } from "../FieldFooterError";
import { Field } from "../Field";
import { CheckOutlined, Loading3QuartersOutlined } from "@ant-design/icons";
import FormItem from "antd/es/form/FormItem";
import type { IFormInput } from "@/interfaces/ui/IFormItems";

export function FormInput<T extends FieldValues>({
  name,
  label,
  required,
  loading,
  maxLength,
  onBlur,
  success,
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
              onBlur={() => {
                field.onBlur();
                onBlur?.();
              }}
              style={{ height: 34 }}
              disabled={loading}
              maxLength={maxLength}
              suffix={
                loading ? (
                  <Loading3QuartersOutlined className="animate-spin" />
                ) : success && !error ? (
                  <CheckOutlined className="text-jade-600!" />
                ) : null
              }
            />
          )}
        />
      </Field>
    </FormItem>
  );
}
