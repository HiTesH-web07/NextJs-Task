import Image from "next/image";
import Link from "next/link";
import { Employee } from "@/types/employee";

export default function EmployeeCard({ employee }: { employee: Employee }) {
  const fullName = `${employee.firstName} ${employee.lastName}`;

  return (
    <Link
      href={`/employees/${employee.id}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-center gap-4">
        <Image
          src={employee.image}
          alt={fullName}
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded-full border border-slate-100 object-cover"
        />
        <div className="min-w-0">
          <p className="truncate font-semibold text-slate-900 group-hover:text-brand-700">
            {fullName}
          </p>
          <p className="truncate text-xs text-slate-500">{employee.company.title}</p>
        </div>
      </div>

      <dl className="mt-4 space-y-1.5 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">✉</span>
          <dd className="line-clamp-1 truncate">{employee.email}</dd>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">☎</span>
          <dd className="truncate">{employee.phone}</dd>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">🏢</span>
          <dd className="truncate">{employee.company.name}</dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center gap-2">
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
          {employee.company.department}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 capitalize">
          {employee.gender}
        </span>
      </div>
    </Link>
  );
}
