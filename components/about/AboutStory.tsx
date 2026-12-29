import Image from "next/image";

export default function AboutStory() {
  return (
    <section className="border-t border-espresso/15 px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto grid max-w-350 gap-10 md:grid-cols-2 md:items-center md:gap-20 lg:gap-24">

        {/* Image */}
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src="/images/about/logoModel.png"
            alt="Logo Model Sposi"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/60">
            Model Sposi · Stile e ricerca
          </span>

          <h2 className="mt-6 font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
            Lo stile, in ogni sua espressione.
          </h2>

          <div className="mt-10 space-y-6">
            <p className="text-sm leading-7 text-espresso/75">
              Model Sposi è uno store dedicato all'eleganza e alla ricerca
              dello stile personale, con una selezione di proposte per
              uomo e donna.
            </p>

            <p className="text-sm leading-7 text-espresso/75">
              Dal casual al ricercato, ogni proposta nasce da una
              particolare attenzione alla qualità, allo stile e
              all'identità di chi la indossa.
            </p>

            <p className="text-sm leading-7 text-espresso/75">
              Il nostro staff offre consulenza personalizzata per
              valorizzare l'immagine di ogni cliente e accompagnarlo
              nella scelta del look più adatto alla propria personalità.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
