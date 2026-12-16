import type { Lang } from './site'

export type ServiceSlug = 'plomberie' | 'electricite' | 'petits-travaux'

export interface Service {
  slug: ServiceSlug
  icon: string
  title: Record<Lang, string>
  short: Record<Lang, string>
  metaTitle: Record<Lang, string>
  metaDescription: Record<Lang, string>
  bullets: Record<Lang, string[]>
  faq: Record<Lang, { q: string; a: string }[]>
}

export const services: Service[] = [
  {
    slug: 'plomberie',
    icon: '🔧',
    title: { fr: 'Plomberie', nl: 'Loodgieterij', en: 'Plumbing' },
    short: {
      fr: 'Dépannage et installation sanitaire : fuites, débouchage, WC, robinetterie, électroménager — devis gratuit.',
      nl: 'Depannage en sanitaire installatie: lekken, ontstoppen, toilet, kranen, apparaten — gratis offerte.',
      en: 'Plumbing repairs and installs: leaks, blockages, toilets, taps, appliances — free quote.',
    },
    metaTitle: {
      fr: 'Plombier Rachid | Bruxelles & Belgique — Devis rapide',
      nl: 'Loodgieter Rachid | Brussel & België — Snelle offerte',
      en: 'Plumber Rachid | Brussels & Belgium — Fast quote',
    },
    metaDescription: {
      fr: 'Fuites, débouchage WC/évier, chauffe-eau, robinets. Dépannage plomberie à Bruxelles et en Belgique. Appelez Rachid.',
      nl: 'Lekken, ontstoppen, warm water, kranen. Loodgieter in Brussel en heel België. Bel Rachid.',
      en: 'Leaks, blocked drains, water heater, taps. Plumbing in Brussels and across Belgium. Call Rachid.',
    },
    bullets: {
      fr: [
        'Dépannage plomberie urgent (fuite, dégât des eaux)',
        'Recherche et réparation de fuites : robinet, flexible, joint, tuyau',
        'Débouchage WC, évier, lavabo, douche, baignoire, évacuation',
        'WC qui coule, chasse d’eau, mécanisme, flotteur, remplacement',
        'Robinetterie cuisine et salle de bain : mitigeur, douchette, colonne',
        'Siphon, bonde, évacuation lavabo ou douche à reprendre',
        'Raccordement ou déplacement lave-linge, lave-vaisselle',
        'Dépannage chauffe-eau : fuite, groupe de sécurité, entartrage léger',
        'Installation ou remplacement lavabo, vasque, WC (y compris suspendu)',
        'Petite rénovation salle de bain (sanitaires, remplacements)',
        'Purge radiateurs, petit dépannage circuit chauffage (hors grosse chaudière)',
        'Joint silicone sanitaire (lavabo, douche, baignoire)',
      ],
      nl: [
        'Spoed loodgieterij (lek, waterschade)',
        'Lekdetectie en herstel: kraan, flexibel, aansluiting, leiding',
        'Ontstoppen toilet, gootsteen, wastafel, douche, bad, afvoer',
        'Toilet dat lekt, spoelmechanisme, vlotter, vervanging',
        'Kranen keuken en badkamer: mengkraan, douchekop, kraanwerk',
        'Sifon, plug, afvoer herstellen of vervangen',
        'Aansluiten of verplaatsen wasmachine, vaatwasser',
        'Boiler depannage: lek, veiligheidsgroep, eenvoudige storing',
        'Plaatsen wastafel, fontein, toilet (ook hangtoilet)',
        'Kleine badkamerrenovatie (sanitair vervangen)',
        'Radiators purgen, kleine storing verwarming (geen grote ketel)',
        'Siliconenvoegen sanitair',
      ],
      en: [
        'Emergency plumbing (leaks, water damage)',
        'Leak detection and repair: taps, hoses, joints, pipes',
        'Unblock toilet, sink, basin, shower, bath, drains',
        'Running toilet, flush mechanism, float, replacement',
        'Kitchen and bathroom taps: mixer, shower head, column',
        'Trap, waste and drain repairs',
        'Connect or relocate washing machine, dishwasher',
        'Water heater: leaks, safety valve, simple faults',
        'Install or replace basin, vanity, toilet (including wall-hung)',
        'Small bathroom refresh (fixtures swap)',
        'Radiator bleeding, minor heating issues (not full boiler service)',
        'Silicone sealing around sanitary ware',
      ],
    },
    faq: {
      fr: [
        {
          q: 'Intervenez-vous en urgence ?',
          a: 'Oui, selon disponibilité. Appelez Rachid pour un créneau le jour même si possible.',
        },
        {
          q: 'Le devis est-il gratuit ?',
          a: 'Oui, le devis est gratuit après visite ou description précise du problème.',
        },
      ],
      nl: [
        {
          q: 'Is er spoedservice?',
          a: 'Ja, afhankelijk van beschikbaarheid. Bel Rachid voor een afspraak dezelfde dag indien mogelijk.',
        },
        {
          q: 'Is de offerte gratis?',
          a: 'Ja, de offerte is gratis na bezoek of een duidelijke beschrijving van het probleem.',
        },
      ],
      en: [
        {
          q: 'Do you offer emergency call-outs?',
          a: 'When available, yes. Call Rachid for a same-day slot if possible.',
        },
        {
          q: 'Is the quote free?',
          a: 'Yes, after a visit or a clear description of the issue.',
        },
      ],
    },
  },
  {
    slug: 'electricite',
    icon: '⚡',
    title: { fr: 'Électricité', nl: 'Elektriciteit', en: 'Electrical' },
    short: {
      fr: 'Dépannage, prises, éclairage et tableau — travaux réalisés selon le RGIE (règlement belge).',
      nl: 'Depannage, stopcontacten, verlichting en zekeringkast — volgens het AREI/RGIE (Belgische regels).',
      en: 'Repairs, sockets, lighting and consumer unit — work aligned with Belgian RGIE/AREI rules.',
    },
    metaTitle: {
      fr: 'Électricien Rachid | Dépannage Bruxelles & Belgique',
      nl: 'Elektricien Rachid | Depannage Brussel & België',
      en: 'Electrician Rachid | Brussels & Belgium repairs',
    },
    metaDescription: {
      fr: 'Panne de courant, prises, luminaires, disjoncteur. Travaux courants conformes au RGIE. Rachid, Bruxelles & Belgique.',
      nl: 'Stroomuitval, stopcontacten, verlichting, zekeringen. Werk volgens AREI/RGIE. Rachid, Brussel & België.',
      en: 'Power cuts, sockets, lights, breakers. Everyday work per RGIE/AREI. Rachid, Brussels & Belgium.',
    },
    bullets: {
      fr: [
        'Dépannage panne de courant et recherche de défaut',
        'Disjoncteur ou différentiel qui saute : diagnostic et remise en service',
        'Ajout, déplacement ou remplacement de prises et interrupteurs',
        'Pose et remplacement luminaires, spots LED, plafonniers, appliques',
        'Éclairage extérieur, projecteur, détecteur (raccordement)',
        'Remplacement sonnette, bouton poussoir, petit raccordement interphone',
        'Connexion plaque de cuisson, four, hotte (ligne existante adaptée)',
        'Remplacement prise cuisine / salle de bain (zones humides selon RGIE)',
        'Petites extensions : ligne dédiée lave-linge, four, bureau',
        'Remise en sécurité après court-circuit ou incident',
        'Remplacement fusibles ou modules simples au tableau',
        'Travaux courants conformes au RGIE — attestat de conformité complet (AGR) : orientation installateur agréé si nécessaire',
      ],
      nl: [
        'Depannage stroomuitval en foutzoeking',
        'Zekering of differentieel dat slaat: diagnose en herstel',
        'Plaatsen, verplaatsen of vervangen van stopcontacten en schakelaars',
        'Plaatsen en vervangen van armaturen, LED-spots, plafond- en wandlampen',
        'Buitenverlichting, schijnwerper, sensor (aansluiting)',
        'Deurbel, drukknop, eenvoudige intercom-aansluiting',
        'Aansluiting kookplaat, oven, dampkap (bestaande lijn geschikt)',
        'Vervangen stopcontact keuken / badkamer (vochtige zones volgens AREI)',
        'Kleine uitbreidingen: wasmachine, oven, bureau',
        'Veilig maken na kortsluiting of incident',
        'Vervangen zekeringen of eenvoudige elementen in kast',
        'Dagelijks werk volgens AREI/RGIE — volledig conformiteitsattest (KEI): doorverwijzing erkende installateur indien nodig',
      ],
      en: [
        'Power outage troubleshooting and fault finding',
        'Tripping breaker or RCD: diagnosis and fix',
        'Add, move or replace sockets and switches',
        'Fit and replace light fittings, LED spots, ceiling and wall lights',
        'Outdoor lighting, floodlights, sensors (wiring)',
        'Doorbell, push button, simple intercom wiring',
        'Connect hob, oven, extractor (on suitable existing circuit)',
        'Replace kitchen / bathroom sockets (wet zones per RGIE/AREI)',
        'Small extensions: dedicated line for washer, oven, home office',
        'Make safe after short circuit or incident',
        'Replace fuses or simple consumer unit parts',
        'Routine work per Belgian RGIE/AREI — full compliance certificate: referred to certified installer when required',
      ],
    },
    faq: {
      fr: [
        {
          q: 'Faites-vous le certificat de conformité (AGR) ?',
          a: 'Les mises en conformité complètes peuvent être orientées vers un installateur agréé. Rachid réalise les dépannages et travaux courants conformes au RGIE.',
        },
        {
          q: 'Intervenez-vous pour une panne totale de courant ?',
          a: 'Oui : diagnostic tableau, disjoncteur et première mise en sécurité selon le RGIE.',
        },
      ],
      nl: [
        {
          q: 'Levert u een conformiteitsattest (KEI)?',
          a: 'Volledige conformiteitsprojecten verwijzen we indien nodig door. Rachid doet depannage en dagelijkse werken volgens AREI/RGIE.',
        },
        {
          q: 'Helpt u bij volledige stroomuitval?',
          a: 'Ja: diagnose zekeringkast en eerste veiligstelling volgens de regels.',
        },
      ],
      en: [
        {
          q: 'Do you issue full compliance certificates?',
          a: 'Full compliance projects may be referred to a certified installer. Rachid handles everyday RGIE/AREI-aligned repairs.',
        },
        {
          q: 'Can you help with a total power outage?',
          a: 'Yes: consumer unit checks and making the installation safe per Belgian rules.',
        },
      ],
    },
  },
  {
    slug: 'petits-travaux',
    icon: '🛠️',
    title: { fr: 'Petits travaux & jobbing', nl: 'Klusjes & allround hulp', en: 'Handyman & odd jobs' },
    short: {
      fr: 'Montage, fixation, petites réparations et aide à domicile — tarif clair, un seul appel.',
      nl: 'Montage, ophangen, kleine herstellingen en hulp thuis — duidelijke prijs, één telefoontje.',
      en: 'Assembly, mounting, small fixes and help at home — clear pricing, one call.',
    },
    metaTitle: {
      fr: 'Homme à tout faire Rachid | Bruxelles & Belgique',
      nl: 'Klusjesman Rachid | Brussel & België',
      en: 'Handyman Rachid | Brussels & Belgium',
    },
    metaDescription: {
      fr: 'Montage meubles, TV murale, perçage, petites réparations. Jobbing à Bruxelles et en Belgique. Devis gratuit.',
      nl: 'Meubelmontage, TV aan muur, boren, kleine herstellingen. Klusjes in Brussel en België.',
      en: 'Furniture assembly, TV mounting, drilling, small repairs. Handyman in Brussels and Belgium.',
    },
    bullets: {
      fr: [
        'Montage meubles (IKEA, armoires, cuisine modulaire, lit)',
        'Fixation TV murale, étagères, cadres, miroirs',
        'Pose tringles à rideaux, stores, crochets',
        'Perçage carrelage, béton, brique — chevilles adaptées',
        'Réparation porte : poignée, charnières, butée',
        'Changement serrure simple, targette, pêne dormant (hors blindage)',
        'Joints silicone cuisine et salle de bain',
        'Petites retouches : rebouchage trous, ajustement meuble',
        'Installation étagères garage, cave, dressing',
        'Démontage / remontage pour déménagement léger',
        'Montage barbecue, pergola légère, équipement extérieur (montage seul)',
        'Aide manuelle ponctuelle (porter, monter, vider)',
      ],
      nl: [
        'Meubelmontage (IKEA, kasten, modulaire keuken, bed)',
        'TV op muur, planken, schilderijen, spiegels',
        'Gordijnroede, rolgordijnen, haken',
        'Boren in tegels, beton, baksteen — juiste pluggen',
        'Deur herstellen: klink, scharnieren, stop',
        'Eenvoudig slot, grendel vervangen (geen gepantserde deur)',
        'Siliconenvoegen keuken en badkamer',
        'Kleine afwerking: gaten vullen, meubel bijstellen',
        'Planken garage, kelder, dressing',
        'Demontage / montage bij lichte verhuis',
        'Montage barbecue, lichte pergola, buitenmeubilair',
        'Occasionele hand- en spanhelp',
      ],
      en: [
        'Furniture assembly (IKEA, wardrobes, modular kitchen, beds)',
        'Wall-mount TV, shelves, frames, mirrors',
        'Curtain rails, blinds, hooks',
        'Drilling tiles, concrete, brick — correct fixings',
        'Door fixes: handle, hinges, stopper',
        'Simple lock or latch replacement (not high-security doors)',
        'Silicone sealing kitchen and bathroom',
        'Small touch-ups: fill holes, adjust furniture',
        'Shelving in garage, basement, wardrobe',
        'Disassembly / reassembly for light moves',
        'BBQ, light pergola, outdoor equipment assembly',
        'Occasional manual help (lifting, carrying)',
      ],
    },
    faq: {
      fr: [
        {
          q: 'Facturez-vous à l’heure ?',
          a: 'Au forfait quand c’est possible, sinon tarif horaire transparent avant intervention.',
        },
        {
          q: 'Fournissez-vous le matériel (chevilles, vis) ?',
          a: 'Oui pour la consommable courant ; le gros matériel reste à votre charge ou sur devis.',
        },
      ],
      nl: [
        {
          q: 'Werkt u op uurbasis?',
          a: 'Forfait wanneer mogelijk, anders een transparant uurtarief vooraf afgesproken.',
        },
        {
          q: 'Levert u materiaal (pluggen, schroeven)?',
          a: 'Ja voor standaard verbruiksmateriaal; groot materiaal op offerte of door de klant.',
        },
      ],
      en: [
        {
          q: 'Do you charge by the hour?',
          a: 'Fixed price when possible; otherwise a clear hourly rate agreed upfront.',
        },
        {
          q: 'Do you supply fixings and consumables?',
          a: 'Yes for standard fixings; larger materials are quoted or supplied by you.',
        },
      ],
    },
  },
]

export function getService(slug: ServiceSlug): Service | undefined {
  return services.find((s) => s.slug === slug)
}