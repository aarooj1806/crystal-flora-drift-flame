/**
 * Single product-configuration module for later phases.
 * Confirmed specification rules are fixed. Unresolved commercial and
 * operational values stay null or are marked demo placeholders.
 */

export const MATCHING_THRESHOLD_BOUNDS = {
  minMinutes: 5,
  maxMinutes: 7,
} as const;

/**
 * Prototype default inside the permitted 5–7 minute window.
 * Configurable. Not a confirmed live-operations setting.
 */
export const DEFAULT_MATCHING_THRESHOLD_MINUTES = 6;

export type ValueStatus = "confirmed" | "prototype-assumption" | "unresolved" | "demo-placeholder";

export type ConfiguredNumber = {
  value: number | null;
  status: ValueStatus;
  note: string;
};

export type CampusGate = {
  id: string;
  label: string;
  illustrative: true;
  note: string;
};

export type HostelLocation = {
  id: string;
  label: string;
  handoverZone: string;
  illustrative: true;
  note: string;
};

export type ProductConfig = {
  matchingThresholdMinutes: number;
  /** Confirmed: acceptance deadline is 70% of order-placed-to-gate-arrival duration. */
  acceptanceWindowRatio: 0.7;
  maxActiveExtraDeliveries: ConfiguredNumber;
  studentCourierFee: ConfiguredNumber;
  studentCourierRewardCredits: ConfiguredNumber;
  paymentTimeoutMinutes: ConfiguredNumber;
  customerUnavailableWaitMinutes: ConfiguredNumber;
  instituteEmailOtpTargetSeconds: ConfiguredNumber;
  gates: CampusGate[];
  hostels: HostelLocation[];
};

export const productConfig: ProductConfig = {
  matchingThresholdMinutes: DEFAULT_MATCHING_THRESHOLD_MINUTES,
  acceptanceWindowRatio: 0.7,
  maxActiveExtraDeliveries: {
    value: 1,
    status: "demo-placeholder",
    note: "The specification only gives an example: one extra order alongside the courier's own meal. Not a confirmed cap.",
  },
  studentCourierFee: {
    value: null,
    status: "unresolved",
    note: "Exact customer fee amounts are an unresolved operational policy. No rupee amount is invented here.",
  },
  studentCourierRewardCredits: {
    value: null,
    status: "unresolved",
    note: "Student credit reward values are unresolved. The reward is not assumed to equal the customer fee.",
  },
  paymentTimeoutMinutes: {
    value: null,
    status: "unresolved",
    note: "Courier wait duration after an unpaid gate pickup is unresolved. The prototype must still name Payment Timeout as a state.",
  },
  customerUnavailableWaitMinutes: {
    value: null,
    status: "unresolved",
    note: "Maximum wait at the hostel handover point is unresolved.",
  },
  instituteEmailOtpTargetSeconds: {
    value: 30,
    status: "prototype-assumption",
    note: "Specification assumption for the prototype: institute email verification should finish in under 30 seconds.",
  },
  gates: [
    {
      id: "GATE_A",
      label: "Gate A (Main North Gate)",
      illustrative: true,
      note: "Illustrative name from the specification's gate-availability example. Not a confirmed campus.",
    },
    {
      id: "GATE_B",
      label: "Gate B (East Academic Gate)",
      illustrative: true,
      note: "Illustrative name from the specification's gate-availability example. Not a confirmed campus.",
    },
    {
      id: "GATE_C",
      label: "Gate C (South Hostel Gate)",
      illustrative: true,
      note: "Illustrative name from the specification's gate-availability example. Not a confirmed campus.",
    },
  ],
  hostels: [
    {
      id: "HOSTEL_1",
      label: "Residential hostel 1",
      handoverZone: "Designated reception / handover zone",
      illustrative: true,
      note: "The pilot note mentions two hostels but does not name them. This label is a placeholder.",
    },
    {
      id: "HOSTEL_2",
      label: "Residential hostel 2",
      handoverZone: "Designated reception / handover zone",
      illustrative: true,
      note: "The pilot note mentions two hostels but does not name them. This label is a placeholder.",
    },
  ],
};

export function isMatchingThresholdValid(minutes: number): boolean {
  return (
    Number.isFinite(minutes) &&
    minutes >= MATCHING_THRESHOLD_BOUNDS.minMinutes &&
    minutes <= MATCHING_THRESHOLD_BOUNDS.maxMinutes
  );
}

export function formatConfiguredNumber(entry: ConfiguredNumber, unit: string): string {
  if (entry.value === null) return `Not configured (${entry.status.replace("-", " ")})`;
  return `${entry.value} ${unit} · ${entry.status.replace("-", " ")}`;
}
