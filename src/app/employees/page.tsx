import { getEmployees } from "@/lib/api";
import DashboardClient from "@/components/employees/DashboardClient";
import ErrorMessage from "@/components/ui/ErrorMessage";

export default async function DashboardPage() {
  try {
    const employees = await getEmployees();

    return <DashboardClient employees={employees} />;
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