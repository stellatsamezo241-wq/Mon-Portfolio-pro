import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0E] text-cream pt-16 pb-12 px-6 rounded-t-[3.5rem] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        
        {/* Left: Name & Tagline */}
        <div>
          <h3 className="text-xl font-bold tracking-tight uppercase text-cream mb-1">
            AKAFACK TSAMEZO Jeanne Stella
          </h3>
          <p className="font-serif italic text-sm text-gold">
            Développeuse Web & Mobile | Créatrice de SaaS & IA Agentique
          </p>
        </div>

        {/* Center: Live Availability Badge */}
        <div className="flex items-center gap-3 bg-white/[0.03] border border-white/10 px-5 py-2.5 rounded-full font-mono text-xs text-cream">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="tracking-wide">En ligne — Disponible pour projets SaaS & IA</span>
        </div>

        {/* Right: Copyright & Vibe Coding */}
        <div className="text-xs font-mono text-muted-gray flex flex-col items-center md:items-end gap-1">
          <span className="flex items-center gap-1.5 text-cream/80">
            Fait avec le vibe coding <Sparkles className="w-3.5 h-3.5 text-gold inline" />
          </span>
          <span>© 2026 — Tous droits réservés</span>
        </div>

      </div>
    </footer>
  );
}
