export type PageId = 'accueil' | 'services' | 'tarifs' | 'galerie' | 'contact';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  startingPrice: string;
  included: string[];
  image: string;
  iconName: 'Wrench' | 'Zap' | 'Cog' | 'Cpu' | 'Gauge' | 'Shield' | 'Disc';
}

export interface PricingItem {
  id: string;
  serviceId: string;
  category: string;
  name: string;
  detail: string;
  priceFrom: number;
  unit?: string;
  duration: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  vehicle: string;
  service: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Atelier' | 'Mécanique' | 'Vitres Teintées';
  vehicle: string;
  caption: string;
  image: string;
}

export const GARAGE_INFO = {
  brand: 'LC MÉCANIQUE',
  slogan: 'VOTRE VOITURE, NOTRE PASSION !',
  subtitle: 'Rapide, Simple et Efficace',
  phoneDisplay: '07 58 55 58 79',
  phoneHref: 'tel:+33758555879',
  whatsappNumber: '33758555879',
  whatsappBaseUrl: 'https://wa.me/33758555879',
  instagramHandle: '@lc_garagemecanique',
  instagramUrl: 'https://www.instagram.com/lc_garagemecanique/',
  addressLine: '24 Avenue des Frères Lumière',
  cityPostal: '69100 Villeurbanne',
  region: 'Lyon Métropole · France',
  hours: 'Lun - Sam : 9h00 - 19h00',
  closedDay: 'Dimanche : Fermé',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=24+Avenue+des+Freres+Lumiere+69100+Villeurbanne+France',
};

export const IMAGES = {
  heroGarage: '/src/assets/images/hero_garage_black_car_1795382109595.jpg',
  diagnostics: '/src/assets/images/service_engine_diagnostics_1795382087276.jpg',
  tintedGlass: '/src/assets/images/service_tinted_glass_1795382087067.jpg',
  wheelPrecision: '/src/assets/images/service_wheel_precision_1795382109543.jpg',
  workshopBay: '/src/assets/images/gallery_workshop_bay_1795382086774.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'mecanique-generale',
    number: '01',
    title: 'Mécanique Générale',
    shortDesc: 'Vidange complète, système de freinage, kit de distribution, embrayage et révision constructeur.',
    fullDesc:
      'Entretien périodique et réparations mécaniques lourdes pour toutes marques européennes, asiatiques et sportives. Utilisation exclusive de pièces certifiées équipementier (OEM) afin de préserver la garantie constructeur.',
    duration: '1h30 à 4h selon intervention',
    startingPrice: 'À partir de 79 €',
    included: [
      'Vidange huile moteur aux normes constructeur + filtre à huile',
      'Remplacement des disques et plaquettes de frein avant / arrière',
      'Kit courroie de distribution et pompe à eau',
      'Contrôle complet de 40 points de sécurité',
    ],
    image: IMAGES.heroGarage,
    iconName: 'Wrench',
  },
  {
    id: 'electricite-moteur',
    number: '02',
    title: 'Électricité Moteur',
    shortDesc: 'Batterie AGM/EFB, alternateur, démarreur, recherche de panne électrique et faisceau.',
    fullDesc:
      'Localisation précise des pannes électriques et électroniques embarquées. Test de charge alternateur, remplacement et codage batterie Start & Stop, réparation de faisceaux et capteurs moteur.',
    duration: '1h à 3h',
    startingPrice: 'À partir de 59 €',
    included: [
      'Test de capacité batterie et circuit de charge',
      'Remplacement de batterie avec réinitialisation BMS',
      'Réparation ou remplacement d’alternateur et de démarreur',
      'Recherche de fuite de courant et de défauts de masse',
    ],
    image: IMAGES.diagnostics,
    iconName: 'Zap',
  },
  {
    id: 'boite-de-vitesses',
    number: '03',
    title: 'Boîte de Vitesses',
    shortDesc: 'Boîte manuelle et automatique (DSG, S-Tronic, ZF), vidange complète et réparation.',
    fullDesc:
      'Entretien spécialisé des transmissions manuelles et automatiques par machine de rinçage intégral. Résolution des à-coups, patinages et remplacement d’embrayage ou volant moteur bi-masse.',
    duration: '2h à 1 journée',
    startingPrice: 'À partir de 189 €',
    included: [
      'Vidange intégrale de boîte automatique avec crépine',
      'Remplacement de kit d’embrayage et volant moteur',
      'Réfection et réglage de tringlerie / mécatronique',
      'Adaptation électronique post-intervention',
    ],
    image: IMAGES.workshopBay,
    iconName: 'Cog',
  },
  {
    id: 'diagnostics',
    number: '04',
    title: 'Diagnostics',
    shortDesc: 'Diagnostic électronique complet à la valise multi-marques, effacement et analyse voyant moteur.',
    fullDesc:
      'Lecture approfondie de tous les calculateurs (moteur, ABS, ESP, boîte, FAP, AdBlue, airbag) avec valise professionnelle de dernière génération et interprétation mécanique réelle avant toute réparation.',
    duration: '30 à 45 min',
    startingPrice: 'À partir de 39 €',
    included: [
      'Scan intégral des calculateurs embarqués',
      'Lecture des paramètres dynamiques en temps réel',
      'Contrôle du système antipollution (FAP, vanne EGR, AdBlue)',
      'Rapport détaillé et devis de réparation transparent',
    ],
    image: IMAGES.diagnostics,
    iconName: 'Cpu',
  },
  {
    id: 'suspension',
    number: '05',
    title: 'Suspension',
    shortDesc: 'Amortisseurs, rotules, triangles, silentblocs et géométrie / parallélisme laser.',
    fullDesc:
      'Restauration de la tenue de route et du confort de conduite. Remplacement des éléments de train roulant usés et réglage précis de la géométrie avant et arrière.',
    duration: '1h30 à 3h',
    startingPrice: 'À partir de 69 €',
    included: [
      'Remplacement des amortisseurs, ressorts et coupelles',
      'Changement des triangles, biellettes et rotules de direction',
      'Contrôle du jeu des roulements de roue',
      'Réglage du parallélisme et géométrie de précision',
    ],
    image: IMAGES.workshopBay,
    iconName: 'Gauge',
  },
  {
    id: 'vitres-teintees',
    number: '06',
    title: 'Vitres Teintées',
    shortDesc: 'Film solaire teinté homologué, protection anti-UV 99 %, confort thermique et style affirmé.',
    fullDesc:
      'Pose sans bulles de films thermoformés haut de gamme conformes à la réglementation française (TLV ≥ 70 % à l’avant). Réduction de la chaleur intérieure, protection anti-effraction et esthétique sobre ou sportive.',
    duration: '2h à 3h30',
    startingPrice: 'À partir de 149 €',
    included: [
      'Film solaire céramique haute performance garanti',
      'Conformité légale vitres avant (attestation fournie)',
      'Rejet jusqu’à 99 % des rayons UV et de la chaleur solaire',
      'Finitions bord-à-bord sans démontage agressif',
    ],
    image: IMAGES.tintedGlass,
    iconName: 'Shield',
  },
  {
    id: 'pneus',
    number: '07',
    title: 'Pneus',
    shortDesc: 'Montage, équilibrage haute précision, permutation, réparation crevaison et pneus neufs.',
    fullDesc:
      'Montage soigné sur jantes alu jusqu’à 22 pouces sans rayure, équilibrage laser, contrôle des valves TPMS et large choix de pneumatiques été, hiver et 4 saisons toutes marques.',
    duration: '30 à 45 min',
    startingPrice: 'À partir de 19 € / pneu',
    included: [
      'Montage sécurisé compatible jantes sport et Runflat',
      'Équilibrage dynamique haute précision',
      'Permutation et contrôle d’usure irrégulière',
      'Réparation crevaison par champignon homologué',
    ],
    image: IMAGES.wheelPrecision,
    iconName: 'Disc',
  },
];

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Mécaniciens Expérimentés',
    description:
      'Techniciens qualifiés maîtrisant les motorisations modernes, hybrides, sportives et utilitaires de toutes marques.',
  },
  {
    number: '02',
    title: 'Prix Transparents',
    description:
      'Devis gratuit communiqué et validé avec vous avant toute intervention. Zéro frais caché sur la facture finale.',
  },
  {
    number: '03',
    title: 'Travail Rapide',
    description:
      'Créneaux optimisés et stock courant de pièces pour récupérer votre véhicule dans la journée dès que possible.',
  },
  {
    number: '04',
    title: 'Garantie Qualité',
    description:
      'Pièces d’origine ou de qualité équivalente certifiée, travail garanti pièces et main-d’œuvre pour rouler sereinement.',
  },
];

export const STATS = [
  { target: 500, prefix: '+', suffix: '', label: 'Clients satisfaits' },
  { target: 1000, prefix: '+', suffix: '', label: 'Réparations effectuées' },
  { target: 4.9, prefix: '', suffix: '/5', decimals: 1, label: 'Note moyenne clients' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Réservez en ligne ou par WhatsApp',
    description:
      'Choisissez votre prestation et votre créneau en 30 secondes via le formulaire ou directement sur WhatsApp au 07 58 55 58 79.',
  },
  {
    step: '02',
    title: 'On diagnostique et on vous donne un devis gratuit',
    description:
      'À votre arrivée, nous inspectons votre véhicule avec précision et vous présentons un tarif clair avant de commencer.',
  },
  {
    step: '03',
    title: 'On répare et vous repartez tranquille',
    description:
      'Nos mécaniciens interviennent rapidement avec des pièces garanties. Vous récupérez une voiture fiable et prête pour la route.',
  },
];

export const PRICING_ITEMS: PricingItem[] = [
  {
    id: 'vidange',
    serviceId: 'mecanique-generale',
    category: 'Entretien',
    name: 'Vidange & Révision Complète',
    detail: 'Huile synthétique constructeur + filtre à huile + 40 points de contrôle',
    priceFrom: 79,
    duration: '1h',
  },
  {
    id: 'diagnostic',
    serviceId: 'diagnostics',
    category: 'Électronique',
    name: 'Diagnostic Électronique Valise',
    detail: 'Lecture complète calculateurs, analyse voyant moteur & rapport détaillé',
    priceFrom: 39,
    duration: '30 min',
  },
  {
    id: 'freins',
    serviceId: 'mecanique-generale',
    category: 'Sécurité',
    name: 'Freinage (Plaquettes avant / arrière)',
    detail: 'Remplacement plaquettes certifiées, nettoyage étriers et contrôle disques',
    priceFrom: 89,
    duration: '1h30',
  },
  {
    id: 'pneus',
    serviceId: 'pneus',
    category: 'Liaison au sol',
    name: 'Montage & Équilibrage Pneus',
    detail: 'Montage sur jante alu jusqu’à 22", valve neuve et équilibrage de précision',
    priceFrom: 19,
    unit: '/ pneu',
    duration: '30 min',
  },
  {
    id: 'vitres',
    serviceId: 'vitres-teintees',
    category: 'Esthétique & Protection',
    name: 'Vitres Teintées Homologuées',
    detail: '3/4 arrière ou complet conforme avec certificat anti-UV 99 %',
    priceFrom: 149,
    duration: '2h30',
  },
  {
    id: 'boite',
    serviceId: 'boite-de-vitesses',
    category: 'Transmission',
    name: 'Vidange Boîte Automatique',
    detail: 'Rinçage intégral sous pression, huile spécifique et remplacement crépine',
    priceFrom: 189,
    duration: '2h30',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Révision & Train Roulant Sport',
    category: 'Atelier',
    vehicle: 'Porsche Panamera',
    caption: 'Contrôle complet sur pont hydraulique et géométrie de précision.',
    image: IMAGES.heroGarage,
  },
  {
    id: 'g2',
    title: 'Traitement Solaire Céramique Complet',
    category: 'Vitres Teintées',
    vehicle: 'Audi RS7 Sportback',
    caption: 'Pose de film teinté homologué anti-UV 99 % sans bulles ni démontage.',
    image: IMAGES.tintedGlass,
  },
  {
    id: 'g3',
    title: 'Freinage Haute Performance & Serrage au Couple',
    category: 'Mécanique',
    vehicle: 'Coupé Sport Jante Forgée',
    caption: 'Remplacement de disques percés, plaquettes et serrage dynamométrique certifié.',
    image: IMAGES.wheelPrecision,
  },
  {
    id: 'g4',
    title: 'Diagnostic Calculateur & Injection',
    category: 'Mécanique',
    vehicle: 'Audi V6 Bi-Turbo',
    caption: 'Analyse en temps réel des capteurs moteur et effacement des codes défauts.',
    image: IMAGES.diagnostics,
  },
  {
    id: 'g5',
    title: 'Géométrie 3D & Parallélisme SUV',
    category: 'Atelier',
    vehicle: 'Audi Q8 S-Line',
    caption: 'Alignement complet des trains avant et arrière sur pont ciseaux dédié.',
    image: IMAGES.workshopBay,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Lucas Moreau',
    city: 'Villeurbanne',
    vehicle: 'Audi A4 S-Line',
    service: 'Diagnostic & Distribution',
    rating: 5,
    quote:
      'Voyant moteur allumé avant un long trajet : diagnostic effectué en 25 minutes, devis clair sur place et panne réglée dans la journée. Équipe ultra sérieuse.',
  },
  {
    id: 't2',
    name: 'Karim Benali',
    city: 'Lyon 3e',
    vehicle: 'BMW Série 3',
    service: 'Vitres Teintées',
    rating: 5,
    quote:
      'Pose de vitres teintées sur ma berline : rendu irréprochable, zéro bulle, attestation de conformité fournie. Le garage est d’une propreté exemplaire.',
  },
  {
    id: 't3',
    name: 'Sophie Delacroix',
    city: 'Bron',
    vehicle: 'Peugeot 3008',
    service: 'Vidange & Freins',
    rating: 5,
    quote:
      'Premier rendez-vous pris par WhatsApp en deux messages. Accueil chaleureux, aucune mauvaise surprise sur la facture et prix nettement plus justes qu’en concession.',
  },
  {
    id: 't4',
    name: 'Mehdi Toumi',
    city: 'Vénissieux',
    vehicle: 'Volkswagen Golf 8 GTI',
    service: 'Vidange Boîte DSG & Pneus',
    rating: 5,
    quote:
      'Vidange de boîte DSG et montage de 4 pneus sport sur jantes 19 pouces sans la moindre trace. On sent la passion mécanique dès l’entrée dans l’atelier.',
  },
  {
    id: 't5',
    name: 'Thomas Richard',
    city: 'Caluire-et-Cuire',
    vehicle: 'Mercedes Classe A',
    service: 'Suspension & Parallélisme',
    rating: 5,
    quote:
      'Vibration dans le volant réglée après changement des rotules et géométrie complète. Voiture transformée, travail rapide et explications transparentes.',
  },
  {
    id: 't6',
    name: 'Claire Vasseur',
    city: 'Décines-Charpieu',
    vehicle: 'Renault Clio V',
    service: 'Électricité Moteur',
    rating: 5,
    quote:
      'Panne de démarrage le matin même : prise en charge rapide, alternateur testé et remplacé dans l’après-midi. Je recommande LC MÉCANIQUE les yeux fermés.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Faut-il prendre rendez-vous avant de venir au garage ?',
    answer:
      'Nous vous recommandons vivement de réserver votre créneau en ligne ou par WhatsApp au 07 58 55 58 79 afin d’éviter toute attente et de bloquer un pont dès votre arrivée. Pour les urgences (voyant rouge, batterie, crevaison), appelez-nous directement pour une prise en charge prioritaire.',
  },
  {
    id: 'f2',
    question: 'Combien de temps dure une révision complète ?',
    answer:
      'Une vidange avec révision complète et 40 points de contrôle dure en moyenne entre 1h et 1h30. Si des opérations complémentaires sont nécessaires (freinage, filtres complets, diagnostic), nous vous précisons l’heure exacte de restitution dès la dépose du véhicule.',
  },
  {
    id: 'f3',
    question: 'Faites-vous un devis gratuit et sans engagement ?',
    answer:
      'Oui, tous nos devis sont 100 % gratuits, détaillés et sans surprise. Aucune réparation supplémentaire n’est réalisée sans votre accord préalable par téléphone ou WhatsApp.',
  },
  {
    id: 'f4',
    question: 'Intervenez-vous sur toutes les marques de véhicules ?',
    answer:
      'Oui. LC MÉCANIQUE est un garage multi-marques intervenant sur les véhicules français (Peugeot, Renault, Citroën), allemands (Audi, BMW, Mercedes, Volkswagen, Porsche), asiatiques, SUV, utilitaires légers et véhicules hybrides.',
  },
  {
    id: 'f5',
    question: 'Les vitres teintées sont-elles homologuées pour le contrôle technique ?',
    answer:
      'Absolument. Nous posons des films solaires haute performance strictement conformes au décret français sur la transmission lumineuse (TLV ≥ 70 % à l’avant) et remettons un certificat de conformité pour le contrôle technique.',
  },
  {
    id: 'f6',
    question: 'La garantie constructeur de mon véhicule est-elle préservée ?',
    answer:
      'Oui. Conformément à la réglementation européenne, nos révisions respectent scrupuleusement le carnet d’entretien constructeur avec des pièces et huiles homologuées d’origine, préservant ainsi intégralement votre garantie.',
  },
];
