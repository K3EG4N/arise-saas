import type { IDisclosure } from "../IDisclosure";

export interface IArea {
  areaId: string;
  code: string;
  name: string;
  description?: string;
  departmentId: string;
  department: string;
}

export interface ICreateArea {
  name: string;
  description?: string;
  departmentId: string;
}

export interface IUpdateArea {
  areaId: string;
  name: string;
  description?: string;
  departmentId: string;
}

export interface IUpdateAreaModal extends IDisclosure {
  area: IArea | undefined;
}

export interface IDeleteAreaModal extends IDisclosure {
  area: IArea | undefined;
}
