"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { APP_LOGIN_URL, REGISTER_URL } from "@/config/site";
import type { Link } from "@/domain/types";
import { ButtonLink } from "../ui/ButtonLink";
import { Logo } from "../ui/Logo";

export function Navbar({ links }: { links: Link[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <nav aria-label="Main" className="shell flex h-19 max-w-[1225px] items-center justify-between gap-4">
        <a href="#top" onClick={close}>
          <Logo />
        </a>

        <ul className="hidden gap-8 text-sm font-medium text-muted lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a className="transition-colors hover:text-ink" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 sm:gap-4">
          <a className="text-sm font-bold whitespace-nowrap hover:text-muted" href={APP_LOGIN_URL}>
            Sign in
          </a>
          <ButtonLink href={REGISTER_URL} arrow className="whitespace-nowrap max-sm:px-4 max-sm:[&>svg]:hidden max-[359px]:hidden">
            Sign up
          </ButtonLink>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-canvas lg:hidden">
          <ul className="shell flex flex-col py-3">
            {[...links, { label: "Sign in", href: APP_LOGIN_URL }, { label: "Sign up", href: REGISTER_URL }].map((link) => (
              <li key={link.href}>
                <a className="block py-3 font-bold" href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
