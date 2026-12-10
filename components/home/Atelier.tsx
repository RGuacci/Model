
import Image from "next/image";
import Link from "next/link";

export default function Atelier() {
  return (
    <section className="bg-ivory px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">

        {/* Staff image */}
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src="/images/atelier/staff.png"             
            alt="Lo staff di Model Sposi"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Text content */}
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/70">
            Model Sposi · Potenza
          </span>

          <h2 className="mt-5 font-display text-4xl leading-tight text-espresso md:text-5xl">
            L'eleganza, secondo il tuo stile.
          </h2>

          <p className="mt-7 text-sm leading-8 text-espresso/80 md:text-base">
            La ricerca di collezioni raffinate incontra la cura del lavoro
            sartoriale. Realizziamo abiti su misura e personalizziamo
            creazioni esistenti, con attenzione a vestibilità, tessuti
            e dettagli.
          </p>

          <Link
            href="/atelier"
            className="mt-9 inline-block border-b border-espresso pb-2 text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-60"
          >
            Scopri il nostro atelier
          </Link>
        </div>

      </div>
    </section>
  );
}
