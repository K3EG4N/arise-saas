import { QuestionCircleOutlined } from "@ant-design/icons";
import { createElement } from "react";
import { ICON_REGISTRY } from "@/icons/registry";
import type {
  IconAlias,
  IIconEntry,
  IconVariant,
  IResolvedIcon,
} from "@/interfaces/ui/IIcon";

const FALLBACK: IResolvedIcon = {
  Icon: QuestionCircleOutlined,
  isSolid: false,
  element: createElement(QuestionCircleOutlined),
};

function isValidAlias(alias: string): alias is IconAlias {
  return alias in ICON_REGISTRY;
}

export function resolveIcon(
  alias: string | undefined | null,
  variant?: IconVariant,
): IResolvedIcon {
  if (!alias || !isValidAlias(alias)) {
    if (alias)
      console.warn(`[resolveIcon] Alias "${alias}" no existe en ICON_REGISTRY`);
    return FALLBACK;
  }

  const entry: IIconEntry = ICON_REGISTRY[alias];
  const resolvedVariant = variant ?? entry.defaultVariant;
  const Icon = resolvedVariant === "solid" ? entry.solid : entry.outline;

  return {
    Icon,
    element: createElement(Icon),
    isSolid: resolvedVariant === "solid",
  };
}
