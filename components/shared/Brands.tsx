const collections = [
  {
    title: "Collezione Sposa",
    brands: [
      "Eva Lendel",
      "Valentini",
      "Alberto Palatchi",
      "Yolancris",
      "Oksana Mukha",
      "Enzo Ani",
      "Andrea Sedici",
      "Wona",
      "Oliver Martino",
    ],
    duration: "35s",
  },
  {
    title: "Collezione Sposo",
    brands: [
      "Hugo Boss",
      "Scribano",
      "Etro",
      "Luigi Bianchi",
      "Corneliani",
    ],
    duration: "25s",
  },
];

function BrandMarquee({
  brands,
  duration,
}: {
  brands: string[];
  duration: string;
}) {
  return (
    <div className="brand-marquee">
      <div
        className="brand-marquee-track"
        style={{ "--duration": duration } as React.CSSProperties}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            className="brand-marquee-group"
            aria-hidden={group === 1}
          >
            {brands.map((brand) => (
              <span key={brand} className="brand-marquee-item">
                {brand}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Brands() {
  return (
    <section className="bg-ivory px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl  px-5 py-12 md:px-10 md:py-16">
        <div className="mb-12 text-center">
            {/*<span className="text-xs uppercase tracking-[0.3em] text-espresso/60">
              Le firme che abbiamo scelto
            </span>*/}

          <h2 className="mt-4 font-display text-4xl text-espresso md:text-5xl">
            I nostri brand
          </h2>
        </div>

        <div className="space-y-12">
          {collections.map((collection, index) => (
            <div key={collection.title}>
              {index > 0 && (
                <div className="mb-12 border-t border-espresso/15" />
              )}

              <h3 className="mb-8 text-center text-xs uppercase tracking-[0.25em] text-espresso/70">
                {collection.title}
              </h3>

              <BrandMarquee
                brands={collection.brands}
                duration={collection.duration}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}