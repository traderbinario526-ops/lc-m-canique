import { FormEvent, useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { GARAGE_INFO, SERVICES } from '../data/garageData';

interface BookingAndContactSectionProps {
  preselectedServiceId?: string;
  preselectedNote?: string;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (tomorrow.getDay() === 0) {
    tomorrow.setDate(tomorrow.getDate() + 1);
  }
  return tomorrow.toISOString().split('T')[0];
}

export function BookingAndContactSection({
  preselectedServiceId,
  preselectedNote,
}: BookingAndContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [serviceId, setServiceId] = useState(preselectedServiceId || SERVICES[0].id);
  const [date, setDate] = useState(getDefaultDate());
  const [message, setMessage] = useState(preselectedNote || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState('');
  const [submittedSmsUrl, setSubmittedSmsUrl] = useState('');
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (preselectedNote) {
      setMessage(preselectedNote);
    }
  }, [preselectedNote]);

  const selectedServiceObj = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanVehicle = vehicle.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Veuillez saisir votre nom complet.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Veuillez saisir un numéro de téléphone valide.');
      return;
    }
    if (cleanVehicle.length < 2) {
      setErrorMsg('Veuillez indiquer la marque et le modèle de votre véhicule.');
      return;
    }
    if (!date) {
      setErrorMsg('Veuillez choisir une date souhaitée.');
      return;
    }

    const formattedDate = new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const composedMessage = [
      'Bonjour LC MÉCANIQUE, je souhaite réserver un rendez-vous :',
      `• Nom : ${cleanName}`,
      `• Téléphone : ${cleanPhone}`,
      `• Véhicule : ${cleanVehicle}`,
      `• Prestation : ${selectedServiceObj.title}`,
      `• Date souhaitée : ${formattedDate}`,
      message.trim() ? `• Précisions : ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const encoded = encodeURIComponent(composedMessage);
    const waUrl = `${GARAGE_INFO.whatsappBaseUrl}?text=${encoded}`;
    const smsUrl = `sms:+33758555879?body=${encoded}`;

    setSubmittedWhatsappUrl(waUrl);
    setSubmittedSmsUrl(smsUrl);

    // Open WhatsApp automatically via anchor navigation in new tab if allowed, while displaying confirmation card
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(`${GARAGE_INFO.addressLine}, ${GARAGE_INFO.cityPostal}`);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  return (
    <section
      id="reservation"
      className="py-20 sm:py-24 bg-[#0D0D0F] border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E10600] mb-2">
            Réservation &amp; Contact Direct
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Réservez Votre Créneau ou Demandez un Devis
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            Remplissez le formulaire ci-dessous : votre demande est préparée instantanément pour
            WhatsApp afin de confirmer votre créneau en quelques minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <div className="lg:col-span-7 bg-[#141414] border border-white/10 rounded-lg p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Nom complet *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex : Lucas Moreau"
                    className="w-full h-11 px-3.5 rounded-md bg-[#0A0A0A] border border-white/15 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-[#E10600] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Téléphone *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ex : 06 12 34 56 78"
                    className="w-full h-11 px-3.5 rounded-md bg-[#0A0A0A] border border-white/15 text-white placeholder:text-zinc-600 text-sm font-mono-tabular focus:outline-none focus:border-[#E10600] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="booking-vehicle" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Marque &amp; Modèle du véhicule *
                  </label>
                  <input
                    id="booking-vehicle"
                    type="text"
                    required
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="Ex : Audi RS3, Peugeot 3008..."
                    className="w-full h-11 px-3.5 rounded-md bg-[#0A0A0A] border border-white/15 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-[#E10600] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="booking-date" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                    Date souhaitée *
                  </label>
                  <div className="relative">
                    <input
                      id="booking-date"
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md bg-[#0A0A0A] border border-white/15 text-white text-sm font-mono-tabular focus:outline-none focus:border-[#E10600] transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="booking-service" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Service souhaité *
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-md bg-[#0A0A0A] border border-white/15 text-white text-sm focus:outline-none focus:border-[#E10600] transition-colors"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.number}. {service.title} ({service.startingPrice})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="booking-message" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Message ou symptômes constatés
                </label>
                <textarea
                  id="booking-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez votre besoin (voyant allumé, teinte souhaitée, dimensions des pneus, immatriculation...)"
                  className="w-full p-3.5 rounded-md bg-[#0A0A0A] border border-white/15 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-[#E10600] transition-colors"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-[#E10600]/15 border border-[#E10600]/50 text-sm text-white"
                >
                  {errorMsg}
                </div>
              )}

              {submittedWhatsappUrl && (
                <div
                  role="status"
                  className="p-4 rounded-md bg-emerald-950/50 border border-emerald-500/40 text-sm text-emerald-100 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold">Demande prête pour confirmation !</div>
                      <p className="text-xs text-emerald-200/80 mt-0.5">
                        Si WhatsApp ne s’est pas ouvert automatiquement, cliquez sur l’un des boutons
                        ci-dessous :
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#E10600] hover:bg-[#c50500] text-white text-xs font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Ouvrir dans WhatsApp</span>
                    </a>
                    <a
                      href={submittedSmsUrl}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Envoyer par SMS</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#E10600] hover:bg-[#c50500] text-white font-display text-lg font-bold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                >
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                  <span>Envoyer sur WhatsApp &amp; Réserver</span>
                </button>
                <a
                  href={GARAGE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#0A0A0A] hover:bg-white/10 border border-white/20 text-white font-display text-lg font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-5 h-5 text-[#E10600]" aria-hidden="true" />
                  <span>Appeler</span>
                </a>
              </div>
            </form>
          </div>

          {/* Contact & Location Panel */}
          <div className="lg:col-span-5 space-y-5">
            {/* Direct Contact Card */}
            <div className="bg-[#141414] border border-white/10 rounded-lg p-6 space-y-5">
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                Coordonnées Directes
              </h3>

              <div className="space-y-4 text-sm">
                <a
                  href={GARAGE_INFO.phoneHref}
                  className="flex items-center justify-between p-3.5 rounded-md bg-[#0A0A0A] border border-white/10 hover:border-[#E10600]/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#E10600]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-zinc-400">Téléphone / SMS</div>
                      <div className="font-mono-tabular text-base font-bold text-white">
                        {GARAGE_INFO.phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#E10600]">Appeler →</span>
                </a>

                <a
                  href={GARAGE_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-md bg-[#0A0A0A] border border-white/10 hover:border-[#E10600]/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-[#E10600]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-zinc-400">WhatsApp Atelier</div>
                      <div className="font-semibold text-white">Réponse rapide &amp; photos</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#E10600]">Écrire →</span>
                </a>

                <a
                  href={GARAGE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-md bg-[#0A0A0A] border border-white/10 hover:border-[#E10600]/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="w-5 h-5 text-[#E10600]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-zinc-400">Instagram</div>
                      <div className="font-semibold text-white">{GARAGE_INFO.instagramHandle}</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-white">{GARAGE_INFO.hours}</div>
                    <div className="text-xs text-zinc-400">{GARAGE_INFO.closedDay}</div>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#E10600] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-white">{GARAGE_INFO.addressLine}</div>
                      <div className="text-xs text-zinc-400">
                        {GARAGE_INFO.cityPostal} · {GARAGE_INFO.region}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                    aria-label="Copier l'adresse du garage"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copiedAddress ? 'Copié' : 'Copier'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Workshop Access & Directions Card */}
            <div className="bg-[#141414] border border-white/10 rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#E10600]">
                    Localisation Atelier
                  </div>
                  <h4 className="font-display text-xl font-bold text-white uppercase mt-0.5">
                    Accès &amp; Stationnement Facile
                  </h4>
                </div>
                <Navigation className="w-5 h-5 text-[#E10600] shrink-0" aria-hidden="true" />
              </div>

              <div className="p-4 rounded-md bg-[#0A0A0A] border border-white/10 text-xs text-zinc-300 space-y-2 leading-relaxed">
                <p>
                  <strong className="text-white">Accès rapide :</strong> à 5 min du Boulevard
                  Périphérique Laurent Bonnevay et à proximité immédiate des axes Lyon / Villeurbanne /
                  Bron.
                </p>
                <p>
                  <strong className="text-white">Dépose véhicule :</strong> parking privé sécurisé
                  devant les baies d’atelier pour déposer et récupérer votre voiture sans contrainte.
                </p>
              </div>

              <a
                href={GARAGE_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-white/5 hover:bg-white/12 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#E10600]" aria-hidden="true" />
                <span>Ouvrir l’itinéraire GPS</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
