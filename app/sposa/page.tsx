import SposaHero from "@/components/sposa/SposaHero";
import BrandsCollection from "@/components/shared/BrandsCollection";
import { bridalBrands } from "@/data/collections/sposa";

export default function SposaPage() {
  return (
    <main>
      <SposaHero />
      <BrandsCollection
        brands={bridalBrands}
        basePath="/sposa"
      />
    </main>
  );
}