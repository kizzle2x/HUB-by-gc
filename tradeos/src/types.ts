export type TradeType = "Builders" | "Roofers" | "Electricians" | "Landscapers" | "Plumbers";
export const TRADES: TradeType[] = ["Builders", "Roofers", "Electricians", "Landscapers", "Plumbers"];

export type AccentId = "pink" | "green" | "ice" | "amber";

export interface Brand {
  company: string;
  trade: TradeType;
  owner: string;
  accent: AccentId;
}

export type ViewId = "leads" | "quotes" | "jobs" | "invoices" | "followups";

export type LeadSource = "Instagram DM" | "Website Form" | "Google" | "Referral";
export type Urgency = "Hot" | "Warm" | "Cold";
export type LeadStage = "New" | "Contacted" | "Site Visit";

export interface Lead {
  id: string;
  client: string;
  job: string;
  source: LeadSource;
  postcode: string;
  value: number;
  urgency: Urgency;
  stage: LeadStage;
  received: string;
}

export type QuoteStatus = "Viewed" | "Awaiting Reply" | "Accepted" | "Expired";

export interface Quote {
  id: string;
  client: string;
  job: string;
  postcode: string;
  amount: number;
  depositPct: number;
  sent: string;
  status: QuoteStatus;
  jobId?: string;
}

export interface MaterialItem {
  name: string;
  done: boolean;
}

export interface Job {
  id: string;
  client: string;
  job: string;
  address: string;
  crew: string;
  start: string;
  target: string;
  progress: number;
  materials: MaterialItem[];
  amount: number;
  status: "Active" | "Complete";
  invoiceId?: string;
}

export type InvoiceStatus = "Paid" | "Sent" | "Overdue";

export interface Invoice {
  id: string;
  client: string;
  job: string;
  amount: number;
  issued: string;
  due: string;
  status: InvoiceStatus;
  paid?: string;
}

export type Channel = "SMS" | "WhatsApp" | "Email";

export interface Automation {
  id: string;
  name: string;
  channel: Channel;
  trigger: string;
  enabled: boolean;
  template: string;
}

export interface LogEntry {
  id: string;
  at: string;
  channel: Channel;
  text: string;
  auto: boolean;
}

export interface Data {
  leads: Lead[];
  quotes: Quote[];
  jobs: Job[];
  invoices: Invoice[];
  automations: Automation[];
  log: LogEntry[];
}
