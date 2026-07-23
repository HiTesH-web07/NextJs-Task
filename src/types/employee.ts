export interface EmployeeAddress {
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface EmployeeCompany {
  department: string;
  name: string;
  title: string;
  address?: EmployeeAddress;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  image: string;
  university: string;
  company: EmployeeCompany;
  address: EmployeeAddress;
}

export interface EmployeesResponse {
  users: Employee[];
  total: number;
  skip: number;
  limit: number;
}

export type SortField = "name" | "age";
export type SortDirection = "asc" | "desc";
