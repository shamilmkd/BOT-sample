import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const list = [
    {
      text: "The team at BOT is incredible. They transformed our brand identity, built a highly performant custom site, and delivered exactly what we needed. Highly recommended!",
      author: "Rajesh K.",
      role: "Founder, Ostello",
      color: "text-yellow-500"
    },
    {
      text: "Exceptional design and performance. The inclusion of responsive mobile layouts and custom animations makes our site stand out. Our SEO traffic grew by 240% post-launch.",
      author: "Sarah M.",
      role: "Marketing Director, Al-Shifa",
      color: "text-emerald-500"
    },
    {
      text: "Communication was superb and delivery was lightning fast. The custom Three.js elements and GSAP micro-animations add a premium touch that wowed our executive stakeholders.",
      author: "John D.",
      role: "Tech Lead, Porsche",
      color: "text-blue-500"
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  return (
    <section className="py-24 border-b border-gray-200 dark:border-obsidian-900/50 overflow-hidden relative">
      {/* Background glowing circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-radial-gradient dark:opacity-40 opacity-10 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header Block */}
        <div className="flex items-end justify-between mb-16 text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-mint mb-3 block">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
              WHAT OUR CLIENTS SAY.
            </h2>
          </div>

          {/* Carousel Arrows */}
          <div className="flex gap-3">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-gray-200 dark:border-obsidian-900 bg-glass-light dark:bg-glass-dark hover:border-mint/55 text-gray-600 dark:text-gray-400 hover:text-mint flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-mint"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-gray-200 dark:border-obsidian-900 bg-glass-light dark:bg-glass-dark hover:border-mint/55 text-gray-600 dark:text-gray-400 hover:text-mint flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-mint"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Slider Wrapper */}
        <div className="relative min-h-[260px] md:min-h-[220px]">
          {list.map((item, index) => {
            const isActive = currentIndex === index;
            return (
              <div
                key={index}
                className={`absolute inset-0 flex flex-col justify-between text-left transition-all duration-500 ease-in-out transform ${
                  isActive
                    ? 'opacity-100 translate-x-0 pointer-events-auto scale-100'
                    : 'opacity-0 translate-x-12 pointer-events-none scale-95'
                }`}
              >
                <div className="glass-light dark:glass-dark border border-gray-200/50 dark:border-obsidian-900 rounded-3xl p-8 shadow-xl flex gap-6 items-start">
                  <div className="hidden sm:flex flex-shrink-0 w-12 h-12 rounded-full bg-mint/10 border border-mint/20 items-center justify-center text-mint">
                    <Quote size={20} />
                  </div>

                  <div className="flex-grow">
                    <p className="text-base md:text-xl text-gray-700 dark:text-gray-200 italic font-medium leading-relaxed mb-6">
                      "{item.text}"
                    </p>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-md font-bold text-gray-900 dark:text-white">
                          {item.author}
                        </h4>
                        <p className={`text-xs font-bold uppercase tracking-wider ${item.color} mt-1`}>
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Indicator dots */}
        <div className="flex justify-center gap-2 mt-8">
          {list.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none ${
                currentIndex === i
                  ? 'bg-mint w-6'
                  : 'bg-gray-300 dark:bg-obsidian-800 hover:bg-mint/50'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
