import { createFileRoute } from "@tanstack/react-router";
import { OrderTrackingPage } from "@cc/pages/customer/OrderTrackingPage";

export const Route = createFileRoute("/customer/order-tracking")({
  component: OrderTrackingPage,
});
