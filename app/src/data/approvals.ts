// "@memory/approvals.json" is memory/approvals.json, or a generic file in template builds (vite.config.ts).
import approvalsJson from "@memory/approvals.json";

/* Single source of truth: memory/approvals.json (shared with Claude and Grok Bot).
 * Imported at build time just like memory/usage.json. Kiz's decisions are kept in localStorage
 * and can be exported back to approvals.json from the Approvals view. */

export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface ApprovalItem {
  id: string;
  title: string;
  detail: string;
  requestedBy: string;
  category: string;
  createdAt: string;
  status: ApprovalStatus;
  example?: boolean;
  decidedAt?: string;
}

export interface ApprovalPolicy {
  requireApprovalFor: string[];
  autoAllowed: string[];
}

export interface ApprovalsFile {
  schema: string;
  _readme?: string;
  policy: ApprovalPolicy;
  items: ApprovalItem[];
}

export const APPROVALS = approvalsJson as ApprovalsFile;
