'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    title: 'Step Into Style',
    subtitle: 'Premium Footwear for the Modern Man',
    cta: 'Shop New Arrivals',
    href: '/category/sneakers?sort=newest',
    bg: 'from-primary via-primary/95 to-primary/90',
    accent: 'accent',
    image: '/672299948_18088146197583810_8028823624891738088_n.jpg',
  },
  {
    id: 2,
    title: 'Summer Collection 2026',
    subtitle: 'Light, Breathable & Stylish',
    cta: 'Explore Sandals',
    href: '/category/sandals',
    bg: 'from-amber-900 via-amber-800 to-amber-700',
    accent: 'amber-300',
    image: '/670951427_17952623010126514_8497375242597238487_n.jpg',
  },
  {
    id: 3,
    title: 'Formal Elegance',
    subtitle: 'Make a Statement with Every Step',
    cta: 'View Collection',
    href: '/category/formal',
    bg: 'from-zinc-900 via-zinc-800 to-zinc-700',
    accent: 'white',
    image: '/670269410_18077127335450293_7161476779507584400_n.jpg',
  },
  {
    id: 4,
    title: 'Up to 40% Off',
    subtitle: 'Limited Time Sale on Best Sellers',
    cta: 'Shop Sale',
    href: '/category/sneakers?sort=price-asc',
    bg: 'from-red-900 via-red-800 to-red-700',
    accent: 'red-300',
    image: '/656340383_18170769973397774_8283922884031109400_n.jpg',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="relative h-[60vh] sm:h-[70vh] lg:h-[80vh] min-h-[400px] max-h-[700px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg} opacity-90 z-10`} />
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="relative z-20 h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
                <div className="max-w-lg">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight animate-slide-up">
                    {slide.title}
                  </h1>
                  <p className="text-lg sm:text-xl text-gray-300 mt-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    {slide.subtitle}
                  </p>
                  <Link
                    href={slide.href}
                    className="inline-flex items-center mt-8 px-8 py-3.5 bg-white text-primary font-semibold rounded-full hover:bg-accent hover:text-white transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: '0.2s' }}
                  >
                    {slide.cta}
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-300 rounded-full ${
              index === current ? 'w-8 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
