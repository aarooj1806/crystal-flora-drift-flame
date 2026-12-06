import { createFileRoute } from "@tanstack/react-router";
import { FeePaymentPage } from "@cc/pages/customer/FeePaymentPage";

export const Route = createFileRoute("/customer/fee-payment")({
  component: FeePaymentPage,
});
