import React from 'react';
import { Compass, Monitor, Code, Search, Share2, Video, ArrowRight } from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      icon: <Compass className="text-mint w-6 h-6" />,
      title: 'Brand Strategy',
      desc: 'We research your market to craft a compelling brand story, identity guidelines, and positioning strategy.',
      img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=400&q=80'
    },
    {
      icon: <Monitor className="text-mint w-6 h-6" />,
      title: 'Web Design',
      desc: 'Beautifully designed user interfaces crafted for premium visuals, accessibility compliance, and UX research.',
      img: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=400&q=80'
    },
    {
      icon: <Code className="text-mint w-6 h-6" />,
      title: 'Web Development',
      desc: 'High-performance applications built with fast, responsive, and robust coding frameworks.',
      img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80'
    },
    {
      icon: <Search className="text-mint w-6 h-6" />,
      title: 'SEO & Content',
      desc: 'Comprehensive keyword optimization, site audits, and metadata configurations for indexing and visibility.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80'
    },
    {
      icon: <Share2 className="text-mint w-6 h-6" />,
      title: 'Social Media',
      desc: 'Strategy and assets creation to build engagement and consistency across channels.',
      img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=400&q=80'
    },
    {
      icon: <Video className="text-mint w-6 h-6" />,
      title: 'Video Production',
      desc: 'High-quality dynamic visual content, animations, and promotional videos to captivate audiences.',
      img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <section
      id="services"
      className="py-24 border-b border-gray-200 dark:border-obsidian-900/50"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 text-left gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-mint mb-3 block">
              Our Services
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2 leading-tight">
              DIGITAL SOLUTIONS THAT ENGAGE.
            </h2>
            <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-xl">
              We cover all digital touchpoints to elevate your brand value, improve conversion rates, and build robust platforms.
            </p>
          </div>
          
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-6 py-3 border border-mint text-mint hover:bg-mint hover:text-obsidian-950 rounded-full font-bold text-sm transition-all duration-300 self-start md:self-auto"
          >
            Custom Quote
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((svc) => (
            <div
              key={svc.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl glass-light dark:glass-dark border border-gray-200/50 dark:border-obsidian-900 hover:border-mint/30 transition-all duration-300 p-6 text-left hover:shadow-[0_8px_30px_rgb(0,255,127,0.05)]"
            >
              {/* Card BG Hover Image Reveal */}
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                <img src={svc.img} alt={svc.title} className="w-full h-full object-cover filter blur-[2px]" />
              </div>

              <div className="relative z-10 flex flex-col gap-6">
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-mint/10 border border-mint/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {svc.icon}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-mint transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-normal">
                    {svc.desc}
                  </p>
                </div>
              </div>

              {/* Arrow link indicator */}
              <div className="relative z-10 mt-6 flex items-center gap-2 text-xs font-bold text-gray-400 group-hover:text-mint transition-colors">
                <span>LEARN MORE</span>
                <ArrowRight size={12} className="transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
