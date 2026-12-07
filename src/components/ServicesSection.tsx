import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Cog,
  Cpu,
  Disc,
  Gauge,
  Shield,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, ServiceItem } from '../data/garageData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onReserveService: (serviceId: string) => void;
  isDedicatedPage?: boolean;
}

const ICON_MAP = {
  Wrench,
  Zap,
  Cog,
  Cpu,
  Gauge,
  Shield,
  Disc,
};

export function ServicesSection({ onReserveService, isDedicatedPage = false }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section
      id="services"
      className="py-20 sm:py-24 bg-[#0A0A0A] border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-2">
              Expertise Atelier
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Nos Services de Mécanique &amp; Esthétique
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Sept pôles d’intervention équipés d’outillage de pointe pour entretenir, diagnostiquer et
            sublimer votre véhicule toutes marques.
          </p>
        </div>

        {/* 7 Clickable Service Cards (Asymmetric Lead Card + 6 Grid Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const isFeatured = index === 0;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
                onClick={() => setSelectedService(service)}
                className={`group relative bg-[#141414] border border-white/10 hover:border-[#E10600]/60 rounded-lg overflow-hidden transition-colors duration-150 cursor-pointer flex flex-col ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2 lg:flex-row' : ''
                }`}
              >
                {isFeatured && (
                  <div className="lg:w-5/12 h-52 lg:h-auto relative shrink-0 overflow-hidden bg-[#0E0E10]">
                    <ResilientImage
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      fallbackTitle={service.title}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#141414]/80 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                )}

                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-md bg-[#E10600]/12 border border-[#E10600]/30 flex items-center justify-center text-[#E10600]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold text-zinc-500">
                          {service.number}.
                        </span>
                      </div>
                      <span className="font-mono-tabular text-xs font-medium text-zinc-300">
                        {service.startingPrice}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide group-hover:text-[#E10600] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                      {service.shortDesc}
                    </p>

                    {(isFeatured || isDedicatedPage) && (
                      <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                        {service.included.slice(0, isDedicatedPage ? 4 : 3).map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-zinc-500 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {service.duration}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onReserveService(service.id);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E10600] hover:bg-[#c50500] text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Réserver</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-[#141414] border border-white/15 rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 sm:h-64 bg-[#0A0A0A]">
              <ResilientImage
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
                fallbackTitle={selectedService.title}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/35 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center hover:bg-[#E10600] transition-colors cursor-pointer"
                aria-label="Fermer les détails du service"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono-tabular text-[#E10600] font-semibold">
                    Service {selectedService.number}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="font-display text-3xl font-bold text-white uppercase"
                  >
                    {selectedService.title}
                  </h3>
                </div>
                <span className="font-mono-tabular text-sm font-semibold text-white">
                  {selectedService.startingPrice}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {selectedService.fullDesc}
              </p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                  Points inclus dans la prestation
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-zinc-200">
                      <Check className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="text-xs text-zinc-400 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
                  <span>Durée estimée : {selectedService.duration}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedService.id;
                    setSelectedService(null);
                    onReserveService(id);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#E10600] hover:bg-[#c50500] text-white font-display text-base font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                >
                  <span>Réserver ce service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
