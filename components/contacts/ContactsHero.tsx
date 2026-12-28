import Image from "next/image";

export default function ContactsHero() {
  return (
    <section className="border-t border-espresso/15 px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center lg:gap-24">

        {/* Immagine */}
        <div className="relative aspect-4/5 overflow-hidden">
          <Image
            src="/images/contacts/contactsHero.jpg"
            alt="Sposa con abito da cerimonia nell'atelier"
            fill
            preload
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Testo */}
        <div className="flex flex-col justify-center">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/60">
            Model Sposi · Atelier
          </span>

          <h1 className="mt-6 font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
            Il tuo sogno,
            <br />
            il nostro atelier.
          </h1>

          <div className="mt-10 space-y-6">
            {[
              {
                title: "Consulenza dedicata",
                description: "Un percorso pensato per ascoltare i tuoi desideri.",
              },
              {
                title: "Abiti da provare",
                description: "Troviamo insieme l'abito che ti rappresenta.",
              },
              {
                title: "Emozioni da vivere",
                description: "Ogni dettaglio contribuisce a rendere speciale il tuo momento.",
              },
            ].map((item) => (
              <div key={item.title} className="border-b border-espresso/15 pb-5">
                <h2 className="font-display text-2xl">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-espresso/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
