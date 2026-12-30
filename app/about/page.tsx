import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import Brands from "@/components/shared/Brands";
import AboutWedding from "@/components/about/AboutWedding";
import CollectionCTA from "@/components/shared/CollectionCTA";


export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <Brands />
      <AboutWedding />
      <CollectionCTA />
    </>
  );
}