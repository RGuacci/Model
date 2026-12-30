import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative isolate flex min-h-[65svh] items-center justify-center overflow-hidden">

      {/* Background */}
      <Image
        src="/images/about/aboutHero.png"
        alt="Abito da sposa esposto nell'atelier"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[center_35%]"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
        <span className="text-xs uppercase tracking-[0.3em]">
          Model Sposi · Atelier
        </span>

        <h1 className="mt-6 font-display text-5xl md:text-7xl">
          Il mondo Model Sposi.
        </h1>
      </div>

    </section>
  );
}
