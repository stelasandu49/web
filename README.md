# Stela Butnari — Hair Science & Professional Education

Multilingual multi-page website (Romanian / Russian), developed with React, TypeScript and Vite.

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm run build
npm run preview
```

## Routes

- `/ro`, `/ru` — home
- localized about, services, service detail, scalp/trichoscopy, results, courses, articles, contact, privacy and cookie pages
- service and article slugs are shared across languages

## Owner configuration

Update `src/config/site.ts` with verified contact details, WhatsApp number, email, Instagram URL, exact salon address, map embed URL, approved booking/course submission endpoints, analytics IDs and canonical domain.

The booking form currently supports a configured JSON endpoint, a configured WhatsApp number, or a configured email address. It does not claim a request was delivered when no destination is configured. No real endpoint or analytics integration is active by default.

## QA and release gate

See `docs/QA_CHECKLIST.md`. This draft is not approved for production and must not be deployed until every release gate is verified.

## Content and evidence

- 30-source professional bibliography: `docs/research/30-PROFESSIONAL-SOURCES.md`
- Content safety rules: `docs/research/CONTENT_STANDARDS.md`
- Research plan and editorial notes: `docs/research/RESEARCH_PLAN.md`, `docs/research/SOURCE_NOTES.md`

## Before launch — mandatory

- Replace all demonstrative SVGs with authentic, approved photographs.
- Verify the owner's professional bio, certificates, training details and service protocols.
- Add real contact details, map pin/address, privacy controller details and legal notices.
- Configure and test booking and course form endpoints, email/WhatsApp routing and anti-spam protection.
- Complete privacy/cookie review for the actual hosting, analytics and embedded services.
- Add verified testimonials and case studies only with client consent.
- Generate sitemap and robots rules for the final domain; add Search Console and structured data.
- Test every route and language on mobile, tablet and desktop.
- Run accessibility, performance, security and end-to-end checks.
- Do not deploy until all launch gates pass.


## Continuous integration
GitHub Actions runs TypeScript validation and a Vite production build on pushes to feature branches and pull requests targeting main.
