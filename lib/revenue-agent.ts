import { writeKiteAttestation } from "@/lib/kite";
import type {
  AgentAction,
  Anomaly,
  KPI,
  RevenueAnalysis,
  RevenuePoint,
  Transaction
} from "@/types/revenue";

const analysisTimestamp = "2026-04-13T09:14:00.000Z";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const compactCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 1,
  notation: "compact"
});

const percentage = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 0
});

const toDateKey = (date: string) => date.slice(0, 10);

const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
};

const sumRevenue = (items: Transaction[]) =>
  items.reduce((total, item) => total + item.revenue, 0);

const sumDiscount = (items: Transaction[]) =>
  items.reduce((total, item) => total + item.discountAmount, 0);

const cancellationRate = (items: Transaction[]) => {
  if (items.length === 0) {
    return 0;
  }

  return items.filter((item) => item.cancellationFlag).length / items.length;
};

const delayedOrMissing = (items: Transaction[]) =>
  items.filter(
    (item) => item.paymentStatus === "delayed" || item.paymentStatus === "missing"
  );

const formatDateLabel = (date: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(
    new Date(`${date}T00:00:00.000Z`)
  );

export const buildRevenueSeries = (transactions: Transaction[]): RevenuePoint[] => {
  const grouped = transactions.reduce<Record<string, RevenuePoint>>((accumulator, item) => {
    const key = toDateKey(item.date);

    if (!accumulator[key]) {
      accumulator[key] = {
        date: key,
        revenue: 0,
        cancellations: 0,
        delayedPayments: 0,
        discountAmount: 0
      };
    }

    accumulator[key].revenue += item.revenue;
    accumulator[key].discountAmount += item.discountAmount;
    accumulator[key].cancellations += item.cancellationFlag ? 1 : 0;
    accumulator[key].delayedPayments +=
      item.paymentStatus === "delayed" || item.paymentStatus === "missing" ? 1 : 0;

    return accumulator;
  }, {});

  return Object.values(grouped).sort((left, right) => left.date.localeCompare(right.date));
};

const getPeriodWindows = (transactions: Transaction[]) => {
  const sortedDates = transactions
    .map((item) => item.date)
    .sort((left, right) => left.localeCompare(right));
  const latestKey = sortedDates[sortedDates.length - 1] ?? "2026-04-12";
  const latestDate = new Date(`${latestKey}T00:00:00.000Z`);
  const currentStart = addDays(latestDate, -6);
  const previousStart = addDays(currentStart, -7);

  const current = transactions.filter((item) => {
    const date = new Date(`${item.date}T00:00:00.000Z`);
    return date >= currentStart && date <= latestDate;
  });

  const previous = transactions.filter((item) => {
    const date = new Date(`${item.date}T00:00:00.000Z`);
    return date >= previousStart && date < currentStart;
  });

  return {
    current,
    previous,
    currentStart: currentStart.toISOString().slice(0, 10),
    currentEnd: latestDate.toISOString().slice(0, 10)
  };
};

export const detectRevenueAnomalies = (transactions: Transaction[]): Anomaly[] => {
  const { current, previous, currentStart, currentEnd } = getPeriodWindows(transactions);
  const currentRevenue = sumRevenue(current);
  const previousRevenue = sumRevenue(previous);
  const revenueChange = previousRevenue
    ? (currentRevenue - previousRevenue) / previousRevenue
    : 0;
  const currentCancellationRate = cancellationRate(current);
  const previousCancellationRate = cancellationRate(previous);
  const currentDiscountExposure = currentRevenue ? sumDiscount(current) / currentRevenue : 0;
  const segmentB = current.filter((item) => item.customerSegment === "Segment B");
  const segmentBRevenue = sumRevenue(segmentB);
  const segmentBDiscountExposure = segmentBRevenue ? sumDiscount(segmentB) / segmentBRevenue : 0;
  const delayedPayments = delayedOrMissing(current);
  const anomalies: Anomaly[] = [];

  if (revenueChange <= -0.2) {
    const drop = Math.abs(revenueChange);

    anomalies.push({
      id: "anom-revenue-drop",
      title: `Revenue dropped ${percentage.format(drop)} in last 7 days`,
      description: `Revenue fell from ${currency.format(previousRevenue)} to ${currency.format(
        currentRevenue
      )} between ${formatDateLabel(currentStart)} and ${formatDateLabel(currentEnd)}.`,
      severity: "critical",
      confidence: 0.94,
      detectedAt: analysisTimestamp,
      metric: "Net revenue",
      impact: `${currency.format(previousRevenue - currentRevenue)} at risk`,
      recommendedAction: "Trigger external analytics API and generate an incident report.",
      status: "open",
      affectedTransactions: current.map((item) => item.id),
      rootCauseHypothesis:
        "The drop is concentrated in Shopify and partner-led accounts, with cancelled and missing-payment orders clustering after Apr 8."
    });
  }

  if (currentCancellationRate - previousCancellationRate >= 0.08) {
    anomalies.push({
      id: "anom-cancellation-spike",
      title: `Cancellations spiked ${percentage.format(
        currentCancellationRate - previousCancellationRate
      )}`,
      description: `Cancellation rate increased from ${percentage.format(
        previousCancellationRate
      )} to ${percentage.format(currentCancellationRate)} in the current monitoring window.`,
      severity: "high",
      confidence: 0.89,
      detectedAt: analysisTimestamp,
      metric: "Cancellation rate",
      impact: `${current.filter((item) => item.cancellationFlag).length} cancelled orders`,
      recommendedAction: "Send finance and customer success alert with impacted accounts.",
      status: "investigating",
      affectedTransactions: current
        .filter((item) => item.cancellationFlag)
        .map((item) => item.id),
      rootCauseHypothesis:
        "The spike aligns with Segment B renewal traffic and may reflect expired promotions converting into cancellations."
    });
  }

  if (segmentBDiscountExposure >= 0.25 || currentDiscountExposure >= 0.16) {
    anomalies.push({
      id: "anom-discount-exposure",
      title: "Discount usage unusually high in Segment B",
      description: `Segment B discount exposure reached ${percentage.format(
        segmentBDiscountExposure
      )}, well above the 18% guardrail.`,
      severity: "medium",
      confidence: 0.86,
      detectedAt: analysisTimestamp,
      metric: "Discount exposure",
      impact: `${currency.format(sumDiscount(segmentB))} discount leakage`,
      recommendedAction: "Generate discount leakage report and pause auto-approval rules.",
      status: "open",
      affectedTransactions: segmentB.map((item) => item.id),
      rootCauseHypothesis:
        "Discounts are clustered in Shopify Segment B orders, suggesting an overactive campaign code or renewal save offer."
    });
  }

  if (delayedPayments.length >= 10) {
    anomalies.push({
      id: "anom-delayed-payments",
      title: `${delayedPayments.length} payments marked delayed or missing`,
      description:
        "Payment status checks found delayed or missing settlement markers across recent paid and pending orders.",
      severity: "high",
      confidence: 0.91,
      detectedAt: analysisTimestamp,
      metric: "Payment collection",
      impact: `${currency.format(sumRevenue(delayedPayments))} awaiting settlement`,
      recommendedAction: "Trigger paid finance workflow and open reconciliation task.",
      status: "mitigated",
      affectedTransactions: delayedPayments.map((item) => item.id),
      rootCauseHypothesis:
        "Most delayed records originate from Shopify and partner channels, indicating a settlement sync issue rather than isolated customer risk."
    });
  }

  return anomalies;
};

export const simulateAgentActions = (anomalies: Anomaly[]): AgentAction[] => {
  const actionForAnomaly = (anomaly: Anomaly): AgentAction => {
    if (anomaly.id === "anom-revenue-drop") {
      return {
        id: "act-analytics-001",
        anomalyId: anomaly.id,
        actionType: "trigger_external_analytics_api",
        label: "Triggered external analytics API",
        status: "attested",
        executedAt: "2026-04-13T09:15:12.000Z",
        cost: 2.4,
        provider: "RevenueGraph API",
        paymentStatus: "settled",
        resultSummary:
          "Correlation scan isolated Shopify Segment B and partner renewals as the highest-risk cohorts."
      };
    }

    if (anomaly.id === "anom-cancellation-spike") {
      return {
        id: "act-finance-alert-002",
        anomalyId: anomaly.id,
        actionType: "send_finance_alert",
        label: "Sent finance and CS alert",
        status: "attested",
        executedAt: "2026-04-13T09:16:03.000Z",
        cost: 0,
        provider: "FinanceOps Alert Router",
        paymentStatus: "not_applicable",
        resultSummary:
          "Alert sent with affected account list, cancellation window, and recommended save motion."
      };
    }

    if (anomaly.id === "anom-discount-exposure") {
      return {
        id: "act-report-003",
        anomalyId: anomaly.id,
        actionType: "generate_incident_report",
        label: "Generated discount leakage report",
        status: "attested",
        executedAt: "2026-04-13T09:16:44.000Z",
        cost: 0,
        provider: "RevenueGuard Report Builder",
        paymentStatus: "not_applicable",
        resultSummary:
          "Report drafted with Segment B discount concentration and recommended approval lock."
      };
    }

    return {
      id: "act-reconcile-004",
      anomalyId: anomaly.id,
      actionType: "trigger_payment_reconciliation",
      label: "Triggered paid finance workflow",
      status: "attested",
      executedAt: "2026-04-13T09:17:31.000Z",
      cost: 1.1,
      provider: "LedgerSync Reconciliation",
      paymentStatus: "settled",
      resultSummary:
        "Payment workflow opened reconciliation tasks for delayed Shopify and partner settlements."
    };
  };

  return anomalies.map(actionForAnomaly);
};

const buildKpis = (transactions: Transaction[], anomalies: Anomaly[], actions: AgentAction[]): KPI[] => {
  const { current, previous } = getPeriodWindows(transactions);
  const currentRevenue = sumRevenue(current);
  const previousRevenue = sumRevenue(previous);
  const revenueChange = previousRevenue
    ? (currentRevenue - previousRevenue) / previousRevenue
    : 0;
  const currentCancellationRate = cancellationRate(current);
  const discountExposure = currentRevenue ? sumDiscount(current) / currentRevenue : 0;

  return [
    {
      label: "Total Revenue",
      value: compactCurrency.format(currentRevenue),
      helper: "Last 7 days under watch",
      tone: "neutral"
    },
    {
      label: "Revenue Change",
      value: percentage.format(revenueChange),
      helper: "vs previous 7 days",
      tone: revenueChange < -0.1 ? "danger" : "positive"
    },
    {
      label: "Cancellation Rate",
      value: percentage.format(currentCancellationRate),
      helper: "Current window",
      tone: currentCancellationRate > 0.12 ? "warning" : "neutral"
    },
    {
      label: "Discount Exposure",
      value: percentage.format(discountExposure),
      helper: "Revenue consumed by discounts",
      tone: discountExposure > 0.16 ? "warning" : "neutral"
    },
    {
      label: "Open Incidents",
      value: String(anomalies.filter((item) => item.status !== "mitigated").length),
      helper: `${anomalies.length} detected by agent`,
      tone: "danger"
    },
    {
      label: "Autonomous Actions",
      value: String(actions.length),
      helper: `${currency.format(actions.reduce((total, item) => total + item.cost, 0))} paid API spend`,
      tone: "positive"
    }
  ];
};

const buildKiteLogs = (anomalies: Anomaly[], actions: AgentAction[]) => {
  const anomalyLogs = anomalies.map((anomaly, index) =>
    writeKiteAttestation({
      eventType: "anomaly_detected",
      relatedEntityId: anomaly.id,
      anomalyId: anomaly.id,
      timestamp: new Date(
        new Date(analysisTimestamp).getTime() + index * 21000
      ).toISOString(),
      summary: `${anomaly.metric} anomaly detected at ${Math.round(
        anomaly.confidence * 100
      )}% confidence.`
    })
  );

  const actionLogs = actions.flatMap((action, index) => {
    const baseTime = new Date(action.executedAt).getTime();
    const logs = [
      writeKiteAttestation({
        eventType: "action_executed",
        relatedEntityId: action.id,
        anomalyId: action.anomalyId,
        timestamp: new Date(baseTime + index * 4000).toISOString(),
        summary: `${action.label} through ${action.provider}.`
      }),
      writeKiteAttestation({
        eventType: "attestation_written",
        relatedEntityId: `${action.id}-attestation`,
        anomalyId: action.anomalyId,
        timestamp: new Date(baseTime + index * 4000 + 9000).toISOString(),
        summary: `Kite attestation recorded for ${action.id}.`
      })
    ];

    if (action.cost > 0) {
      logs.splice(
        1,
        0,
        writeKiteAttestation({
          eventType: "payment_triggered",
          relatedEntityId: `${action.id}-payment`,
          anomalyId: action.anomalyId,
          timestamp: new Date(baseTime + index * 4000 + 4000).toISOString(),
          summary: `${currency.format(action.cost)} paid action settled for ${action.provider}.`
        })
      );
    }

    return logs;
  });

  return [...anomalyLogs, ...actionLogs].sort((left, right) =>
    right.timestamp.localeCompare(left.timestamp)
  );
};

export const analyseTransactions = (transactions: Transaction[]): RevenueAnalysis => {
  const anomalies = detectRevenueAnomalies(transactions);
  const agentActions = simulateAgentActions(anomalies);

  return {
    kpis: buildKpis(transactions, anomalies, agentActions),
    revenueSeries: buildRevenueSeries(transactions),
    anomalies,
    agentActions,
    kiteLogs: buildKiteLogs(anomalies, agentActions),
    generatedAt: analysisTimestamp
  };
};
