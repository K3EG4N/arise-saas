import type { IDisclosure } from "../IDisclosure";

export interface IUploadFileModal extends IDisclosure {
    title: string;
    subtitle?: string;
    type?: "excel" | "image" | "pdf";
}
