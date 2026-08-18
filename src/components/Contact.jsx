import React, { useState } from 'react';
import { Mail, Linkedin, Github, MessageSquare, Send, Download, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const socialLinks = [
    { name: 'Email Direct', handle: 'stellastroe@tech.com', icon: Mail, href: 'mailto:contact@stellastore.com' },
    { name: 'LinkedIn', handle: 'Jeanne Stella AKAFACK', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'GitHub', handle: 'stellastore-dev', icon: Github, href: 'https://github.com' },
    { name: 'WhatsApp', handle: '+237 Projet Tech', icon: MessageSquare, href: 'https://wa.me' },
  ];

  return (
    <section id="contact" className="py-24 px-6 relative bg-charcoal gold-glow-bg">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-gold font-mono text-xs uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            <span>05 / Prise de Contact</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-cream tracking-tight">
            Travaillons <span className="font-serif italic font-normal text-gold">Ensemble</span>
          </h2>
          <p className="font-mono text-xs text-muted-gray mt-4 max-w-lg leading-relaxed">
            Vous avez un projet SaaS, une opportunité d’ingénierie Web/Mobile ou souhaitez collaborer sur des solutions d'IA agentique ? Discutons-en.
          </p>
        </div>

        {/* Grid: Links & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Social Links */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-mono text-xs uppercase text-gold tracking-widest mb-6">
              Coordonnées Directes
            </h3>

            {socialLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-card p-5 rounded-2xl border border-white/5 hover:border-gold/40 flex items-center justify-between group transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-gold group-hover:border-gold/50 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-muted-gray block">{link.name}</span>
                      <span className="text-sm font-semibold text-cream group-hover:text-gold transition-colors">
                        {link.handle}
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}

            {/* Resume Direct Download Box */}
            <div className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-gold/10 via-slate-card to-charcoal border border-gold/30 flex flex-col gap-4">
              <span className="font-serif italic text-lg text-gold">Document Officiel</span>
              <p className="text-xs text-cream/80 font-light">
                Téléchargez mon CV complet au format PDF incluant le détail des projets SaaS, architectures et diplômes.
              </p>
              <a
                href="#download"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Téléchargement du CV de AKAFACK TSAMEZO Jeanne Stella déclenché !");
                }}
                className="magnetic-btn w-full py-3 rounded-full bg-gold text-charcoal font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger le CV PDF</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-slate-card rounded-[2.5xl] p-8 md:p-10 border border-white/10 shadow-card-glow relative">
            <h3 className="font-mono text-xs uppercase text-gold tracking-widest mb-6">
              Envoyer un Message Instantané
            </h3>

            {formSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-cream">Message Envoyé avec Succès !</h4>
                <p className="text-xs text-muted-gray max-w-sm">
                  Merci Jeanne Stella reprendra contact avec vous dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-mono text-muted-gray mb-2">Votre Nom Complet</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Sarah Connor"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-charcoal border border-white/10 focus:border-gold rounded-xl px-4 py-3 text-sm text-cream outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-muted-gray mb-2">Adresse Email</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-charcoal border border-white/10 focus:border-gold rounded-xl px-4 py-3 text-sm text-cream outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-muted-gray mb-2">Votre Message / Détails du Projet</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Décrivez votre besoin en développement web, SaaS ou IA..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-charcoal border border-white/10 focus:border-gold rounded-xl px-4 py-3 text-sm text-cream outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="magnetic-btn w-full py-4 rounded-full bg-gold text-charcoal font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmettre le Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
