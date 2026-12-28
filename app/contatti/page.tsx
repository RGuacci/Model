import ContactsHero from "@/components/contacts/ContactsHero";
import ContactsDetails from "@/components/contacts/ContactsDetails";
import AtelierMap from "@/components/shared/AtelierMap";

export default function ContattiPage() {
  return (
    <main>
      {/* Hero */}
      <ContactsHero />
      
      {/* Contatti */}
      <section className="border-t border-espresso/15 px-6 py-20 md:px-12 lg:px-20">
       <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 md:items-center lg:gap-24">
          <ContactsDetails />
          <AtelierMap />
        </div>
      </section>
    </main>
  );
}
