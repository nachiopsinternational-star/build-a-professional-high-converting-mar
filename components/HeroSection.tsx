import React from 'react';
import Link from 'next/link';

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Full-width background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1920&q=80"
        alt="Artisanal chocolate bars with rich, textured surfaces"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Dark overlay to keep text readable */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex h-[70vh] min-h-[480px] flex-col items-center justify-center px-4 text-center">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          Crafted with Passion, Powered by Cacao
        </h1>
        <p className="mt-6 max-w-xl text-lg text-gray-100">
          Small-batch, bean-to-bar chocolates made with premium cacao and
          obsessive craftsmanship.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/products"
            className="rounded-full bg-amber-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-amber-600"
          >
            Shop Now
          </Link>
          <Link
            href="#story"
            className="rounded-full border border-white/60 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;