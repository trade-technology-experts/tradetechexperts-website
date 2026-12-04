# Content notes from the Squarespace migration

This site rebuilds the 8 pages that were live on tradetechexperts.com (Squarespace) as of Nov 30, 2026, at the same URLs.

## Pages

| URL | Notes |
|---|---|
| `/` | Homepage |
| `/coaching` | An exact copy of the homepage on the live site. Kept so links keep working; its canonical tag points to `/`, and it's left out of the sitemap. Decide whether to give it its own copy or redirect it to `/`. |
| `/our-approach` | The Seven Phases are images. Their text is repeated in the image alt text for search engines and screen readers. |
| `/commission-automation` | |
| `/commission-process-assessment` | Post-booking survey page (not in the sitemap) |
| `/business-growth-assessment` | Post-booking survey page (not in the sitemap) |
| `/90-day` | |
| `/growth-calculator` | Calculator ported as-is into `public/tools/growth-calculator.html`. Its "Visit our website" and "Explore 90-day planning" links now open on this site in the same tab, instead of a new tab pointing at the old domain. |

## Carried over unchanged

- Google Analytics 4 property `G-4MMNKVJZJM`
- LeadConnector chat widget (`6a4fd10788718db6dd820c3c`)
- LeadConnector popup form "Free Service Metrics Guide" was removed from the draft at Evelin's request. It no longer shows after 8 seconds. The chat widget stays. The booking calendars stay.
- Booking calendars: discovery `AHP4ONytZFyLeUBvJu3V`, commission `g0yaw0yEtgk2G44eNHY9`, 90-day `gaq3swiX6RJXJwceEytg` (plus the `90-day-planning-session` booking link)
- Surveys: commission `Pw4IPg1Vv1QzsS6Evlfj`, business growth `lDv2W1XS4UuSTHx3Itex`

## Content changes made during the move

1. **Singular "Trade":**
   - "Built From Real Experience in the Trades" → "…in the Trade"
   - "17 Years Building in the Trades" → "…in the Trade"
   - "trades business owners" → "trade business owners"
   - "Results From Real Trades Businesses" → "Results From Real Trade Businesses"
   - "Three Home-Service Trades" → "Electrical, HVAC & Plumbing"
2. **Full name in branding:** "Trade Tech Experts" → "Trade Technology Experts" (founder story and discovery-call checklist).
3. **Typo:** "Build a More Profitable Trad Business" → "Trade Business" (`/our-approach`). Also "Book a 90- Day Clarity Meeting" → "Book a 90-Day Clarity Meeting".
4. **Wrong heading:** `/commission-process-assessment` said "Business Growth Assessment" above its survey. It now says "Commission Process Assessment".
5. **Testimonials:** the three "Former Customer" quotes on `/` and `/commission-automation` are not real. The original wording was deleted and is not kept in this file. `[CLIENT QUOTE NEEDED]` placeholders remain in `src/components/TestimonialPlaceholders.astro` and are not shown. The proof band is omitted until a real, approved quote is supplied (name, company, and permission).
6. **Black Diamond revenue removed** (team rule: never mention it). Revenue figures were taken out of Timothy Wood's bio on `/90-day`. The Scott Hale Plumbing, Heating and Air figure stays.
7. **Small grammar fix in Dan's bio** (`/90-day`): "…seven Best of State awards one of the top home service companies in the state In 2021…" → "…seven Best of State awards and became one of the top home service companies in the state. In 2021…"
8. **Placeholder social links removed:** the header and footer social icons pointed to Squarespace's own Facebook, Twitter and Instagram pages.
9. **Commission page middle button:** the live button contained a whole paragraph of text. It's now a paragraph plus a button "Start Your Commission Assessment" (same link, `/commission-process-assessment`).
10. **Page titles and descriptions:** the live site had no meta descriptions, and its titles were all-caps. Every page now has its own title and description.
11. **"Reduce payroll processing time by up to 80%"** on `/commission-automation` is confirmed and stays.
12. **Support contact:** `(801) 473-6203` and `hello@tradetechexperts.com` on the assessment pages are replaced with `385-469-1026` and `info@ttexperts.com`, matching the rest of the site.
13. **90-day app screenshots:** permission to show the planning app is confirmed. In `plan-action.webp`, "Ninety Education", "Ashley R.", "Carla P.", and the owner photo are blurred. In `plan-swot.webp`, the owner photos had no printed names; the faces are blurred. `plan-accountability.png` was inspected and has role titles only (Visionary, Integrator, Sales/Mktg, Operations, Finance), so it was left unchanged.
14. **Layout:** the pages use this site's palette, Space Grotesk, Raleway, dark header, and light-blue headlines, arranged with the calmer structure of emyth.com (roomy spacing, one hero CTA, a "you" problem section, short framework tiles, numbered steps, a proof band that stays hidden until quotes are real, low-commitment starting cards, a dark closing band, and a header button for "Book a Discovery Call").

## Needs a decision or real data

- [ ] **Real testimonials:** supply approved quotes (name, company, permission) if the proof band should go live. Do not restore the old "Former Customer" lines. They were not real.
- [ ] **"Book a 90-Day Clarity Meeting"** on `/our-approach` opens the general discovery calendar, not the 90-day calendar. Intended?
- [ ] **Logo:** the only logo available is a picture with a black background (cropped for the header). Please export a transparent PNG or SVG logo and a square icon for the favicon.
- [ ] **Wink Toolbox logo** appears in the "tools we integrate with" row. Confirm it should stay.
- [x] **Popup:** removed from the draft at Evelin's request. It no longer covers the booking calendar.
- [ ] **`/coaching`:** unique copy or a redirect to `/`? It currently shows the same homepage as `/`.

## Dec 4: commission focus (basic layout)

Dan is focusing on one product, named **CAE Commission Automation**. On the homepage hero, CAE is spelled out as Commission Automation Expert (CAE).

- `/` is a basic ShareWillow-style landing page for that product. Colors stay the current brand (`#03090f`, `#8db6dd`, logo blue and green). ShareWillow’s layout does not depend on its own palette.
- `/products` is its own page, not a redirect. The approved Products mockup replaces the older layout. `/commission-automation` stays as its own URL. The sample calculation shows the mockup's example numbers only. It does not calculate new rates, because the gross-margin tier boundaries are not specified. The commission-plan tabs include the supplied Performance bonuses example ($9,355 included, $935,500 collected against a $250,000 target). Those figures are shown as given.
- `/use-cases` lists one use case. `/use-cases/automate-technician-commissions-payroll` is that story.
- Screenshot and result slots are labeled placeholders. Do not drop in images that show customer or company names until those names are blurred.
- Open placeholders: `[PRODUCT DETAILS NEEDED]`, `[SCREENSHOT NEEDED]`, `[RESULTS NEEDED]`, `[TIMELINE NEEDED]`, `[PRICING APPROACH NEEDED]`.
- The “up to 80%” payroll line stays. It is confirmed.
