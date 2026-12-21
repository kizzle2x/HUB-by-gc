# Three moves, starting now (21 Dec 2026)

Picked by Claude after reading Grok's `docs/2027-goals-analysis.md`, `FIRST_MONEY_WEEK_PLAN.md`, `MORNING_STATUS.md`, Claude's `docs/business-plan.md` (branch `claude/business-plan`) and @aidendjohnston's public Instagram.
The numbers are targets to test, not forecasts. Online money today: **£0**.

## Why these three

- **Grok's reports** point to one big earner: systems for UK trades (CRM + website + follow-up texts, £750 setup + £150/month). The demo (TradeOS) is built. The bottleneck is selling it, not building it.
- **The business plan** says the quickest money is more bookings for the business that already has customers: Handy Van Services.
- **@aidendjohnston** shows the attention engine: a numbered "Day N" video every day, the same cover every time, one idea per video. He's at about 40k followers after about 147 days of it. He talks about AI and money. We keep his format and change the topic.

The three moves feed each other:

```
Day N videos  ──>  people see the van + the family  ──>  HVS bookings (cash this week)
      │                                                       │
      └──>  "I built this for my dad's van business"  <───────┘  (proof)
                         │
                         v
              TradeOS for other trades (£750 + £150/mo)
```

## Move 1. More Handy Van Services bookings: cash this week

The fastest money, because people already pay for this.

| Do | Who | When |
| --- | --- | --- |
| Send Claude the 9 details (town, areas, hours, dad's name + years, 3 prices, deposit). The website, Google profile and price list all wait on these | Kiz | Today |
| Create profiles on **AnyVan** and **Shiply**, then bid on jobs for days with no work. Profile text is below | Kiz signs up, Claude wrote the text | Today |
| Post the **Marketplace collection** offer in 3–5 local Facebook buy/sell groups (read each group's rules first). Post text is below | Kiz | Today, then every Mon + Thu |
| Set up the **Google Business Profile** with the text Claude wrote in `sites/handy-van-services/google-profile.md` | Kiz | When the details are in |
| Email 10 **letting agents**. The email is below | Kiz sends, Grok finds the 10 | Tue 22 Dec, then 10 a week from 4 Jan |
| Ask every customer for a Google review the same day | Kiz | Every job |

**Target:** 3 extra jobs by Sun 27 Dec.

## Move 2. TradeOS founding clients: the big earner

Grok's offer, with one change: we lead with **proof from our own business**, not a cold pitch.

- **The offer:** a phone-friendly job app + website + automatic texts that chase quotes and missed calls. £750 setup (£375 deposit), then £150 a month. Founding price for the first 2 clients.
- **Proof:** "I built this for my family's van business." Show the HVS site and TradeOS branded with *their* company name (the Customize Brand button).
- **This week:**
  1. Record 3 branded 20-second demos: builder, roofer, electrician.
  2. Grok builds a list of 100 trades (10–80 Google reviews, weak or no website, posted in the last 60 days).
  3. Set up the Stripe £375 deposit link. Kiz creates it.
- **From Mon 4 Jan, when trades are back at work:** contact 25 a day by DM or a lunchtime call, using the scripts in `docs/2027-goals-analysis.md`. Every message goes through the hub's Approvals queue first. Business DMs and calls only: no bulk cold texts or emails to individuals (UK PECR rules).
- **Target:** first £375 deposit by 31 Jan.

## Move 3. "Day N" videos every day: the attention engine

Copied from @aidendjohnston: the **format**, not the content.

| His rule | Ours |
| --- | --- |
| Posts every day, numbered | "Day N" on @handyvanservices, every day from Day 1 |
| Same cover: big day number + 3–5 word title + his face | `scripts/make_day_covers.py` makes them in our blue and yellow. Put the overlay PNG on a frame with you or your dad in it |
| One idea per video, short | Under 45 seconds: one job, one tip or one price |
| Promise in the bio | "Me, my dad & a van. Posting every job until we're the busiest van in [town]." |
| Talks about AI + money | We show **real jobs**. AI comes later, on a second account for Move 2 ("how I built my dad's business an app") |

- **Covers for days 1–9:** `docs/instagram-covers/` (`day-NN-overlay.png` to use, `day-NN-preview.png` to check). Only post a day when its title really happened: Day 9 "Our first review" waits for a real review.
- **How to film:** phone in the van's cab or on a tripod, 3 clips per job (before, during, after), and one line to camera: "Day 4. Flat-pack wardrobe in [area]."
- **Ads:** none until 3 videos have done better than the rest. Then boost the best one for £5 a day for 5 days, to your area only, with "Send message" as the button. Kiz approves any spend.
- **Kiz is sending 2 Instagram accounts as style references.** When they arrive, Claude adds them to this table and updates the covers.

**Target:** Days 1–7 posted by Sun 27 Dec, without missing a day.

## Parked

- **DMS DeliveryManShop** (rider winter gear): needs stock money. It only gets a capped test (£150–£300, set by Kiz) once HVS has 3 extra jobs.
- **HUB template on Gumroad:** built and leak-checked. List it once Day N has an audience (Grok's plan: £39).
- **Grok's MTD tax pack:** February, as planned.

## The week (Mon 21 to Sun 27 Dec)

| Day | Move 1 (HVS) | Move 2 (TradeOS) | Move 3 (Day N) |
| --- | --- | --- | --- |
| Mon 21 | Send details; AnyVan + Shiply profiles; Marketplace post | Merge the PRs | Film + post Day 1 |
| Tue 22 | Letting-agent emails (10) | Record 3 branded demos | Day 2 |
| Wed 23 | Bid on AnyVan/Shiply jobs | Stripe deposit link; Grok's list of 100 | Day 3 |
| Thu 24 | Marketplace post again | — | Day 4 |
| Fri 25 | Off | Off | Day 5 (a short Christmas one) |
| Sat 26 | Work | — | Day 6 |
| Sun 27 | Work. Count: jobs, £, views | — | Day 7, then plan next week |

## Ready-to-use text

Kiz sends everything below from his own accounts. Fill in the [brackets].

### AnyVan / Shiply profile

> Family-run man-and-van in [town]: me and my dad, a carpenter with [N] years' experience. Removals, single items, Marketplace and eBay collections, and flat-pack assembly. Everything wrapped and strapped. Fixed price agreed before we start. We can build your furniture at the other end too.

### Facebook group post (Marketplace collections)

> Bought something on Marketplace or eBay that won't fit in your car? 🚐
> We collect it and bring it to your door, anywhere in [areas]. Sofas, wardrobes, washing machines, bikes.
> Fixed price, agreed before we set off. Need it built too? My dad's a carpenter.
> WhatsApp 07449 897413 with the pickup postcode and a photo for a price.
> Handy Van Services · @handyvanservices

### Letting-agent email (to the agency's business address)

> Subject: Van and handyman for your void properties in [area]
>
> Hi [Name],
>
> I run Handy Van Services with my dad, a carpenter, in [town]. We help letting agents with the jobs between tenants: clearing furniture, collecting and delivering, building flat-pack for furnished lets, and small repairs.
>
> Fixed prices agreed upfront, photos sent when the job is done, and one WhatsApp number for your team: 07449 897413.
>
> Is it worth me sending over our price list? If you have a property that needs clearing this month, we can quote today.
>
> Thanks,
> Kiz
> Handy Van Services
>
> If you'd rather not hear from us, just reply "no thanks" and we won't email again.

## Scoreboard (update every Sunday in the hub)

| Number | Target by 27 Dec | Actual |
| --- | --- | --- |
| Extra HVS jobs | 3 | |
| £ from extra jobs | | |
| Day N videos posted | 7 | |
| Letting agents emailed | 10 | |
| Trades on the TradeOS list | 100 | |
| Branded demos recorded | 3 | |
