# Référencement & confiance — actions hors site

Le site (rachid-services.be) est déjà structuré pour le SEO local : pages FR/NL/EN, services, zones, sitemap, données structurées `LocalBusiness`. **Google ne classe pas un site neuf du jour au lendemain** : la visibilité vient surtout de la fiche Google + cohérence des infos + avis.

## Ce qu’un client regarde avant d’appeler

1. **Photo et prénom** — vous avez la carte sur l’accueil : bien.
2. **Avis vérifiables** — renseigner `googleBusinessUrl` dans `src/data/site.ts` dès que la fiche Google est prête (lien « Voir les avis Google » sur l’accueil).
3. **Même numéro partout** — site, Google, flyers, WhatsApp = **+32 451 11 67 00**.
4. **Pas de surprise** — le site annonce devis gratuit et prix avant intervention ; tenez cette promesse au téléphone.

## Checklist Google (priorité)

- [ ] Créer / revendiquer [Google Business Profile](https://www.google.com/business/) : **Rachid Services**, catégories **Plombier** + **Électricien** (si proposé).
- [ ] Zone : Bruxelles + mention « se déplace en Belgique » dans la description.
- [ ] Site web : `https://rachid-services.be/fr/`
- [ ] Demander des avis aux clients satisfaits (SMS/WhatsApp après intervention avec lien court vers la fiche).
- [ ] [Google Search Console](https://search.google.com/search-console) : propriété `rachid-services.be`, soumettre `https://rachid-services.be/sitemap-index.xml`.
- [ ] Copier l’URL publique de la fiche dans `site.googleBusinessUrl`.

## Annuaires belges (NAP identique)

Inscription gratuite ou low-cost avec **nom, téléphone, ville Bruxelles, site** :

- Pages Jaunes / Gouden Gids
- Trustpilot ou équivalent (optionnel)
- Groupes Facebook locaux **sans spam** : présentation courte + numéro

## Contenu qui aide Google (déjà sur le site)

- Pages dédiées : `/fr/services/plomberie/`, `electricite`, `petits-travaux`
- Pages zone : `/fr/zones/bruxelles/`, etc.
- FAQ : questions réelles que vos clients posent au téléphone

## Déploiement des améliorations site

1. `maintenanceMode: false` dans `src/data/site.ts` si le site est en maintenance.
2. Push sur `main` → GitHub Pages (voir [LANCEMENT-OVH.md](LANCEMENT-OVH.md)).