import React, { useEffect, useRef } from 'react';
import { Briefcase, Sparkles, Calendar, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);

  const experiences = [
    {
      period: '2024 — PRÉSENT',
      role: 'Fondatrice & Lead Dev SaaS IA',
      company: 'StellaStore — Plateforme E-Commerce Autonome',
      description:
        'Conception complète, intégration et déploiement en production d’une plateforme d’e-commerce intelligente et fonctionnelle. Mise en œuvre d’agents IA pour l’automatisation des recommandations produits et de la relation client.',
      tags: ['SaaS Autonome', 'IA Agentique', 'React.js', 'E-Commerce', 'Node.js'],
      highlight: 'Projet Phare'
    },
    {
      period: '2023 — 2024',
      role: 'Ingénieure Full-Stack & Web Mobile',
      company: 'Silicon Valley Certified Engineering Program',
      description:
        'Formation certifiante intensive d’excellence en ingénierie logicielle full-stack. Développement d’applications web haut de gamme avec React.js et Vue.js, création de portfolios cinématiques et architectures API réactives.',
      tags: ['Certification Silicon Valley', 'React.js', 'Vue.js', 'Web Mobile', 'Full-Stack'],
      highlight: 'Certification d\'Élite'
    },
    {
      period: '2023 — PRÉSENT',
      role: 'Créatrice de Contenu Tech & Dev Freelance',
      company: 'Projets Indépendants & Publications Tech',
      description:
        'Conception et développement de sites web sur-mesure (WordPress, Vue.js, React) pour entreprises et indépendants. Auteure d’e-books spécialisés en technologie et créatrice de contenus de vulgarisation en IA agentique.',
      tags: ['Création E-Books', 'WordPress Custom', 'Vue.js', 'UI/UX Design', 'Content Creation'],
      highlight: 'Créative & Formatrice'
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.exp-card').forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: index % 2 === 0 ? -40 : 40, y: 20 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 px-6 relative bg-charcoal">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            <span>02 / Parcours & Réalisations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-cream tracking-tight">
            La Timeline <span className="font-serif italic font-normal text-gold">Vivante</span>
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Central Vertical Glowing Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-gold/50 to-transparent" />

          {/* Cards Stack */}
          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.role + index}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node / Pulsing Dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-charcoal border-2 border-gold items-center justify-center z-10 shadow-gold-glow">
                    <div className="w-2 h-2 rounded-full bg-gold animate-ping" />
                  </div>

                  {/* Card Content (Half Width on Desktop) */}
                  <div className={`w-full md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div className="exp-card gold-glow-card rounded-[2.5rem] p-8 border border-white/10 card-hover relative group">
                      
                      {/* Period & Badge */}
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <span className="flex items-center gap-2 font-mono text-xs text-gold tracking-wider">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span className="text-[10px] font-mono uppercase bg-gold/10 text-gold px-3 py-1 rounded-full border border-gold/20">
                          {exp.highlight}
                        </span>
                      </div>

                      {/* Title & Company */}
                      <h3 className="text-xl md:text-2xl font-bold text-cream mb-1 tracking-tight group-hover:text-gold transition-colors flex items-center justify-between">
                        <span>{exp.role}</span>
                        <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-gold" />
                      </h3>
                      <p className="text-sm font-medium text-muted-gray mb-4">
                        {exp.company}
                      </p>

                      {/* Description */}
                      <p className="text-cream/80 text-sm leading-relaxed mb-6 font-light">
                        {exp.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono text-cream/70 bg-white/[0.03] px-3 py-1 rounded-full border border-white/5"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
