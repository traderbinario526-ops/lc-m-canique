import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { GARAGE_INFO, PageId, SERVICES } from '../data/garageData';

interface FooterProps {
  onNavigate: (page: PageId, sectionId?: string) => void;
  onSelectServiceForBooking: (serviceId: string) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Footer({ onNavigate, onSelectServiceForBooking }: FooterProps) {
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setNewsletterError('');
    const cleaned = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(cleaned)) {
      setNewsletterError('Veuillez saisir une adresse e-mail valide (ex. : nom@exemple.fr).');
      return;
    }

    setSubscribedEmail(cleaned);
    setEmail('');
  };

  return (
    <footer className="bg-[#070708] border-t border-white/10 pt-14 pb-24 md:pb-12 text-zinc-400">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Newsletter */}
        <div className="pb-12 mb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-1.5">
              Newsletter Atelier
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
              Offres Exclusives &amp; Conseils d’Entretien Auto
            </h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Inscrivez-vous pour recevoir nos remises saisonnières (révision, pneus, vitres teintées)
              et nos conseils pratiques pour préserver votre véhicule.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            {subscribedEmail ? (
              <div
                role="status"
                className="p-4 rounded-md bg-emerald-950/50 border border-emerald-500/40 text-sm text-emerald-100 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Inscription confirmée !</div>
                    <p className="text-xs text-emerald-200/85 mt-0.5">
                      Vous recevrez bientôt nos offres exclusives et conseils sur{' '}
                      <span className="font-mono-tabular text-white">{subscribedEmail}</span>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail('')}
                  className="text-xs text-emerald-300 hover:text-white underline shrink-0 cursor-pointer"
                >
                  Modifier
                </button>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Adresse e-mail pour la newsletter
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Mail
                      className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Votre adresse e-mail"
                      className="w-full h-11 pl-10 pr-3.5 rounded-md bg-[#141414] border border-white/15 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-[#E10600] transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-6 bg-[#E10600] hover:bg-[#c50500] active:scale-[0.99] text-white font-display text-base font-bold uppercase tracking-wider rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    S’inscrire
                  </button>
                </div>

                {newsletterError && (
                  <p role="alert" className="text-xs text-[#ff5c57]">
                    {newsletterError}
                  </p>
                )}

                <p className="text-[11px] text-zinc-500">
                  Zéro spam · Désinscription possible à tout moment en un clic.
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-block w-1.5 h-6 bg-[#E10600] -skew-x-12" aria-hidden="true" />
              <span className="font-display text-2xl font-extrabold tracking-tight text-white uppercase">
                LC <span className="text-[#E10600]">MÉCANIQUE</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">
              Votre garage mécanique multi-marques à Villeurbanne &amp; Lyon Métropole. Diagnostic auto
              électronique, mécanique générale, boîte de vitesses, pneus et vitres teintées homologuées.
            </p>
            <p className="text-xs font-medium text-zinc-300">
              « {GARAGE_INFO.slogan} » — {GARAGE_INFO.subtitle}
            </p>
          </div>

          {/* Navigation Rapide */}
          <div>
            <h3 className="font-display text-lg font-bold tracking-wide text-white uppercase mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('accueil')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Nos Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tarifs')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Tarifs &amp; Devis Gratuit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('galerie')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Galerie Réalisations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'reservation')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Prendre Rendez-vous
                </button>
              </li>
            </ul>
          </div>

          {/* Prestations */}
          <div>
            <h3 className="font-display text-lg font-bold tracking-wide text-white uppercase mb-4">
              Prestations
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service.id)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts & Horaires */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold tracking-wide text-white uppercase mb-4">
              Contacts &amp; Horaires
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={GARAGE_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white hover:text-[#E10600] transition-colors font-mono-tabular"
              >
                <Phone className="w-4 h-4 text-[#E10600] shrink-0" aria-hidden="true" />
                <span>{GARAGE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={GARAGE_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E10600] shrink-0" aria-hidden="true" />
                <span>WhatsApp &amp; SMS Direct</span>
              </a>
              <a
                href={GARAGE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#E10600] shrink-0" aria-hidden="true" />
                <span>{GARAGE_INFO.instagramHandle}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {GARAGE_INFO.addressLine}
                  <br />
                  {GARAGE_INFO.cityPostal}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {GARAGE_INFO.hours}
                  <br />
                  <span className="text-zinc-500">{GARAGE_INFO.closedDay}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} LC MÉCANIQUE. Tous droits réservés.</p>
          <p>
            Garage mécanique · Mécanicien multi-marques · Diagnostic auto · Vitres teintées homologuées
          </p>
        </div>
      </div>
    </footer>
  );
}
