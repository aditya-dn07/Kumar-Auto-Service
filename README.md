# Kumar Auto Services

A Next.js App Router website built with TypeScript and Tailwind CSS 4.

## Current homepage reference

The homepage now reproduces the supplied **index (3).html**. Its section order, exact copy, CSS, blue/black palette, gradients, italic headings, service cards, bento tiles, navigation and footer have been converted to React components.

- `src/app/page.tsx`: reference homepage, rendered on the server.
- `src/app/globals.css`: the reference CSS plus supporting enquiry/service-page styles. Tailwind theme and utilities remain enabled; its reset is omitted to preserve the supplied HTML’s browser layout.
- `src/components/header.tsx` and `header.module.css`: compact category-based service dropdown with the original per-service Lower Hutt / Upper Hutt links, an anchored location dropdown and mobile accordions. Desktop menus and categories open on hover; mobile menus open on click or tap. There is no global workshop filter. Keyboard, outside-click and focus dismissal are supported; mobile navigation uses one scroll area.
- `src/components/mobile-navigation.tsx` and `mobile-navigation.module.css`: dedicated full-screen phone/tablet menu with a branded header, a compact ordered navigation list, a separate category screen, per-service workshop links, and a booking button that stays visible. Native dialog behaviour traps focus, supports Escape and restores page scrolling when closed.
- `src/components/home-services.tsx`: the reference service cards and facts strip.
- `src/components/brand-icon.tsx`: the exact inline SVG icon shapes from the reference.
- `src/components/footer.tsx`: matching footer.

Barlow and Barlow Condensed are hosted locally, using the same weights and italic treatment as the supplied HTML. No external font requests are needed.

## Exact extracted assets

The embedded images were decoded directly from the HTML without editing or regeneration:

- `public/images/reference-logo.png`: original embedded transparent logo.
- `public/images/reference-workshop.jpg`: original embedded workshop image.

These replace the earlier reconstructed logo and workshop image in the current page. The earlier assets remain in the project but are no longer used by the homepage.

The reference palette is `#05070A` (ink), `#0A6FC2` (blue), `#085596` (deep blue), `#3DA0F2` (highlight blue), `#CFD8E0` (silver), and `#F2F5F8` (page background).

## Navigation and enquiries

The existing 42 service/location pages remain available. Service links in the new navigation and cards point to those routes. Pricing, About Us, Contact and branch links point to the corresponding homepage sections. The source HTML’s broken apostrophe and copyright characters have been corrected.

Request a Booking buttons retain the enquiry dialog. It validates customer and vehicle details, preserves edits, and prepares a text enquiry for copying or downloading. It does not email the business or confirm availability. The supplied content still contains no destination email address, phone number, full Upper Hutt street address or opening hours. Connect the approved enquiry endpoint when those details are available.

## Run

```powershell
npm ci
npm run dev
```

For production, run `npm run build` then `npm start`. Open http://localhost:3000.

## Verify

```powershell
npm run lint
npm run typecheck
npm run build
node scripts/check-ui.mjs
node scripts/check-navigation.mjs
node scripts/compare-reference.mjs
```

The browser checks use installed Windows Chrome and expect a running site at port 3000. `CHECK_URL` overrides the URL for the interaction checks.

The reference comparison uses the saved supplied HTML in `artifacts/reference.html` and the same locally installed font files. It checks 15 section bounding boxes at 1440px and 390px; each position and size must be within one pixel of the reference. Screenshots and measured differences are saved in `artifacts/`.
