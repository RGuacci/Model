import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[85svh] items-center justify-center overflow-hidden">

      {/* Background */}
      <Image
        src="/images/home/hero.jpg"
        alt="Collezione bridal Model"
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
        <h1 className="font-display text-5xl md:text-7xl">
          Eleganza di un momento unico.
        </h1>

        <Link
          href="/sposa"
          className="mt-10 inline-block border border-white px-8 py-4 text-xs tracking-[0.2em] uppercase transition-colors hover:bg-white hover:text-espresso"
        >
          Scopri le collezioni
        </Link>
      </div>

      {/* Scroll indicator */}
      {/*<div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white">
        <span className="text-[10px] tracking-[0.25em]">
          SCROLL
        </span>
      </div>*/}

    </section>
  );
}