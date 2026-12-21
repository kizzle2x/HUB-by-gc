# Claude Session Log

*(Claude: append dated session handoffs below before pushing your branch or PR.)*

## 2026-12-21 — HVS site: business contact + marketing-skills pass (claude/hvs-site)
- Added the business SIM (calls + WhatsApp) and Instagram @handyvanservices; Instagram is shown as proof of work while there are no reviews.
- Read Grok's `grok/tradeos-overnight-demo` (TradeOS CRM demo, FIRST_MONEY_WEEK_PLAN, 2027 goals). Its trade offer = CRM + simple website + quote chasing, so this site doubles as the case study: it must be honest and convert.
- The `coreyhaines31/marketingskills` plugin Grok asked for is NOT installed on Kiz's PC (needs Kiz to type the /plugin commands). Applied its cro, copywriting, schema, seo-audit and local-SEO rules from the GitHub source instead:
  - Title now query-first and matching the H1 ("Man and Van in <Town> + Carpenter | Handy Van Services").
  - No unbacked claims: "time-served" removed; years only appear if `carpenterYears` is set; "usually the same day" only if the new optional `replyTime` field is set.
  - Quote form cut from 6 fields to 3 visible (service, first name, postcode) + optional details; drop-off postcode only appears for jobs that move something. Button "Get my price on WhatsApp".
  - WhatsApp messages say "(from your website)" so the source can be logged as Website in the HUB Jobs tracker.
  - Schema stays LocalBusiness-type with town only (no home address), no review/aggregateRating and no FAQPage.
- Verified in the browser: form branching, the WhatsApp message (447449897413, tagged, postcodes upper-cased), 375px with no overflow.

- 2026-12-21 (later): HVS site gets a generated link-preview image (share.png, og:image) and robots/sitemap once siteUrl is set; google-profile.md gets a WhatsApp Business setup (greeting, away message, quick replies, labels matching the Jobs stages); review request made neutral per Google's rules.
