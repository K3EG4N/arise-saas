import FormItem from "antd/es/form/FormItem";
import { Controller, useFormContext, type FieldValues } from "react-hook-form";
import { Input } from "antd";
import { FieldFooterError } from "../FieldFooterError";
import { Field } from "../Field";
import { CheckOutlined, Loading3QuartersOutlined } from "@ant-design/icons";
import type { IFormInput } from "@/interfaces/ui/IFormItems";

export function FormInput<T extends FieldValues>({
  name,
  label,
  required,
  loading,
  maxLength,
  onBlur,
  success,
  type = "text",
  placeholder,
  autoComplete,
  rightLabel,
  size = "default",
}: IFormInput<T>) {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  const error = errors[name]?.message as string | undefined;
  const InputComponent = type === "password" ? Input.Password : Input;

  return (
    <FormItem
      style={{ flex: 1 }}
      help={error ? <FieldFooterError message={error} /> : undefined}
      validateStatus={error ? "error" : undefined}
    >
      <Field label={label} required={required} rightLabel={rightLabel}>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <InputComponent
              {...field}
              inputMode={type === "email" ? "email" : undefined}
              placeholder={placeholder}
              autoComplete={autoComplete}
              onBlur={() => {
                field.onBlur();
                onBlur?.();
              }}
              style={{ height: size === "large" ? 44 : 34 }}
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
