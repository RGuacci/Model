
import Image from "next/image";
import Link from "next/link";

export default function Atelier() {
  return (
    <section className="bg-ivory px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">

        {/* Staff image */}
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src="/images/atelier/staff.jpg"             
            alt="Lo staff di Model Sposi"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Text content */}
        <div className="max-w-xl">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/70">
            Ricerca e sartorialità
          </span>

          <h2 className="mt-5 font-display text-4xl leading-tight text-espresso md:text-5xl">
            La magia del sartoriale
          </h2>

          <p className="mt-7 text-sm leading-8 text-espresso/80 md:text-base">
            C'è qualcosa di speciale in un abito realizzato intorno alla persona che lo indosserà. 
            Le nostre sarte ti seguiranno dalla scelta dei tessuti alla definizione delle linee, fino alla cura di ogni dettaglio. 
          </p>
          <p className="mt-7 text-sm leading-8 text-espresso/80 md:text-base"> 
            Ogni intervento nasce dall'ascolto dei desideri e delle esigenze di chi ci sceglie. Perché un abito può essere bellissimo, ma quando rispecchia davvero chi lo indossa diventa qualcosa di unico.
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
