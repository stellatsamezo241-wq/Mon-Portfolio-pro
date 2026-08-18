import React, { useEffect, useRef } from 'react';
import { Sparkles, Terminal, Cpu, Globe, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-animate',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6 relative bg-charcoal">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Tag */}
        <div className="about-animate flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest mb-4">
          <Sparkles className="w-4 h-4" />
          <span>01 / Manifeste & Vision</span>
        </div>

        {/* 2 Column Layout with Vertical Gold Divider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Column: Dramatic Title */}
          <div className="lg:col-span-5 about-animate">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-cream tracking-tight leading-tight">
              Ingénieure <br />
              <span className="font-serif italic font-normal text-gold">Full-Stack & IA</span>
            </h2>
            <p className="font-mono text-xs text-muted-gray mt-4 max-w-sm leading-relaxed">
              Formée par la Silicon Valley. Créatrice de SaaS autonomes. Passionnée par la performance web et les interfaces haute-fidélité.
            </p>
          </div>

          {/* Vertical Divider (Desktop) */}
          <div className="hidden lg:block lg:col-span-1 h-full min-h-[250px] relative">
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-gold via-gold/40 to-transparent" />
          </div>

          {/* Right Column: Narrative Presentation */}
          <div className="lg:col-span-6 about-animate space-y-6 text-cream/90 text-base md:text-lg leading-relaxed font-light">
            <p className="first-letter:text-4xl first-letter:font-serif first-letter:italic first-letter:text-gold first-letter:mr-2 first-letter:float-left">
              Ingénieure Frontend & Full-Stack certifiée par un programme d’élite de la <strong className="text-gold font-semibold">Silicon Valley</strong>, je suis spécialisée dans l'architecture Web moderne, les applications mobiles et le développement de solutions SaaS automatisées.
            </p>

            <p>
              Créatrice du projet <span className="text-cream font-semibold underline decoration-gold underline-offset-4">StellaStore</span>, une boutique en ligne autonome boostée par l’intelligence artificielle, j’associe une rigueur d’ingénierie logicielle avancée à une sensibilité créative et esthétique d’exception.
            </p>

            <p>
              De la conception d'interfaces fluides avec React et Vue.js jusqu'à l'implémentation d'agents d'IA autonomes et l'écriture d'e-books spécialisés, ma vision est simple : transformer des idées complexes en expériences numériques mémorables, cinématiques et performantes.
            </p>

            {/* Key Pillars */}
            <div className="pt-4 grid grid-cols-2 gap-4 font-mono text-xs text-muted-gray">
              <div className="bg-slate-card p-4 rounded-2xl border border-white/5 flex items-center gap-3">
                <Terminal className="w-5 h-5 text-gold shrink-0" />
                <span>Architecture Clean Code</span>
              </div>
              <div className="bg-slate-card p-4 rounded-2xl border border-white/5 flex items-center gap-3">
                <Cpu className="w-5 h-5 text-gold shrink-0" />
                <span>IA Agentique & LLMs</span>
              </div>
              <div className="bg-slate-card p-4 rounded-2xl border border-white/5 flex items-center gap-3">
                <Globe className="w-5 h-5 text-gold shrink-0" />
                <span>Web & Mobile Apps</span>
              </div>
              <div className="bg-slate-card p-4 rounded-2xl border border-white/5 flex items-center gap-3">
                <Rocket className="w-5 h-5 text-gold shrink-0" />
                <span>SaaS & E-Commerce</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
