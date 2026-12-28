
import { MapPin, Navigation, ArrowUpRight } from "lucide-react";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=40.63773335573574,15.80493949381816";

export default function AtelierMap() {
  return (
    <div className="relative flex min-h-112 flex-col justify-between overflow-hidden bg-[#EAE4DA] p-8 md:p-10 lg:min-h-125">
      {/* Elemento grafico decorativo */}
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-espresso/10"
      />
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-10 h-60 w-60 rounded-full border border-espresso/10"
      />

      <div className="relative z-10">
        <span className="text-xs uppercase tracking-[0.3em] text-espresso/60">
          Dove siamo
        </span>

        <h2 className="mt-4 font-display text-4xl md:text-5xl">
          Il nostro atelier
        </h2>
      </div>

      {/* Elemento centrale */}
      <div className="relative flex flex-1 items-center justify-center">
        <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-espresso/20">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-espresso text-ivory">
            <MapPin size={42} strokeWidth={1} />
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <div className="border-t border-espresso/20 pt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-espresso/60">
            Potenza · Basilicata
          </p>

          <p className="mt-2 font-display text-2xl">
            Corso Giuseppe Garibaldi, 30
          </p>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-3 border-b border-espresso pb-2 text-xs uppercase tracking-[0.15em] transition-opacity hover:opacity-60"
          >
            <Navigation size={15} strokeWidth={1.5} />
            Apri le indicazioni
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
