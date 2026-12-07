import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Award, CheckCircle, Clock, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { PROCESS_STEPS, STATS, TRUST_PILLARS } from '../data/garageData';

interface WhyUsAndProcessSectionProps {
  onBookClick: () => void;
}

function AnimatedStat({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  label,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(target * eased);
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setValue(target);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <div ref={ref} className="p-6 sm:p-8 bg-[#141414] border border-white/10 rounded-lg text-center">
      <div className="font-display text-4xl sm:text-5xl font-extrabold text-white tabular-nums tracking-tight">
        <span className="text-[#E10600]">{prefix}</span>
        {formatted}
        <span className="text-zinc-300 text-3xl sm:text-4xl">{suffix}</span>
      </div>
      <div className="mt-2 text-sm font-medium text-zinc-400">{label}</div>
    </div>
  );
}

const PILLAR_ICONS = [Users, CheckCircle, Clock, Award];

export function WhyUsAndProcessSection({ onBookClick }: WhyUsAndProcessSectionProps) {
  return (
    <>
      {/* Section 3: Pourquoi Nous Choisir + Animated Stats */}
      <section className="py-20 sm:py-24 bg-[#0D0D0F] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-2">
                Exigence &amp; Confiance
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Pourquoi Choisir LC MÉCANIQUE ?
              </h2>
              <p className="mt-4 text-base text-zinc-400 leading-relaxed">
                Nous traitons chaque voiture comme si c’était la nôtre. Zéro discours flou, des
                explications concrètes sur le pont, et un atelier propre à la hauteur de vos attentes.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E10600] hover:bg-[#c50500] text-white font-display text-base font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                >
                  <span>Prendre rendez-vous</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TRUST_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <motion.div
                    key={pillar.number}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="p-6 bg-[#141414] border border-white/10 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="w-5 h-5 text-[#E10600]" aria-hidden="true" />
                      <span className="font-mono-tabular text-xs text-zinc-500">{pillar.number}.</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Animated Counter Row */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STATS.map((stat) => (
              <AnimatedStat
                key={stat.label}
                target={stat.target}
                prefix={stat.prefix}
                suffix={stat.suffix}
                decimals={stat.decimals}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Comment Ça Marche (3 steps) */}
      <section className="py-20 sm:py-24 bg-[#0A0A0A] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-2">
                Parcours Client Simplifié
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight">
                Comment Ça Marche ?
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md">
              Un processus fluide en 3 étapes pour reprendre la route l’esprit tranquille, sans perte
              de temps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="p-7 bg-[#141414] border border-white/10 rounded-lg flex flex-col justify-between"
              >
                <div>
                  <div className="font-display text-5xl font-extrabold text-[#E10600] tabular-nums leading-none mb-5">
                    {item.step}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
