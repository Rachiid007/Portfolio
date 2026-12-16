# Choosing your `.be` domain

You want something **short**, **easy to say on the phone** (“Rachid”), and **clear for Google** (home services in Belgium).

## Recommended (in order)

| Domain | Why |
|--------|-----|
| **rachid-services.be** | Best balance: your first name + “services”, works in FR/NL/EN, good for local SEO. **Primary recommendation.** |
| **rachidpro.be** | Short, professional; slightly less obvious for non-English speakers. |
| **services-rachid.be** | Service keyword first; good if `rachid-services.be` is taken. |
| **rachid-travaux.be** | Strong in French-speaking Belgium; weaker for NL/EN expats. |
| **rachid.be** | Ideal if available (often taken or premium). |

## Check availability

1. Register at a DNS Belgium accredited registrar (e.g. Combell, OVH, Gandi, Cloudflare Registrar if supported).
2. Search exact names above + common variants (`rachidservice.be`, `chezrachid.be` — avoid overly casual names).

## After you buy `rachid-services.be`

1. In GitHub repo **Settings → Pages → Custom domain**, enter `rachid-services.be` (+ `www` CNAME if you want).
2. In this repo, set `astro.config.mjs` → `base: '/'` (remove `/Portfolio`).
3. Confirm `src/data/site.ts` → `url: 'https://rachid-services.be'`.
4. Update `public/robots.txt` sitemap URL.
5. Enable HTTPS on GitHub Pages and wait for DNS propagation (up to 48h).

## Company name alignment

When you incorporate (e.g. **Rachid Services SRL/BV**), the domain can stay **rachid-services.be** — the brand “Rachid” and legal company name do not need to match the domain exactly under Belgian law, but consistency helps trust.
