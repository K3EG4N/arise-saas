import { useMemo } from "react";
import { resolveIcon } from "@/utils/resolveIcon";
import type { IconVariant } from "@/interfaces/ui/IIcon";

export function useIcon(
  alias: string | undefined | null,
  variant?: IconVariant,
) {
  return useMemo(() => resolveIcon(alias, variant), [alias, variant]);
}
