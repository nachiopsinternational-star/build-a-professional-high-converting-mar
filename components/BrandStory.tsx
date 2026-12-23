import React from 'react';
import Image from 'next/image';

const BrandStory: React.FC = () => {
  return (
    <section id="story" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/bean-to-bar.jpg"
                alt="Artisanal chocolate making process from bean to bar"
                className="w-full h-full object-cover"
                width={600}
                height={800}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-amber-900 text-white p-6 rounded-xl shadow-lg hidden md:block">
              <p className="text-3xl font-bold">100%</p>
              <p className="text-sm text-amber-100">Single Origin</p>
            </div>
          </div>
          <div>
            <span className="text-amber-700 font-semibold uppercase tracking-wider text-sm">
              Our Philosophy
            </span>
            <h2 className="mt-2 text-4xl font-bold text-stone-900 tracking-tight">
              From Bean to Bar
            </h2>
            <p className="mt-4 text-lg text-stone-600 leading-relaxed">
              We believe that great chocolate starts with great cacao. Our journey begins in the
              sun-drenched farms of Ecuador and Ghana, where we partner directly with farmers to
              source the finest heirloom cacao beans.
            </p>
            <p className="mt-4 text-lg text-stone-600 leading-relaxed">
              In our small-batch workshop, each bean is carefully roasted, stone-ground, and
              conched for 72 hours to achieve a silky-smooth texture and complex flavor profile.
              No shortcuts, no artificial flavors—just pure, artisanal craftsmanship.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-900">15+</div>
                <div className="text-sm text-stone-500">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-900">50+</div>
                <div className="text-sm text-stone-500">Unique Flavors</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-900">100%</div>
                <div className="text-sm text-stone-500">Natural Ingredients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;