
import Image from "next/image";
import Link from "next/link";

const collections = [
  {
    title: "Collezione Sposa",
    href: "/sposa",
    image: "/images/collection/bride.png",
    alt: "Abito da sposa della collezione Model Sposi",
  },
  {
    title: "Collezione Sposo",
    href: "/sposo",
    image: "/images/collection/groom.png",
    alt: "Abito elegante da uomo della collezione Model Sposi",
  },
];

export default function Collection() {
  return (
    <section className="bg-ivory px-6 py-24 md:px-12 lg:px-20">
      {/* Section heading */}
      <div className="mb-14 text-center">
        <span className="text-xs uppercase tracking-[0.3em]">
          Le collezioni
        </span>

        <h2 className="mt-4 font-display text-4xl text-espresso md:text-5xl">
          Sposa e Sposo
        </h2>

        <p className="mt-4 text-sm text-espresso/70 md:text-base">
          Due collezioni, un’unica idea di eleganza.
        </p>
      </div>

      {/* Collection cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {collections.map((collection) => (
          <Link
            key={collection.href}
            href={collection.href}
            className="group relative block aspect-4/5 overflow-hidden md:aspect-4/3"
          >
            <Image
              src={collection.image}
              alt={collection.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/35" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-start justify-end p-8 text-white md:p-10">
              <h3 className="font-display text-4xl md:text-5xl">
                {collection.title}
              </h3>

              <span className="mt-6 border-b border-white pb-2 text-xs uppercase tracking-[0.2em]">
                Scopri la collezione
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
