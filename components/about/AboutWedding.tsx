import Image from "next/image";

export default function AboutWedding() {
  return (
    <section className="border-t border-espresso/15 px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto grid max-w-350 gap-10 md:grid-cols-2 md:items-center md:gap-20 lg:gap-24">

        {/* Content */}
        <div className="flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/60">
            Il mondo del matrimonio
          </span>

          <h2 className="mt-6 font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
            Ogni occasione merita il suo abito.
          </h2>

          <div className="mt-10 space-y-6">
            <p className="text-sm leading-7 text-espresso/75">
              Il matrimonio è uno dei momenti in cui lo stile assume
              un significato speciale. Model Sposi propone collezioni
              dedicate a sposa, sposo e cerimonia, per accompagnare
              ogni cliente nella scelta del proprio abito.
            </p>

            <p className="text-sm leading-7 text-espresso/75">
              Attraverso una consulenza personalizzata, lo staff
              ascolta desideri ed esigenze, offrendo supporto e
              assistenza durante tutte le fasi della scelta.
            </p>

            <p className="text-sm leading-7 text-espresso/75">
              La sartoria interna completa il servizio, con attenzione
              alle modifiche e alla cura dei dettagli, affinché ogni
              abito possa valorizzare chi lo indossa.
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src="/images/about/aboutWedding.jpg"
            alt="Abito da sposa nell'atelier Model Sposi"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}
