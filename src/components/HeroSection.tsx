import { ArrowRight, CheckCircle2, FileText, Gauge, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { GARAGE_INFO, IMAGES } from '../data/garageData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
  onQuoteClick: () => void;
}

const TRUST_SIGNALS = [
  { icon: FileText, label: 'Devis Gratuit', sub: 'Chiffrage transparent avant travaux' },
  { icon: Gauge, label: 'Diagnostic Rapide', sub: 'Valise pro multi-marques en 30 min' },
  { icon: ShieldCheck, label: 'Garantie Qualité', sub: 'Pièces certifiées & main-d’œuvre' },
  { icon: CheckCircle2, label: 'Sans Surprise', sub: 'Accord validé avant toute réparation' },
];

export function HeroSection({ onBookClick, onQuoteClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-[calc(100vh-4.5rem)] flex flex-col justify-between overflow-hidden bg-[#0A0A0A]">
      {/* Full-bleed high-resolution workshop backdrop */}
      <div className="absolute inset-0">
        <ResilientImage
          src={IMAGES.heroGarage}
          alt="Voiture noire sur pont élévateur dans l'atelier moderne LC MÉCANIQUE"
          className="w-full h-full object-cover object-center"
          fallbackTitle="LC MÉCANIQUE"
        />
        {/* Measured contrast scrim >= 4.5:1 */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/80 to-[#0A0A0A]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/50"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          {/* Quiet unboxed kicker metadata (zero pills) */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium text-zinc-300 tracking-wide mb-5">
            <span className="text-[#E10600] font-semibold">Garage Multi-Marques</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>Villeurbanne &amp; Lyon Métropole</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="font-mono-tabular">{GARAGE_INFO.hours}</span>
          </div>

          <h1
            className="font-display font-extrabold text-white tracking-tight uppercase leading-[0.96]"
            style={{ fontSize: 'clamp(2.65rem, 6vw, 4.75rem)', textWrap: 'balance' }}
          >
            {GARAGE_INFO.slogan}
          </h1>

          <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#E10600] tracking-wide">
            {GARAGE_INFO.subtitle}
          </p>

          <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
            Entretien constructeur, diagnostic électronique, boîte de vitesses, freinage, pneus et pose de
            vitres teintées homologuées. Confiez votre véhicule à une équipe passionnée et exigeante.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#E10600] hover:bg-[#c50500] active:scale-[0.99] text-white font-display text-lg font-bold tracking-wider uppercase rounded-md transition-all duration-150 shadow-lg shadow-[#E10600]/25 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>RÉSERVEZ VOTRE CRÉNEAU !</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onQuoteClick}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/5 hover:bg-white/12 border border-white/25 text-white font-display text-lg font-bold tracking-wider uppercase rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E10600]"
            >
              <span>DEVIS GRATUIT</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Architectural Trust Strip (bottom of hero, hairline border, zero pills) */}
      <div className="relative z-10 border-t border-white/15 bg-[#0A0A0A]/85 backdrop-blur-sm">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_SIGNALS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <Icon className="w-5 h-5 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-white">{item.label}</div>
                    <div className="text-xs text-zinc-400 mt-0.5">{item.sub}</div>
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
