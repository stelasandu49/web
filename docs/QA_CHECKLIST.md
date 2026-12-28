# QA and release gate — Stela Butnari

**Release status: BLOCKED / NOT FOR PRODUCTION.** This project must remain on the feature branch until every required item is verified.

## Implemented in the current draft
- [x] Separate feature branch; main branch unchanged.
- [x] Multi-page React Router structure with Romanian and Russian route families.
- [x] Brand identity changed to Stela Butnari.
- [x] Service catalogue and individual service detail routes.
- [x] Scalp/trichoscopy information with medical-scope disclaimer.
- [x] Case-study, review and product-recommendation sections without fabricated client content.
- [x] Course programme outline and course enquiry form scaffold.
- [x] Booking enquiry fields: contact, interest, hair length, hair history and preferred date.
- [x] Optional calendar, WhatsApp, email and JSON endpoint settings centralized in site config.
- [x] Analytics scripts gated behind the “accept all” consent choice and owner-provided IDs.
- [x] Page-specific metadata and language alternate URL generation.
- [x] Basic robots.txt and bilingual privacy/cookie page scaffolds.
- [x] Professional research register with 30 distinct sources and editorial safeguards.
- [x] GitHub Actions workflow for type-check and production build.

## Not yet verified
- [ ] TypeScript check and Vite production build in a working CI runner.
- [ ] Every route tested directly, including refresh/deep links.
- [ ] Romanian/Russian language switch tested on all route types.
- [ ] All service, article and contact forms tested against real endpoints.
- [ ] WhatsApp and email delivery tested with owner-approved destination details.
- [ ] Calendar booking tested against a real calendar provider.
- [ ] Cookie choice and analytics loading/withdrawal tested in a browser.
- [ ] Accessibility audit: keyboard, focus, screen reader labels, contrast and zoom.
- [ ] Responsive QA on real mobile, tablet and desktop viewports.
- [ ] Performance / Core Web Vitals measured on a deployed preview.
- [ ] Security and anti-spam review of form endpoints.
- [ ] SEO audit, structured data validation and final sitemap.
- [ ] Legal review of privacy notice, consent wording and applicable Moldova law.
- [ ] Real photographs, bio, certificates, service protocols, testimonials and case studies approved by the owner.

## Required owner inputs
- Verified public phone and WhatsApp number.
- Public email address and Instagram URL.
- Exact salon address and map pin/embed URL.
- Booking/calendar provider and course enquiry destination.
- Final biography, years of experience, certificates and course details.
- Authentic client reviews and case studies with consent.
- Verified product catalogue, stock/availability and commercial terms.
- Final legal operator details and privacy retention policy.
- Final domain name.

## Release rule
Do not merge this draft to `main`, connect production hosting, or publish the website until all “Not yet verified” items that apply are complete and signed off. A passing build alone does not equal a production-ready website.
