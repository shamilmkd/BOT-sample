import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Blog', href: '#blog' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? darkMode
            ? 'bg-obsidian-950/80 backdrop-blur-md border-b border-obsidian-900/50 py-3 shadow-lg'
            : 'bg-white/80 backdrop-blur-md border-b border-gray-200/50 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center focus:outline-none focus:ring-2 focus:ring-mint focus:ring-offset-2 rounded"
          aria-label="BOT Agency Home"
        >
          <Logo className="h-6" color={darkMode ? "#7CD3A2" : "#00cc66"} />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-mint hover:after:w-full after:transition-all after:duration-300 ${
                    darkMode
                      ? 'text-gray-300 hover:text-white'
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-mint ${
                darkMode
                  ? 'border-obsidian-800 text-gray-300 hover:text-mint hover:bg-obsidian-900/50'
                  : 'border-gray-200 text-gray-600 hover:text-mint hover:bg-gray-100'
              }`}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* CTA Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-5 py-2 bg-mint text-obsidian-950 font-semibold text-sm rounded-full shadow-[0_4px_14px_rgba(0,255,127,0.3)] hover:shadow-[0_6px_20px_rgba(0,255,127,0.5)] hover:bg-mint-400 focus:outline-none focus:ring-2 focus:ring-mint focus:ring-offset-2 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Contact
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button & Theme Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full border transition-all duration-300 ${
              darkMode
                ? 'border-obsidian-800 text-gray-300'
                : 'border-gray-200 text-gray-600'
            }`}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button
            onClick={toggleMenu}
            className={`p-2 rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-mint ${
              darkMode
                ? 'border-obsidian-800 text-gray-300 hover:bg-obsidian-900/50'
                : 'border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 top-[60px] z-40 transition-all duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={toggleMenu}
        />
        <div
          className={`absolute top-0 right-0 w-72 h-[calc(100vh-60px)] shadow-2xl transition-transform duration-300 transform p-6 flex flex-col justify-between ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          } ${darkMode ? 'bg-obsidian-950 border-l border-obsidian-900' : 'bg-white border-l border-gray-100'}`}
        >
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={toggleMenu}
                  className={`text-lg font-semibold tracking-wide block py-2 transition-colors ${
                    darkMode ? 'text-gray-200 hover:text-mint' : 'text-gray-800 hover:text-mint'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={toggleMenu}
            className="w-full inline-flex items-center justify-center gap-2 py-3 bg-mint text-obsidian-950 font-bold text-center rounded-xl shadow-[0_4px_14px_rgba(0,255,127,0.3)] hover:bg-mint-400 transition-colors"
          >
            Contact Us
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </nav>
  );
}
