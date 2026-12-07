import { useState } from 'react';
import { ArrowRight, Maximize2, SlidersHorizontal, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, IMAGES } from '../data/garageData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  onBookClick: () => void;
}

const FILTERS: ('Toutes' | 'Atelier' | 'Mécanique' | 'Vitres Teintées')[] = [
  'Toutes',
  'Atelier',
  'Mécanique',
  'Vitres Teintées',
];

export function GallerySection({ onBookClick }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('Toutes');
  const [sliderPos, setSliderPos] = useState(52);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === 'Toutes'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="galerie" className="py-20 sm:py-24 bg-[#0A0A0A] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-2">
              Réalisations Atelier
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Notre Atelier &amp; Avant / Après
            </h2>
          </div>

          {/* Interactive Filter Tabs (Functional buttons) */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#141414] border border-white/10 rounded-lg self-start lg:self-auto">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#E10600] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Avant / Après Showcase */}
        <div className="mb-12 bg-[#141414] border border-white/10 rounded-lg p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E10600]">
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>Comparateur Avant / Après</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white uppercase mt-1">
                Pose de Vitres Teintées Homologuées &amp; Protection Solaire
              </h3>
            </div>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E10600] hover:bg-[#c50500] text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>Réserver cette prestation</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative h-64 sm:h-80 md:h-[400px] w-full overflow-hidden rounded-md select-none bg-[#0A0A0A]">
            {/* Après Layer (Full high-contrast dark tinted finish) */}
            <ResilientImage
              src={IMAGES.tintedGlass}
              alt="Après intervention : vitres teintées homologuées sur berline noire"
              className="w-full h-full object-cover"
              fallbackTitle="Après Intervention"
            />
            <div className="absolute bottom-4 right-4 bg-black/80 border border-white/15 px-3 py-1.5 rounded text-xs font-semibold text-white">
              Après · Film Céramique Homologué
            </div>

            {/* Avant Layer (Clipped, bright/untreated exposure simulation) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <ResilientImage
                src={IMAGES.tintedGlass}
                alt="Avant intervention : vitrage d'origine non traité"
                className="w-full h-full object-cover brightness-125 contrast-75 saturate-50"
                fallbackTitle="Avant Intervention"
              />
              <div className="absolute bottom-4 left-4 bg-black/80 border border-white/15 px-3 py-1.5 rounded text-xs font-semibold text-zinc-200">
                Avant · Vitrage Standard Sans Protection
              </div>
            </div>

            {/* Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-[#E10600] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#E10600] border-2 border-white flex items-center justify-center shadow-lg">
                <span className="text-white text-xs font-bold">⇄</span>
              </div>
            </div>

            {/* Accessible Range Slider Overlay */}
            <input
              type="range"
              min={10}
              max={90}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Comparer avant et après la pose de vitres teintées"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className={`group bg-[#141414] border border-white/10 hover:border-[#E10600]/60 rounded-lg overflow-hidden cursor-pointer transition-colors flex flex-col ${
                idx === 0 && activeFilter === 'Toutes' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="relative h-56 sm:h-64 overflow-hidden bg-[#0E0E10]">
                <ResilientImage
                  src={item.image}
                  alt={`${item.title} - ${item.vehicle}`}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackTitle={item.title}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-80"
                  aria-hidden="true"
                />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-md bg-black/70 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="text-[#E10600] font-semibold">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.vehicle}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white uppercase mt-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-1.5">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#141414] border border-white/15 rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black max-h-[70vh] overflow-hidden">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full max-h-[70vh] object-contain"
                fallbackTitle={lightboxItem.title}
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#E10600] transition-colors cursor-pointer"
                aria-label="Fermer l'image"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-zinc-400">
                  <span className="text-[#E10600] font-semibold">{lightboxItem.category}</span>
                  <span className="mx-2">·</span>
                  <span>{lightboxItem.vehicle}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white uppercase mt-1">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-1">{lightboxItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxItem(null);
                  onBookClick();
                }}
                className="px-5 py-3 bg-[#E10600] hover:bg-[#c50500] text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Prendre RDV
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
