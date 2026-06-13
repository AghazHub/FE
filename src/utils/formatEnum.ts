const DEAL_TYPE_LABELS: Record<string, string> = {
  GET_PAID_FOR_POST: "Paid Post",
  GET_PAID_FOR_UGC: "Paid UGC",
  GET_PAID_ON_SALES: "Affiliate",
  GET_A_GIFT: "Gifting",
  START_FROM_SCRATCH: "Custom",
  PAY_FOR_UGC: "UGC Content",
  PAY_FOR_POST: "Paid Post",
  FIXED_FEE: "Fixed Fee",
};

const PAYMENT_METHOD_LABELS: Record<string, string> = {
  AUTOMATIC_ON_COMPLETION: "Auto on Completion",
  MANUALLY_PROCESS_PAYOUTS: "Manual Payouts",
};

const PAYMENT_TRIGGER_LABELS: Record<string, string> = {
  DELIVERABLE: "Per Deliverable",
  CONTRACT_FULFILLMENT: "Contract Fulfillment",
  DEAL_COMPLETED: "Deal Completed",
  MANUAL: "Manual",
};

const PAYMENT_TERMS_LABELS: Record<string, string> = {
  NET_15: "Net 15",
  NET_30: "Net 30",
  NET_45: "Net 45",
  NET_60: "Net 60",
  DUE_ON_COMPLETION: "Due on Completion",
};

const PLATFORM_LABELS: Record<string, string> = {
  INSTAGRAM: "Instagram",
  TIKTOK: "TikTok",
  YOUTUBE: "YouTube",
};

function normalize(value: string): string {
  return value.replace(/\s+/g, "_").toUpperCase();
}

function titleCase(value: string): string {
  return value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function formatEnum(
  value: string | undefined | null,
  labels?: Record<string, string>,
): string {
  if (!value) return "-";
  const key = normalize(value);
  if (labels && labels[key]) return labels[key];
  return titleCase(key);
}

export function formatDealType(value: string | undefined | null): string {
  return formatEnum(value, DEAL_TYPE_LABELS);
}

export function formatPaymentMethod(value: string | undefined | null): string {
  return formatEnum(value, PAYMENT_METHOD_LABELS);
}

export function formatPaymentTrigger(value: string | undefined | null): string {
  return formatEnum(value, PAYMENT_TRIGGER_LABELS);
}

export function formatPaymentTerms(value: string | undefined | null): string {
  return formatEnum(value, PAYMENT_TERMS_LABELS);
}

export function formatPlatform(value: string | undefined | null): string {
  return formatEnum(value, PLATFORM_LABELS);
}
