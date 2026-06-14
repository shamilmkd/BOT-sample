import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Play, ArrowRight } from 'lucide-react';
import ThreeCanvas from './ThreeCanvas';

export default function Hero() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    // GSAP Entry Animation
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
      );

      gsap.fromTo(
        canvasRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out', delay: 0.5 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-radial-gradient dark:opacity-100 opacity-30 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-radial-gradient dark:opacity-70 opacity-20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        {/* Left Side Content */}
        <div ref={textRef} className="lg:col-span-7 flex flex-col text-left">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-mint border border-mint/20 bg-mint/5 mb-6 self-start">
            Digital Agency Partner
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6 text-gray-900 dark:text-white">
            BUILD YOUR BRAND'S <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint via-mint-300 to-green-400">
              DIGITAL FUTURE
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-xl font-normal leading-relaxed">
            We build high-performance digital products, immersive 3D experiences, and result-driven marketing strategies that scale your business.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-mint text-obsidian-950 font-bold rounded-full shadow-[0_4px_20px_rgba(0,255,127,0.4)] hover:shadow-[0_6px_28px_rgba(0,255,127,0.6)] hover:bg-mint-400 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Started
              <ArrowRight size={18} />
            </a>

            <a
              href="#blog"
              className="inline-flex items-center gap-2 px-8 py-4 border border-gray-300 dark:border-obsidian-800 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-obsidian-900/50 rounded-full font-bold transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-mint/10 text-mint">
                <Play size={12} fill="currentColor" />
              </span>
              Watch Video
            </a>
          </div>
        </div>

        {/* Right Side 3D Canvas */}
        <div ref={canvasRef} className="lg:col-span-5 flex justify-center w-full relative">
          <div className="w-full max-w-[450px] aspect-square relative z-10">
            {/* Glossy card border framing the 3D canvas */}
            <div className="absolute inset-0 bg-gradient-to-tr from-mint/10 to-transparent rounded-3xl blur-md -z-10" />
            <div className="w-full h-full glass-light dark:glass-dark rounded-3xl overflow-hidden shadow-2xl p-4">
              <ThreeCanvas />
            </div>
          </div>
        </div>
      </div>

      {/* Mouse/Scroll down indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10">
        <div className="w-6 h-10 rounded-full border-2 border-gray-400 dark:border-obsidian-800 flex justify-center p-1.5">
          <div className="w-1.5 h-2 rounded-full bg-mint animate-bounce" />
        </div>
        <span className="text-[10px] uppercase tracking-widest font-semibold text-gray-500">
          Scroll Down
        </span>
      </div>
    </section>
  );
}
