import { createContext, useCallback, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { APPROVALS } from "../data/approvals";
import type { ApprovalItem, ApprovalPolicy, ApprovalStatus } from "../data/approvals";
import { useLocalStorage } from "../lib/storage";

export interface DecisionEntry {
  itemId: string;
  title: string;
  decision: "approved" | "rejected";
  at: string;
}

interface ApprovalsState {
  items: ApprovalItem[];
  pending: ApprovalItem[];
  log: DecisionEntry[];
  policy: ApprovalPolicy;
  decide: (id: string, decision: "approved" | "rejected") => void;
  undo: (id: string) => void;
  setRequires: (rule: string, requires: boolean) => void;
  addRule: (rule: string, requires: boolean) => void;
  removeRule: (rule: string) => void;
  exportFile: () => string;
  reset: () => void;
}

const Ctx = createContext<ApprovalsState | null>(null);

function stamp(): string {
  return new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

export function ApprovalsProvider({ children }: { children: ReactNode }) {
  const [statusMap, setStatusMap] = useLocalStorage<Record<string, { status: ApprovalStatus; at: string }>>("approvals.status", {});
  const [log, setLog] = useLocalStorage<DecisionEntry[]>("approvals.log", []);
  // Kiz's edits are kept only while memory/approvals.json's policy is unchanged. When Grok or
  // Claude update the file, the hub shows the new rules instead of a stale browser copy.
  const repoPolicyKey = JSON.stringify(APPROVALS.policy);
  const [stored, setStored] = useLocalStorage<{ src: string; policy: ApprovalPolicy }>("approvals.policyV2", {
    src: repoPolicyKey,
    policy: APPROVALS.policy,
  });
  const policy = useMemo<ApprovalPolicy>(() => {
    const p = stored.policy;
    const valid = p && Array.isArray(p.requireApprovalFor) && Array.isArray(p.autoAllowed);
    return valid && stored.src === repoPolicyKey ? p : APPROVALS.policy;
  }, [stored, repoPolicyKey]);
  const setPolicy = useCallback(
    (next: ApprovalPolicy | ((p: ApprovalPolicy) => ApprovalPolicy)) =>
      setStored((s) => {
        const base = s.src === repoPolicyKey && Array.isArray(s.policy?.requireApprovalFor) && Array.isArray(s.policy?.autoAllowed) ? s.policy : APPROVALS.policy;
        return { src: repoPolicyKey, policy: typeof next === "function" ? next(base) : next };
      }),
    [setStored, repoPolicyKey],
  );

  const items = useMemo<ApprovalItem[]>(
    () =>
      APPROVALS.items.map((it) => {
        const s = statusMap[it.id];
        return s ? { ...it, status: s.status, decidedAt: s.at } : it;
      }),
    [statusMap],
  );
  const pending = useMemo(() => items.filter((i) => i.status === "pending"), [items]);

  const decide = useCallback(
    (id: string, decision: "approved" | "rejected") => {
      const item = APPROVALS.items.find((i) => i.id === id);
      if (!item) return;
      const at = stamp();
      setStatusMap((m) => ({ ...m, [id]: { status: decision, at } }));
      setLog((l) => [{ itemId: id, title: item.title, decision, at }, ...l].slice(0, 200));
    },
    [setStatusMap, setLog],
  );

  const undo = useCallback(
    (id: string) => {
      setStatusMap((m) => {
        const next = { ...m };
        delete next[id];
        return next;
      });
      setLog((l) => l.filter((e) => e.itemId !== id));
    },
    [setStatusMap, setLog],
  );

  const setRequires = useCallback(
    (rule: string, requires: boolean) => {
      setPolicy((p) => {
        const require = p.requireApprovalFor.filter((r) => r !== rule);
        const auto = p.autoAllowed.filter((r) => r !== rule);
        if (requires) require.push(rule);
        else auto.push(rule);
        return { requireApprovalFor: require, autoAllowed: auto };
      });
    },
    [setPolicy],
  );

  const addRule = useCallback(
    (rule: string, requires: boolean) => {
      const text = rule.trim();
      if (!text) return;
      setPolicy((p) => {
        if (p.requireApprovalFor.includes(text) || p.autoAllowed.includes(text)) return p;
        return requires
          ? { ...p, requireApprovalFor: [...p.requireApprovalFor, text] }
          : { ...p, autoAllowed: [...p.autoAllowed, text] };
      });
    },
    [setPolicy],
  );

  const removeRule = useCallback(
    (rule: string) =>
      setPolicy((p) => ({
        requireApprovalFor: p.requireApprovalFor.filter((r) => r !== rule),
        autoAllowed: p.autoAllowed.filter((r) => r !== rule),
      })),
    [setPolicy],
  );

  const exportFile = useCallback(() => {
    const out = { ...APPROVALS, policy, items, decisionLog: log };
    return JSON.stringify(out, null, 2) + "\n";
  }, [policy, items, log]);

  const reset = useCallback(() => {
    setStatusMap({});
    setLog([]);
    setPolicy(APPROVALS.policy);
  }, [setStatusMap, setLog, setPolicy]);

  const value = useMemo(
    () => ({ items, pending, log, policy, decide, undo, setRequires, addRule, removeRule, exportFile, reset }),
    [items, pending, log, policy, decide, undo, setRequires, addRule, removeRule, exportFile, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApprovals(): ApprovalsState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApprovals must be used inside ApprovalsProvider");
  return v;
}
