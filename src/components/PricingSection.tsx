import { useState } from 'react';
import { ArrowRight, Calculator, Check } from 'lucide-react';
import { PRICING_ITEMS } from '../data/garageData';

interface PricingSectionProps {
  onRequestQuote: (preselectedServiceId?: string, summaryNote?: string) => void;
}

export function PricingSection({ onRequestQuote }: PricingSectionProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(['vidange']);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedItems = PRICING_ITEMS.filter((item) => selectedIds.includes(item.id));
  const estimatedTotal = selectedItems.reduce((sum, item) => sum + item.priceFrom, 0);

  const handleEstimatorSubmit = () => {
    const labels = selectedItems.map((item) => item.name).join(', ');
    const note =
      selectedItems.length > 0
        ? `Demande de devis gratuit pour : ${labels} (estimation à partir de ${estimatedTotal} €).`
        : 'Demande de devis gratuit personnalisé.';
    const firstServiceId = selectedItems[0]?.serviceId || 'mecanique-generale';
    onRequestQuote(firstServiceId, note);
  };

  return (
    <section id="tarifs" className="py-20 sm:py-24 bg-[#0D0D0F] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-2">
              Tarifs Transparents
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Tarifs Indicatifs &amp; Devis Gratuit
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Des prix justes et transparents, validés avant toute intervention. Sélectionnez vos
            besoins pour obtenir un devis gratuit immédiat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Tabular Price Table */}
          <div className="lg:col-span-8 bg-[#141414] border border-white/10 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-[#1A1A1D] text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    <th className="py-4 px-5">Prestation</th>
                    <th className="py-4 px-4 hidden sm:table-cell">Durée</th>
                    <th className="py-4 px-5 text-right">Tarif</th>
                    <th className="py-4 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {PRICING_ITEMS.map((item) => {
                    const isChecked = selectedIds.includes(item.id);
                    return (
                      <tr
                        key={item.id}
                        className={`transition-colors ${
                          isChecked ? 'bg-[#E10600]/8' : 'hover:bg-white/[0.03]'
                        }`}
                      >
                        <td className="py-4 px-5">
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              onClick={() => toggleItem(item.id)}
                              aria-label={`Sélectionner ${item.name} pour le devis`}
                              className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                isChecked
                                  ? 'bg-[#E10600] border-[#E10600] text-white'
                                  : 'border-white/25 bg-transparent hover:border-white/50'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </button>
                            <div>
                              <div className="font-semibold text-white">{item.name}</div>
                              <div className="text-xs text-zinc-400 mt-0.5">
                                {item.category} · {item.detail}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 hidden sm:table-cell text-zinc-400 font-mono-tabular text-xs whitespace-nowrap">
                          {item.duration}
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <span className="text-xs text-zinc-400 mr-1.5">à partir de</span>
                          <span className="font-mono-tabular text-base font-bold text-white">
                            {item.priceFrom} €
                          </span>
                          {item.unit && (
                            <span className="text-xs text-zinc-400 ml-1">{item.unit}</span>
                          )}
                        </td>
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              onRequestQuote(
                                item.serviceId,
                                `Demande de devis pour : ${item.name} (à partir de ${item.priceFrom} €).`
                              )
                            }
                            className="text-xs font-semibold text-[#E10600] hover:text-white transition-colors cursor-pointer"
                          >
                            Devis →
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Quote Estimator Panel */}
          <div className="lg:col-span-4 bg-[#141414] border border-white/10 rounded-lg p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <Calculator className="w-5 h-5 text-[#E10600]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                Estimation Rapide
              </h3>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Cochez une ou plusieurs prestations dans le tableau pour calculer une base tarifaire et
              recevoir votre devis exact selon votre modèle.
            </p>

            <div className="border-t border-b border-white/10 py-4 space-y-2.5">
              {selectedItems.length === 0 ? (
                <p className="text-xs text-zinc-500">Aucune prestation sélectionnée.</p>
              ) : (
                selectedItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs gap-2">
                    <span className="text-zinc-300 truncate">{item.name}</span>
                    <span className="font-mono-tabular text-white font-semibold shrink-0">
                      dès {item.priceFrom} €
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-sm text-zinc-400">Total indicatif dès</span>
              <span className="font-display text-4xl font-extrabold text-white tabular-nums">
                {estimatedTotal} €
              </span>
            </div>

            <button
              type="button"
              onClick={handleEstimatorSubmit}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#E10600] hover:bg-[#c50500] text-white font-display text-base font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
            >
              <span>Demander un devis gratuit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
