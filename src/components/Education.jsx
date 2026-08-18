import React, { useEffect, useRef } from 'react';
import { GraduationCap, Award, CheckCircle2, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);

  const educationData = [
    {
      year: '2023 — 2024',
      degree: 'Diplôme d\'Ingénieur en Développement Full-Stack',
      institution: 'Silicon Valley Engineering Certification Program',
      description: 'Spécialisation avancée en architecture web moderne, React.js, Node.js, bases de données relationnelles & non-relationnelles, et développement d’applications mobiles.',
      badge: 'Certification d\'Élite International'
    },
    {
      year: '2023 — 2024',
      degree: 'Formation Développement Web & Web Mobile',
      institution: 'École de Formation Professionnelle Tech',
      description: 'Acquisition des fondamentaux du développement web full-stack, intégration d’interfaces responsive, hébergement cloud, et déploiement continu.',
      badge: 'Parcours Certifié'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edu-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="py-24 px-6 relative bg-charcoal">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            <span>04 / Formation & Parchemin</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-cream tracking-tight">
            Les <span className="font-serif italic font-normal text-gold">Fondations</span>
          </h2>
        </div>

        {/* Vertical Cards Stack */}
        <div className="space-y-6">
          {educationData.map((edu, index) => (
            <div
              key={edu.degree + index}
              className="edu-card gold-glow-card rounded-[2.5rem] p-8 border border-white/10 card-hover flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0 mt-1">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-xs text-gold font-bold">{edu.year}</span>
                    <span className="text-[10px] font-mono text-cream/70 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
                      {edu.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-cream mb-1 tracking-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-muted-gray mb-3">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-cream/80 font-light leading-relaxed max-w-2xl">
                    {edu.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2 font-mono text-xs text-gold bg-gold/5 px-4 py-2 rounded-full border border-gold/20 self-start md:self-center">
                <CheckCircle2 className="w-4 h-4 text-gold" />
                <span>Certifiée</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
