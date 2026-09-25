import { useFormContext } from "react-hook-form";
import { useApiRequest } from "../useApiRequest";
import { EmployeeService } from "@/services/EmployeeService";
import { useState } from "react";
import type { EmployeeFormValues } from "@/schemas/employee.schema";

export const useEmployeeDniValidation = () => {
  const [loading, setLoading] = useState(false);
  const { parseError } = useApiRequest();
  const { trigger, setError, clearErrors, getValues } =
    useFormContext<EmployeeFormValues>();

  const validateDni = async () => {
    const dni = getValues("dni");
    if (!dni) return;

    const isValidFormat = await trigger("dni");
    if (!isValidFormat) return;

    try {
      setLoading(true);
      await EmployeeService.validateEmployeeDni(dni);
      clearErrors("dni");
    } catch (err) {
      const { message } = parseError(err);
      setError("dni", { type: "manual", message });
    } finally {
      setLoading(false);
    }
  };

  return { validateDni, loading };
};
