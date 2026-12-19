/**
 * Business configuration — single source of truth.
 */
export const site = {
  /** true = toutes les pages affichent l’écran de maintenance (déployer sur main pour activer en prod) */
  maintenanceMode: false,

  name: 'Rachid Services',
  firstName: 'Rachid',
  legalName: 'Rachid',

  taglineFr: 'Plomberie, électricité & homme à tout faire à Bruxelles',
  taglineNl: 'Loodgieterij, elektriciteit & klusjes in Brussel',
  taglineEn: 'Plumbing, electrical & handyman work in Brussels',

  subtaglineFr:
    'Un seul interlocuteur — Rachid. Devis gratuit, prix clairs avant de commencer. Bruxelles et toute la Belgique.',
  subtaglineNl:
    'Eén aanspreekpunt — Rachid. Gratis offerte, duidelijke prijs vooraf. Brussel en heel België.',
  subtaglineEn:
    'One person to call — Rachid. Free quote, clear price before work starts. Brussels and all Belgium.',

  url: 'https://rachid-services.be',
  logoPath: '/images/rachid-services-logo.png',
  /** Partage réseaux / Google (visage + services sur la carte) */
  ogImagePath: '/images/rachid-flyer.png',

  email: 'contact@rachid-services.be',
  phone: '+32451116700',
  phoneDisplay: '+32 451 11 67 00',
  whatsappUrl: 'https://wa.me/32451116700?text=Bonjour%20Rachid%2C%20',

  city: 'Bruxelles',
  country: 'BE',
  nationwide: true,
  serviceRadiusFr: 'Bruxelles & alentours (jusqu’à ~50 km) — sur demande partout en Belgique',
  serviceRadiusNl: 'Brussel & omgeving (tot ~50 km) — op aanvraag heel België',
  serviceRadiusEn: 'Brussels & nearby (up to ~50 km) — all Belgium on request',

  trust: {
    /** Affiché comme « 100+ avis » — ne pas préfixer avec « + » dans le template */
    reviewCount: 100,
    stars: 5,
    freeQuote: true,
    emergency7: true,
  },

  plumbingHighlights: {
    fr: [
      { icon: '🚨', label: 'Dépannage urgent & fuites' },
      { icon: '🚽', label: 'Débouchage WC & éviers' },
      { icon: '🔧', label: 'Robinetterie & mitigeurs' },
      { icon: '💧', label: 'Chauffe-eau & radiateurs' },
      { icon: '🛁', label: 'Sanitaires & salle de bain' },
      { icon: '🧺', label: 'Lave-linge / lave-vaisselle' },
      { icon: '🚿', label: 'Douche & évacuations' },
      { icon: '✨', label: 'Joints silicone sanitaire' },
    ],
    nl: [
      { icon: '🚨', label: 'Spoed & lekken' },
      { icon: '🚽', label: 'Ontstoppen toilet & gootsteen' },
      { icon: '🔧', label: 'Kranen & mengkranen' },
      { icon: '💧', label: 'Boiler & radiators' },
      { icon: '🛁', label: 'Sanitair & badkamer' },
      { icon: '🧺', label: 'Wasmachine / vaatwasser' },
      { icon: '🚿', label: 'Douche & afvoeren' },
      { icon: '✨', label: 'Siliconenvoegen' },
    ],
    en: [
      { icon: '🚨', label: 'Emergency & leaks' },
      { icon: '🚽', label: 'Toilet & sink unblocking' },
      { icon: '🔧', label: 'Taps & mixers' },
      { icon: '💧', label: 'Water heater & radiators' },
      { icon: '🛁', label: 'Bathroom fixtures' },
      { icon: '🧺', label: 'Washer / dishwasher' },
      { icon: '🚿', label: 'Shower & drains' },
      { icon: '✨', label: 'Silicone sealing' },
    ],
  },

  legal: {
    status: 'company_pending' as const,
    plannedCompanyName: 'Rachid Services',
    bceNumber: '',
    vatNumber: '',
    professionalInsurance: '',
  },

  serviceAreas: [
    { slug: 'bruxelles', nameFr: 'Bruxelles', nameNl: 'Brussel', nameEn: 'Brussels' },
    { slug: 'belgique', nameFr: 'Toute la Belgique', nameNl: 'Heel België', nameEn: 'All of Belgium' },
    { slug: 'flandre', nameFr: 'Flandre', nameNl: 'Vlaanderen', nameEn: 'Flanders' },
    { slug: 'wallonie', nameFr: 'Wallonie', nameNl: 'Wallonië', nameEn: 'Wallonia' },
  ],

  googleBusinessUrl: '',
  languages: ['fr', 'nl', 'en'] as const,
  defaultLang: 'fr' as const,
}

export type Lang = (typeof site.languages)[number]

export function areaName(slug: string, lang: Lang): string {
  const area = site.serviceAreas.find((a) => a.slug === slug)
  if (!area) return slug
  if (lang === 'fr') return area.nameFr
  if (lang === 'nl') return area.nameNl
  return area.nameEn
}