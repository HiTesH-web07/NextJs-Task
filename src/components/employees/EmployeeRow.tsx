import Image from "next/image";
import Link from "next/link";
import { Employee } from "@/types/employee";

export default function EmployeeRow({ employee }: { employee: Employee }) {
  const fullName = `${employee.firstName} ${employee.lastName}`;

  return (
    <Link
      href={`/employees/${employee.id}`}
      className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-slate-100 px-4 py-3 last:border-b-0 hover:bg-slate-50 sm:grid-cols-[auto_1.5fr_1fr_1fr_auto]"
    >
      <Image
        src={employee.image}
        alt={fullName}
        width={40}
        height={40}
        className="h-10 w-10 rounded-full border border-slate-100 object-cover"
      />

      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-slate-800">{fullName}</p>
        <p className="truncate text-xs text-slate-500">{employee.email}</p>
      </div>

      <p className="hidden truncate text-sm text-slate-600 sm:block">{employee.company.department}</p>
      <p className="hidden truncate text-sm text-slate-600 sm:block">{employee.phone}</p>

      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  );
}
