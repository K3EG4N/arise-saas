import type { IDisclosure } from "../IDisclosure";

export interface IPosition {
  positionId: string;
  code: string;
  name: string;
  description?: string;
  areaId: string;
  area: string;
}

export interface ICreatePosition {
  name: string;
  description?: string;
  areaId: string;
}

export interface IUpdatePosition {
  positionId: string;
  name: string;
  description?: string;
  areaId: string;
}

export interface IUpdatePositionModal extends IDisclosure {
  position: IPosition | undefined;
}

export interface IDeletePositionModal extends IDisclosure {
  position: IPosition | undefined;
}
