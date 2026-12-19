# Agent notes — Rachid Services

## Session 2026-12-19 (refonte design confiance)

- Design system : `global.css` (Plus Jakarta Sans, cartes, hero, CTA, check-lists, zones pills) ; icônes SVG `Icon.astro` / `ServiceGlyph.astro` (fini les emojis sur l’accueil)
- Accueil : hero navy sobre + portrait Rachid + pastilles confiance ; barre mobile **Appeler | WhatsApp**
- Header barre or/rouge ; footer navy avec bandeau appel ; pages intérieures `section--white`
- Polices chargées dans `BaseLayout.astro`

## Session 2026-12-19 (confiance & SEO accueil)

- Accueil : H1/sous-titre couvrent plomberie + électricité + homme à tout faire ; section « Comment ça se passe ? » (3 étapes) ; bandeau « Vous hésitez à appeler ? » (WhatsApp + tel) à la place du CTA dupliqué
- Fix affichage avis : `trust.reviewCount` numérique → « 100+ avis » (plus « +100+ »)
- Lien « Voir les avis Google » si `site.googleBusinessUrl` est renseigné
- Meta titres/descriptions FR/NL/EN élargis ; `ogImagePath` = carte (`rachid-flyer.png`) pour partages
- Guide hors code : [docs/REFERENCEMENT-CLIENT.md](docs/REFERENCEMENT-CLIENT.md)
- Déployer : vérifier `maintenanceMode: false` puis push `main`

## Session 2026-12-17 (maintenance)

- `site.maintenanceMode` dans `site.ts` — si `true`, `BaseLayout` affiche `MaintenanceScreen` (plus de header/footer), `noindex`
- Réactiver le site : `maintenanceMode: false` puis déployer sur `main`

## Session 2026-12-16 (responsive mobile)

- Header: menu tiroir (hamburger) &lt;768px — plus de nav empilée sur toute la largeur ; langues + téléphone dans le panneau ; barre d’appel masquée quand le menu est ouvert
- **Bug corrigé** : `translateX(100%)` sur le tiroir élargissait la page (~724px sur iPhone 390px) → scroll horizontal et rendu « zoomé » ; fermeture via `clip-path` à la place
- Vérif auto : `node scripts/check-mobile.mjs` (Playwright, viewport iPhone 13)
- `global.css` : grilles mobile-first (`.grid-2/3/4`), gutters `clamp`, safe-area iOS, zones tactiles 44px, FAQ summary
- Accueil / CTA services : boutons pleine largeur sur petit écran ; hero et highlights adaptés
- `viewport-fit=cover` + `theme-color` dans `BaseLayout`

## Session 2026-10-20 (trust redesign)

- Visual alignement carte de visite : navy / rouge / or, plomberie first, +100 avis, 7j/7, devis gratuit
- `contact@rachid-services.be`, WhatsApp, sticky call bar mobile, no contact form
- `astro.config.mjs` `base: '/'` for custom domain
- Carte accueil: `public/images/rachid-flyer.png` (format vertical étroit)
- Phone: +32 451 11 67 00 · Services: plomberie, électricité, jobbing (no jardinage)
- Prestations expanded from Ring Twice–style demand lists (12 bullets/service, FR/NL/EN)
- Hero: HeroVisual.astro (cropped photo from flyer)

## Session 2026-10-20 (pre-launch review)

- `public/CNAME` → rachid-services.be; `404.astro` (+ `dist/404.html`); CD workflow pinned to actions v4 (no duplicate 404 copy)
- `ServiceCta` on all service pages (call + WhatsApp + contact); removed garden copy (meta + jobbing bullets)
- `package.json` name `rachid-services`; `interfaces.md` updated; unused `rachid-portrait.jpg` removed
- Logo/favicon from `site.logoPath`; `docs/LANCEMENT-OVH.md` checklist for OVH + Pages + Search Console
- Flyer PNG recompressed with sharp (~2.4 Mo → ~520 Ko) for faster mobile load

## DNS

See [docs/DNS-GITHUB-PAGES.md](docs/DNS-GITHUB-PAGES.md) and [docs/LANCEMENT-OVH.md](docs/LANCEMENT-OVH.md)