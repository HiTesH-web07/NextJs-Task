import Image from "next/image";
import Link from "next/link";

import { getEmployeeById } from "@/lib/api";
import ErrorMessage from "@/components/ui/ErrorMessage";

export default async function EmployeeDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const employee = await getEmployeeById(id);

    const fullName = `${employee.firstName} ${employee.lastName}`;
    const fullAddress = `${employee.address.address}, ${employee.address.city}, ${employee.address.state} ${employee.address.postalCode}, ${employee.address.country}`;

    const employeeDetails = [
      { label: "Username", value: employee.username },
      { label: "Email", value: employee.email },
      { label: "Phone", value: employee.phone },
      { label: "Age", value: employee.age.toString() },
      { label: "Company", value: employee.company.name },
      { label: "Department", value: employee.company.department },
      { label: "Title", value: employee.company.title },
      { label: "University", value: employee.university },
      { label: "Address", value: fullAddress },
    ];

    return (
      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/employees/directory"
          className="text-sm font-medium text-brand-600 hover:underline"
        >
          &larr; Back to directory
        </Link>

        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="bg-brand-600 px-6 py-8 sm:px-8">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <Image
                src={employee.image}
                alt={fullName}
                width={96}
                height={96}
                className="h-24 w-24 rounded-full border-4 border-white object-cover"
              />

              <div className="text-center sm:text-left">
                <h1 className="text-2xl font-bold text-white">
                  {fullName}
                </h1>
                <p className="text-brand-100">{employee.company.title}</p>
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-x-6 gap-y-5 px-6 py-6 sm:grid-cols-2 sm:px-8">
            {employeeDetails.map((detail) => (
              <div key={detail.label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {detail.label}
                </dt>
                <dd className="mt-1 break-words text-sm text-slate-800">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Something went wrong";

    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/employees/directory"
          className="text-sm font-medium text-brand-600 hover:underline"
        >
          &larr; Back to directory
        </Link>

        <div className="mt-4">
          <ErrorMessage message={message} />
        </div>
      </main>
    );
  }
}