import { createFileRoute } from "@tanstack/react-router";
import { AcceptedOrderPage } from "@cc/pages/courier/AcceptedOrderPage";

export const Route = createFileRoute("/courier/accepted-order")({
  component: AcceptedOrderPage,
});
