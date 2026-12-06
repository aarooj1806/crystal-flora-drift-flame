/**
 * Matching is intentionally not implemented in Phase 1.
 * Later phases must enforce the specification rule:
 * same gate, and 0 <= (T_customer_gate - T_courier_gate) < threshold
 * where threshold is productConfig.matchingThresholdMinutes (5 to 7).
 */
export const MATCHING_PHASE = 1 as const;
