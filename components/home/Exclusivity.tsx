
import Image from "next/image";

export default function Exclusivity() {
  return (
    <section className="bg-ivory px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto grid max-w-350 grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-20 lg:gap-24">

        {/* Image */}
        <div className="relative aspect-4/5 overflow-hidden md:order-1">
          <Image
            src="/images/atelier/exclusivity.jpg"
            alt="Dettagli sartoriali di un abito da sposa"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Text content */}
        <div className="md:order-2">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/70">
            MODEL SPOSI · POTENZA
          </span>

          <h2 className="mt-5 font-display text-4xl leading-tight text-espresso md:text-5xl">
            L'eleganza e la nostra selezione
          </h2>

          <p className="mt-7 text-sm leading-8 text-espresso/80 md:text-base">
            Model Sposi è un punto di riferimento per chi desidera trovare l'abito perfetto per il proprio giorno speciale.
            Nel nostro atelier proponiamo collezioni sposa e sposo selezionate con attenzione, frutto della ricerca di stilisti, tessuti e linee capaci di interpretare stili e personalità differenti.
          </p>

          <p className="mt-4 text-sm leading-8 text-espresso/80 md:text-base">
            Il nostro staff ti accompagna nella scelta con professionalità e competenza, aiutandoti a individuare l'abito che più ti rappresenta.
            Un percorso fatto di ascolto, attenzione e cura, per vivere ogni momento con la serenità di sentirsi nel posto giusto.
          </p>
        </div>
     </div>
    </section>
  );
}
