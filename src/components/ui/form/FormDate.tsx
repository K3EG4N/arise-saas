import FormItem from "antd/es/form/FormItem";
import dayjs from "dayjs";
import { DatePicker } from "antd";
import { Controller, useFormContext, type FieldValues } from "react-hook-form";
import { FieldFooterError } from "../FieldFooterError";
import { Field } from "../Field";
import type { IFormDate } from "@/interfaces/ui/IFormItems";

export const FormDate = <T extends FieldValues>({
  name,
  label,
  required,
  loading,
  //   minDate,
  //   maxDate,
  //   format,
}: IFormDate<T>) => {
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
            <DatePicker
              ref={field.ref}
              name={field.name}
              onBlur={field.onBlur}
              value={field.value ? dayjs(field.value) : null}
              onChange={(date) =>
                field.onChange(date ? date.format("YYYY-MM-DD") : "")
              }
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
