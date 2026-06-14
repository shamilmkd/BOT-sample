import React from 'react';

export default function TrustedBrands() {
  const brands = [
    {
      name: 'Porsche',
      logo: (
        <svg className="h-6 opacity-60 hover:opacity-100 transition-opacity fill-current" viewBox="0 0 100 24" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="18" fontSize="16" fontWeight="900" letterSpacing="6" fontFamily="sans-serif">PORSCHE</text>
        </svg>
      )
    },
    {
      name: 'Ostello',
      logo: (
        <svg className="h-7 opacity-60 hover:opacity-100 transition-opacity fill-current text-yellow-500" viewBox="0 0 100 24" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="18" fontSize="18" fontWeight="800" letterSpacing="1" fontFamily="cursive, sans-serif">Ostello</text>
        </svg>
      )
    },
    {
      name: 'Al-Shifa',
      logo: (
        <svg className="h-6 opacity-60 hover:opacity-100 transition-opacity fill-current text-emerald-600" viewBox="0 0 100 24" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="18" fontSize="16" fontWeight="700" letterSpacing="2" fontFamily="serif">AL-SHIFA</text>
        </svg>
      )
    },
    {
      name: 'Bonland',
      logo: (
        <svg className="h-6 opacity-60 hover:opacity-100 transition-opacity fill-current text-red-600" viewBox="0 0 100 24" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="18" fontSize="17" fontWeight="bold" letterSpacing="1" fontFamily="monospace">BONLAND</text>
        </svg>
      )
    },
    {
      name: 'Veloce',
      logo: (
        <svg className="h-6 opacity-60 hover:opacity-100 transition-opacity fill-current text-cyan-500" viewBox="0 0 100 24" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="18" fontSize="16" fontWeight="800" letterSpacing="3" fontFamily="sans-serif">VELOCE</text>
        </svg>
      )
    },
    {
      name: 'Zenith',
      logo: (
        <svg className="h-6 opacity-60 hover:opacity-100 transition-opacity fill-current" viewBox="0 0 100 24" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="18" fontSize="16" fontWeight="bold" letterSpacing="4" fontFamily="sans-serif">ZENITH</text>
        </svg>
      )
    }
  ];

  return (
    <section className="py-12 border-y border-gray-200 dark:border-obsidian-900/50 bg-gray-50/50 dark:bg-obsidian-950/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <h2 className="text-xs font-bold uppercase tracking-widest text-center text-gray-500 dark:text-gray-400">
          TRUSTED BY GROWING BRANDS
        </h2>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 dark:from-obsidian-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 dark:from-obsidian-950 to-transparent z-10 pointer-events-none" />

        {/* Rolling Marquee Loop */}
        <div className="flex gap-20 py-2 items-center shrink-0 animate-marquee min-w-full">
          {/* First iteration */}
          {brands.map((brand, i) => (
            <div key={`${brand.name}-${i}`} className="text-gray-400 dark:text-gray-600 transition-all flex items-center">
              {brand.logo}
            </div>
          ))}
          {/* Second iteration (for seamless looping) */}
          {brands.map((brand, i) => (
            <div key={`${brand.name}-dup-${i}`} className="text-gray-400 dark:text-gray-600 transition-all flex items-center">
              {brand.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
