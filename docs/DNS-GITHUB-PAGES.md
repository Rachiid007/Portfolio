# Brancher rachid-services.be sur GitHub Pages

1. **GitHub** → repo `Portfolio` → **Settings** → **Pages** → Custom domain : `rachid-services.be` → Save → activer **Enforce HTTPS**.

2. **OVH** → Zone DNS `rachid-services.be` (sans toucher aux enregistrements **MX** e-mail) :

   | Type | Sous-domaine | Cible |
   |------|--------------|--------|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `Rachiid007.github.io` |

3. Attendre la propagation (quelques minutes à 48 h).

4. Push sur `main` → le workflow déploie le site Astro (`base: '/'`).

5. Tester : `https://rachid-services.be/fr/` — appeler le numéro depuis un mobile.

**E-mail** : ne pas modifier les MX Zimbra OVH.