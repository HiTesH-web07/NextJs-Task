"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface DepartmentChartProps {
  data: { department: string; count: number }[];
}

export default function DepartmentChart({ data }: DepartmentChartProps) {
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setGrown(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const max = Math.max(...data.map((row) => row.count), 1);

  return (
    <div className="space-y-3">
      {data.map((row) => (
        <Link
          key={row.department}
          href={`/employees/directory?department=${encodeURIComponent(row.department)}`}
          className="group block"
        >
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700 group-hover:text-brand-700">
              {row.department}
            </span>
            <span className="text-slate-400">{row.count}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand-500 transition-all duration-700 ease-out group-hover:bg-brand-600"
              style={{ width: grown ? `${(row.count / max) * 100}%` : "0%" }}
            />
          </div>
        </Link>
      ))}
    </div>
  );
}
