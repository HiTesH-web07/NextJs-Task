import { Employee, EmployeesResponse } from "@/types/employee";

const BASE_URL = "https://dummyjson.com";

export async function getEmployees(): Promise<Employee[]> {
  const res = await fetch(`${BASE_URL}/users?limit=100`, {
  
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Failed to load employees (status ${res.status})`);
  }

  const data: EmployeesResponse = await res.json();
  return data.users;
}

export async function getEmployeeById(id: string): Promise<Employee> {
  const res = await fetch(`${BASE_URL}/users/${id}`, {
    next: { revalidate: 300 },
  });

  if (res.status === 404) {
    throw new Error("Employee not found");
  }

  if (!res.ok) {
    throw new Error(`Failed to load employee (status ${res.status})`);
  }

  return res.json();
}
