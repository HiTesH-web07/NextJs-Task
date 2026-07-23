const claims = [
  {
    title: "Simplified leave & attendance",
    description:
      "Let employees clock in or take leave — remotely, on field or in-office. Embrace self-accountability.",
  },
  {
    title: "Faster resolution of employee issues",
    description:
      "A reliable help-desk with a super-easy process for raising and resolving issues. Employees can track status in real-time.",
  },
  {
    title: "Tax and expense in 2 clicks",
    description:
      "Let employees manage tax declarations and proofs. File and update expenses in 2 clicks.",
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          The directory HR wishes they'd built in-house
        </h2>
        <p className="mt-4 text-base text-slate-600">
          We spoke to a dozen HR leads before writing a line of code. These
          are the six things they all asked for.
        </p>
      </div>

      {/* three feature blockss with a little mockup next to each — order alternates so it doesn't look too samey */}
      <div className="mt-16 space-y-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              A directory people actually search
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Every employee's profile, contact info, and department in
              one place, indexed so search returns the right person in under
              a second.
            </p>
          </div>
          <SearchMockup />
        </div>

        {/* flipped tHis one so the image sits on the left, breaks up the monotony */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="lg:order-2">
            <h3 className="text-xl font-semibold text-slate-900">
              Filters built for org charts
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Slice your headcount by department, gender, or tenure without
              exporting a single CSV.
            </p>
          </div>
          <div className="lg:order-1">
            <FilterMockup />
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              Profiles with real detail
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Full name, role, company, university, and address on one page,
              so managers stop pinging HR for basic info.
            </p>
          </div>
          <ProfileMockup />
        </div>
      </div>

      {/* the three claaim cards down below, just looping over the array above */}
      <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {claims.map((claim) => (
          <div
            key={claim.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <h3 className="text-base font-semibold text-slate-900">{claim.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{claim.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SearchMockup() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
        <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
        </svg>
        <span className="text-sm text-slate-400">Priya Sharma</span>
      </div>
      <ul className="mt-3 space-y-2">
        <li className="flex items-center gap-3 rounded-lg bg-brand-50 px-3 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
            PS
          </span>
          <div>
            <p className="text-sm font-medium text-slate-800">Priya Sharma</p>
            <p className="text-xs text-slate-500">Product Design · Indore</p>
          </div>
        </li>
        <li className="flex items-center gap-3 px-3 py-2 opacity-50">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-300 text-xs font-semibold text-white">
            RK
          </span>
          <div>
            <p className="text-sm font-medium text-slate-700">Rahul Kapoor</p>
            <p className="text-xs text-slate-400">Sales · Pune</p>
          </div>
        </li>
      </ul>
    </div>
  );
}

function FilterMockup() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Filters</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
          Engineering
          <span className="text-brand-400">×</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
          Full-time
          <span className="text-brand-400">×</span>
        </span>
        <span className="inline-flex items-center rounded-full border border-dashed border-slate-300 px-3 py-1 text-xs text-slate-400">
          + Add filter
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-sm text-slate-500">128 people match</span>
        <span className="text-xs font-medium text-brand-600">Export</span>
      </div>
    </div>
  );
}

function ProfileMockup() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
          AH
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-800">Hitesh</p>
          <p className="text-xs text-slate-500">HR Manager · People Ops</p>
        </div>
      </div>
      <dl className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
        <div className="flex justify-between">
          <dt className="text-slate-400">Email</dt>
          <dd className="text-slate-700">hitesh@peopledeck.example</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-400">University</dt>
          <dd className="text-slate-700">Medi-Caps University</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-400">Address</dt>
          <dd className="text-slate-700">Vijay Nagar, Indore</dd>
        </div>
      </dl>
    </div>
  );
}