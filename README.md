# Gentric Solutions

A front-end-only marketing site for **Gentric Solutions**, a fictional AI workflow-automation product. Built with Next.js (App Router), TypeScript and CSS Modules. No backend, no UI library.

Designed & built by [**Ghany Elisha**](https://ghanyelisha.me/contact).

## Highlights

- Hero with orbiting integration rings and a floating live-activity stack
- Bento highlights grid with an animated "agent core" dot matrix
- Count-up stats, infinite customer-logo marquee
- Feature cards with small product mockups, including an interactive SVG analytics chart that draws itself in
- Integrations panel with working connect toggles
- Three-step onboarding, pricing with a monthly/yearly toggle, testimonials carousel, FAQ accordion
- Closing CTA with a pointer-following spotlight, full footer with newsletter form
- Subtle hover states everywhere and viewport-entry animations via a small `Reveal` component (IntersectionObserver)
- Respects `prefers-reduced-motion`; responsive down to 360px

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Brand

The Gentric G mark was traced to vector from the original logo. Variations live in `public/brand` (ink, white and lime marks, dark and lime app icons, and a lockup) and are shown at `/brand`. The favicon is `app/icon.svg`.

## Credits

- App logos: [Iconify "logos" set](https://github.com/gilbarbara/logos) by Gil Barbara (CC0). The Google Docs and Sheets tiles are drawn by hand.
- Profile photos: [randomuser.me](https://randomuser.me) stock portraits, stored in `public/avatars`.
- Third-party logos belong to their owners and are shown only as sample integrations.

## Customise

Branding, contact details and the designer credit live in `lib/site.ts`. Colours, fonts and spacing are tokens at the top of `app/globals.css`.

## Structure

```
app/
  layout.tsx      fonts + metadata
  page.tsx        section order
  globals.css     tokens, buttons, reveal animations
components/
  Navbar, Hero, Bento, Logos, Stats, Features, AnalyticsChart,
  Integrations, Steps, Pricing, CustomBanner, Testimonials,
  Faq, FinalCta, Footer, Credit, Reveal, Counter, Glyph, Logo
lib/
  site.ts         brand + credit config
  brandMark.ts    traced G mark path
  appIcons.ts     app logo SVG data
```

All companies, people, quotes and figures on the page are fictional sample content.
