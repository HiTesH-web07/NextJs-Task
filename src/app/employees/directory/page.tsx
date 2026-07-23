import { getEmployees } from "@/lib/api";
import DirectoryClient from "@/components/employees/DirectoryClient";
import ErrorMessage from "@/components/ui/ErrorMessage";

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; department?: string }>;
}) {
  const params = await searchParams;

  try {
    const employees = await getEmployees();

    return (
      <DirectoryClient
        employees={employees}
        initialSearchTerm={params.q ?? ""}
        initialDepartment={params.department ?? "all"}
      />
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Something went wrong";

    return (
      <main className="px-4 py-10 sm:px-6 lg:px-8">
        <ErrorMessage message={message} />
      </main>
    );
  }
}