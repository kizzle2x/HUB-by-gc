import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { TRADE_POOL, buildSeed, crewFor, streetFor } from "../data/seed";
import { applyAccent, DEFAULT_BRAND, sanitizeBrand } from "../lib/brand";
import { fill, firstName, gbp, isoOffset, thisMonthPrefix } from "../lib/format";
import { clearTradeosStorage, useLocalStorage } from "../lib/storage";
import type { Brand, Channel, Data, Invoice, Job, Lead, LeadStage, Quote, TradeType, ViewId } from "../types";

interface Stats {
  newLeads: number;
  pipeline: number;
  hotLeads: number;
  quotesOpen: number;
  quotesValue: number;
  activeJobs: number;
  paidThisMonth: number;
  outstanding: number;
  overdue: number;
  overdueCount: number;
}

interface Store {
  brand: Brand;
  setBrand: (patch: Partial<Brand>) => void;
  data: Data;
  stats: Stats;
  view: ViewId;
  setView: (v: ViewId) => void;
  toast: string | null;
  notify: (m: string) => void;
  sendQuote: (leadId: string) => void;
  moveStage: (leadId: string) => void;
  convertQuote: (quoteId: string) => void;
  followUpQuote: (quoteId: string) => void;
  bumpProgress: (jobId: string) => void;
  toggleMaterial: (jobId: string, idx: number) => void;
  completeJob: (jobId: string) => void;
  markPaid: (invoiceId: string) => void;
  remindInvoice: (invoiceId: string) => void;
  toggleAutomation: (id: string) => void;
  setTemplate: (id: string, text: string) => void;
  reseedForTrade: (trade: TradeType) => void;
  renderTemplate: (tpl: string, extra?: Record<string, string>) => string;
  exportJSON: () => void;
  resetDemo: () => void;
}

const Ctx = createContext<Store | null>(null);
let counter = 0;
const uid = (p: string) => p + "-" + Date.now().toString(36) + (counter++).toString(36);
const NEXT_STAGE: Record<LeadStage, LeadStage | null> = { New: "Contacted", Contacted: "Site Visit", "Site Visit": null };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [brand, setBrandState] = useLocalStorage<Brand>("brand", () => DEFAULT_BRAND);
  const [data, setData] = useLocalStorage<Data>("data", () => buildSeed(DEFAULT_BRAND.trade));
  const [view, setView] = useState<ViewId>("leads");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const safeBrand = useMemo(() => sanitizeBrand(brand), [brand]);

  useEffect(() => {
    applyAccent(safeBrand.accent);
    document.title = safeBrand.company + " | CRM powered by TradeOS";
  }, [safeBrand]);

  const notify = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const setBrand = useCallback((patch: Partial<Brand>) => setBrandState((b) => ({ ...sanitizeBrand(b), ...patch })), [setBrandState]);

  const renderTemplate = useCallback(
    (tpl: string, extra: Record<string, string> = {}) =>
      fill(tpl, { company: safeBrand.company, owner: firstName(safeBrand.owner), client: "Sam", job: "job", amount: "£0", ...extra }),
    [safeBrand],
  );

  const addLog = (d: Data, channel: Channel, text: string, auto: boolean): Data => ({
    ...d,
    log: [{ id: uid("log"), at: new Date().toISOString(), channel, text, auto }, ...d.log].slice(0, 40),
  });

  const sendQuote = useCallback(
    (leadId: string) => {
      const lead = data.leads.find((l) => l.id === leadId);
      if (!lead) return;
      setData((d) => {
        const quote: Quote = {
          id: uid("q"), client: lead.client, job: lead.job, postcode: lead.postcode, amount: lead.value,
          depositPct: 25, sent: isoOffset(0), status: "Awaiting Reply",
        };
        const next = { ...d, leads: d.leads.filter((l) => l.id !== leadId), quotes: [quote, ...d.quotes] };
        return addLog(next, "Email", "Quote " + gbp(lead.value) + " for " + lead.job + " sent to " + lead.client, false);
      });
      notify("Quote sent to " + lead.client + " - moved to Quotes");
    },
    [data.leads, setData, notify],
  );

  const moveStage = useCallback(
    (leadId: string) => {
      const lead = data.leads.find((l) => l.id === leadId);
      const next = lead ? NEXT_STAGE[lead.stage] : null;
      if (!lead || !next) return;
      setData((d) => ({ ...d, leads: d.leads.map((l: Lead) => (l.id === leadId ? { ...l, stage: next } : l)) }));
      notify(lead.client + " -> " + next);
    },
    [data.leads, setData, notify],
  );

  const convertQuote = useCallback(
    (quoteId: string) => {
      const q = data.quotes.find((x) => x.id === quoteId);
      if (!q || q.jobId) return;
      const pool = TRADE_POOL[safeBrand.trade].find((p) => p.job === q.job);
      const materials = (pool ? pool.materials : ["Materials (TBC)", "Skip hire", "Consumables"]).map((name) => ({ name, done: false }));
      const jobId = uid("j");
      setData((d) => {
        const job: Job = {
          id: jobId, client: q.client, job: q.job, address: streetFor(d.jobs.length + 2, q.postcode), crew: crewFor(d.jobs.length),
          start: isoOffset(7), target: isoOffset(35), progress: 0, materials, amount: q.amount, status: "Active",
        };
        const next = { ...d, jobs: [job, ...d.jobs], quotes: d.quotes.map((x) => (x.id === quoteId ? { ...x, status: "Accepted" as const, jobId } : x)) };
        return addLog(next, "WhatsApp", "Quote accepted - deposit request sent to " + q.client + " (" + gbp((q.amount * q.depositPct) / 100) + ")", false);
      });
      notify(q.client + " approved - job created on the board");
    },
    [data.quotes, safeBrand.trade, setData, notify],
  );

  const followUpQuote = useCallback(
    (quoteId: string) => {
      const q = data.quotes.find((x) => x.id === quoteId);
      if (!q) return;
      const auto = data.automations.find((a) => a.id === "auto-chaser");
      const channel: Channel = auto ? auto.channel : "WhatsApp";
      setData((d) => addLog(d, channel, "Quote chaser sent to " + q.client + " for the " + q.job, true));
      notify("Follow-up sent to " + q.client + " via " + channel);
    },
    [data.quotes, data.automations, setData, notify],
  );

  const bumpProgress = useCallback(
    (jobId: string) => setData((d) => ({ ...d, jobs: d.jobs.map((j) => (j.id === jobId && j.status === "Active" ? { ...j, progress: Math.min(95, j.progress + 10) } : j)) })),
    [setData],
  );

  const toggleMaterial = useCallback(
    (jobId: string, idx: number) =>
      setData((d) => ({
        ...d,
        jobs: d.jobs.map((j) => (j.id === jobId ? { ...j, materials: j.materials.map((m, i) => (i === idx ? { ...m, done: !m.done } : m)) } : j)),
      })),
    [setData],
  );

  const completeJob = useCallback(
    (jobId: string) => {
      const job = data.jobs.find((j) => j.id === jobId);
      if (!job || job.status === "Complete") return;
      setData((d) => {
        const num = 1045 + d.invoices.length;
        const inv: Invoice = { id: "INV-" + num, client: job.client, job: job.job, amount: job.amount, issued: isoOffset(0), due: isoOffset(14), status: "Sent" };
        const next = {
          ...d,
          invoices: [inv, ...d.invoices],
          jobs: d.jobs.map((j) => (j.id === jobId ? { ...j, status: "Complete" as const, progress: 100, invoiceId: inv.id, materials: j.materials.map((m) => ({ ...m, done: true })) } : j)),
        };
        return addLog(next, "Email", "Invoice " + inv.id + " (" + gbp(inv.amount) + ") sent to " + job.client, false);
      });
      notify("Job complete - invoice raised for " + gbp(job.amount));
    },
    [data.jobs, setData, notify],
  );

  const markPaid = useCallback(
    (invoiceId: string) => {
      const inv = data.invoices.find((i) => i.id === invoiceId);
      if (!inv || inv.status === "Paid") return;
      setData((d) => {
        const next = { ...d, invoices: d.invoices.map((i) => (i.id === invoiceId ? { ...i, status: "Paid" as const, paid: isoOffset(0) } : i)) };
        return addLog(next, "Email", "Payment received " + gbp(inv.amount) + " from " + inv.client, false);
      });
      notify(gbp(inv.amount) + " marked as paid");
    },
    [data.invoices, setData, notify],
  );

  const remindInvoice = useCallback(
    (invoiceId: string) => {
      const inv = data.invoices.find((i) => i.id === invoiceId);
      if (!inv) return;
      setData((d) => addLog(d, "SMS", "Payment reminder for " + inv.id + " sent to " + inv.client, false));
      notify("Reminder sent to " + inv.client);
    },
    [data.invoices, setData, notify],
  );

  const toggleAutomation = useCallback(
    (id: string) => setData((d) => ({ ...d, automations: d.automations.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)) })),
    [setData],
  );

  const setTemplate = useCallback(
    (id: string, text: string) => setData((d) => ({ ...d, automations: d.automations.map((a) => (a.id === id ? { ...a, template: text } : a)) })),
    [setData],
  );

  const reseedForTrade = useCallback(
    (trade: TradeType) => {
      setData((d) => ({ ...buildSeed(trade), automations: d.automations, log: d.log }));
    },
    [setData],
  );

  const stats = useMemo<Stats>(() => {
    const open = data.quotes.filter((q) => q.status === "Viewed" || q.status === "Awaiting Reply");
    const prefix = thisMonthPrefix();
    const unpaid = data.invoices.filter((i) => i.status !== "Paid");
    const overdue = data.invoices.filter((i) => i.status === "Overdue");
    return {
      newLeads: data.leads.filter((l) => l.stage === "New").length,
      pipeline: data.leads.reduce((s, l) => s + l.value, 0),
      hotLeads: data.leads.filter((l) => l.urgency === "Hot").length,
      quotesOpen: open.length,
      quotesValue: open.reduce((s, q) => s + q.amount, 0),
      activeJobs: data.jobs.filter((j) => j.status === "Active").length,
      paidThisMonth: data.invoices.filter((i) => i.status === "Paid" && (i.paid ?? "").startsWith(prefix)).reduce((s, i) => s + i.amount, 0),
      outstanding: unpaid.filter((i) => i.status === "Sent").reduce((s, i) => s + i.amount, 0),
      overdue: overdue.reduce((s, i) => s + i.amount, 0),
      overdueCount: overdue.length,
    };
  }, [data]);

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), brand: safeBrand, data }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tradeos-" + safeBrand.company.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
    a.click();
    URL.revokeObjectURL(url);
    notify("Exported JSON");
  }, [safeBrand, data, notify]);

  const resetDemo = useCallback(() => {
    clearTradeosStorage();
    setBrandState(DEFAULT_BRAND);
    setData(buildSeed(DEFAULT_BRAND.trade));
    setView("leads");
    notify("Demo reset to defaults");
  }, [setBrandState, setData, notify]);

  const value: Store = {
    brand: safeBrand, setBrand, data, stats, view, setView, toast, notify, sendQuote, moveStage, convertQuote, followUpQuote,
    bumpProgress, toggleMaterial, completeJob, markPaid, remindInvoice, toggleAutomation, setTemplate, reseedForTrade,
    renderTemplate, exportJSON, resetDemo,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
