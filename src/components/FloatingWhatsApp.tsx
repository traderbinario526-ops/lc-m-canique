import { MessageCircle, Phone } from 'lucide-react';
import { GARAGE_INFO } from '../data/garageData';

export function FloatingWhatsApp() {
  const defaultMsg = encodeURIComponent(
    'Bonjour LC MÉCANIQUE, je souhaite prendre rendez-vous ou obtenir un devis gratuit pour mon véhicule.'
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={`${GARAGE_INFO.whatsappBaseUrl}?text=${defaultMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#E10600] hover:bg-[#c50500] text-white text-sm font-semibold shadow-xl shadow-black/50 border border-white/15 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-white"
        aria-label="Contacter LC MÉCANIQUE sur WhatsApp"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span>WhatsApp · Devis Rapide</span>
      </a>

      {/* Mobile Compact Bottom Action Bar (<= 15% mobile viewport height) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D0D0F]/95 backdrop-blur-md border-t border-white/15 px-3 py-2 flex items-center gap-2">
        <a
          href={GARAGE_INFO.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-md bg-[#18181B] border border-white/15 text-white text-xs font-semibold whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={`${GARAGE_INFO.whatsappBaseUrl}?text=${defaultMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-md bg-[#E10600] text-white text-xs font-semibold whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
