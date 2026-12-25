import type { IDisclosure } from "../IDisclosure";

export interface IUploadFileModal extends IDisclosure {
  title: string;
  subtitle?: string;
  type?: "excel" | "image" | "pdf";
  maxSizeMB?: number;
  maxFiles?: number;
  primaryAction?: {
    label?: string;
    onClick: (files: File[]) => void;
    loading?: boolean;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    loading?: boolean;
  };
  popover?: {
    content: React.ReactNode;
    title?: string;
    trigger?: "hover" | "click" | "focus";
  };
}
