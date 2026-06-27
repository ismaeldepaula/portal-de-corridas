"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-portal-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link href="/" className="site-logo text-2xl">
              Portal de Corridas
            </Link>

            <nav className="hidden md:flex items-center gap-4 text-sm">
              <Link href="#" className="hover:underline">
                Início
              </Link>
              <Link href="#" className="hover:underline">
                Notícias
              </Link>
              <Link href="#" className="hover:underline">
                Calendário
              </Link>
              <Link href="#" className="hover:underline">
                Resultados
              </Link>
              <Link href="#" className="hover:underline">
                Atletas
              </Link>
              <Link href="#" className="hover:underline">
                Vídeos
              </Link>
              <Link href="#" className="hover:underline">
                Tênis
              </Link>
              <Link href="#" className="hover:underline">
                Nutrição
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3">
              <Link href="#" className="px-3 py-1 rounded-md bg-white text-portal-blue font-medium">
                Assinar
              </Link>
            </div>

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10"
              aria-expanded={open}
              aria-label="Abrir menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-portal-blue/95 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
            <nav className="flex flex-col gap-2 text-white">
              <Link href="#" className="py-2 px-3 rounded hover:bg-white/5">
                Início
              </Link>
              <Link href="#" className="py-2 px-3 rounded hover:bg-white/5">
                Notícias
              </Link>
              <Link href="#" className="py-2 px-3 rounded hover:bg-white/5">
                Calendário
              </Link>
              <Link href="#" className="py-2 px-3 rounded hover:bg-white/5">
                Resultados
              </Link>
              <Link href="#" className="py-2 px-3 rounded hover:bg-white/5">
                Atletas
              </Link>
              <Link href="#" className="py-2 px-3 rounded hover:bg-white/5">
                Vídeos
              </Link>
              <Link href="#" className="py-2 px-3 rounded hover:bg-white/5">
                Tênis
              </Link>
              <Link href="#" className="py-2 px-3 rounded hover:bg-white/5">
                Nutrição
              </Link>
              <div className="pt-2">
                <Link href="#" className="inline-block px-4 py-2 rounded-md bg-white text-portal-blue font-medium">
                  Assinar
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
