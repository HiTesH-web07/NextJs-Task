"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Employee } from "@/types/employee";
import StatCard from "@/components/employees/StatCard";
import DepartmentChart from "@/components/employees/DepartmentChart";
import GenderDonut from "@/components/employees/GenderDonut";
import AgeHistogram from "@/components/employees/AgeHistogram";

export default function DashboardClient({ employees }: { employees: Employee[] }) {
 


  const departmentCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const emp of employees) {
      counts.set(emp.company.department, (counts.get(emp.company.department) ?? 0) + 1);
    }
    return Array.from(counts, ([department, count]) => ({ department, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 7);
  }, [employees]);



  const maleCount = employees.filter((emp) => emp.gender === "male").length;
  const femaleCount = employees.length - maleCount;
  const avgAge = employees.length
    ? Math.round(employees.reduce((sum, emp) => sum + emp.age, 0) / employees.length)
    : 0;
  const spotlight = employees.slice(0, 4);



  return (
    <main className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">A quick read on your headcount before you dig in.</p>
        </div>
        <Link
          href="/employees/directory"
          className="inline-flex w-fit items-center gap-1.5 rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Open full directory
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total employees" value={String(employees.length)} />
        <StatCard label="Departments" value={String(departmentCounts.length)} />
        <StatCard label="Average age" value={String(avgAge)} />
        <StatCard label="Gender split" value={`${maleCount} : ${femaleCount}`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold text-slate-800">Headcount by department</h2>
          <p className="mt-0.5 text-xs text-slate-400">Click a bar to jump to that team in the directory.</p>
          <div className="mt-5">
            <DepartmentChart data={departmentCounts} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-slate-800">Gender split</h2>
          <div className="mt-5">
            <GenderDonut male={maleCount} female={femaleCount} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold text-slate-800">Age distribution</h2>
          <div className="mt-5">
            <AgeHistogram ages={employees.map((emp) => emp.age)} />
          </div>
        </div>

   <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">In the spotlight</h2>
            <Link href="/employees/directory" className="text-xs font-medium text-brand-600 hover:underline">
              View all
            </Link>
          </div>
          <ul className="mt-4 space-y-1">
            {spotlight.map((emp) => (
              <li key={emp.id}>
                <Link
                  href={`/employees/${emp.id}`}
                  className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-slate-50"
                >
                  <Image
                    src={emp.image}
                    alt={`${emp.firstName} ${emp.lastName}`}
                    width={36}
                    height={36}
                    className="h-9 w-9 shrink-0 rounded-full border border-slate-100 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800">
                      {emp.firstName} {emp.lastName}
                    </p>
                    <p className="truncate text-xs text-slate-500">{emp.company.title}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
