import { formatConfiguredNumber, productConfig } from "../../../shared/product";
import { screensForRole } from "../content/screens";
import { PageHeader } from "../components/ui";

export function HomePage() {
  return (
    <article className="stack">
      <PageHeader
        kicker="Swiggy Campus Connect"
        title="Gate to hostel, carried by students."
        description="External Swiggy partners still deliver to an approved campus gate. Verified student couriers only walk the last stage, from that gate to a hostel handover point. Participation is voluntary."
      />
      <section className="card home-principles">
        <h2>Two stages, two choices</h2>
        <div>
          <strong>Stage 1</strong>
          <span>Restaurant to campus gate, by the existing Swiggy delivery partner.</span>
        </div>
        <div>
          <strong>Stage 2</strong>
          <span>Campus gate to hostel, by a verified student courier, only for Hostel Delivery.</span>
        </div>
        <div>
          <strong>Gate Pickup</strong>
          <span>The customer collects their own order. No student courier fee. This is also the fallback when nobody accepts in time.</span>
        </div>
        <div>
          <strong>Matching</strong>
          <span>
            Same gate, and the customer order arrives under {productConfig.matchingThresholdMinutes} minutes after the courier's own order.
            Hostel matching closes at {Math.round(productConfig.acceptanceWindowRatio * 100)}% of the placed-to-gate duration.
          </span>
        </div>
      </section>
      <section className="role-grid">
        <a className="card role-card" href="/customer/food-selection">
          <strong>Customer</strong>
          <span>{screensForRole("customer").length} screens, from food selection through OTP and confirmation.</span>
        </a>
        <a className="card role-card" href="/courier/onboarding">
          <strong>Student Courier</strong>
          <span>{screensForRole("courier").length} screens, from voluntary onboarding through the credit wallet.</span>
        </a>
        <a className="card role-card" href="/admin/orders">
          <strong>Admin & Operations</strong>
          <span>{screensForRole("admin").length} panels for matching, the 70% cutoff, custody, and complaints.</span>
        </a>
      </section>
      <section className="card">
        <h2>Configuration held for later phases</h2>
        <div className="kv"><span>Matching threshold</span><strong>{productConfig.matchingThresholdMinutes} minutes · configurable, must stay within 5–7</strong></div>
        <div className="kv"><span>Acceptance window</span><strong>70% · confirmed rule</strong></div>
        <div className="kv"><span>Extra delivery capacity</span><strong>{formatConfiguredNumber(productConfig.maxActiveExtraDeliveries, "extra order")}</strong></div>
        <div className="kv"><span>Student courier fee</span><strong>{formatConfiguredNumber(productConfig.studentCourierFee, "")}</strong></div>
        <div className="kv"><span>Courier reward</span><strong>{formatConfiguredNumber(productConfig.studentCourierRewardCredits, "")}</strong></div>
        <div className="kv"><span>Payment timeout</span><strong>{formatConfiguredNumber(productConfig.paymentTimeoutMinutes, "minutes")}</strong></div>
        <div className="kv"><span>Customer-unavailable wait</span><strong>{formatConfiguredNumber(productConfig.customerUnavailableWaitMinutes, "minutes")}</strong></div>
        <p className="fine">
          Gate and hostel names in the app are illustrative labels from the specification, not a confirmed college.
          The role switcher is a demo control, not sign-in.
        </p>
      </section>
    </article>
  );
}
