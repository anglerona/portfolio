"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/site";
import { StableBold } from "@/components/DesignGrid";

/** Simple mode nav bar: logo on the left, links on the right; a menu button on mobile. */
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="site-container flex h-[72px] items-center justify-between">
        <Link
          href="/"
          className="font-display text-xl font-black leading-none tracking-[-0.02em] md:text-2xl"
        >
          anglerona
        </Link>

        {/* ModeToggle pins the mode switch over the right of this bar: after the links on wide screens,
            before the menu button on phones. */}
        <div className="flex items-center md:pr-[188px] lg:pr-[204px]">
          {/* Desktop links */}
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-5 lg:gap-8">
              {NAV_ITEMS.map(({ name, href }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={
                        active
                          ? "font-medium text-ink"
                          : "font-medium text-muted transition-colors hover:text-ink"
                      }
                    >
                      <StableBold text={name} bold={active} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="-mr-[9px] grid size-10 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              {open ? (
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line md:hidden">
          <ul className="site-container flex flex-col py-2">
            {NAV_ITEMS.map(({ name, href }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3 text-lg ${active ? "font-bold text-ink" : "font-medium text-muted"}`}
                  >
                    {name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
