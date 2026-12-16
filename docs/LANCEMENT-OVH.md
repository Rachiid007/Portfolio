# Mise en ligne — OVH + GitHub Pages

Checklist pour **rachid-services.be** (domaine déjà acheté ou à acheter).

## 1. Domaine & e-mail (OVH)

- [ ] Domaine **rachid-services.be** actif
- [ ] Boîte **contact@rachid-services.be** (Zimbra) testée (envoi + réception)
- [ ] **DKIM** : Zimbra → **Domaines associés** → pastille DKIM sur `rachid-services.be` → **Configurer DKIM** puis ajouter les **2 CNAME** (bouton *Ajouter cet enregistrement* ou zone DNS) → **Relancer la vérification** (pastille verte, 30 min–24 h). Voir [guide DKIM OVH](https://docs.ovhcloud.com/fr/guides/web-cloud/domains/dns-zone-dkim).
- [ ] Pastilles **MX** et **SPF** vertes dans le même diagnostic Zimbra
- [ ] **Ne pas modifier les enregistrements MX** quand vous pointez le site web

## 2. DNS site web (zone OVH)

Sans toucher au MX :

| Type | Nom | Valeur |
|------|-----|--------|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `Rachiid007.github.io` |

*(Remplacez par votre compte GitHub si le repo est sous un autre utilisateur.)*

## 3. GitHub

- [ ] Repo poussé sur la branche **`main`**
- [ ] **Settings → Pages → Source** : GitHub Actions
- [ ] **Settings → Pages → Custom domain** : `rachid-services.be`
- [ ] Cocher **Enforce HTTPS** (après propagation DNS, parfois 24–48 h)
- [ ] Le fichier [`public/CNAME`](../public/CNAME) contient `rachid-services.be` (déjà dans le repo)

## 4. Déploiement

Chaque push sur `main` lance [.github/workflows/cd.yml](../.github/workflows/cd.yml).

Tests :

- [ ] https://rachid-services.be/fr/
- [ ] https://rachid-services.be/nl/
- [ ] https://rachid-services.be/en/
- [ ] Bouton appel sur mobile → **+32 451 11 67 00**
- [ ] WhatsApp s’ouvre
- [ ] `contact@rachid-services.be` sur la page contact

## 5. SEO (après mise en ligne)

- [ ] [Google Business Profile](https://www.google.com/business/) : nom, téléphone, site, zone Bruxelles + Belgique, catégorie **Plombier**
- [ ] [Google Search Console](https://search.google.com/search-console) : ajouter la propriété `rachid-services.be`, soumettre `https://rachid-services.be/sitemap-index.xml`
- [ ] Même **NAP** partout (Name, Address city, Phone) : site = Google = carte

## 6. Performance

La carte accueil `rachid-flyer.png` est optimisée pour le web (~500 Ko). Si vous remplacez l’image, recompressez-la (Squoosh, TinyPNG ou `sharp`) avant de pousser sur `main`.

## 7. Hors scope technique (à prévoir vous-même)

- Immatriculation entreprise / indépendant quand vous facturez
- Assurance RC pro
- Numéro BCE sur les mentions légales (`src/data/site.ts` → `legal.bceNumber`)

## Ancienne URL GitHub

`https://rachiid007.github.io/Portfolio/` n’est plus utilisée (`base: '/'`). Après le domaine custom, tout passe par **rachid-services.be**.