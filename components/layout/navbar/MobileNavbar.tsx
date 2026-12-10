
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Sposa", href: "/sposa" },
  { label: "Sposo", href: "/sposo" },
  { label: "Atelier", href: "/atelier" },
  { label: "Contatti", href: "/contatti" },
];

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center justify-between md:hidden">
      <div className="size-10" />

      <Link href="/" className="text-center">
        <span className="block font-display text-3xl tracking-widest">
          MODEL
        </span>
        <span className="block text-[9px] tracking-[0.3em]">
          SPOSI · ATELIER
        </span>
      </Link>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Apri menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="flex size-10 items-center justify-center"
      >
        <Menu size={24} />
      </button>

      {/* Menu overlay */}
      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[100] transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          className="absolute inset-0 bg-black/40"
          onClick={() => setIsOpen(false)}
          tabIndex={isOpen ? 0 : -1}
          aria-label="Chiudi menu"
        />

        {/* Sidebar */}
        <nav
          id="mobile-navigation"
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-ivory p-6 text-espresso transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          aria-label="Navigazione principale"
          inert={!isOpen}
        >
          <div className="mb-12 flex items-center justify-between">
            <span className="font-display text-2xl">MODEL</span>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Chiudi menu"
            >
              <X size={26} />
            </button>
          </div>

          <div className="flex flex-col gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-display text-3xl"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
