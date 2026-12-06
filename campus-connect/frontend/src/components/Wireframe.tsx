import { productConfig, formatConfiguredNumber } from "../../../shared/product";
import { EDGE_CASES } from "../../../shared/order";
import type { ScreenDefinition } from "../content/screens";
import { Alert, Button, Card, EmptyState, TextField } from "./ui";

const feeLabel = formatConfiguredNumber(productConfig.studentCourierFee, "currency units");
const rewardLabel = formatConfiguredNumber(productConfig.studentCourierRewardCredits, "credits");

export function ScreenWireframe({ screen }: { screen: ScreenDefinition }) {
  switch (screen.id) {
    case "customer-food-selection":
      return (
        <Card title="Sample basket">
          <p className="fine">Layout sample only. This is not a live Swiggy menu and nothing is added to an order.</p>
          <ul className="sample-list">
            <li><span>Masala dosa</span><span className="muted">Sample item</span></li>
            <li><span>Veg thali</span><span className="muted">Sample item</span></li>
            <li><span>Filter coffee</span><span className="muted">Sample item</span></li>
          </ul>
          <div className="kv"><span>Item total</span><strong>Not calculated</strong></div>
          <div className="kv"><span>Prep estimate</span><strong>Waiting for a real order</strong></div>
          <div className="kv"><span>Campus</span><strong>Illustrative campus</strong></div>
          <div className="action-row">
            <Button disabled>Proceed to Delivery Options</Button>
          </div>
        </Card>
      );
    case "customer-delivery-options":
      return (
        <div className="split">
          <Card title="Gate Pickup">
            <p>Walk to an approved gate and collect the order from the Swiggy delivery partner.</p>
            <p className="fine">No student courier fee.</p>
            <Button variant="secondary" disabled>Select Gate Pickup</Button>
          </Card>
          <Card title="Hostel Delivery">
            <p>A verified student courier carries the order from that gate to a hostel handover point.</p>
            <p className="fine">Paid convenience, only if someone accepts inside the 70% window.</p>
            <Button variant="secondary" disabled>Select Hostel Delivery</Button>
          </Card>
        </div>
      );
    case "customer-gate-selection":
      return (
        <Card title="Approved gates">
          <p className="fine">Names are illustrative examples from the specification, not a partner campus.</p>
          {productConfig.gates.map((gate) => (
            <label className="kv" key={gate.id}>
              <span><input type="radio" name="gate" disabled /> {gate.label}</span>
              <span className="muted">Walking distance not configured</span>
            </label>
          ))}
          <div className="kv"><span>Expected rider arrival</span><strong>Not simulated</strong></div>
          <Button disabled>Confirm Gate & Place Order</Button>
        </Card>
      );
    case "customer-gate-availability":
      return (
        <Card title="Hostel and gate">
          <TextField label="Destination hostel" placeholder="Select an illustrative hostel" />
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Campus gate</th>
                  <th>Suitable couriers</th>
                  <th>Outlook</th>
                </tr>
              </thead>
              <tbody>
                {productConfig.gates.map((gate) => (
                  <tr key={gate.id}>
                    <td>{gate.label}</td>
                    <td>Not live</td>
                    <td>Count requires Direction B matching</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="kv"><span>Student courier fee</span><strong>{feeLabel}</strong></div>
          <Alert tone="warning" title="Before you confirm">
            Courier availability is estimated based on current order schedules and is not guaranteed until accepted.
            If no courier accepts before the 70% deadline, this becomes Gate Pickup and no courier fee is charged.
          </Alert>
          <div className="action-row">
            <Button disabled>Confirm Hostel Delivery</Button>
          </div>
        </Card>
      );
    case "customer-earn-credits":
      return (
        <Card>
          <p className="quote">
            Want to earn Swiggy credits by delivering an order to someone whose hostel comes along your way back to your hostel?
          </p>
          <div className="action-row spaced">
            <Button disabled>YES – I want to earn Swiggy credits</Button>
            <Button variant="secondary" disabled>NO – I'll just collect my order</Button>
          </div>
        </Card>
      );
    case "customer-email-verification":
      return (
        <Card title="Checkout verification">
          <TextField label="Official institute email" type="email" placeholder="name@institute.edu" />
          <div className="field">
            <span>6-digit OTP</span>
            <div className="otp-boxes" aria-hidden="true">
              {Array.from({ length: 6 }, (_, index) => (
                <input key={index} disabled value="" aria-label={`OTP digit ${index + 1}`} />
              ))}
            </div>
          </div>
          <div className="kv"><span>Target countdown</span><strong>Under 30 seconds</strong></div>
          <div className="action-row">
            <Button disabled>Send OTP</Button>
            <Button variant="secondary" disabled>Verify & Activate Courier Profile</Button>
            <Button variant="secondary" disabled>Resend</Button>
          </div>
        </Card>
      );
    case "customer-order-tracking":
      return (
        <Card title="Status">
          <div className="stepper" aria-label="Order status">
            {["Placed", "Preparing", "Rider En Route", "Matching / At Gate"].map((step) => (
              <span className="step" key={step}>{step}</span>
            ))}
          </div>
          <div className="kv"><span>70% matching countdown</span><strong>Starts only for Hostel Delivery</strong></div>
          <EmptyState>No fallback banner. There is no active order to convert to Gate Pickup.</EmptyState>
          <div className="action-row">
            <Button variant="secondary" disabled>View Order Details</Button>
            <Button variant="secondary" disabled>Contact Support</Button>
          </div>
        </Card>
      );
    case "customer-courier-assigned":
      return (
        <Card title="Match confirmation">
          <div className="kv"><span>Courier</span><strong>First name not assigned</strong></div>
          <div className="kv"><span>Badge</span><span className="badge-muted badge">Verified student — pending</span></div>
          <div className="kv"><span>Hostel arrival window</span><strong>Not estimated</strong></div>
          <Button disabled>Track Delivery</Button>
        </Card>
      );
    case "customer-fee-payment":
      return (
        <Card title="Pay after gate pickup">
          <div className="kv"><span>Student courier fee</span><strong>{feeLabel}</strong></div>
          <TextField label="Payment method" placeholder="Not connected" />
          <Alert tone="info" title="OTP stays locked">
            The 4-digit Delivery OTP is released on this screen only after payment succeeds.
          </Alert>
          <div className="action-row">
            <Button disabled>Pay Student Courier Fee</Button>
          </div>
        </Card>
      );
    case "customer-otp":
      return (
        <Card title="Delivery OTP">
          <p className="otp-lock" aria-label="OTP hidden">••••</p>
          <Alert tone="warning" title="Locked">
            A code appears here only when payment status is Paid. Share it only at the physical handover.
          </Alert>
          <div className="action-row">
            <Button variant="secondary" disabled>Copy OTP</Button>
            <Button variant="secondary" disabled>Report Issue</Button>
          </div>
        </Card>
      );
    case "customer-delivery-confirmation":
      return (
        <Card title="Nothing delivered yet">
          <div className="kv"><span>Delivered at</span><strong>—</strong></div>
          <div className="kv"><span>Food order</span><strong>No summary</strong></div>
          <div className="kv"><span>Courier fee paid</span><strong>{feeLabel}</strong></div>
          <div className="field">
            <span>Rate experience</span>
            <div className="action-row" aria-label="Rating, inactive">
              {["1", "2", "3", "4", "5"].map((score) => (
                <Button key={score} variant="secondary" disabled>{score}</Button>
              ))}
            </div>
          </div>
          <Button variant="secondary" disabled>Done</Button>
        </Card>
      );
    case "courier-onboarding":
      return (
        <Card title="The voluntary role">
          <ol className="spec-list">
            <li>Collect the sealed order from the Swiggy partner at the campus gate.</li>
            <li>Walk it to the customer's designated hostel handover point.</li>
            <li>Hand it over only after the Delivery OTP is released, then receive Swiggy credits.</li>
          </ol>
          <p className="fine">You can refuse every task. Registration is optional.</p>
          <div className="action-row">
            <Button disabled>Start Verification</Button>
            <Button variant="secondary" disabled>Cancel</Button>
          </div>
        </Card>
      );
    case "courier-email-verification":
      return (
        <Card title="Courier verification">
          <TextField label="Institute email" type="email" placeholder="name@institute.edu" />
          <TextField label="OTP code" placeholder="6 digits" />
          <div className="kv"><span>Confirmation target</span><strong>Under 30 seconds</strong></div>
          <Button disabled>Verify Email</Button>
        </Card>
      );
    case "courier-profile":
      return (
        <Card title="Profile">
          <div className="kv"><span>Badge</span><span className="badge">Not verified</span></div>
          <div className="kv"><span>Institute email</span><strong>Not on file</strong></div>
          <TextField label="Default home hostel" placeholder="Optional preference" />
          <div className="kv"><span>Completed deliveries</span><strong>0</strong></div>
          <div className="action-row">
            <Button variant="secondary" disabled>Update Home Hostel</Button>
            <Button disabled>Save Profile</Button>
          </div>
        </Card>
      );
    case "courier-availability":
      return (
        <Card title="Availability">
          <div className="toggle">
            <div>
              <strong>Offline</strong>
              <p className="fine">Go Online is inactive. Offline couriers are excluded from gate counts.</p>
            </div>
            <button className="switch" type="button" disabled aria-label="Go online or offline" aria-pressed="false" />
          </div>
          <div className="kv">
            <span>Carrying capacity</span>
            <strong>{formatConfiguredNumber(productConfig.maxActiveExtraDeliveries, "extra order")}</strong>
          </div>
          <div className="kv"><span>Active Gate Pickup order</span><strong>None</strong></div>
        </Card>
      );
    case "courier-own-order":
      return (
        <Card title="Your gate arrival">
          <div className="kv"><span>Own order ID</span><strong>—</strong></div>
          <div className="kv"><span>Selected gate</span><strong>Not selected</strong></div>
          <div className="kv"><span>T_courier_gate</span><strong>Not scheduled</strong></div>
          <Button disabled>View Eligible Matching Orders</Button>
        </Card>
      );
    case "courier-opportunities":
      return (
        <Card title="Orders after yours">
          <EmptyState>
            No opportunities. A later phase lists Hostel Delivery orders at the same gate arriving under {productConfig.matchingThresholdMinutes} minutes after your own order, whatever the destination hostel.
          </EmptyState>
          <Button variant="secondary" disabled>Inspect Opportunity</Button>
        </Card>
      );
    case "courier-opportunity":
      return (
        <Card title="Decide freely">
          <div className="kv"><span>Gate</span><strong>Same gate required</strong></div>
          <div className="kv"><span>Customer arrival</span><strong>Not scheduled</strong></div>
          <div className="kv"><span>Time gap</span><strong>Must be 0 up to under {productConfig.matchingThresholdMinutes} min</strong></div>
          <div className="kv"><span>Destination hostel</span><strong>Shown so you can judge the walk</strong></div>
          <div className="kv"><span>Estimated reward</span><strong>{rewardLabel}</strong></div>
          <div className="action-row">
            <Button disabled>Accept Delivery</Button>
            <Button variant="secondary" disabled>Reject</Button>
          </div>
        </Card>
      );
    case "courier-accepted-order":
      return (
        <Card title="Two timelines">
          <div className="split">
            <div>
              <h2>Your order</h2>
              <p className="muted">Collect your own food first. No active Gate Pickup order.</p>
            </div>
            <div>
              <h2>Assigned hostel order</h2>
              <p className="muted">Swiggy rider gate ETA will show here after assignment.</p>
            </div>
          </div>
          <div className="action-row">
            <Button disabled>Open QR Scanner at Gate</Button>
            <Button variant="secondary" disabled>Cancel Assignment</Button>
          </div>
        </Card>
      );
    case "courier-qr-handover":
      return (
        <Card title="Custody scan">
          <div className="card viewfinder">
            <span>Simulated viewfinder — camera not connected</span>
          </div>
          <p className="fine">Confirming a scan will later record SCANNED_AT_GATE. It does not run now.</p>
          <Button disabled>Confirm QR Handover</Button>
        </Card>
      );
    case "courier-payment-pending":
      return (
        <Card title="Walking to the hostel">
          <Alert tone="danger" title="Do not hand over food until OTP is unlocked.">
            Payment is still pending. If the customer never pays, the order moves to Payment Timeout and support is alerted. The wait limit is not configured.
          </Alert>
          <div className="action-row">
            <Button variant="secondary" disabled>Refresh Payment Status</Button>
            <Button variant="secondary" disabled>Report Payment Delay</Button>
          </div>
        </Card>
      );
    case "courier-otp-verification":
      return (
        <Card title="Hostel handover">
          <p className="muted">Keypad stays locked until payment status is Paid.</p>
          <div className="keypad" aria-hidden="true">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((key) => (
              <button key={key} type="button" disabled>{key}</button>
            ))}
          </div>
          <div className="action-row">
            <Button disabled>Verify OTP & Complete Handover</Button>
          </div>
        </Card>
      );
    case "courier-delivery-completion":
      return (
        <Card title="Handover">
          <div className="kv"><span>Confirmed at</span><strong>—</strong></div>
          <div className="kv"><span>Credits earned</span><strong>{rewardLabel}</strong></div>
          <div className="kv"><span>Wallet balance</span><strong>Not available</strong></div>
          <Button variant="secondary" disabled>Return to Dashboard</Button>
        </Card>
      );
    case "courier-wallet":
      return (
        <Card title="Credits">
          <div className="kv"><span>Accumulated Swiggy credits</span><strong>{rewardLabel}</strong></div>
          <EmptyState>No transactions. Pending and credited rewards will be listed by order ID after a verified handover.</EmptyState>
          <Button variant="secondary" disabled>View History</Button>
        </Card>
      );
    case "admin-orders":
      return (
        <DataCard
          title="Orders"
          columns={["Order", "Preference", "Gate", "State"]}
          empty="No campus orders yet. Persistence starts in a later phase."
          actions={["Filter by status/gate", "Inspect order log"]}
        />
      );
    case "admin-gate-orders":
      return (
        <Card title="Gates">
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Gate</th><th>Incoming riders</th><th>Pending student pickups</th><th>Operational</th></tr>
              </thead>
              <tbody>
                {productConfig.gates.map((gate) => (
                  <tr key={gate.id}>
                    <td>{gate.label}</td>
                    <td>0</td>
                    <td>0</td>
                    <td><Button variant="secondary" disabled>Toggle status</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      );
    case "admin-gate-couriers":
      return (
        <DataCard
          title="Courier counts"
          columns={["Gate", "Registered", "Online", "Eligible under 5–7 min"]}
          empty="No couriers are registered. Eligible means Direction B, not every online student."
          actions={["Inspect courier eligibility breakdown"]}
        />
      );
    case "admin-matching":
      return (
        <DataCard
          title="Trace"
          columns={["Opportunity", "Courier", "Decision", "Time gap", "Same gate"]}
          empty="No broadcasts, acceptances, or rejections."
          actions={["View matching trace logs"]}
        />
      );
    case "admin-deadlines":
      return (
        <Card title="Acceptance window">
          <p>Deadline = order placed + 0.70 × (expected gate arrival − order placed).</p>
          <p className="fine">
            Specification example only: placed 1:00 PM, gate arrival 1:30 PM, matching closes 1:21 PM, nine minutes kept for handover preparation.
          </p>
          <EmptyState>No countdown is running.</EmptyState>
          <div className="action-row">
            <Button variant="secondary" disabled>Simulate ETA shift</Button>
            <Button variant="secondary" disabled>Trigger timeout</Button>
          </div>
        </Card>
      );
    case "admin-qr-handover":
      return (
        <DataCard
          title="Custody log"
          columns={["Order", "Gate", "Courier", "Scanned at", "Status"]}
          empty="No QR custody transfers."
          actions={["Audit custody timestamps"]}
        />
      );
    case "admin-payments":
      return (
        <DataCard
          title="Payments after scan"
          columns={["Order", "Fee", "Status", "Escalation"]}
          empty="Statuses reserved: Payment Pending, Paid, Payment Timeout. None are active."
          actions={["Trigger support escalation on timeout"]}
        />
      );
    case "admin-otp-delivery":
      return (
        <DataCard
          title="OTP log"
          columns={["Order", "OTP status", "Failed attempts", "Handover"]}
          empty="OTP generation is blocked until payment. No events exist."
          actions={["Inspect OTP verification logs"]}
        />
      );
    case "admin-failures":
      return (
        <Card title="Exception inventory">
          <ul className="spec-list">
            {EDGE_CASES.map((item) => (
              <li key={item.id}><strong>{item.title}.</strong> {item.behaviour}</li>
            ))}
          </ul>
          <div className="action-row">
            <Button variant="secondary" disabled>Assign support resolution status</Button>
          </div>
        </Card>
      );
    case "admin-analytics":
      return (
        <Card title="Pilot metrics">
          <div className="metric-grid">
            {[
              "70% acceptance rate",
              "Gate Pickup conversion",
              "Gate-to-hostel minutes",
              "Payment completion",
              "Organic courier conversion",
              "Assignment completion",
            ].map((metric) => (
              <div className="metric" key={metric}>
                <b>—</b>
                <span>{metric}</span>
              </div>
            ))}
          </div>
          <p className="fine">
            Happy path reserved for later: Placed, Preparing, Rider En Route, Matching, Courier Accepted, At Gate, QR Handover Complete, Courier En Route to Hostel, Payment Pending, Paid / OTP Released, Delivered.
          </p>
          <Button variant="secondary" disabled>Export prototype metrics</Button>
        </Card>
      );
    default:
      return null;
  }
}

function DataCard({
  title,
  columns,
  empty,
  actions,
}: {
  title: string;
  columns: string[];
  empty: string;
  actions: string[];
}) {
  return (
    <Card title={title}>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={columns.length}><EmptyState>{empty}</EmptyState></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="action-row">
        {actions.map((action) => (
          <Button key={action} variant="secondary" disabled>{action}</Button>
        ))}
      </div>
    </Card>
  );
}
