import React, { useEffect, useRef } from 'react';
import { Sparkles, Code, Cpu, Layers, Bot, Layout } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);

  const skillsData = [
    {
      name: 'React.js & Vue.js',
      category: 'Frontend & Architecture UI',
      percentage: 95,
      icon: Code,
      detail: 'Interfaces réactives, State management, Components clean code'
    },
    {
      name: 'SaaS & E-Commerce IA',
      category: 'Projet StellaStore & Plateformes',
      percentage: 92,
      icon: Layers,
      detail: 'Paiements automatisés, Recommandations IA, Workflows marchands'
    },
    {
      name: 'Ingénierie Full-Stack & Mobile',
      category: 'Silicon Valley Certification',
      percentage: 88,
      icon: Cpu,
      detail: 'Node.js, APIs REST, Responsive Web & Applications Mobiles'
    },
    {
      name: 'IA Agentique & LLMs',
      category: 'Agents Autonomes & Automation',
      percentage: 85,
      icon: Bot,
      detail: 'Integration API OpenAI/Gemini, Custom Prompt Engineering & Workflows'
    },
    {
      name: 'WordPress & CMS Custom',
      category: 'Sites Web & E-Books Tech',
      percentage: 90,
      icon: Layout,
      detail: 'Thèmes sur-mesure, Optimisation performance & SEO, Édition digitale'
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      skillsData.forEach((skill, index) => {
        const counterEl = document.getElementById(`counter-${index}`);
        const circleEl = document.getElementById(`circle-${index}`);
        const radius = 36;
        const circumference = 2 * Math.PI * radius;

        if (circleEl) {
          circleEl.style.strokeDasharray = `${circumference}`;
          circleEl.style.strokeDashoffset = `${circumference}`;
        }

        const obj = { value: 0 };
        const targetOffset = circumference - (skill.percentage / 100) * circumference;

        gsap.to(obj, {
          value: skill.percentage,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
          onUpdate: () => {
            if (counterEl) {
              counterEl.textContent = `${Math.round(obj.value)}%`;
            }
          },
        });

        if (circleEl) {
          gsap.to(circleEl, {
            strokeDashoffset: targetOffset,
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6 relative bg-charcoal">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            <span>03 / Compétences & Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-cream tracking-tight">
            Tableau de <span className="font-serif italic font-normal text-gold">Bord</span>
          </h2>
          <p className="font-mono text-xs text-muted-gray mt-2">
            Matrice de maîtrise technique et d'ingénierie créative
          </p>
        </div>

        {/* Dashboard Grid (5 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={skill.name}
                className="gold-glow-card rounded-[2.5rem] p-8 border border-white/10 card-hover flex flex-col justify-between relative group"
              >
                {/* Top Row: Icon + SVG Radial Meter */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-gold group-hover:border-gold/50 transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Circular Progress Gauge */}
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="40"
                        cy="40"
                        r="36"
                        className="stroke-white/10"
                        strokeWidth="5"
                        fill="transparent"
                      />
                      <circle
                        id={`circle-${index}`}
                        cx="40"
                        cy="40"
                        r="36"
                        className="stroke-gold"
                        strokeWidth="5"
                        fill="transparent"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span
                      id={`counter-${index}`}
                      className="absolute font-mono font-bold text-sm text-cream"
                    >
                      0%
                    </span>
                  </div>
                </div>

                {/* Bottom Row: Info */}
                <div>
                  <span className="font-mono text-[10px] uppercase text-gold tracking-widest block mb-1">
                    {skill.category}
                  </span>
                  <h3 className="text-xl font-bold text-cream mb-2 tracking-tight group-hover:text-gold transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-muted-gray leading-relaxed font-light">
                    {skill.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
