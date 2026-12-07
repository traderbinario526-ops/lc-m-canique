import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/garageData';

interface TestimonialsAndFaqSectionProps {
  onBookClick: () => void;
}

export function TestimonialsAndFaqSection({ onBookClick }: TestimonialsAndFaqSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleCount = 3;
  const total = TESTIMONIALS.length;

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const displayedTestimonials = Array.from({ length: visibleCount }, (_, offset) => {
    return TESTIMONIALS[(startIndex + offset) % total];
  });

  return (
    <>
      {/* Section 7: Avis Clients Carousel */}
      <section className="py-20 sm:py-24 bg-[#0D0D0F] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-2">
                Avis Vérifiés · 4.9 / 5
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Ce Que Disent Nos Clients
              </h2>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                className="w-11 h-11 rounded-md bg-[#141414] border border-white/15 hover:border-[#E10600] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Avis précédent"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="w-11 h-11 rounded-md bg-[#141414] border border-white/15 hover:border-[#E10600] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Avis suivant"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {displayedTestimonials.map((review, idx) => (
              <article
                key={`${review.id}-${startIndex}`}
                className={`p-6 sm:p-7 bg-[#141414] border border-white/10 rounded-lg flex flex-col justify-between ${
                  idx > 0 ? 'hidden md:flex' : 'flex'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1 mb-4" aria-label={`Note ${review.rating} sur 5`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#E10600] text-[#E10600]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                    « {review.quote} »
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <div className="font-semibold text-white text-sm">{review.name}</div>
                  <div className="text-xs text-zinc-400 mt-0.5 flex flex-wrap items-center gap-1.5">
                    <span>{review.city}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.vehicle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#E10600]">{review.service}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Slide Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStartIndex(idx)}
                aria-label={`Afficher l'avis ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  startIndex === idx ? 'w-7 bg-[#E10600]' : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: FAQ */}
      <section className="py-20 sm:py-24 bg-[#0A0A0A] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-2">
                Questions Fréquentes
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Tout Savoir Avant Votre Visite
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Une question sur nos délais, nos devis ou l’homologation de nos prestations ?
                Retrouvez nos réponses directes ci-contre.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-white/5 hover:bg-white/12 border border-white/20 text-white font-display text-base font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                >
                  Poser une question ou réserver
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#E10600] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#E10600] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-base text-zinc-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
