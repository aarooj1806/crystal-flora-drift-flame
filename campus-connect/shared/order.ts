/**
 * Order schema and lifecycle names from the specification.
 * Types only. No persistence, matching, or transitions in Phase 1.
 */

export type DeliveryPreference = "GATE_PICKUP" | "HOSTEL_DELIVERY";

export type RestaurantPrepStatus = "PLACED" | "PREPARING" | "READY_FOR_PICKUP";

export type AcceptanceStatus =
  | "PENDING"
  | "ACCEPTED"
  | "REJECTED"
  | "EXPIRED_70_PERCENT"
  | "CANCELLED";

export type QrHandoverStatus = "NOT_SCANNED" | "SCANNED_AT_GATE";

export type PaymentStatus =
  | "NOT_REQUIRED"
  | "AWAITING_GATE_PICKUP"
  | "PAYMENT_PENDING"
  | "PAID"
  | "PAYMENT_TIMEOUT";

export type OtpStatus = "LOCKED" | "RELEASED" | "VERIFIED";

export type RewardStatus = "NOT_APPLICABLE" | "PENDING_HANDOVER" | "CREDITED";

/** Full lifecycle names, including the happy path and the documented exceptions. */
export type DeliveryStatus =
  | "PLACED"
  | "PREPARING"
  | "RIDER_EN_ROUTE"
  | "MATCHING"
  | "COURIER_ACCEPTED"
  | "AT_GATE"
  | "QR_HANDOVER_COMPLETE"
  | "COURIER_EN_ROUTE_TO_HOSTEL"
  | "PAYMENT_PENDING"
  | "PAID_OTP_RELEASED"
  | "DELIVERED"
  | "GATE_PICKUP_FALLBACK"
  | "COURIER_CANCELLED"
  | "PAYMENT_TIMEOUT"
  | "CUSTOMER_UNAVAILABLE"
  | "WRONG_OTP"
  | "SUPPORT_REQUIRED";

export type OrderRecord = {
  order_id: string;
  customer_id: string;
  delivery_preference: DeliveryPreference;
  selected_campus_gate: string;
  destination_hostel: string | null;
  restaurant_prep_status: RestaurantPrepStatus;
  swiggy_rider_eta: number;
  expected_gate_arrival_time: string;
  acceptance_deadline_time: string;
  student_courier_id: string | null;
  courier_own_order_id: string | null;
  courier_expected_arrival: string | null;
  matching_eligibility: boolean;
  acceptance_status: AcceptanceStatus;
  qr_handover_status: QrHandoverStatus;
  student_courier_fee: number | null;
  payment_status: PaymentStatus;
  otp_status: OtpStatus;
  delivery_status: DeliveryStatus;
  reward_status: RewardStatus;
};

/** Primary hostel-delivery happy path. Not executed in Phase 1. */
export const HOSTEL_DELIVERY_HAPPY_PATH: readonly DeliveryStatus[] = [
  "PLACED",
  "PREPARING",
  "RIDER_EN_ROUTE",
  "MATCHING",
  "COURIER_ACCEPTED",
  "AT_GATE",
  "QR_HANDOVER_COMPLETE",
  "COURIER_EN_ROUTE_TO_HOSTEL",
  "PAYMENT_PENDING",
  "PAID_OTP_RELEASED",
  "DELIVERED",
];

export const EDGE_CASES = [
  {
    id: "no-courier-70",
    title: "No courier accepts within 70%",
    behaviour:
      "Close the hostel request, convert to Gate Pickup fallback, notify the customer, and do not charge the courier fee.",
  },
  {
    id: "courier-rejects",
    title: "Courier rejects opportunity",
    behaviour: "Remove it from that courier's feed and offer it to the next eligible courier while the window is open.",
  },
  {
    id: "courier-cancels",
    title: "Courier accepts then cancels",
    behaviour: "Re-open matching if time remains before the 70% cutoff; otherwise fallback or support.",
  },
  {
    id: "never-pays",
    title: "Customer never pays after gate pickup",
    behaviour: "Keep the OTP locked, retain courier custody, and move to Payment Timeout. Wait, disposal, and compensation are unresolved.",
  },
  {
    id: "wrong-otp",
    title: "Wrong OTP entered",
    behaviour: "Block completion, keep Paid / OTP Released, and do not hand over the food.",
  },
  {
    id: "customer-unavailable",
    title: "Customer unavailable at hostel",
    behaviour: "Courier retains custody, starts a countdown, and opens the Customer Unavailable support workflow.",
  },
  {
    id: "tampering",
    title: "Food tampering or damage",
    behaviour: "Log QR custody timestamps and route the complaint to Swiggy Support. QR does not prove the food was never tampered with.",
  },
  {
    id: "courier-disappears",
    title: "Courier takes food and disappears",
    behaviour: "Flag the institute-verified identity and QR timestamp, then escalate to Swiggy Support and campus authorities.",
  },
  {
    id: "availability-changes",
    title: "Courier availability changes",
    behaviour: "When a courier goes offline or accepts an incompatible order, decrement suitable-courier counts immediately.",
  },
  {
    id: "eta-changes",
    title: "Swiggy rider ETA changes",
    behaviour: "Recalculate gate arrival, the 70% deadline, and the under 5–7 minute compatibility.",
  },
  {
    id: "capacity",
    title: "Insufficient courier capacity",
    behaviour: "Hide further offers once the courier is at the configured active-order limit.",
  },
  {
    id: "access",
    title: "Gate or hostel access restrictions",
    behaviour: "Only approved perimeter gates and designated hostel handover zones can be selected.",
  },
] as const;
