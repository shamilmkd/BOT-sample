import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Banner() {
  return (
    <section className="py-20 relative overflow-hidden bg-radial-gradient dark:opacity-100 opacity-90 border-b border-gray-200 dark:border-obsidian-900/50">
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <span className="text-xs font-bold uppercase tracking-widest text-mint mb-4">
          Collaboration
        </span>
        
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight max-w-4xl">
          FROM IDEAS TO IMPACTFUL <br className="hidden md:inline" />
          DIGITAL EXPERIENCES.
        </h2>
        
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-xl font-normal leading-relaxed">
          Ready to transform your brand? Let's build a customized solution matching your requirements.
        </p>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-mint text-obsidian-950 font-bold rounded-full shadow-[0_4px_20px_rgba(0,255,127,0.4)] hover:shadow-[0_6px_28px_rgba(0,255,127,0.6)] hover:bg-mint-400 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Let's Work Together
          <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}
