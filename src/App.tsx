import { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { BookingAndContactSection } from './components/BookingAndContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsAndFaqSection } from './components/TestimonialsAndFaqSection';
import { WhyUsAndProcessSection } from './components/WhyUsAndProcessSection';
import { PageId } from './data/garageData';

const PAGE_TITLES: Record<Exclude<PageId, 'accueil'>, { title: string; subtitle: string }> = {
  services: {
    title: 'Nos Services en Atelier',
    subtitle: 'Mécanique générale, diagnostic électronique, boîte de vitesses, suspension, pneus et vitres teintées.',
  },
  tarifs: {
    title: 'Tarifs & Devis Gratuit',
    subtitle: 'Consultez nos tarifs indicatifs transparents et estimez votre intervention en ligne.',
  },
  galerie: {
    title: 'Galerie & Réalisations',
    subtitle: 'Découvrez notre atelier moderne et nos interventions mécaniques & esthétiques.',
  },
  contact: {
    title: 'Réservation & Contact',
    subtitle: 'Prenez rendez-vous en ligne, par WhatsApp ou appelez directement le 07 58 55 58 79.',
  },
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('accueil');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('mecanique-generale');
  const [bookingNote, setBookingNote] = useState<string>('');

  const scrollToElement = (id: string) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleNavigate = (page: PageId, sectionId?: string) => {
    setActivePage(page);
    if (sectionId) {
      scrollToElement(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReserveService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setBookingNote('');
    if (activePage === 'accueil') {
      scrollToElement('reservation');
    } else {
      setActivePage('contact');
      scrollToElement('reservation');
    }
  };

  const handleRequestQuote = (preselectedService?: string, summaryNote?: string) => {
    if (preselectedService) setSelectedServiceId(preselectedService);
    if (summaryNote) setBookingNote(summaryNote);
    if (activePage === 'accueil') {
      scrollToElement('reservation');
    } else {
      setActivePage('contact');
      scrollToElement('reservation');
    }
  };

  const goToBooking = () => {
    if (activePage === 'accueil') {
      scrollToElement('reservation');
    } else {
      setActivePage('contact');
      scrollToElement('reservation');
    }
  };

  const goToPricing = () => {
    if (activePage === 'accueil') {
      scrollToElement('tarifs');
    } else {
      setActivePage('tarifs');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage !== 'accueil' && (
          <div className="bg-[#111113] border-b border-white/10 py-10 sm:py-14">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 text-xs text-zinc-400 mb-4">
                <button
                  type="button"
                  onClick={() => handleNavigate('accueil')}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Accueil</span>
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
                <span className="text-[#E10600] font-semibold">
                  {PAGE_TITLES[activePage].title}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white uppercase tracking-tight">
                {PAGE_TITLES[activePage].title}
              </h1>
              <p className="mt-3 text-base text-zinc-400 max-w-2xl">
                {PAGE_TITLES[activePage].subtitle}
              </p>
            </div>
          </div>
        )}

        {activePage === 'accueil' && (
          <>
            <HeroSection onBookClick={goToBooking} onQuoteClick={goToPricing} />
            <ServicesSection onReserveService={handleReserveService} />
            <WhyUsAndProcessSection onBookClick={goToBooking} />
            <PricingSection onRequestQuote={handleRequestQuote} />
            <GallerySection onBookClick={goToBooking} />
            <TestimonialsAndFaqSection onBookClick={goToBooking} />
            <BookingAndContactSection
              preselectedServiceId={selectedServiceId}
              preselectedNote={bookingNote}
            />
          </>
        )}

        {activePage === 'services' && (
          <>
            <ServicesSection onReserveService={handleReserveService} isDedicatedPage />
            <WhyUsAndProcessSection onBookClick={goToBooking} />
          </>
        )}

        {activePage === 'tarifs' && (
          <>
            <PricingSection onRequestQuote={handleRequestQuote} />
            <TestimonialsAndFaqSection onBookClick={goToBooking} />
          </>
        )}

        {activePage === 'galerie' && (
          <>
            <GallerySection onBookClick={goToBooking} />
            <TestimonialsAndFaqSection onBookClick={goToBooking} />
          </>
        )}

        {activePage === 'contact' && (
          <>
            <BookingAndContactSection
              preselectedServiceId={selectedServiceId}
              preselectedNote={bookingNote}
            />
            <TestimonialsAndFaqSection onBookClick={goToBooking} />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} onSelectServiceForBooking={handleReserveService} />
      <FloatingWhatsApp />
    </div>
  );
}
