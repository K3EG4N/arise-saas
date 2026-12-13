import type { IDisclosure } from "../IDisclosure";
import type { IPagination } from "../IPagination";

export interface IEmployees {
  employeeId: string;
  name: string;
  lastName: string;
  fullName: string;
  email: string;
  photo: string;
  code: string;
  position: string;
  area: string;
  gender: number;
  genderId: string;
  dni: string;
  department: string;
  departmentId: string;
  phone: string;
  username?: string;
  country: string;
  terminationDate?: string;
  hireDate: string;
  birthDate: string;
  status: string;
  statusCode: string;
}

export interface IEmployeeFilter extends IPagination {
  genders?: string[];
  birthDateFrom?: string;
  birthDateTo?: string;
  status?: string[];
}

export interface IEmployeesStatistics {
  counts: EmployeeCount;
  genders: GenderCount;
  incidents: IncidentsCount;
}

interface EmployeeCount {
  total: number;
  active: number;
  pending: number;
  inactive: number;
}

interface GenderCount {
  male: number;
  female: number;
}

interface IncidentsCount {
  withoutUser: number;
  expired: number;
  expiringSoon: number;
  total: number;
}

export interface IEmployeeDetailModal extends IDisclosure {
  employee: IEmployees | undefined;
}

export interface ICreateEmployee {
  dni: string;
  firstName: string;
  middleName?: string;
  paternalLastName: string;
  maternalLastName?: string;
  gender: number;
  birthDate: string;
  areaId: string;
  departmentId: string;
  positionId: string;
  countryId: string;
  phoneCountryId?: string;
  phone?: string;
  supervisorId?: string;
  hireDate: string;
  terminationDate?: string;
  email: string;
  password: string;
  roleId: string;
  photo?: File;
}

// export interface ICreateEmployeeRequest {
//   name: string;
//   lastName: string;
//   dni: string;
//   phone?: string;
//   gender: string;
//   birthDate: string;
//   departmentId: string;
//   file?: {
//     name: string;
//     extension: string;
//     fileData: string;
//   };
// }

// export interface IUpdateEmployeeRequest extends ICreateEmployeeRequest {
//   employeeId: string;
// }

// export interface IUpdateEmployeeModal extends IDisclosure {
//   employee: IEmployees | undefined;
// }

// export interface IDeleteEmployeeModal extends IDisclosure {
//   employee: IEmployees | undefined;
// }
