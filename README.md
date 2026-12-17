# bapn.co.nz

Website for **BAPN — Badminton Academy Performance & Nutrition**, Christchurch.
Owned by CZW Limited (trading as BAPN). Built by Kiwi Cloud Homes.

## Where it runs

- Code: **github.com/willie-bapn/bapn-website** (BAPN's account; Kim is a collaborator)
- Hosting: BAPN's Netlify, project **bapn-nz** → https://bapn-nz.netlify.app, deploying from `main`
- Every push to `main` goes live. Pull requests get a preview URL.
- The repo is public: Netlify's free plan allows one Git contributor on private repos, and
  nothing here is secret — it's the source of a public website.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output to dist/
```

## Stack

- Astro 5, static output. Tailwind CSS 4 with the brand tokens in `src/styles/global.css`
  (navy `#2e3192`, red `#c1272d`, from the logo).
- No database, no server. Forms post to Netlify Forms.
- Images in `src/assets/` are optimised at build by Astro.

## Where things live

| Path | What |
| --- | --- |
| `src/data/content.json` | **All words and numbers** — coaches, programmes, membership, news, partners. From BAPN's content pack (October 2026). Edit this, not the pages. |
| `src/data/policies.ts` | The Player Agreement, transcribed. BAPN's wording. |
| `src/data/site.ts` | Types, navigation, the primary call to action. |
| `src/pages/` | One file per page. `news/[slug].astro` builds one page per news item. |
| `src/components/` | Header, footer, cards, hero, CTA band, partner logo, policy section. |
| `src/assets/` | Coach headshots, training photos, partner logos, brand. |

## Forms

`/contact` and `/sign-up` are Netlify Forms (`data-netlify="true"`, honeypot field `company`,
success page `/thanks`). Both forms notify `info@bapn.co.nz` on every submission (Netlify → Forms → notifications).
Form detection is on for the site (BAPN's Netlify project `bapn-nz`, enabled 2026-10-24) (`processing_settings.ignore_html_forms: false`); if the site is
ever recreated on another Netlify account, that flag must be turned on again before forms work.

## Before go-live

- [x] Remove the site-wide `noindex` in `src/layouts/Base.astro` (the thank-you pages and 404 keep theirs)
- [x] Replace `public/robots.txt` with an allow-all
- [x] Remove the site-wide `X-Robots-Tag` header block from `netlify.toml` (`/admin/*` keeps its own)
- [x] Set form notifications to `info@bapn.co.nz` (done 2026-10-23 via API: form detection on, email hooks on both forms)
- [ ] Add the domain in Netlify and the DNS records at the registrar (see Kiwi Cloud Homes' handover notes)
- [ ] Replace the interim hero photo if BAPN supplies a new one
