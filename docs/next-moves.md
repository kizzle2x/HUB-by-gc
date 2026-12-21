# Next moves: 21 Dec 2026 → 31 Jan 2027

Written by Claude, 21 Dec 2026. There's no "unlimited" money, but there is a fast order: **cash from the van first, then sell websites to trades using the van's own site as the proof.** Each step pays for the next.

## The order, and why

| # | Business | Why now | First money |
|---|---|---|---|
| 1 | **Handy Van Services** | Demand already exists (people search "man and van near me" every day), you already own the van and the skills. Only missing: being findable. | Within 1–2 weeks of going live |
| 2 | **Websites for trades** (Grok's TradeOS plan) | Once HVS's site is live and bringing enquiries, it's a real case study: "this site got my own van business X jobs". That sells far better than a demo. | Target: first client by 31 Jan (£750 setup + £150/mo, Grok's numbers) |
| 3 | **Selling the hub as a template** | Built now (`npm run build:template`), but small money (£19–49 one-off on Gumroad/Etsy). Only after 1 and 2. | Feb+ |
| ? | **DMS DeliveryManShop** | I don't know what this business is yet. Tell me what it sells and who buys, and I'll slot it in. | — |

## Week by week

### This week (21–27 Dec): get HVS live
- [ ] **You:** send the 9 missing details (town, areas, hours, dad's name + years, 3 prices, deposit). Template in chat.
- [ ] **Claude:** rebuild the site, deploy to Vercel (private preview first, you approve, then live).
- [ ] **You:** set up WhatsApp Business on 07449 897413. Greeting, away message and quick replies are ready to paste in `sites/handy-van-services/google-profile.md`.
- [ ] **You:** create the Google Business Profile (service-area business, no home address shown). All the text is ready in the same file. Google posts a verification code; that part has to be you.
- [ ] **You:** set up the Instagram profile (section below). 10 minutes.

### Week 2 (28 Dec – 3 Jan): first jobs
New Year is moving season (new tenancies, January sales collections).
- [ ] Post in 3–5 local Facebook groups (buy/sell and community groups for your areas). One honest post with a photo of the van and a price. Check each group's rules first.
- [ ] Reply to "who can collect this?" posts on Facebook Marketplace and in local groups. This is the single fastest source of single-item jobs.
- [ ] Every finished job: before/after photo → Instagram post, then a review request on WhatsApp (`/review` quick reply).
- [ ] Log every enquiry in the hub's **Jobs** tab. It tracks quote → booked → paid, and the money appears in the Command Center.

### Weeks 3–4 (4–17 Jan): add the second engine
- [ ] Turn HVS's results into a one-page case study (enquiries, jobs, reviews). Claude drafts it from the Jobs tab.
- [ ] List 50 local trades with weak or no websites (Google Maps, Instagram). Public info only.
- [ ] Offer: **a one-page trade website like HVS's in 48 hours.** The generator that built HVS's site (`scripts/build_hvs_site.py`) becomes the product: new details file → new site. That's hours of work per client, not days.
- [ ] Send 10 personal messages a day (you send them; Claude drafts). Approvals queue before anything goes out.

### Weeks 5–6 (18–31 Jan): close
- [ ] Book calls, show HVS's site on your phone, take a deposit with a Stripe payment link (Claude can set it up once Stripe is connected; you approve it).
- [ ] **Target by 31 Jan:** HVS doing regular weekend jobs + 1 paying website client.

## Instagram: @handyvanservices

### How I can help, and what has to be you
I can't log in to Instagram for you. Entering your password, or running the account myself, is off-limits by design, so the account stays safe and yours. What works well instead:

| Job | Who |
|---|---|
| Profile text, bio, highlights plan, captions, hashtags, a month of posts | **Claude** writes it all |
| Cover images, price graphics, "service area" graphics | **Claude** makes them (same style as the website) |
| Taking photos and videos on jobs | **You or your dad** (real photos win over anything made) |
| Posting and scheduling | **You**, in **Meta Business Suite** (free). Upload a week of Claude's posts in one 10-minute go every Sunday and it posts them on schedule. |
| Auto-posting from the hub (later) | Possible through Instagram's official API once you have a Business account linked to a Facebook Page. You'd create the access key yourself, and every post would still go through the Approvals queue. Worth it only once you post 5+ times a week. |

### Profile setup (10 minutes, on your phone)
1. Settings → Account type → switch to **Professional → Business**. Category: **Moving Company** (or Carpenter).
2. Contact options: add the **WhatsApp** button (07449 897413) and the phone number.
3. Name field: `Handy Van Services | Man & Van + Carpenter`. The name field is searchable, so put the service in it.
4. Bio (Claude will finalise once you send the town):
   ```
   Man & van + family carpenter in [Town]
   Moves • deliveries • collections • flat-pack • fitting
   Fixed price on WhatsApp 👇
   ```
5. Link: the website, once it's live.
6. Highlights (covers Claude will make): **Prices**, **Moves**, **Builds**, **Areas**, **Reviews**.

### What to post (3 a week)
- **Before/after** of every job: empty room → loaded van, or flat-pack box → built wardrobe. Reels of 7–15 seconds.
- **"How much does it cost to…?"** posts using your real starting prices. Searchers love a straight answer.
- **The van + carpenter combo:** "We delivered it AND built it." Nobody else nearby is likely to offer both in one booking. That's the hook.
- Always the area in the caption ("Single sofa delivery, [Town] → [Area]"). That's how local people find you.

### First 9 posts (the grid people see first)
1. Intro: the van, the two of you, what you do. 2. Price guide graphic. 3. Areas covered graphic. 4–9. Real jobs as they happen.

## Notes
- @aidendjohnston (looked at 21 Dec 2026, public page only, no login):
  - **Who he is:** a Dallas student, about 40k followers and around 180 posts. His bio says "posting every day until we make it".
  - **His format:** a daily numbered reel ("Day 147", "Day 146", …). Each cover is his face plus a short title, such as "$3K AI Stack for $0", "Prompts vs Gates", "$1M/mo Operator", "How I Keep Up With AI". He posts about AI and making money online.
  - **What we copy:**
    1. A visible daily streak: "Day 1 of building a family van business".
    2. The same cover template every time: big day number, a 3–5 word title, a real face, the same font.
    3. One idea per reel, under 45 seconds.
    4. A promise in the bio that he keeps.
  - **What we don't copy:** his topic. HVS posts real jobs, prices and before/after shots. Money and AI hype doesn't win a removals customer.
  - **Next:** a "Day N" cover template in the HVS colours (blue, yellow, plywood), added to the first-9-posts plan above.
- Claims on the site and in posts stay ones you can back up: no invented reviews, no "fully insured" until you are.
