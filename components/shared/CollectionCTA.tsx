import Link from "next/link";

export default function CollectionCTA() {
  return (
    <section className="px-6 py-20 text-center md:py-24">
      <div className="mx-auto max-w-2xl">
        <span className="text-xs uppercase tracking-[0.3em] text-espresso/60">
          Model Sposi · Atelier
        </span>

        <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
          Trova l'abito perfetto per te.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-espresso/70">
          Ti aspettiamo in atelier per scoprire le collezioni e trovare
          insieme l'abito che hai sempre spgnato.
        </p>

        <Link
          href="/contatti"
          className="mt-8 inline-flex border border-espresso px-8 py-4 text-xs uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-espresso hover:text-ivory"
        >
          Contattaci
        </Link>
      </div>
    </section>
  );
}