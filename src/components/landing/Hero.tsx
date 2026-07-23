import Link from "next/link";

// mock data for the demo card — swap for real API data later
const engineeringTeam = [
  { name: "Priya Nair", role: "Senior Backend Engineer" },
  { name: "Daniel Osei", role: "Product Designer" },
  { name: "Wei Chen", role: "Engineering Manager" },
];

function getInitials(fullName: string) {
  const parts = fullName.split(" ");
  return parts[0][0] + parts[1][0];
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24 lg:px-8">
        <div>
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
            Built for people teams
          </span>

          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            One workspace for every employee record you own.
          </h1>

          <p className="mt-5 max-w-xl text-base text-slate-600 sm:text-lg">
            PeopleDeck keeps your directory, org chart, and contact details in
            one searchable place, so HR stops living in spreadsheets and
            starts answering &quot;who&apos;s on the design team?&quot; in five seconds.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            
            <a  href="#contact"
              className="rounded-md bg-brand-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
            >
              Talk to sales
            </a>
            <Link
              href="/employees"
              className="rounded-md border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-700"
            >
              Explore the demo workspace
            </Link>
          </div>

          {/* just made these stats up for now */}
          <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
            <div>
              <p className="text-2xl font-bold text-slate-900">600+</p>
              <p>Companies onboard</p>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <p className="text-2xl font-bold text-slate-900">4 min</p>
              <p>Avg. setup time</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <p className="text-sm font-semibold text-slate-800">Engineering department</p>
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                24 active
              </span>
            </div>

            <ul className="mt-4 space-y-3">
              {engineeringTeam.map((person) => (
                <li key={person.name} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                    {getInitials(person.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800">{person.name}</p>
                    <p className="truncate text-xs text-slate-500">{person.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="absolute -bottom-6 -right-4 hidden rounded-xl bg-brand-600 px-4 py-3 text-white shadow-lg sm:block">
            <p className="text-xs text-brand-100">Records updated today</p>
            <p className="text-xl font-bold">37</p>
          </div>
        </div>
      </div>
    </section>
  );
}