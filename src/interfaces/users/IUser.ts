import type { IPagination } from "@/interfaces/IPagination";

export interface IUser {
  userId: string;
  email: string;
  username?: null;
  employeeCode: string;
  dni: string;
}

export interface IUserFilter extends IPagination {
  hasEmployee?: boolean;
}

export interface ICreateUserRequest {
  email: string;
  employeeId: string;
  password: string;
}
