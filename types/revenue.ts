export type Severity = "critical" | "high" | "medium" | "low";

export type TransactionStatus = "paid" | "cancelled" | "refunded" | "pending";

export type PaymentStatus = "paid" | "delayed" | "missing" | "pending";

export type AgentActionStatus = "executed" | "attested" | "queued";

export type KiteEventType =
  | "anomaly_detected"
  | "action_executed"
  | "payment_triggered"
  | "attestation_written";

export interface Transaction {
  id: string;
  date: string;
  accountName: string;
  revenue: number;
  status: TransactionStatus;
  discountAmount: number;
  cancellationFlag: boolean;
  paymentStatus: PaymentStatus;
  source: string;
  customerSegment: "Segment A" | "Segment B" | "Segment C";
}

export interface RevenuePoint {
  date: string;
  revenue: number;
  cancellations: number;
  delayedPayments: number;
  discountAmount: number;
}

export interface Anomaly {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  confidence: number;
  detectedAt: string;
  metric: string;
  impact: string;
  recommendedAction: string;
  status: "open" | "investigating" | "mitigated";
  affectedTransactions: string[];
  rootCauseHypothesis: string;
}

export interface AgentAction {
  id: string;
  anomalyId: string;
  actionType:
    | "trigger_external_analytics_api"
    | "generate_incident_report"
    | "send_finance_alert"
    | "trigger_payment_reconciliation";
  label: string;
  status: AgentActionStatus;
  executedAt: string;
  cost: number;
  provider: string;
  paymentStatus: "settled" | "not_applicable" | "pending";
  resultSummary: string;
}

export interface KiteLog {
  id: string;
  eventType: KiteEventType;
  relatedEntityId: string;
  anomalyId?: string;
  timestamp: string;
  attestationHash: string;
  status: "written" | "confirmed" | "pending";
  summary: string;
}

export interface KPI {
  label: string;
  value: string;
  helper: string;
  tone: "neutral" | "positive" | "warning" | "danger";
}

export interface RevenueAnalysis {
  kpis: KPI[];
  revenueSeries: RevenuePoint[];
  anomalies: Anomaly[];
  agentActions: AgentAction[];
  kiteLogs: KiteLog[];
  generatedAt: string;
}
