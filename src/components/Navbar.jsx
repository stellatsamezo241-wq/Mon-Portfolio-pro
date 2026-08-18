import React, { useState, useEffect } from 'react';
import { Download, Sparkles, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'À propos', href: '#about' },
    { name: 'Expérience', href: '#experience' },
    { name: 'Compétences', href: '#skills' },
    { name: 'Formation', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-5 inset-x-0 z-50 flex justify-center px-4 transition-all duration-500">
      <nav
        className={`w-full max-w-4xl rounded-full px-6 py-3 transition-all duration-500 flex items-center justify-between ${
          isScrolled
            ? 'bg-[#0F0F13]/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/80 text-cream'
            : 'bg-white/[0.03] backdrop-blur-md border border-white/5 text-cream'
        }`}
      >
        {/* Logo / Brand */}
        <a href="#hero" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#1E1E26] to-[#0F0F13] border border-gold/30 flex items-center justify-center font-bold text-xs tracking-wider text-gold group-hover:border-gold transition-all duration-300 shadow-md">
            JS
          </div>
          <span className="font-semibold text-sm tracking-tight text-cream group-hover:text-gold transition-colors hidden sm:inline-block">
            Jeanne Stella <span className="text-gold">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-mono text-muted-gray">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-gold transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="magnetic-btn flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-charcoal font-semibold text-xs tracking-wide shadow-gold-glow hover:bg-[#e0b44b] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CV PDF</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-cream hover:text-gold transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 bg-[#1E1E26]/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-center z-50">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-cream hover:text-gold text-sm tracking-wider font-mono uppercase py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
