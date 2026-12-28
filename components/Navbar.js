"use client";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="text-xl font-extrabold tracking-tight">
          Pixel<span className="text-brand-600">Craft</span>
          <span className="ml-1 hidden text-sm font-medium text-slate-500 sm:inline">Studio</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium hover:text-brand-600">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            className="rounded-full border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700"
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm md:hidden dark:border-slate-700"
          >
            ☰
          </button>
        </div>
      </nav>
      {open && (
        <ul className="space-y-2 px-5 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-1 text-sm font-medium">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
