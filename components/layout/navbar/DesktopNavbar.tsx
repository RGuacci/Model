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
    <div className="hidden md:flex flex-col items-center">
      {/* Brand */}
      <Link href="/" className="text-center">
        <span className="block font-display text-4xl tracking-[0.12em]">
          MODEL
        </span>
        <span className="mt-1 block text-[10px] tracking-[0.3em]">
          SPOSI · ATELIER
        </span>
      </Link>

      {/* Navigation */}
      <nav
        aria-label="Navigazione principale"
        className="mt-7 flex items-center justify-center gap-10"
      >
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
    </div>
  );
}