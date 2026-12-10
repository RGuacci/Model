import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Sposa", href: "/sposa" },
  { label: "Sposo", href: "/sposo" },
  { label: "Atelier", href: "/atelier" },
  { label: "Contatti", href: "/contatti" },
];

export default function DesktopNavbar() {
  return (
    <header className="absolute top-0 left-0 z-50 w-full px-8 py-6 text-expresso">
      {/* Brand */}
      <div className="flex flex-col items-center">
        <Link
          href="/"
          className="font-display text-4xl tracking-[0.12em]"
        >
          MODEL
        </Link>

        <span className="mt-1 text-[10px] tracking-[0.3em]">
          SPOSI · ATELIER
        </span>
      </div>

      {/* Navigation */}
      <nav className="mt-7 flex items-center justify-center gap-10">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-xs uppercase tracking-[0.15em] transition-opacity hover:opacity-60"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
