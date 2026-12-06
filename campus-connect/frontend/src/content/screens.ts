export type AppRole = "customer" | "courier" | "admin";

export type ScreenDefinition = {
  id: string;
  role: AppRole;
  /** Exact name from the product specification. */
  title: string;
  path: string;
  purpose: string;
  fields: string[];
  actions: string[];
  scope: string;
  constraint?: string;
};

export const ROLE_LABEL: Record<AppRole, string> = {
  customer: "Customer",
  courier: "Student Courier",
  admin: "Admin & Operations",
};

export const screens: ScreenDefinition[] = [
  {
    id: "customer-food-selection",
    role: "customer",
    title: "Food Selection & Checkout",
    path: "/customer/food-selection",
    purpose:
      "Starting point for a student on campus. Shows the restaurant basket, item total, preparation estimate, and that the order is being placed on a supported campus.",
    fields: [
      "Restaurant items",
      "Item total",
      "Restaurant prep status estimate",
      "Campus location indicator",
    ],
    actions: ["Proceed to Delivery Options"],
    scope:
      "Later phases will connect a real menu and cart. Phase 1 only reserves the screen, the fields, and the hand-off into delivery-option selection.",
  },
  {
    id: "customer-delivery-options",
    role: "customer",
    title: "Delivery Option Selection",
    path: "/customer/delivery-options",
    purpose:
      "The customer chooses Gate Pickup or Hostel Delivery. These two flows must stay separate in UI state and in later order logic.",
    fields: [
      "Gate Pickup: self-collection at a campus gate, no student courier fee",
      "Hostel Delivery: paid gate-to-hostel convenience, only if a student courier matches",
    ],
    actions: ["Select Gate Pickup", "Select Hostel Delivery"],
    scope:
      "Selection will set delivery_preference to GATE_PICKUP or HOSTEL_DELIVERY. Phase 1 does not create an order or change that state.",
    constraint:
      "Campus Connect does not replace the Swiggy delivery partner. Stage 1 is still restaurant to campus gate.",
  },
  {
    id: "customer-gate-selection",
    role: "customer",
    title: "Gate Selection (Gate Pickup)",
    path: "/customer/gate-selection",
    purpose:
      "Gate Pickup checkout. The customer picks an approved campus gate and sees walking context plus the expected Swiggy rider arrival.",
    fields: [
      "Approved campus gates",
      "Walking distance from campus centre",
      "Expected Swiggy rider gate arrival time",
    ],
    actions: ["Confirm Gate & Place Order"],
    scope:
      "Later this confirmation places the food order and, for an unregistered student, opens the optional earn-credits prompt. It does not place an order now.",
  },
  {
    id: "customer-gate-availability",
    role: "customer",
    title: "Gate-Wise Courier Availability",
    path: "/customer/gate-availability",
    purpose:
      "Hostel Delivery checkout. The customer picks a destination hostel and a gate using suitable-courier counts from the under 5–7 minute BEFORE rule.",
    fields: [
      "Destination hostel selector",
      "Suitable couriers per approved gate (own order under 5–7 minutes before the customer)",
      "Additional student courier fee",
      "Fallback disclosure",
    ],
    actions: ["Confirm Hostel Delivery"],
    scope:
      "Counts must later include only verified, online couriers with capacity and an eligible Gate Pickup order. Illustrative counts from the specification are not live data and are not shown as availability.",
    constraint:
      "Courier availability is estimated based on current order schedules and is not guaranteed until accepted. If nobody accepts inside the 70% window, the order becomes Gate Pickup and no courier fee is charged.",
  },
  {
    id: "customer-earn-credits",
    role: "customer",
    title: "Optional Earn-Credits Popup",
    path: "/customer/earn-credits",
    purpose:
      "Shown only when an unregistered student selects Gate Pickup. Courier registration is voluntary.",
    fields: [
      'Prompt: "Want to earn Swiggy credits by delivering an order to someone whose hostel comes along your way back to your hostel?"',
    ],
    actions: ["YES – I want to earn Swiggy credits", "NO – I'll just collect my order"],
    scope:
      "YES will later open institute email verification. NO closes the prompt and continues standard Gate Pickup without creating a courier profile.",
    constraint: "No student is forced to register or to accept a delivery.",
  },
  {
    id: "customer-email-verification",
    role: "customer",
    title: "Institute Email Verification",
    path: "/customer/email-verification",
    purpose:
      "Fast-track courier onboarding during Gate Pickup checkout. The prototype target is under 30 seconds so food checkout is not delayed.",
    fields: [
      "Official institute email",
      "6-digit OTP entry",
      "30-second countdown indicator",
      "Resend link",
    ],
    actions: ["Send OTP", "Verify & Activate Courier Profile"],
    scope:
      "Phase 1 does not send email or verify an OTP. A later phase activates the Student Courier Profile only after a successful check.",
    constraint:
      "Institute email OTP is a prototype onboarding mechanism. A live rollout may still need student ID checks, safety agreements, and college permission.",
  },
  {
    id: "customer-order-tracking",
    role: "customer",
    title: "Order Tracking",
    path: "/customer/order-tracking",
    purpose:
      "Live status for either delivery mode, including the Hostel Delivery matching countdown and a banner if the order falls back to Gate Pickup.",
    fields: [
      "Status: Placed → Preparing → Rider En Route → Matching / At Gate",
      "70% matching countdown for Hostel Delivery",
      "Gate Pickup fallback banner when matching expires",
    ],
    actions: ["View Order Details", "Contact Support"],
    scope:
      "The status machine and the 70% timer are specified but not running. Swiggy remains the customer-facing support contact.",
  },
  {
    id: "customer-courier-assigned",
    role: "customer",
    title: "Courier Assigned Notification",
    path: "/customer/courier-assigned",
    purpose:
      "Confirms that a verified student courier accepted the Hostel Delivery request inside the 70% window.",
    fields: [
      "Verified student courier match",
      "Courier first name and verified badge",
      "Expected hostel arrival window",
    ],
    actions: ["Track Delivery"],
    scope:
      "Assignment, reachability checks, and notifications are deferred. This screen only reserves the confirmation content.",
  },
  {
    id: "customer-fee-payment",
    role: "customer",
    title: "Student Courier Fee Payment",
    path: "/customer/fee-payment",
    purpose:
      "Shown after the student courier scans the gate QR and takes custody. The customer pays the courier fee here. The Delivery OTP must not appear before payment succeeds.",
    fields: [
      "Itemized student courier fee",
      "Payment method selector",
      "Notice that the OTP unlocks immediately after payment",
    ],
    actions: ["Pay Student Courier Fee"],
    scope:
      "No payment is collected or simulated. The fee amount is an unresolved configuration value.",
    constraint:
      "The fee is collected only after gate pickup. A Gate Pickup fallback never charges it, so no refund flow is required for an unmatched order.",
  },
  {
    id: "customer-otp",
    role: "customer",
    title: "OTP Display Screen",
    path: "/customer/otp",
    purpose:
      "Shows the 4-digit Delivery OTP only when payment status is Paid. The customer shares it at the physical hostel handover.",
    fields: [
      "Large 4-digit Delivery OTP",
      "Visible only after payment status = Paid",
      "Instruction to share the OTP only at physical handover",
    ],
    actions: ["Copy OTP", "Report Issue"],
    scope:
      "OTP generation and release are deferred. Phase 1 keeps the code hidden and explains the lock.",
    constraint: "The Delivery OTP is never generated or shown before the student courier fee is paid.",
  },
  {
    id: "customer-delivery-confirmation",
    role: "customer",
    title: "Delivery Confirmation",
    path: "/customer/delivery-confirmation",
    purpose: "Closes the customer journey after a verified hostel handover or a completed gate collection.",
    fields: [
      "Delivered timestamp",
      "Food order summary",
      "Student courier fee paid, when Hostel Delivery completed",
      "Delivery feedback rating",
    ],
    actions: ["Rate Experience", "Done"],
    scope: "Ratings are not stored. There is no delivered order in Phase 1.",
  },
  {
    id: "courier-onboarding",
    role: "courier",
    title: "Courier Onboarding",
    path: "/courier/onboarding",
    purpose:
      "Explains the voluntary courier role: collect at the gate, walk to the hostel, and earn Swiggy credits. Includes safety guidance.",
    fields: [
      "How Campus Connect works",
      "Voluntary participation rules",
      "Safety guidelines",
    ],
    actions: ["Start Verification", "Cancel"],
    scope:
      "Cancel must leave the student unregistered. Start Verification later opens institute email verification. Neither action runs yet.",
  },
  {
    id: "courier-email-verification",
    role: "courier",
    title: "Institute Email Verification",
    path: "/courier/email-verification",
    purpose:
      "Courier-side verification of the official institute email, with a confirmation that the check finished inside the sub-30-second prototype target.",
    fields: ["Institute email", "OTP code", "Sub-30-second verification confirmation"],
    actions: ["Verify Email"],
    scope:
      "Distinct from the customer checkout verification screen, which also exposes Send OTP, resend, and profile activation. No email is sent here.",
  },
  {
    id: "courier-profile",
    role: "courier",
    title: "Courier Profile",
    path: "/courier/profile",
    purpose: "Identity and history for a verified student courier.",
    fields: [
      "Verified student badge",
      "Institute email status",
      "Optional default home hostel",
      "Completed deliveries count",
    ],
    actions: ["Update Home Hostel", "Save Profile"],
    scope: "Profile edits are not saved. There is no courier account in Phase 1.",
  },
  {
    id: "courier-availability",
    role: "courier",
    title: "Availability Control",
    path: "/courier/availability",
    purpose:
      "The courier chooses whether they can be matched. Offline couriers are excluded from gate availability counts.",
    fields: [
      "Online / offline switch",
      "Active carrying capacity",
      "Link to the active Gate Pickup order",
    ],
    actions: ["Go Online", "Go Offline"],
    scope:
      "The switch does not change availability. Later, going offline or accepting an incompatible order must immediately reduce suitable-courier counts.",
    constraint:
      "A registered courier with Gate Pickup is marked available only when this toggle is on. They may still reject every opportunity.",
  },
  {
    id: "courier-own-order",
    role: "courier",
    title: "Own Order Arrival Status",
    path: "/courier/own-order",
    purpose:
      "Shows the courier's own Gate Pickup order and T_courier_gate, which Direction A matching uses as the start of the time window.",
    fields: ["Own Swiggy order ID", "Selected gate", "Live expected gate arrival time (T_courier_gate)"],
    actions: ["View Eligible Matching Orders"],
    scope: "No personal order exists yet. The arrival time is not calculated.",
  },
  {
    id: "courier-opportunities",
    role: "courier",
    title: "Suitable Opportunities Feed",
    path: "/courier/opportunities",
    purpose:
      "Lists Hostel Delivery orders at the same gate that arrive under 5–7 minutes after the courier's own order, regardless of destination hostel.",
    fields: [
      "Same gate",
      "Time gap after the courier's own order, strictly under the configured threshold",
      "Destination hostel is shown but does not filter the list",
      "Carrying capacity and incompatible-commitment filters",
    ],
    actions: ["Inspect Opportunity"],
    scope:
      "The feed is empty because matching is not running. Rejection must later remove only that courier's copy and offer the order to someone else, with no penalty.",
  },
  {
    id: "courier-opportunity",
    role: "courier",
    title: "Opportunity Details",
    path: "/courier/opportunity",
    purpose:
      "One Hostel Delivery opportunity the courier can freely accept or reject. Shows whether the extra walk is convenient.",
    fields: [
      "Selected gate",
      "Expected arrival time",
      "Exact time gap, for example +4 minutes after your order",
      "Destination hostel",
      "Estimated Swiggy credit reward",
    ],
    actions: ["Accept Delivery", "Reject"],
    scope:
      "Accept and Reject do nothing. Reward amounts are unresolved, so no credit figure is shown as real.",
    constraint: "Acceptance inside the 70% window still requires a reachability check before assignment.",
  },
  {
    id: "courier-accepted-order",
    role: "courier",
    title: "Accepted Order Tracking",
    path: "/courier/accepted-order",
    purpose:
      "After acceptance, the courier tracks their own order and the assigned customer order through gate handover.",
    fields: [
      "Dual timeline: own order and assigned customer order",
      "Swiggy rider gate ETA",
      "Handover instructions",
    ],
    actions: ["Open QR Scanner at Gate", "Cancel Assignment"],
    scope:
      "Cancellation does not re-open matching. Later, cancel re-opens matching only while the 70% deadline and reachability still hold.",
  },
  {
    id: "courier-qr-handover",
    role: "courier",
    title: "QR Handover Confirmation",
    path: "/courier/qr-handover",
    purpose:
      "Records the timestamped custody transfer from the external Swiggy delivery partner to the student courier at the gate.",
    fields: ["Camera viewfinder or simulated scan trigger", "Custody transfer from Swiggy partner to student courier"],
    actions: ["Confirm QR Handover"],
    scope:
      "No camera and no scan are implemented. A later scan sets qr_handover_status to SCANNED_AT_GATE and prompts the customer to pay.",
    constraint: "A QR scan proves custody transfer only. It does not prove the food was never tampered with.",
  },
  {
    id: "courier-payment-pending",
    role: "courier",
    title: "Payment Pending Status",
    path: "/courier/payment-pending",
    purpose:
      "Shown while the courier walks to the hostel if the customer has not paid. Food stays with the courier until the OTP is unlocked.",
    fields: [
      "Payment pending state",
      'Warning: "Do not hand over food until OTP is unlocked."',
    ],
    actions: ["Refresh Payment Status", "Report Payment Delay"],
    scope:
      "Payment status is not refreshed. Payment Timeout and support escalation are named here but not executed. Wait duration, food handling, and courier compensation remain unresolved.",
  },
  {
    id: "courier-otp-verification",
    role: "courier",
    title: "OTP Verification",
    path: "/courier/otp-verification",
    purpose:
      "At the hostel handover point the courier enters the customer's 4-digit OTP. The keypad stays locked until payment has succeeded.",
    fields: ["4-digit numeric keypad", "Unlocked only after customer payment succeeds"],
    actions: ["Verify OTP & Complete Handover"],
    scope:
      "Wrong OTPs must later block handover without moving the order to Delivered. No code is checked in Phase 1.",
  },
  {
    id: "courier-delivery-completion",
    role: "courier",
    title: "Delivery Completion",
    path: "/courier/delivery-completion",
    purpose: "Confirms the handover and shows the Swiggy credits earned for the trip.",
    fields: ["Handover confirmation timestamp", "Swiggy credits earned", "Updated wallet balance"],
    actions: ["Return to Dashboard"],
    scope: "Credits are not issued. The reward value is unresolved and is not assumed to equal the customer fee.",
  },
  {
    id: "courier-wallet",
    role: "courier",
    title: "Swiggy Credits Wallet",
    path: "/courier/wallet",
    purpose: "Courier reward balance and history after verified OTP handovers.",
    fields: [
      "Total accumulated Swiggy credits",
      "Transaction history by order ID",
      "Pending versus credited reward status",
    ],
    actions: ["View History"],
    scope: "The wallet stays empty. No credit ledger is stored.",
  },
  {
    id: "admin-orders",
    role: "admin",
    title: "Active Orders Overview",
    path: "/admin/orders",
    purpose: "Operations table of campus orders split by Gate Pickup versus Hostel Delivery and current state.",
    fields: ["Order id", "Delivery preference", "Gate", "Current delivery status"],
    actions: ["Filter by status/gate", "Inspect order log"],
    scope: "The table is an empty shell. Orders are not stored.",
  },
  {
    id: "admin-gate-orders",
    role: "admin",
    title: "Gate-Wise Order Distribution",
    path: "/admin/gate-orders",
    purpose: "Volume of incoming Swiggy riders and pending student pickups at each approved gate.",
    fields: ["Gate", "Incoming Swiggy riders", "Pending student pickups", "Gate operational status"],
    actions: ["Toggle gate operational status"],
    scope: "Gate status cannot be toggled yet. Only the illustrative approved gates are listed.",
  },
  {
    id: "admin-gate-couriers",
    role: "admin",
    title: "Gate-Wise Courier Availability",
    path: "/admin/gate-couriers",
    purpose:
      "Separates registered couriers, online couriers, and couriers who are eligible under the 5–7 minute rule.",
    fields: ["Gate", "Registered couriers", "Online couriers", "Eligible under 5–7 minutes"],
    actions: ["Inspect courier eligibility breakdown"],
    scope: "Eligibility is not calculated. The customer-facing counts and this panel must later use the same Direction B rule.",
  },
  {
    id: "admin-matching",
    role: "admin",
    title: "Matching & Acceptance Status",
    path: "/admin/matching",
    purpose: "Trace of broadcasts, acceptances, rejections, and time-gap calculations.",
    fields: ["Opportunity", "Courier", "Decision", "Time gap", "Same-gate result"],
    actions: ["View matching trace logs"],
    scope: "No broadcast is sent. The matching function is deferred.",
  },
  {
    id: "admin-deadlines",
    role: "admin",
    title: "70% Deadline Monitoring",
    path: "/admin/deadlines",
    purpose:
      "Shows how far each Hostel Delivery order is toward its acceptance cutoff, and whether fallback has triggered.",
    fields: [
      "Order placed time",
      "Expected gate arrival",
      "Deadline = placed + 0.70 × (gate arrival − placed)",
      "Elapsed percentage and fallback trigger",
    ],
    actions: ["Simulate ETA shift", "Trigger timeout"],
    scope:
      "ETA simulation and timeout are inactive. The worked example in the specification (30 minutes, deadline at 21 minutes) is reference text only.",
  },
  {
    id: "admin-qr-handover",
    role: "admin",
    title: "QR Handover Status",
    path: "/admin/qr-handover",
    purpose: "Timestamped log of custody transfers from external Swiggy riders to student couriers.",
    fields: ["Order", "Gate", "Courier", "Scan timestamp", "qr_handover_status"],
    actions: ["Audit custody timestamps"],
    scope: "No scans are recorded.",
  },
  {
    id: "admin-payments",
    role: "admin",
    title: "Payment Status Monitor",
    path: "/admin/payments",
    purpose: "Tracks Payment Pending, Paid, and Payment Timeout after the gate QR scan.",
    fields: ["Order", "Fee (configured value)", "payment_status", "Timeout escalation"],
    actions: ["Trigger support escalation on timeout"],
    scope:
      "Escalation is inactive. Payment Timeout must remain a first-class state even though the wait policy is unresolved.",
  },
  {
    id: "admin-otp-delivery",
    role: "admin",
    title: "OTP & Delivery Status",
    path: "/admin/otp-delivery",
    purpose: "Tracks OTP generation, failed attempts, and final hostel handover. OTP events must not exist before payment.",
    fields: ["OTP status", "Failed OTP attempts", "Handover completion"],
    actions: ["Inspect OTP verification logs"],
    scope: "No OTP is generated, stored, or logged.",
  },
  {
    id: "admin-failures",
    role: "admin",
    title: "Failed Deliveries & Complaints",
    path: "/admin/failures",
    purpose:
      "Queue for unmatched fallbacks, courier cancellations, unpaid custody holds, and customer complaints. Swiggy stays the single customer-facing contact.",
    fields: [
      "Unmatched Gate Pickup fallbacks",
      "Courier cancellations",
      "Unpaid custody holds",
      "Customer complaints",
    ],
    actions: ["Assign support resolution status"],
    scope:
      "The twelve documented edge cases are listed so they are not dropped from the design. None of the workflows run in Phase 1.",
  },
  {
    id: "admin-analytics",
    role: "admin",
    title: "Performance Analytics",
    path: "/admin/analytics",
    purpose: "Prototype metrics for a later campus pilot. The pilot figures in the specification are illustrative, not live results.",
    fields: [
      "70% window acceptance rate",
      "Gate Pickup conversion rate",
      "Average gate-to-hostel time",
      "Payment completion rate",
    ],
    actions: ["Export prototype metrics"],
    scope: "Export is disabled. There are no completed deliveries to measure.",
  },
];

const byId = new Map(screens.map((screen) => [screen.id, screen]));

export function getScreen(id: string): ScreenDefinition {
  const screen = byId.get(id);
  if (!screen) throw new Error(`Unknown screen: ${id}`);
  return screen;
}

export function screensForRole(role: AppRole): ScreenDefinition[] {
  return screens.filter((screen) => screen.role === role);
}

export function screenIndexLabel(screen: ScreenDefinition): string {
  const group = screensForRole(screen.role);
  const index = group.findIndex((item) => item.id === screen.id);
  return `${index + 1} of ${group.length}`;
}
