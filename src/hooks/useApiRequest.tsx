import axios from "axios";
import { useRef, useState } from "react";
import { message } from "antd";
import type { IResult, IValidation } from "@/interfaces/IRequest";

interface ExecuteOptions {
  successMessage?: string;
  errorFallback?: string;
  silent?: boolean;
  silentSuccess?: boolean;
}

const isCancelError = (err: unknown) =>
  axios.isCancel(err) ||
  (err instanceof DOMException && err.name === "AbortError");

const getResultMessage = (result: unknown) =>
  (result as Partial<IResult> | null)?.message;

function getFirstValidationError(
  problemDetails?: IValidation,
): string | undefined {
  if (!problemDetails?.errors) return undefined;

  const firstKey = Object.keys(problemDetails.errors)[0];
  if (!firstKey) return undefined;

  return problemDetails.errors[firstKey][0];
}

function parseError(err: unknown, errorFallback?: string) {
  const isCancel = isCancelError(err);

  if (axios.isAxiosError<IValidation>(err)) {
    const problemDetails = err.response?.data;
    const firstError = getFirstValidationError(problemDetails);

    return {
      message:
        firstError ??
        problemDetails?.title ??
        errorFallback ??
        "Ocurrió un error",
      status: err.response?.status,
      problemDetails,
      isCancel,
    };
  }

  return {
    message: errorFallback ?? "Ocurrió un error",
    status: undefined,
    problemDetails: undefined,
    isCancel,
  };
}

export const useApiRequest = () => {
  const [loading, setLoading] = useState(false);

  const pendingRef = useRef(0);

  const execute = async <R,>(
    fn: () => Promise<R>,
    options?: ExecuteOptions,
  ): Promise<R | null> => {
    pendingRef.current++;
    setLoading(true);

    try {
      const result = await fn();

      if (!options?.silentSuccess) {
        const resultMessage = getResultMessage(result);

        if (resultMessage) {
          message.success(resultMessage);
        } else if (options?.successMessage) {
          message.success(options.successMessage);
        }
      }

      return result;
    } catch (err) {
      const { message: errorMessage, isCancel } = parseError(
        err,
        options?.errorFallback,
      );

      if (!isCancel && !options?.silent) {
        message.error(errorMessage);
      }

      return null;
    } finally {
      pendingRef.current--;
      if (pendingRef.current === 0) setLoading(false);
    }
  };

  return {
    execute,
    parseError,
    loading,
  };
};
