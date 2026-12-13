import { httpClient } from "./api/axiosInstance";
import type {
  ICreateEmployee,
  IEmployeeFilter,
  IEmployees,
  IEmployeesStatistics,
} from "@/interfaces/employee/IEmployee";
import type { ICurrentUser } from "@/interfaces/IAuth";
import type { IResult } from "@/interfaces/IRequest";
import { toFormData } from "@/utils/formData";
import type { IPagedResult } from "@/interfaces/IPagination";

const getAllEmployees = async (
  filter: IEmployeeFilter,
  signal?: AbortSignal,
) => {
  const response = await httpClient.get<IResult<IPagedResult<IEmployees>>>(
    "/employee",
    {
      params: filter,
      paramsSerializer: { indexes: null },
      signal: signal || new AbortController().signal,
    },
  );
  return response.data;
};

const validateEmployeeDni = async (dni: string) => {
  const response = await httpClient.get<IResult>(
    `/employee/validate-dni/${dni}`,
  );
  return response.data;
};

const getEmployeesStatistics = async () => {
  const response = await httpClient.get<IResult<IEmployeesStatistics>>(
    "/employee/statistics",
  );
  return response.data;
};

const postCreateEmployee = async (data: ICreateEmployee) => {
  const response = await httpClient.post<IResult<IEmployees>>(
    "/employee",
    toFormData({ ...data }),
  );
  return response.data;
};

const GetEmployeeByUserId = async (userId: string) => {
  const response = await httpClient.get<IResult<ICurrentUser>>(
    `/employee/by-userId/${userId}`,
  );
  return response.data;
};

// const GetUnassignedEmployees = () => {
//   return httpClient.get<IComboBoxOption[]>("/employee/unassigned");
// };

export const EmployeeService = {
  getAllEmployees,
  validateEmployeeDni,
  getEmployeesStatistics,
  GetEmployeeByUserId,
  postCreateEmployee,
  //   GetUnassignedEmployees,
};
