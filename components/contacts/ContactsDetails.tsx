import {
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

const contactLinks = [
  {
    label: "Telefono",
    value: "0971 26349",
    href: "tel:+39097126349",
    icon: FaPhone,
  },
  {
    label: "WhatsApp",
    value: "Scrivici su WhatsApp",
    href: "https://wa.me/39097126349",
    icon: FaWhatsapp,
  },
  {
    label: "Email",
    value: "info@modelstore.info",
    href: "mailto:info@modelstore.info",
    icon: FaEnvelope,
  },
  {
    label: "Instagram",
    value: "@modelsposi",
    href: "https://www.instagram.com/modelsposi/",
    icon: FaInstagram,
    },
    {
    label: "Facebook",
    value: "Visita la nostra pagina",
    href: "https://www.facebook.com/modelsposi",
    icon: FaFacebookF,
   },
];

export default function ContactDetails() {
  return (
    <div className="flex flex-col justify-center">
      {/* Contatti */}
      <div className="mt-10 divide-y divide-espresso/15 border-y border-espresso/15">
        {contactLinks.map((contact) => {
          const Icon = contact.icon;

          return (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between gap-4 py-6 transition-opacity hover:opacity-60"
            >
              <div className="flex items-center gap-4">
                <Icon size={18} />
                <span className="text-xs uppercase tracking-widest">
                  {contact.label}
                </span>
              </div>

              <span className="text-sm text-right">
                {contact.value}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
