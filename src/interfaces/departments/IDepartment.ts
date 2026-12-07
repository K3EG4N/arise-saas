import type { IDisclosure } from "../IDisclosure";

export interface IDepartment {
  departmentId: string;
  code: string;
  name: string;
  description?: string;
}

export interface ICreateDepartment {
  name: string;
  description?: string;
}

export interface IUpdateDepartment {
  departmentId: string;
  name: string;
  description?: string;
}

export interface IUpdateDepartmentModal extends IDisclosure {
  department: IDepartment | undefined;
}

export interface IDeleteDepartmentModal extends IDisclosure {
  department: IDepartment | undefined;
}
