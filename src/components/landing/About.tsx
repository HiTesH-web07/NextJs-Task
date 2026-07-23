const stats = [
  { label: "Founded", value: "2026" },
  { label: "Team size", value: "26" },
  { label: "Cities", value: "4" },
  { label: "Uptime", value: "99.95%" },
];

export default function About() {
  return (
    <section id="about" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              We got tired of HR tools built for HR software vendors, not HR teams
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              PeopleDeck started when our own ops lead spent a Friday afternoon
              reconciling three different spreadsheets that all claimed to be
              the "real" employee list. We figured a directory that's
              actually easy to search shouldn't be this hard to find.
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              So we built one page that does the basics well: find someone,
              filter your headcount, see the details you need, and get back
              to your day.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-6 text-center"
              >
                <p className="text-3xl font-bold text-brand-600">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
