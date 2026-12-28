import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const place = "Model Sposi, Corso Giuseppe Garibaldi 30, Potenza";

const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  "40.63773335573574,15.80493949381816"
)}`;

export default function ContactBanner() {
  return (
    <section className="bg-ivory px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Informazioni */}
        <div className="flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/60">
            Vieni a trovarci
          </span>

          <h2 className="mt-4 font-display text-4xl text-espresso md:text-5xl">
            Ti aspettiamo in atelier.
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-espresso/70 md:text-base">
            Il nostro atelier ti aspetta a Potenza per accompagnarti
            nella ricerca dell'abito perfetto.
          </p>

          <div className="mt-10 space-y-8">

            {/* Indirizzo */}
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-espresso" size={20} />

              <div>
                <h3 className="text-xs uppercase tracking-widest text-espresso/60">
                  Dove siamo
                </h3>
                <p className="mt-2 text-sm leading-6 text-espresso">
                  Corso Giuseppe Garibaldi, 30
                  <br />
                  85100 Potenza (PZ)
                </p>
              </div>
            </div>

            {/* Telefono */}
            <div className="flex gap-4">
              <Phone className="mt-1 shrink-0 text-espresso" size={20} />

              <div>
                <h3 className="text-xs uppercase tracking-widest text-espresso/60">
                  Telefono
                </h3>
                <a
                  href="tel:+39097126349"
                  className="mt-2 inline-block text-sm text-espresso transition-opacity hover:opacity-60"
                >
                  0971 26349
                </a>
              </div>
            </div>

            {/* Orari */}
            <div className="flex gap-4">
              <Clock className="mt-1 shrink-0 text-espresso" size={20} />

              <div>
                <h3 className="text-xs uppercase tracking-widest text-espresso/60">
                  Orari di apertura
                </h3>

                <div className="mt-2 space-y-1 text-sm text-espresso">
                  <p>Lunedì – Sabato</p>
                  <p>09:30 – 13:30</p>
                  <p>17:00 – 20:30</p>
                  <p className="mt-2 text-espresso/60">Domenica: chiuso</p>
                </div>
              </div>
            </div>
          </div>

          <Link
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex w-fit items-center gap-3 border-b border-espresso pb-2 text-xs uppercase tracking-[0.2em] text-espresso transition-opacity hover:opacity-60"
          >
            Come raggiungerci
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mappa */}
        <div className="relative min-h-87.5 overflow-hidden md:min-h-112.5">
          <iframe
            src={mapUrl}
            title="Posizione di Model Sposi a Potenza"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

      </div>
    </section>
  );
}