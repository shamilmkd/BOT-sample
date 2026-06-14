import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, Cpu, Search, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function WhoWeAre() {
  const containerRef = useRef(null);
  const statsRef = useRef([]);
  
  const [stats, setStats] = useState([
    { label: 'Client Satisfaction', current: 0, target: 99, suffix: '%' },
    { label: 'Projects Completed', current: 0, target: 150, suffix: '+' },
    { label: 'SEO Traffic Growth', current: 0, target: 240, suffix: '%' }
  ]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Trigger counter animations
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 75%',
        onEnter: () => {
          stats.forEach((stat, i) => {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: stat.target,
              duration: 2.0,
              ease: 'power1.out',
              onUpdate: () => {
                setStats((prev) => {
                  const updated = [...prev];
                  updated[i].current = Math.floor(obj.val);
                  return updated;
                });
              }
            });
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <Palette size={20} className="text-mint" />,
      title: 'Creative Design',
      desc: 'We design beautiful and intuitive interfaces that reflect your brand identity and provide clean user experiences.'
    },
    {
      icon: <Cpu size={20} className="text-mint" />,
      title: 'Modern Stack',
      desc: 'We build with modern frameworks like Vite, React, and GSAP to deliver fast, secure, and highly animated interfaces.'
    },
    {
      icon: <Search size={20} className="text-mint" />,
      title: 'SEO Optimization',
      desc: 'Our code structure is optimized for SEO rankings, helping search engines crawl and display your site effectively.'
    }
  ];

  return (
    <section
      ref={containerRef}
      className="relative py-24 border-b border-gray-200 dark:border-obsidian-900/50"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side Info */}
        <div className="lg:col-span-6 text-left flex flex-col items-start">
          <span className="text-xs font-bold uppercase tracking-widest text-mint mb-3 block">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-white leading-tight">
            WE ARE CREATIVE MINDS <br className="hidden md:inline" />
            BUILDING THE FUTURE OF THE WEB.
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-xl font-normal leading-relaxed">
            At BOT, we design and build custom web applications. We blend performance-driven technologies with sophisticated designs to solve business problems, create visual impact, and grow brands.
          </p>

          <div className="flex gap-4 items-center">
            <a
              href="#contact"
              className="px-6 py-3 bg-mint text-obsidian-950 font-semibold text-sm rounded-full shadow-[0_4px_14px_rgba(0,255,127,0.3)] hover:bg-mint-400 transition-all duration-300"
            >
              Get in Touch
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-1.5 px-6 py-3 border border-gray-300 dark:border-obsidian-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-obsidian-900/50 rounded-full font-semibold text-sm transition-all"
            >
              Learn More
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Right Side Stats & Pillars */}
        <div className="lg:col-span-6 flex flex-col gap-8 text-left">
          {/* Stat Numbers */}
          <div className="grid grid-cols-3 gap-4 border-b border-gray-200 dark:border-obsidian-900 pb-8">
            {stats.map((stat, i) => (
              <div key={stat.label} ref={(el) => (statsRef.current[i] = el)} className="flex flex-col">
                <span className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-2">
                  {stat.current}
                  <span className="text-mint font-extrabold">{stat.suffix}</span>
                </span>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Three Pillars */}
          <div className="flex flex-col gap-6">
            {features.map((feat) => (
              <div key={feat.title} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-mint/10 border border-mint/20 flex items-center justify-center">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="text-md font-bold text-gray-900 dark:text-white mb-1">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-md">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
