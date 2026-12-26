import { useState } from "react";
import type { IPagination } from "../interfaces/IPagination";

export function usePagination({
  initialTake = 15,
}: { initialTake?: number } = {}) {
  const [pagination, setPagination] = useState<IPagination>({
    skip: 0,
    take: initialTake,
    search: "",
  });

  return { pagination, setPagination };
}
