import { createFileRoute } from "@tanstack/react-router";
import { PaymentPendingPage } from "@cc/pages/courier/PaymentPendingPage";

export const Route = createFileRoute("/courier/payment-pending")({
  component: PaymentPendingPage,
});
