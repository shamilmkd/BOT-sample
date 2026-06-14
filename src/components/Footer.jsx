import React from 'react';
import { ArrowUp } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-16 bg-obsidian-950 dark:bg-obsidian-950 text-gray-400 border-t border-gray-200 dark:border-obsidian-900/50">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-start text-left">
        {/* Brand Block */}
        <div className="md:col-span-5 flex flex-col items-start gap-4">
          <a href="#home" className="flex items-center">
            <Logo className="h-6" color="#7CD3A2" />
          </a>
          <p className="text-sm max-w-sm text-gray-550 dark:text-gray-400 leading-relaxed font-normal mt-2">
            We build your brand's digital future by designing custom layouts, high-performance animations, and engaging interactive 3D elements.
          </p>
          <div className="flex gap-4 mt-2">
            {/* Facebook SVG */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-gray-100 dark:bg-obsidian-900 hover:bg-mint/10 border border-gray-200 dark:border-obsidian-850 hover:border-mint/30 flex items-center justify-center text-gray-500 hover:text-mint transition-all"
              aria-label="Facebook page"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </a>
            {/* Twitter/X SVG */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-gray-100 dark:bg-obsidian-900 hover:bg-mint/10 border border-gray-200 dark:border-obsidian-850 hover:border-mint/30 flex items-center justify-center text-gray-500 hover:text-mint transition-all"
              aria-label="Twitter account"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* Instagram SVG */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full bg-gray-100 dark:bg-obsidian-900 hover:bg-mint/10 border border-gray-200 dark:border-obsidian-850 hover:border-mint/30 flex items-center justify-center text-gray-500 hover:text-mint transition-all"
              aria-label="Instagram profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Links Column 1 - Company */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest">
            Company
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm font-medium">
            <li><a href="#home" className="hover:text-mint transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-mint transition-colors">About</a></li>
            <li><a href="#services" className="hover:text-mint transition-colors">Services</a></li>
            <li><a href="#blog" className="hover:text-mint transition-colors">Blog</a></li>
          </ul>
        </div>

        {/* Links Column 2 - Legal */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest">
            Legal
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm font-medium">
            <li><a href="#privacy" className="hover:text-mint transition-colors">Privacy Policy</a></li>
            <li><a href="#terms" className="hover:text-mint transition-colors">Terms of Service</a></li>
            <li><a href="#cookies" className="hover:text-mint transition-colors">Cookie Policy</a></li>
          </ul>
        </div>

        {/* Links Column 3 - Contact */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-widest">
            Contact
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm font-medium">
            <li>
              <a href="mailto:hello@botagency.com" className="hover:text-mint transition-colors">
                hello@botagency.com
              </a>
            </li>
            <li>
              <a href="tel:+1234567890" className="hover:text-mint transition-colors">
                +1 234 567 890
              </a>
            </li>
            <li>
              <span className="leading-relaxed">
                123 Street Name, NY, USA
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-200 dark:border-obsidian-900/40 flex flex-col sm:flex-row justify-between items-center gap-6">
        <p className="text-xs text-gray-500 font-medium">
          &copy; {new Date().getFullYear()} BOT Agency. All rights reserved.
        </p>

        <button
          onClick={handleScrollTop}
          className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-200 dark:border-obsidian-900 bg-glass-light dark:bg-glass-dark text-xs font-bold uppercase tracking-wider rounded-full hover:border-mint/55 text-gray-500 hover:text-mint transition-all focus:outline-none focus:ring-2 focus:ring-mint"
          aria-label="Back to top"
        >
          Back To Top
          <ArrowUp size={12} />
        </button>
      </div>
    </footer>
  );
}
