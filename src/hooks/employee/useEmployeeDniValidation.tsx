import { useRef, useState } from "react";
import { useWatch, type UseFormReturn } from "react-hook-form";
import { useApiRequest } from "../useApiRequest";
import { EmployeeService } from "@/services/EmployeeService";
import type { EmployeeFormValues } from "@/schemas/employee.schema";

interface IDniValidationCache {
  dni: string;
  error: string | null;
}

export const useEmployeeDniValidation = (
  methods: UseFormReturn<EmployeeFormValues>,
) => {
  const [loading, setLoading] = useState(false);
  const { parseError } = useApiRequest();
  const lastValidation = useRef<IDniValidationCache | null>(null);
  const [availableDni, setAvailableDni] = useState<string | null>(null);
  const { trigger, setError, clearErrors, getValues, control } = methods;
  const currentDni = useWatch({ control, name: "dni" });

  // Solo es válido si el backend confirmó este mismo dni; al editarlo se oculta.
  const isDniAvailable = availableDni !== null && availableDni === currentDni;

  const validateDni = async () => {
    const dni = getValues("dni");
    const isValidFormat = await trigger("dni");

    if (!isValidFormat) return;

    if (lastValidation.current?.dni === dni) {
      const { error } = lastValidation.current;
      if (error) setError("dni", { type: "manual", message: error });
      return;
    }

    try {
      setLoading(true);
      await EmployeeService.validateEmployeeDni(dni);
      lastValidation.current = { dni, error: null };
      setAvailableDni(dni);
      clearErrors("dni");
    } catch (err) {
      const { message, status, isCancel } = parseError(err);
      if (isCancel) return;
      setAvailableDni(null);

      if (status === 400 || status === 409) {
        lastValidation.current = { dni, error: message };
      }
      setError("dni", { type: "manual", message });
    } finally {
      setLoading(false);
    }
  };

  const resetDniCache = () => {
    lastValidation.current = null;
    setAvailableDni(null);
  };

  return { validateDni, resetDniCache, loading, isDniAvailable };
};
