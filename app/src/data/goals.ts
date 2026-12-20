/* 2027 goals data. Full reasoning lives in docs/2027-goals-analysis.md. Targets, not forecasts. */

export const TARGET_DATE = "2027-01-31";
export const TARGET_LABEL = "Jan 31, 2027";

export interface WeekBlock {
  id: string;
  range: string;
  start: string; // ISO Monday
  end: string; // ISO Sunday
  title: string;
  goal: string;
  tasks: Array<{ id: string; text: string }>;
}

export const WEEKS: WeekBlock[] = [
  {
    id: "w1", range: "Dec 21 - 25", start: "2026-12-21", end: "2026-12-27", title: "Lock the offer + assets", goal: "Christmas week: light touch, assets ready",
    tasks: [
      { id: "w1-mon", text: "Mon: review + merge the TradeOS PR; run it on laptop and iPhone" },
      { id: "w1-tue", text: "Tue: record 3 x 30-45s demos (builder, roofer, electrician) with Customize Brand" },
      { id: "w1-wed", text: "Wed: build a prospect sheet of 100 UK trades (weak website, no CRM, 10-80 reviews)" },
      { id: "w1-thu", text: "Thu: Stripe payment link (£750 setup + £150/mo) + booking link + DM scripts" },
      { id: "w1-fri", text: "Fri (Christmas Day): off, no outreach" },
    ],
  },
  {
    id: "w2", range: "Dec 28 - Jan 1", start: "2026-12-28", end: "2027-01-03", title: "Warm-up", goal: "30 personalised DMs + 2 Reels",
    tasks: [
      { id: "w2-mon", text: "Mon: grow list to 200; send 10 personalised DMs with the 20-second demo" },
      { id: "w2-tue", text: "Tue: 10 more DMs; post Reel #1 (screen-record of the CRM)" },
      { id: "w2-wed", text: "Wed: 10 more DMs (30 total); post Reel #2" },
      { id: "w2-thu", text: "Thu: log replies in HUB; tweak the pitch" },
      { id: "w2-fri", text: "Fri (New Year's Day): off" },
    ],
  },
  {
    id: "w3", range: "Jan 4 - 8", start: "2027-01-04", end: "2027-01-10", title: "Full outreach", goal: "125 contacts, 2 calls booked",
    tasks: [
      { id: "w3-mon", text: "Mon: 25 new contacts (DM first, then call at lunch); demo clip to best 10" },
      { id: "w3-tue", text: "Tue: 25 contacts + demo clips; post a Reel" },
      { id: "w3-wed", text: "Wed: 25 contacts + demo clips" },
      { id: "w3-thu", text: "Thu: 25 contacts; follow up every reply; post a Reel" },
      { id: "w3-fri", text: "Fri: 25 contacts; book 2+ calls/demos for next week" },
    ],
  },
  {
    id: "w4", range: "Jan 11 - 15", start: "2027-01-11", end: "2027-01-17", title: "Calls + first close", goal: "Founding deal: £750 setup, 50% deposit",
    tasks: [
      { id: "w4-mon", text: "Mon: 20 new contacts + second follow-up to all replies" },
      { id: "w4-tue", text: "Tue: run live demos on screen share / in person" },
      { id: "w4-wed", text: "Wed: offer the founding deal; send Stripe link for the 50% deposit" },
      { id: "w4-thu", text: "Thu: 20 contacts; chase open proposals" },
      { id: "w4-fri", text: "Fri: decision gate: no deposit yet? drop to £495 and widen the niche" },
    ],
  },
  {
    id: "w5", range: "Jan 18 - 22", start: "2027-01-18", end: "2027-01-24", title: "Deliver client #1", goal: "Live system on their phone + testimonial",
    tasks: [
      { id: "w5-mon", text: "Mon: onboard: logo, services, price list, templates" },
      { id: "w5-tue", text: "Tue: finish branding + simple website page" },
      { id: "w5-wed", text: "Wed: connect missed-call text-back + 48h quote chaser" },
      { id: "w5-thu", text: "Thu: handover call on their phone" },
      { id: "w5-fri", text: "Fri: ask for testimonial + screenshot permission; 15 contacts" },
    ],
  },
  {
    id: "w6", range: "Jan 25 - 29", start: "2027-01-25", end: "2027-01-31", title: "Collect, then repeat", goal: "£750-£1,000+ received by Jan 31",
    tasks: [
      { id: "w6-mon", text: "Mon: send the final invoice (balance)" },
      { id: "w6-tue", text: "Tue: ask for 2 referrals; post the case study" },
      { id: "w6-wed", text: "Wed: 20 contacts; book 2 more demos" },
      { id: "w6-thu", text: "Thu: 20 contacts; follow up proposals" },
      { id: "w6-fri", text: "Fri: log the £ in Online money; tick the milestone" },
    ],
  },
];

export interface Quarter {
  id: string;
  label: string;
  months: string;
  headline: string;
  points: string[];
  exit: string;
}

export const QUARTERS: Quarter[] = [
  { id: "q1", label: "Q1", months: "Jan - Mar", headline: "First client, then 5", points: ["Jan: first client (£750 + £150/mo)", "Feb: 3 clients; list the UK MTD pack", "Mar: 5 clients, MRR £750; publish HUB template"], exit: "£1-2k/mo online" },
  { id: "q2", label: "Q2", months: "Apr - Jun", headline: "10 clients, MRR £1.8k", points: ["48-hour productised onboarding", "6 Apr MTD deadline = sales hook", "Optional fitness-influencer pilot"], exit: "£2.5-3.5k/mo" },
  { id: "q3", label: "Q3", months: "Jul - Sep", headline: "15-18 clients, MRR £3k+", points: ["Hire VA / part-time subbie for onboarding", "Trade association / wholesaler partnership", "TradeOS-for-X versions"], exit: "£3.5-4.5k/mo" },
  { id: "q4", label: "Q4", months: "Oct - Dec", headline: "22-25 clients, MRR £4-5k+", points: ["Raise setup to £1,200-£1,500", "Background streams £300-£600/mo", "Decide whether to cut weekend shifts"], exit: "£4.5-5.5k+/mo" },
];
