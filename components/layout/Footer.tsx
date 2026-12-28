import Link from "next/link"
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Sposa", href: "/sposa" },
  { label: "Sposo", href: "/sposo" },
  { label: "Atelier", href: "/atelier" },
  { label: "Contatti", href: "/contatti" },
];

export default function Footer() {
  return (
    <footer className="bg-espresso px-6 py-14 text-ivory md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col items-center justify-between gap-10 md:flex-row">

          {/* Logo */}
          <Link href="/" className="text-center">
            <span className="block font-display text-4xl tracking-[0.12em]">
              MODEL
            </span>
            <span className="mt-1 block text-[10px] tracking-[0.3em]">
              SPOSI · ATELIER
            </span>
          </Link>

          {/* Navigazione */}
          <nav
            aria-label="Navigazione footer"
            className="flex flex-wrap justify-center gap-x-7 gap-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-widest transition-opacity hover:opacity-60"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <Link href="https://www.instagram.com/modelsposi/" aria-label="Instagram" target="_blank">
              <FaInstagram size={20} />
            </Link>
          
            <Link href="https://www.facebook.com/modelsposi" aria-label="Facebook" target="_blank">
              <FaFacebookF size={20} />
            </Link>
          
            <Link href="https://wa.me/39097126349" aria-label="WhatsApp" target="_blank">
              <FaWhatsapp size={20} />
            </Link>
          </div>

        </div>

        <div className="mt-12 border-t border-ivory/20 pt-6 text-center">
          <p className="text-xs text-ivory/60">
            © Model Sposi · Tutti i diritti riservati
          </p>
        </div>

      </div>
    </footer>
  );
}