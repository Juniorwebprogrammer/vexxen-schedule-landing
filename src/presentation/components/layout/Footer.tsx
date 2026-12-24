import type { FooterColumn } from "@/domain/types";
import { Logo } from "../ui/Logo";

export function Footer({ columns }: { columns: FooterColumn[] }) {
  return (
    <footer className="on-dark bg-ink text-mist">
      <div className="shell py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <span className="text-white">
              <Logo inverted />
            </span>
            <p className="mt-5 max-w-xs text-sm leading-6">
              Calendar, online booking and waiting room for appointment-based businesses.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="eyebrow text-accent">{column.title}</h2>
              <ul className="mt-6 space-y-5 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a className="hover:text-white" href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Vexxen Schedule</p>
          <p>Available in English and Spanish</p>
        </div>
      </div>
    </footer>
  );
}
