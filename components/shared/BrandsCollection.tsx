import Image from "next/image";
import Link from "next/link";
import type { BridalBrand } from "@/data/collections/types";

type BrandsCollectionProps = {
  brands: BridalBrand[];
  basePath: string;
};

export default function BrandsCollection({
  brands,
  basePath,
}: BrandsCollectionProps) {
  return (
    <section className="bg-ivory px-6 py-16 md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto max-w-350">

        <div className="mb-12 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/70">
            Le nostre collezioni
          </span>

          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            I nostri brand
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`${basePath}/${brand.id}`}
              className="group"
            >
              <div className="relative aspect-4/5 overflow-hidden bg-[#EAE4DA]">
                <Image
                  src={brand.cover}
                  alt={`Collezione ${brand.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <h3 className="font-display text-2xl">
                  {brand.name}
                </h3>

                <span className="border-b border-espresso pb-1 text-xs uppercase tracking-[0.15em] transition-opacity group-hover:opacity-60">
                  Scopri il brand
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}