# Rachid Services

Site vitrine pour **Rachid** (Rachid) — plombier de confiance à Bruxelles.  
**https://rachid-services.be** · **+32 451 11 67 00** · **contact@rachid-services.be**

## Mise en ligne

1. Push sur `main` → déploiement GitHub Pages (workflow CI).
2. DNS OVH → GitHub : [docs/DNS-GITHUB-PAGES.md](docs/DNS-GITHUB-PAGES.md) · checklist complète : [docs/LANCEMENT-OVH.md](docs/LANCEMENT-OVH.md).

## Développement

```sh
npm install
npm run dev
```

## Contenu & design

- **Mobile-first** : menu latéral &lt;768px, grilles et CTA adaptés — voir [src/styles/global.css](src/styles/global.css) et [src/components/Header.astro](src/components/Header.astro)
- Textes et coordonnées : [src/data/site.ts](src/data/site.ts)
- Carte visuelle accueil : [public/images/rachid-flyer.png](public/images/rachid-flyer.png)
- Accueil confiance + téléphone : [src/components/HomePage.astro](src/components/HomePage.astro)
- Pas de formulaire : appel, WhatsApp, e-mail

## Langues

`/fr/` · `/nl/` · `/en/`