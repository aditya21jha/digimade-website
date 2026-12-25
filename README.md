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


## Latest design update

This version adds the DigiMaDe growth emblem as a standalone image asset at `public/digimade-icon.png`, a purple glow treatment and orbit animation in the hero, a founder message section, and clickable service cards that open detailed modal windows.

To update an existing GitHub repository from this ZIP:
1. Extract the ZIP locally.
2. Upload/replace the project files in the root of your GitHub repository (including `app/` and `public/`).
3. Commit the changes.
4. In the existing Codespace terminal, run `git pull origin main`.
5. Run `npm run dev` if the dev server is not already running.

The enquiry form still opens the visitor's email application using `mailto:`. It does not automatically save leads; connect a secure form endpoint or CRM before launch.
