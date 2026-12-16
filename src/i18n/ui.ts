import { site, type Lang } from '../data/site'

export const ui = {
  nav: {
    home: { fr: 'Accueil', nl: 'Home', en: 'Home' },
    services: { fr: 'Services', nl: 'Diensten', en: 'Services' },
    zones: { fr: 'Zones', nl: 'Regio', en: 'Areas' },
    faq: { fr: 'FAQ', nl: 'Veelgestelde vragen', en: 'FAQ' },
    contact: { fr: 'Contact', nl: 'Contact', en: 'Contact' },
  },
  hero: {
    ctaCall: { fr: 'Appelez-moi maintenant', nl: 'Bel mij nu', en: 'Call me now' },
    ctaWhatsapp: { fr: 'WhatsApp', nl: 'WhatsApp', en: 'WhatsApp' },
    problemBanner: {
      fr: 'Un problème de plomberie ?',
      nl: 'Een loodgietersprobleem?',
      en: 'Plumbing problem?',
    },
    responseBanner: {
      fr: 'J’interviens rapidement !',
      nl: 'Ik kom snel langs!',
      en: 'I respond fast!',
    },
    trust: {
      fr: 'Devis gratuit · 7j/7 & urgence · +100 avis clients',
      nl: 'Gratis offerte · 7/7 & spoed · 100+ klantbeoordelingen',
      en: 'Free quote · 7 days & emergency · 100+ customer reviews',
    },
  },
  home: {
    servicesTitle: { fr: 'Services de Rachid', nl: 'Diensten van Rachid', en: "Rachid's services" },
    servicesLead: {
      fr: 'Un seul contact — Rachid — plomberie, électricité et jobbing.',
      nl: 'Eén contact — Rachid — loodgieterij, elektriciteit en klusjes.',
      en: 'One contact — Rachid — plumbing, electrical and handyman jobs.',
    },
    whyTitle: { fr: 'Pourquoi Rachid ?', nl: 'Waarom Rachid?', en: 'Why Rachid?' },
    why: {
      fr: [
        'Prix annoncés avant intervention',
        'Normes belges (sanitaire, RGIE/AREI)',
        'Basé à Bruxelles, déplacements dans toute la Belgique',
      ],
      nl: [
        'Prijzen vooraf afgesproken',
        'Belgische normen (sanitair, AREI/RGIE)',
        'Gevestigd in Brussel, heel België',
      ],
      en: [
        'Clear pricing before work starts',
        'Belgian standards (plumbing, electrical RGIE/AREI)',
        'Based in Brussels, travel anywhere in Belgium',
      ],
    },
    zonesTitle: { fr: 'Zones d’intervention', nl: 'Werkgebied', en: 'Service areas' },
    zonesLead: {
      fr: 'J’habite à Bruxelles et je me déplace partout en Belgique. Devis gratuit selon distance et type de travaux.',
      nl: 'Ik woon in Brussel en rijd door heel België. Gratis offerte afhankelijk van afstand en werk.',
      en: 'I live in Brussels and travel anywhere in Belgium. Free quote depending on distance and job type.',
    },
    zonesCta: {
      fr: 'Voir les zones',
      nl: 'Alle regio’s',
      en: 'View areas',
    },
  },
  contact: {
    title: { fr: 'Contact Rachid', nl: 'Contact Rachid', en: 'Contact Rachid' },
    lead: {
      fr: 'Le plus simple : appelez ou écrivez directement. Pas besoin de formulaire.',
      nl: 'Het eenvoudigst: bel of schrijf rechtstreeks. Geen formulier nodig.',
      en: 'Easiest way: call or message directly. No form needed.',
    },
    phone: { fr: 'Téléphone', nl: 'Telefoon', en: 'Phone' },
    email: { fr: 'E-mail', nl: 'E-mail', en: 'Email' },
    area: { fr: 'Zone', nl: 'Regio', en: 'Coverage' },
    areaValue: {
      fr: 'Bruxelles — déplacements Belgique entière',
      nl: 'Brussel — heel België',
      en: 'Brussels — all of Belgium',
    },
  },
  footer: {
    rights: { fr: 'Tous droits réservés.', nl: 'Alle rechten voorbehouden.', en: 'All rights reserved.' },
    legal: { fr: 'Mentions légales', nl: 'Juridische info', en: 'Legal notice' },
  },
  legal: {
    title: { fr: 'Mentions légales', nl: 'Juridische informatie', en: 'Legal notice' },
  },
} as const

/** Canonical path for SEO meta (domain root, no BASE_URL). */
export function canonicalPath(lang: Lang, segment: string = ''): string {
  const clean = segment.replace(/^\/|\/$/g, '')
  return `/${lang}${clean ? `/${clean}` : ''}/`
}

export function pathFor(lang: Lang, segment: string = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const clean = segment.replace(/^\//, '')
  return `${base}/${lang}${clean ? `/${clean}` : ''}/`.replace(/\/+/g, '/')
}

/** Build equivalent URL in another language from current pathname */
export function switchLangPath(_currentLang: Lang, targetLang: Lang, pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  let rest = pathname
  if (base && rest.startsWith(base)) rest = rest.slice(base.length)
  rest = rest.replace(/^\//, '')
  const langs = site.languages.join('|')
  rest = rest.replace(new RegExp(`^(${langs})/`), '')
  return pathFor(targetLang, rest.replace(/\/$/, ''))
}

export function ogLocale(lang: Lang): string {
  if (lang === 'fr') return 'fr_BE'
  if (lang === 'nl') return 'nl_BE'
  return 'en_BE'
}

export function htmlLang(lang: Lang): string {
  return ogLocale(lang).replace('_', '-')
}
