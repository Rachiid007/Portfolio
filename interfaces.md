# Interfaces — Rachid Services site

Static marketing site for **Rachid Services** (`https://rachid-services.be`). No HTTP APIs. Layout is mobile-first (drawer nav &lt;768px, sticky call bar on phones).

## Public routes

| Route | Languages | Purpose |
|-------|-----------|---------|
| `/` | — | Redirect → `/fr/` |
| `/{lang}/` | fr, nl, en | Homepage |
| `/{lang}/services/{slug}/` | fr, nl, en | `plomberie`, `electricite`, `petits-travaux` |
| `/{lang}/zones/` | fr, nl, en | Service areas index |
| `/{lang}/zones/{slug}/` | fr, nl, en | `bruxelles`, `belgique`, `flandre`, `wallonie` |
| `/{lang}/contact/` | fr, nl, en | Phone, WhatsApp, email (no form) |
| `/{lang}/faq/` | fr, nl, en | FAQ |
| `/{lang}/mentions-legales/` | fr, nl, en | Legal notice |
| `/404` | — | Not found (also `404.html` on GitHub Pages) |

## External integrations

| Integration | Notes |
|-------------|--------|
| `tel:+32451116700` | Click-to-call |
| `wa.me/32451116700` | WhatsApp |
| `mailto:contact@rachid-services.be` | Professional email (OVH Zimbra) |
| GitHub Pages | CI on `main`; custom domain via `public/CNAME` |
| Google / social previews | `og:image` → logo PNG |

## Configuration

All business data: [`src/data/site.ts`](src/data/site.ts). Service copy: [`src/data/services.ts`](src/data/services.ts). Rebuild + push `main` to deploy.