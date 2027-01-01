# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Mattress2Go Outlet storefront: a React 19 + TypeScript + Vite + Tailwind v4 single-page app. It is one of several near-identical storefront clones (copa, mattress2go, curlys-furniture, mcusa, mattress-magic) that differ mainly by `.env`, `src/constants.ts` and assets. A shared change usually has to be applied to each clone, or the divergence justified. The workspace-level notes live in the parent `smith-marketing-group/CLAUDE.md`.

## Commands

```bash
npm install
npm run dev       # Vite dev server
npm run build     # tsc -b && vite build -> dist/
npm run lint      # eslint .
```

## Architecture

- Routing is client-side in `src/App.tsx` (`react-router-dom`); pages in `src/pages/`, reusable UI in `src/components/`. `@` is aliased to `src/`.
- `src/constants.ts` holds `SITE_NAME`, `STORE_INFO` (address, phone and email from env with fallbacks), nav links and `FOOTER_LINKS`.
- `src/apiClient.ts` is an axios instance using `VITE_API_BASE_URL` and the `X-Store-Key` header from `VITE_APP_STORE_KEY`; this is how the site authenticates to the `admin/` API as this tenant store. `VITE_APP_STORE_ID` is sent as `store_id` by the contact form (`POST /inquiries`, with reCAPTCHA v3 from `VITE_APP_RECAPTCHA_SITE_KEY`).
- Needs its own `.env` copied from `.env.example`.

## Legal pages

`/privacy-policy` (`PrivacyPolicyPage.tsx`) and `/terms` (`TermsPage.tsx`) render through `src/components/LegalDocument.tsx`. The wording is the shared Mattress Rx text (SMS terms and opt-out rules for the A2P campaign), copied from `mattress-magic`; change it there first and mirror it here. The "Contact Us" block and the SMS HELP number use this site's `SITE_NAME` and `STORE_INFO`, and the website line uses `window.location.host`, so nothing is hard-coded to one store. Routes are in `App.tsx`, footer links in `FOOTER_LINKS` (`constants.ts`) and both URLs are listed in `public/sitemap.xml`.

## Seasonal promo pop-up

`src/components/PromoPopup.tsx` (mounted in `Layout.tsx`) reads its copy from `src/constants/promo.ts` (`PROMO`: eyebrow, headline, `startsAt`/`endsAt`, `delayMs`, two offers with prices and button routes). Homepage (`/`) only, shown on every homepage visit after `delayMs`; closing it hides it until the next homepage load. It shows with `?promo=preview` (remembered for the tab session, ignores dates) or when `VITE_PROMO_ENABLED=true` and now is inside the date window. Current campaign: **New Year Sale / New Year Specials**, ends 2027-01-31 (end date not confirmed by Parker; was Black Friday, then Christmas, GS-147); button links go to the `...-christmas-special` (Cool Lux) and `...-christmas-combo` (Eclipse Ice) product pages (product slugs still say Christmas until renamed in admin); product names, descriptions and slugs live in the `admin/` database, so a rename there means updating `ctaHref` in `promo.ts`. The CTA fires the `VITE_GOOGLE_ADS_LABEL_PROMO` conversion through `src/lib/googleAds.ts`. Same component and config shape in all five storefronts.

## Canonical tag

`Layout.tsx` sets `<link rel="canonical">` per page (`https://mattress2gooutlet.com` + path, trailing slash removed). Do not put a canonical in `index.html`: every path gets that file, so a static one tells Google each page is a copy of the homepage.

## Old URLs and Not Found

`/about` has no page but Google still crawls it, so `App.tsx` redirects it (client-side) to `/contact`. There is no About page. `NotFoundPage` adds `<meta name="robots" content="noindex">` (the server answers 200 for every path, so this is what keeps dead URLs out of Google). A missing product on `/products/:slug` redirects to `/shop`.
