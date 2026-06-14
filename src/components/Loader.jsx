import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import Logo from './Logo';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const loaderRef = useRef(null);
  const progressFillRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Progress counter animation
    const duration = 2000; // 2 seconds
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Exit animation
      const tl = gsap.timeline({
        onComplete: onComplete
      });

      tl.to(textRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        ease: 'power2.in'
      })
      .to(loaderRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut'
      });
    }
  }, [progress, onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-obsidian-950 flex flex-col items-center justify-center z-[9999]"
    >
      <div ref={textRef} className="flex flex-col items-center max-w-xs w-full px-4">
        {/* Brand Logo - new custom SVG Logo */}
        <div className="flex items-center justify-center mb-8">
          <Logo className="h-10 text-glow-mint animate-pulse-slow" />
        </div>

        {/* Progress bar */}
        <div className="w-full h-[2px] bg-obsidian-900 rounded-full overflow-hidden relative mb-4">
          <div
            ref={progressFillRef}
            className="absolute top-0 bottom-0 left-0 bg-mint shadow-[0_0_10px_#00FF7F] transition-all duration-75"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Progress percentage */}
        <div className="text-sm font-semibold tracking-widest text-mint-400">
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
}
