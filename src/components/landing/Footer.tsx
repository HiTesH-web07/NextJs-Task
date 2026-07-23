import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200 bg-slate-50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-600 text-xs font-bold text-white">
                PD
              </span>
              <span className="text-sm font-semibold text-slate-800">PeopleDeck</span>
            </div>
            <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-slate-500">
              HR workflows your team will actually enjoy using.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a href="mailto:hello@peopledeck.example" className="transition-colors hover:text-brand-600">
                  hello@peopledeck.example
                </a>
              </li>
              <li>Vijay Nagar, Indore (M.P)</li>
              <li>+91 9174347005, +91 9825645897</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            © {year} PeopleDeck is made for your people, by people like you, who care for people in the organization.
          </p>
          <ul className="flex gap-5 text-xs text-slate-400">
            <li className="transition-colors hover:text-brand-600">
                Privacy
            </li>
            <li className="transition-colors hover:text-brand-600">
              Terms
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}