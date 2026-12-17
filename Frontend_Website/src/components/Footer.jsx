import { Link } from "react-router-dom";
import { COMPANY, NAV_LINKS } from "../data/company";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D0D0D] text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand summary */}
          <div>
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-brand-amber bg-black">
                <img
                  src={COMPANY.logo}
                  alt={COMPANY.name}
                  className="h-full w-full scale-105 object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-white">
                  {COMPANY.name}
                </p>
                <p className="text-xs font-semibold text-brand-amber">
                  {COMPANY.tagline}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
              Delivering trusted pharmaceutical formulations and rewarding
              monopoly franchise partnerships across India.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-amber">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-stone-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-amber">
              Contact Info
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-stone-400">
              <p>{COMPANY.phone}</p>
              <p>{COMPANY.email}</p>
              <p>{COMPANY.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>
            {COMPANY.drugLicense} | {COMPANY.gst}
          </p>
          <p>
            © {CURRENT_YEAR} {COMPANY.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
