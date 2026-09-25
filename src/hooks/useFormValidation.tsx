import { useForm, type FieldValues, type UseFormProps } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ZodType } from "zod";

export function useFormValidation<T extends FieldValues>(
  schema: ZodType<T>,
  options?: Omit<UseFormProps<T>, "resolver">,
) {
  return useForm<T>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    ...options,
  });
}
