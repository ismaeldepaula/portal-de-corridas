"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = ["Notícias", "Calendário", "Resultados", "Atletas", "Vídeos", "Tênis", "Nutrição"];

  return (
    <header className="border-b border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="site-logo text-xl sm:text-2xl">
          Portal de Corridas
        </Link>

        <nav className="hidden items-center gap-4 text-sm font-medium text-slate-300 md:flex">
          {links.map((link) => (
            <Link key={link} href="#" className="transition hover:text-white">
              {link}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 sm:inline-flex">
            Modo escuro
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 p-2.5 md:hidden"
            aria-expanded={open}
            aria-label="Abrir menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-slate-950/95 md:hidden">
          <div className="mx-auto max-w-7xl space-y-3 px-4 py-4 sm:px-6 lg:px-8">
            <nav className="flex flex-col gap-2 text-sm font-medium text-slate-300">
              {links.map((link) => (
                <Link key={link} href="#" className="rounded-2xl px-3 py-2 transition hover:bg-white/10 hover:text-white">
                  {link}
                </Link>
              ))}
              <button className="mt-2 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                Modo escuro
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
