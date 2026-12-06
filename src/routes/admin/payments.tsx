import { createFileRoute } from "@tanstack/react-router";
import { PaymentsPage } from "@cc/pages/admin/PaymentsPage";

export const Route = createFileRoute("/admin/payments")({
  component: PaymentsPage,
});
