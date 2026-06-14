import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate cards on scroll
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: 'Experienced Team',
      desc: 'Our specialists bring years of expertise in design, development, and strategy to build products that deliver business results.',
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Tailored Solutions',
      desc: 'No templates. We construct customized solutions that perfectly fit your specific brand identity, goals, and customer needs.',
      img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Proven Track Record',
      desc: 'From startups to enterprise clients, we consistently deliver high-performance solutions that elevate brands in the digital landscape.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Ongoing Support',
      desc: 'We are your long-term digital growth partners, providing ongoing maintenance, optimization, and scaling as you expand.',
      img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    }
  ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-24 overflow-hidden border-b border-gray-200 dark:border-obsidian-900/50"
    >
      {/* Background large watermark text */}
      <div className="absolute right-10 bottom-10 z-0 select-none opacity-5 dark:opacity-[0.03] pointer-events-none">
        <span className="text-[20rem] font-black tracking-tighter">BOT</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header Block */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-mint mb-3 block">
            Why Choose Us?
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-white leading-tight">
            WE ARE THE TEAM THAT <br className="hidden md:inline"/>
            BUILDS DIGITAL DOMINANCE.
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400">
            We merge design sophistication with technical expertise to build responsive digital interfaces. Our goal is to create products that engage your customers and scale smoothly as you grow.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              ref={(el) => (cardsRef.current[i] = el)}
              className="group flex flex-col glass-light dark:glass-dark rounded-2xl overflow-hidden hover:border-mint/30 hover:shadow-[0_8px_30px_rgb(0,255,127,0.1)] transition-all duration-300 transform hover:-translate-y-2 border border-gray-200/50 dark:border-obsidian-900"
            >
              {/* Card Image */}
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex-grow flex flex-col justify-between text-left">
                <div>
                  <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white group-hover:text-mint transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
