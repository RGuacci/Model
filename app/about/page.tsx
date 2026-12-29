import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import Brands from "@/components/shared/Brands";
import AboutWedding from "@/components/about/AboutWedding";


export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <Brands />
      <AboutWedding />
    </main>
  );
}