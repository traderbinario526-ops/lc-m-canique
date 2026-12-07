import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { GARAGE_INFO, PageId } from '../data/garageData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'services', label: 'Services' },
  { id: 'tarifs', label: 'Tarifs' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('accueil')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E10600] rounded"
          aria-label="LC MÉCANIQUE - Retour à l'accueil"
        >
          <span className="inline-block w-1.5 h-6 bg-[#E10600] -skew-x-12" aria-hidden="true" />
          <span className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-white uppercase">
            LC <span className="text-[#E10600]">MÉCANIQUE</span>
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E10600] rounded ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#E10600] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Direct Phone + Primary Action */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <a
            href={GARAGE_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-mono-tabular font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0 py-2 px-2 rounded focus-visible:outline-2 focus-visible:outline-[#E10600]"
            aria-label={`Appeler le ${GARAGE_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
            <span>{GARAGE_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('contact', 'reservation');
            }}
            className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 bg-[#E10600] hover:bg-[#c50500] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold tracking-wide rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            Prendre RDV
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 text-zinc-200 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0E0E10] border-t border-white/10 px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-[#E10600]/15 text-white'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="w-2 h-2 bg-[#E10600] -skew-x-12" aria-hidden="true" />}
              </button>
            );
          })}
          <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <a
              href={GARAGE_INFO.phoneHref}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md border border-white/15 text-sm font-mono-tabular text-white hover:bg-white/5"
            >
              <Phone className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
              <span>Appeler : {GARAGE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
