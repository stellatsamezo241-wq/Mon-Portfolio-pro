import React, { useEffect, useRef } from 'react';
import { Download, Mail, ArrowDown, Sparkles, Code2, Award, Zap } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-animate',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.2,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 pt-24 pb-12 gold-glow-bg overflow-hidden"
    >
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold/10 pointer-events-none blur-sm animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-white/[0.02] pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Profile Avatar Frame */}
        <div className="hero-animate mb-6 relative group cursor-pointer">
          <div className="w-36 h-36 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-tr from-gold via-white/20 to-gold/40 shadow-gold-glow transition-transform duration-500 group-hover:scale-105">
            <div className="w-full h-full rounded-full bg-slate-card flex flex-col items-center justify-center border border-charcoal overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
              <span className="font-serif italic font-bold text-4xl text-gold tracking-widest">JS</span>
              <span className="text-[10px] font-mono uppercase text-muted-gray tracking-widest mt-1">Stella Tech</span>
            </div>
          </div>
          {/* Badge Silicon Valley */}
          <div className="absolute -bottom-2 -right-2 bg-charcoal border border-gold/50 text-gold text-[11px] font-mono px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-gold animate-spin" style={{ animationDuration: '6s' }} />
            <span>Silicon Valley Cert.</span>
          </div>
        </div>

        {/* Massive Bold Name */}
        <h1 className="hero-animate text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-cream mb-4 uppercase leading-[1.1]">
          AKAFACK TSAMEZO <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cream via-cream to-gold">
            Jeanne Stella
          </span>
        </h1>

        {/* Dramatic Golden Serif Title */}
        <p className="hero-animate font-serif italic text-xl sm:text-2xl md:text-3xl text-gold mb-8 max-w-3xl font-normal leading-relaxed">
          Développeuse Web & Mobile | Créatrice de SaaS & IA Agentique
        </p>

        {/* Monospace Quick Stats Badges */}
        <div className="hero-animate flex flex-wrap justify-center items-center gap-3 sm:gap-6 font-mono text-xs text-muted-gray mb-10 bg-white/[0.02] border border-white/10 rounded-full px-6 py-3 backdrop-blur-md">
          <span className="flex items-center gap-2 text-cream font-medium">
            <Award className="w-4 h-4 text-gold" /> [3+] Ans d'Expérience
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="flex items-center gap-2 text-cream font-medium">
            <Code2 className="w-4 h-4 text-gold" /> [10+] Projets Déployés
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="flex items-center gap-2 text-cream font-medium">
            <Zap className="w-4 h-4 text-gold" /> [SaaS] StellaStore & IA
          </span>
        </div>

        {/* CTAs */}
        <div className="hero-animate flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#contact"
            className="magnetic-btn w-full sm:w-auto px-8 py-4 rounded-full bg-gold text-charcoal font-bold text-sm tracking-wide shadow-gold-glow flex items-center justify-center gap-3 group"
          >
            <span>Télécharger mon CV</span>
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            className="magnetic-btn w-full sm:w-auto px-8 py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-cream border border-white/15 hover:border-gold/50 font-semibold text-sm tracking-wide flex items-center justify-center gap-3 backdrop-blur-md transition-all"
          >
            <Mail className="w-4 h-4 text-gold" />
            <span>Me Contacter</span>
          </a>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-gray hover:text-gold transition-colors flex flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-widest"
      >
        <span>Scroll</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-gold" />
      </a>
    </section>
  );
}
