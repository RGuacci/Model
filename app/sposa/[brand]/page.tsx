import { bridalBrands } from "@/data/collections/sposa";
import { notFound } from "next/navigation";
import ModelsGallery from "@/components/shared/ModelsGallery";
import Link from "next/link";
import { Suspense } from "react";
import CollectionCTA from "@/components/shared/CollectionCTA";

type BrandPageProps = {
  params: Promise<{
    brand: string;
  }>;
};

export function generateStaticParams() {
  return bridalBrands.map((brand) => ({
    brand: brand.id,
  }));
}

export default function BrandPage({ params }: BrandPageProps) {
  return (
    <Suspense fallback={null}>
      <BrandPageContent params = {params} />
    </Suspense>
   )
}

async function BrandPageContent({ params }: BrandPageProps) {
  const { brand } = await params;

  const selectedBrand = bridalBrands.find((item) => item.id === brand);

  if (!selectedBrand) {
    notFound()
  }

  
  return (
    <main>
      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-20">
        <div className="mx-auto flex max-w-350 flex-col items-center text-center">
  
          <Link
            href="/sposa"
            className="mb-8 inline-flex items-center gap-2 text-l uppercase tracking-[0.2em] text-espresso/70 transition-opacity hover:opacity-50"
          >
            <span aria-hidden="true">←</span>
            Torna ai brand
          </Link>
      
          <span className="text-[15px] uppercase tracking-[0.35em] text-espresso/60">
            Model Sposi · Bridal Collection
          </span>
      
          <h1 className="mt-7 font-display text-5xl leading-tight md:text-7xl">
            {selectedBrand.name}
          </h1>
      
          <div className="my-7 h-px w-12 bg-espresso/40" />
      
          <p className="max-w-xl text-sm leading-8 text-espresso/70 md:text-base">
            {selectedBrand.description}
          </p>
      
        </div>
      </section>
  
      {/* Galleria modelli*/}
  
      <ModelsGallery
      models = {selectedBrand.models}
      brandName = {selectedBrand.name}
      />
  
      <CollectionCTA />  
      
    </main>
  )
  
}




