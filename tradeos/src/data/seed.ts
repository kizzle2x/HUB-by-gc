import { isoOffset, recentThisMonth } from "../lib/format";
import type { Automation, Data, Invoice, Job, Lead, LogEntry, Quote, TradeType } from "../types";

/* All names, addresses and amounts below are fictional demo data. */

export interface PoolJob {
  job: string;
  value: number;
  materials: string[];
}

export const TRADE_POOL: Record<TradeType, PoolJob[]> = {
  Builders: [
    { job: "Loft conversion", value: 38500, materials: ["Velux windows", "Steel beams (RSJ)", "Plasterboard + insulation", "Staircase kit"] },
    { job: "Kitchen rewire & refit", value: 6800, materials: ["Cabling + consumer unit", "Base + wall units", "Worktops", "Splashback tiles"] },
    { job: "Roof repair", value: 2450, materials: ["Concrete tiles", "Lead flashing", "Battens + felt", "Ridge mortar"] },
    { job: "Driveway paving", value: 7900, materials: ["Block paving", "Sharp sand", "MOT Type 1 sub-base", "Edging kerbs"] },
    { job: "Bathroom refit", value: 5400, materials: ["Suite + shower tray", "Wall + floor tiles", "Waterproof boards", "Taps + waste"] },
    { job: "Single-storey extension", value: 52000, materials: ["Foundation concrete", "Brick + block", "Bi-fold doors", "Flat roof kit"] },
  ],
  Roofers: [
    { job: "Full re-roof (natural slate)", value: 14800, materials: ["Welsh slate", "Breathable membrane", "Battens", "Lead valleys"] },
    { job: "Flat roof replacement (EPDM)", value: 3900, materials: ["EPDM membrane", "Insulation boards", "Bonding adhesive", "Edge trims"] },
    { job: "Chimney repointing & flashing", value: 1850, materials: ["Lime mortar", "Lead flashing", "Chimney pots", "Scaffold tower hire"] },
    { job: "Fascias, soffits & guttering", value: 2750, materials: ["UPVC fascia boards", "Soffit panels", "Guttering + downpipes", "Fixings"] },
    { job: "Storm damage roof repair", value: 1650, materials: ["Replacement tiles", "Ridge tiles", "Felt + battens", "Roof ladder hire"] },
    { job: "Velux window install", value: 2300, materials: ["Velux unit", "Flashing kit", "Insulation collar", "Internal lining"] },
  ],
  Electricians: [
    { job: "Full house rewire", value: 6400, materials: ["Twin + earth cable", "Consumer unit (18th Ed.)", "Back boxes", "Sockets + switches"] },
    { job: "Consumer unit upgrade", value: 780, materials: ["Dual RCD consumer unit", "Tails + earth kit", "Surge protection", "Test certificate"] },
    { job: "EV charger install (7kW)", value: 1250, materials: ["7kW smart charger", "SWA cable", "RCBO + enclosure", "Mounting post"] },
    { job: "Kitchen rewire", value: 2950, materials: ["Cooker circuit cable", "Ring main cable", "Downlight kit", "Under-cabinet LEDs"] },
    { job: "Garden lighting & power", value: 1980, materials: ["Armoured cable", "Outdoor sockets", "LED spike lights", "Weatherproof junction boxes"] },
    { job: "EICR + remedial works", value: 640, materials: ["Test equipment", "Replacement fittings", "Warning labels", "Certificate pack"] },
  ],
  Landscapers: [
    { job: "Driveway paving", value: 8400, materials: ["Porcelain / block paving", "Sharp sand", "MOT Type 1 sub-base", "Drainage channel"] },
    { job: "Patio & composite decking", value: 5600, materials: ["Indian sandstone", "Composite boards", "Joists + posts", "Pointing mortar"] },
    { job: "Artificial lawn install", value: 3200, materials: ["Artificial turf", "Sub-base + sand", "Weed membrane", "Edging"] },
    { job: "Full garden redesign", value: 14500, materials: ["Topsoil + turf", "Planting stock", "Sleeper raised beds", "Garden lighting"] },
    { job: "Fencing & gates", value: 2650, materials: ["Fence panels", "Concrete posts", "Gravel boards", "Side gate"] },
    { job: "Retaining wall", value: 4800, materials: ["Sleepers / blocks", "Drainage pipe", "Backfill aggregate", "Capping stones"] },
  ],
  Plumbers: [
    { job: "Bathroom refit", value: 5800, materials: ["Suite + shower enclosure", "Copper + push-fit pipe", "Wall + floor tiles", "Heated towel rail"] },
    { job: "Combi boiler install", value: 3150, materials: ["Combi boiler", "Flue kit", "Magnetic filter", "Smart thermostat"] },
    { job: "Underfloor heating (ground floor)", value: 6900, materials: ["UFH pipe + manifold", "Insulation boards", "Screed", "Room thermostats"] },
    { job: "Leak repair & re-pipe", value: 1450, materials: ["15mm copper pipe", "Fittings + valves", "Pipe insulation", "Plaster repair"] },
    { job: "Power flush + new radiators", value: 1850, materials: ["Power flush chemicals", "Designer radiators", "TRVs + lockshields", "Inhibitor"] },
    { job: "Kitchen plumbing + appliances", value: 980, materials: ["Mixer tap", "Washing machine valve", "Waste kit", "Isolation valves"] },
  ],
};

const CREWS = ["Jamie + 2 lads", "Rob (subbie) + 1", "Tom's crew (3)", "Ash + apprentice", "Mo + 2 labourers"];
const STREETS = ["Fernleigh Road", "Oakfield Avenue", "Meadow Close", "Station Road", "Kingsway", "Church Lane", "Hartington Gardens", "Elm Grove"];

export function streetFor(seed: number, postcode: string): string {
  return (seed * 7 % 60 + 3) + " " + STREETS[seed % STREETS.length] + ", " + postcode;
}

export function crewFor(n: number): string {
  return CREWS[n % CREWS.length];
}

export const DEFAULT_AUTOMATIONS: Automation[] = [
  {
    id: "auto-missed",
    name: "Instant Missed-Call Text Back",
    channel: "SMS",
    trigger: "Missed call or voicemail",
    enabled: true,
    template: "Hi {{client}}, sorry we missed your call! This is {{owner}} at {{company}}. What do you need a hand with? Reply here and I'll get back to you within the hour.",
  },
  {
    id: "auto-chaser",
    name: "48h Quote Chaser",
    channel: "WhatsApp",
    trigger: "48 hours after a quote is sent with no reply",
    enabled: true,
    template: "Hi {{client}}, {{owner}} from {{company}} here. Just checking you got my quote for the {{job}} ({{amount}}). Happy to talk it through or pop round, no pressure at all.",
  },
  {
    id: "auto-review",
    name: "Post-Job Google Review Request",
    channel: "Email",
    trigger: "1 day after a job is marked complete",
    enabled: false,
    template: "Hi {{client}}, thanks for choosing {{company}} for your {{job}}. If you're happy with the work, a quick Google review would mean the world to a small business: it takes 30 seconds. - {{owner}}",
  },
];

function ago(mins: number): string {
  return new Date(Date.now() - mins * 60000).toISOString();
}

export function buildSeed(trade: TradeType): Data {
  const p = TRADE_POOL[trade];

  const leads: Lead[] = [
    { id: "l-1", client: "Sarah Whitfield", job: p[0].job, source: "Instagram DM", postcode: "N16 8QR", value: p[0].value, urgency: "Hot", stage: "New", received: ago(12) },
    { id: "l-2", client: "Imran Qureshi", job: p[1].job, source: "Website Form", postcode: "SW12 9LD", value: p[1].value, urgency: "Warm", stage: "New", received: ago(95) },
    { id: "l-3", client: "Gemma & Paul Hartley", job: p[2].job, source: "Google", postcode: "M20 4PB", value: p[2].value, urgency: "Hot", stage: "Contacted", received: ago(60 * 5) },
    { id: "l-4", client: "Priya Natarajan", job: p[3].job, source: "Referral", postcode: "B15 2TT", value: p[3].value, urgency: "Cold", stage: "Site Visit", received: ago(60 * 26) },
    { id: "l-5", client: "Callum Reid", job: p[4].job, source: "Instagram DM", postcode: "LS6 1AX", value: p[4].value, urgency: "Warm", stage: "New", received: ago(60 * 30) },
  ];

  const quotes: Quote[] = [
    { id: "q-1", client: "Helen Ashworth", job: p[1].job, postcode: "E17 6HN", amount: p[1].value, depositPct: 25, sent: isoOffset(-1), status: "Viewed" },
    { id: "q-2", client: "Marcus Bell", job: p[2].job, postcode: "BS7 8JQ", amount: p[2].value, depositPct: 30, sent: isoOffset(-3), status: "Awaiting Reply" },
    { id: "q-3", client: "The Okafor Family", job: p[5].job, postcode: "CF14 3DE", amount: p[5].value, depositPct: 20, sent: isoOffset(-6), status: "Accepted", jobId: "j-1" },
    { id: "q-4", client: "Dennis Harker", job: p[3].job, postcode: "NG5 2RF", amount: p[3].value, depositPct: 25, sent: isoOffset(-19), status: "Expired" },
  ];

  const mats = (idx: number, done: number) => p[idx].materials.map((name, i) => ({ name, done: i < done }));
  const jobs: Job[] = [
    { id: "j-1", client: "The Okafor Family", job: p[5].job, address: streetFor(3, "CF14 3DE"), crew: CREWS[0], start: isoOffset(-9), target: isoOffset(21), progress: 35, materials: mats(5, 2), amount: p[5].value, status: "Active" },
    { id: "j-2", client: "Lauren Pierce", job: p[0].job, address: streetFor(5, "SE15 4UH"), crew: CREWS[1], start: isoOffset(-20), target: isoOffset(6), progress: 80, materials: mats(0, 3), amount: p[0].value, status: "Active" },
    { id: "j-3", client: "Tariq Mahmood", job: p[4].job, address: streetFor(8, "L17 7BA"), crew: CREWS[2], start: isoOffset(-4), target: isoOffset(10), progress: 55, materials: mats(4, 2), amount: p[4].value, status: "Active" },
  ];

  const invoices: Invoice[] = [
    { id: "INV-1041", client: "Rachel Donnelly", job: p[1].job, amount: p[1].value, issued: recentThisMonth(9), due: isoOffset(5), status: "Paid", paid: recentThisMonth(2) },
    { id: "INV-1042", client: "Joe & Katie Lamb", job: p[4].job, amount: p[4].value, issued: recentThisMonth(12), due: isoOffset(2), status: "Paid", paid: recentThisMonth(4) },
    { id: "INV-1043", client: "Stuart Ellison", job: p[2].job, amount: p[2].value, issued: isoOffset(-6), due: isoOffset(8), status: "Sent" },
    { id: "INV-1044", client: "Mrs. B. Kowalski", job: p[3].job, amount: p[3].value, issued: isoOffset(-10), due: isoOffset(4), status: "Sent" },
    { id: "INV-1039", client: "Neil Fairweather", job: p[1].job, amount: Math.round(p[1].value * 0.6), issued: isoOffset(-34), due: isoOffset(-20), status: "Overdue" },
  ];

  const log: LogEntry[] = [
    { id: "log-1", at: ago(8), channel: "SMS", text: "Missed-call text back sent to +44 7700 900123", auto: true },
    { id: "log-2", at: ago(75), channel: "WhatsApp", text: "48h quote chaser sent to Marcus Bell", auto: true },
    { id: "log-3", at: ago(60 * 20), channel: "Email", text: "Google review request sent to Rachel Donnelly", auto: true },
  ];

  return { leads, quotes, jobs, invoices, automations: DEFAULT_AUTOMATIONS.map((a) => ({ ...a })), log };
}
