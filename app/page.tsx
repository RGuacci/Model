import Hero from "@/components/home/Hero"
import Collection from "@/components/home/Collection"
import Atelier from "@/components/home/Atelier"
import Exclusivity from "@/components/home/Exclusivity"
import Brands from "@/components/shared/Brands"
import ContactBanner from "@/components/home/ContactBanner"

export default function Home() {
  return (
    <>
      <Hero />
      <Collection />
      <Exclusivity />
      <Atelier />
      <Brands />
      <ContactBanner />
      
    </>
  )
}