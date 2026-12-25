# DigiMaDe Media — Homepage prototype

A responsive Next.js 14 + TypeScript homepage concept for DigiMaDe Media.

## Run locally

1. Install Node.js 20 or later.
2. Extract this project.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

## Before publishing

- Replace concept portfolio panels with real approved work.
- Add final brand logo assets and verified social profile URLs.
- Connect the enquiry form to a secure API route, CRM or form provider. The current prototype opens a prefilled email draft using `mailto:`; it does not silently store or transmit enquiries.
- Verify domain, hosting, analytics, privacy policy and cookie requirements.
- Confirm all business contact details and legal information.
- Update metadataBase in `app/layout.tsx` to the final live domain if different.

## Included

- Immersive dark-purple glassmorphism visual system.
- CSS-built floating orb and orbital rings.
- Responsive navigation and mobile menu.
- Animated hero and scroll-reveal service cards.
- About, services, concept portfolio, process, CTA, contact and footer sections.
- Enquiry form front-end with email-draft handoff.
- Reduced-motion support and responsive layouts.


## DigiMaDe logo
The navbar, hero visual, footer and browser favicon use `public/digimade-icon.svg` (also copied to `app/icon.svg`). The DigiMaDe Media wordmark text remains unchanged. The SVG is a clean white-outline neon interpretation of the circular growth-arrow mark and can be replaced later with approved vector artwork.
