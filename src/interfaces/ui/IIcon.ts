import type { ComponentType, ElementType, ReactNode } from "react";
import type { ICON_REGISTRY } from "@/icons/registry";

export type IconVariant = "solid" | "outline";

export type IconComponent = ComponentType<{ className?: string }>;

export interface IIconEntry {
  outline: IconComponent;
  solid: IconComponent;
  defaultVariant: IconVariant;
}

export type IconAlias = keyof typeof ICON_REGISTRY;

export interface IResolvedIcon {
  Icon: ElementType;
  element: ReactNode;
  isSolid: boolean;
}
