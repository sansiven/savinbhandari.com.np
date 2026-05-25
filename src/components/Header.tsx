"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Work" },
  { href: "/blog", label: "Writing" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-(--background)/80 backdrop-blur">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={() => setIsOpen(false)}
          >
            <span className="inline-block w-2.5 h-2.5 bg-accent-strong group-hover:rotate-45 transition-transform" />
            <span className="mono text-sm tracking-tight font-bold uppercase">
              savin.bhandari
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mono text-xs uppercase tracking-wider px-3 py-2 transition border-b-2 ${
                    active
                      ? "text-accent-strong border-accent-strong"
                      : "text-muted border-transparent hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href="mailto:sansiven@gmail.com"
              className="ml-3 mono text-xs uppercase tracking-wider px-4 py-2 bg-accent-strong text-background font-bold hover:bg-accent transition"
            >
              Get in touch
            </a>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="square"
                strokeLinejoin="miter"
                strokeWidth={2.5}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-1 border-t border-border pt-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block mono text-sm uppercase tracking-wider px-2 py-2 text-muted hover:text-accent-strong"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:sansiven@gmail.com"
              className="block mono text-sm uppercase tracking-wider px-2 py-2 text-accent-strong font-bold"
            >
              Get in touch →
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
