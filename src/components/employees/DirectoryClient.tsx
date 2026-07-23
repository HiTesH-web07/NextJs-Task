"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Employee, SortDirection, SortField } from "@/types/employee";
import EmployeeCard from "@/components/employees/EmployeeCard";
import EmployeeRow from "@/components/employees/EmployeeRow";
import FilterBar from "@/components/employees/FilterBar";
import SortControl from "@/components/employees/SortControl";
import ViewToggle, { ViewMode } from "@/components/employees/ViewToggle";
import StatCard from "@/components/employees/StatCard";

interface DirectoryClientProps {
  employees: Employee[];
  initialSearchTerm: string;
  initialDepartment: string;
}

export default function DirectoryClient({
  employees,
  initialSearchTerm,
  initialDepartment,
}: DirectoryClientProps) {
  const [department, setDepartment] = useState(initialDepartment);
  const [gender, setGender] = useState("all");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [view, setView] = useState<ViewMode>("grid");

  // the Topbar writes ?department=... when a dashboard link is clicked (soft
  // navigation), so re-sync local state if the server passes a new value
  useEffect(() => {
    setDepartment(initialDepartment);
  }, [initialDepartment]);

  const departments = useMemo(() => {
    const unique = new Set(employees.map((emp) => emp.company.department));
    return Array.from(unique).sort();
  }, [employees]);

  const visibleEmployees = useMemo(() => {
    const term = initialSearchTerm.trim().toLowerCase();

    let result = employees.filter((emp) => {
      const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
      const matchesSearch =
        term === "" || fullName.includes(term) || emp.email.toLowerCase().includes(term);
      const matchesDept = department === "all" || emp.company.department === department;
      const matchesGender = gender === "all" || emp.gender === gender;
      return matchesSearch && matchesDept && matchesGender;
    });

    result = result.sort((a, b) => {
      let comparison = 0;
      if (sortField === "name") {
        comparison = `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
      } else {
        comparison = a.age - b.age;
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return result;
  }, [employees, initialSearchTerm, department, gender, sortField, sortDirection]);

  const femaleCount = employees.filter((emp) => emp.gender === "female").length;

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Employee Directory</h1>
        <p className="text-sm text-slate-500">
          Showing {visibleEmployees.length} of {employees.length} employees
        </p>
      </div>

      {(initialSearchTerm || department !== "all") && (
        <div className="mt-3 flex flex-wrap gap-2">
          {initialSearchTerm && (
            <Link
              href={
                department !== "all" ? `/employees/directory?department=${department}` : "/employees/directory"
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            >
              Search: &quot;{initialSearchTerm}&quot;
              <span aria-hidden>&times;</span>
            </Link>
          )}
          {department !== "all" && (
            <Link
              href={initialSearchTerm ? `/employees/directory?q=${initialSearchTerm}` : "/employees/directory"}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            >
              Department: {department}
              <span aria-hidden>&times;</span>
            </Link>
          )}
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Total employees" value={String(employees.length)} />
        <StatCard label="Departments" value={String(departments.length)} />
        <StatCard label="Female" value={String(femaleCount)} />
        <StatCard label="Male" value={String(employees.length - femaleCount)} />
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <FilterBar
          departments={departments}
          department={department}
          gender={gender}
          onDepartmentChange={setDepartment}
          onGenderChange={setGender}
        />
        <div className="flex flex-wrap items-center gap-3">
          <SortControl
            field={sortField}
            direction={sortDirection}
            onFieldChange={setSortField}
            onToggleDirection={() => setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"))}
          />
          <ViewToggle view={view} onChange={setView} />
        </div>
      </div>

      <div className="mt-6">
        {visibleEmployees.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 py-16 text-center text-sm text-slate-500">
            No employees match your search or filters.
          </div>
        )}

        {visibleEmployees.length > 0 && view === "grid" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleEmployees.map((employee) => (
              <EmployeeCard key={employee.id} employee={employee} />
            ))}
          </div>
        )}

        {visibleEmployees.length > 0 && view === "list" && (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {visibleEmployees.map((employee) => (
              <EmployeeRow key={employee.id} employee={employee} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
