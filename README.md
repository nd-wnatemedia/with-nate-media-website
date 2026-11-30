# With Nate Media — Product Growth Website

Static, responsive website for With Nate Media's product growth services and proprietary Behaviorproof model. Retains the existing WNM logo, Instrument Serif/DM Sans typography, evergreen #108E52, deep violet #25033D, navy #000080, and dark/light section treatments.

## Pages

- `index.html` — customer growth problems, Behaviorproof foundation, illustrative customer journeys, services, selected client work, and About.
- `behaviorproof.html` — the proprietary model, its modeling foundation, and applications across language, engagement, and product decisions.
- `approach.html` — behavioral questions, focused interventions, and meaningful outcome measurement.
- `services.html` — Customer Growth Review, Implementation, and Ongoing Growth Partnership.
- `industries.html` — fit for businesses depending on repeat use, renewal, or repeat purchase.
- `case-studies.html` — existing approved client stories and engagement-specific results.
- `styles.css` — existing WNM design system; retained for established page components.
- `growth.css` — scoped product growth layout and responsive refinements.
- `site.js` — accessible mobile navigation, example selection, and footer year.

The site works without JavaScript: navigation remains available and all illustrative examples are readable. JavaScript adds the mobile menu and selectable examples. Primary calls to action retain the existing WNM booking calendar.

## Content and evidence

The 132K+ count is the owner's supplied number of **client behaviors modeled**, used as the foundation of Behaviorproof's proprietary language and engagement structure. It is not a customer count or a retention uplift metric. The homepage scenarios are labeled as illustrative examples.

Existing LAVA and Vantage Peptides name/logo permissions remain in place. Existing client figures are preserved: LAVA's estimated $3M opportunity is not booked revenue; Vantage's monthly online revenue is engagement-specific. No new client performance figures or software availability claims were introduced.

## Hosting and review

The existing Vercel project serves the root directory as a static site with framework preset Other and no build command. No runtime API, database, dependency installation, or new hosting configuration is required. Production remains on the existing production branch; feature branches and pull requests support review before merge.

Retain the current `wnatemedia.com` / `www.wnatemedia.com` domains and existing email DNS records. All existing HTML page URLs remain valid. Old service fragment links (`assessment`, `engineering`, `ai`, `leadership`, `coaching`) retain destinations within the revised services page. New pages are included in `sitemap.xml`.

## Validation for this refresh

- JavaScript syntax: `node --check site.js`.
- Patch whitespace: `git diff --check`.
- Static parsing of all six pages: internal file links, fragment targets, asset references, unique IDs, one H1 per page, canonical metadata, and external-link isolation.
- Browser review of desktop homepage, Behaviorproof, and services; customer-example switching; navigation and booking destinations.
- Browser checks of all six pages in narrow frames with 375px usable width: no horizontal overflow, working mobile menu, Escape dismissal, and visible keyboard focus.

The checkout-local `.openai/` and `dist/` directories used for internal preview are excluded from Git; production hosting is unchanged.
