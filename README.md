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
```

All companies, people, quotes and figures on the page are fictional sample content.
