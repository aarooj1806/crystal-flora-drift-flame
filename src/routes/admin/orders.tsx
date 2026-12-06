import { createFileRoute } from "@tanstack/react-router";
import { OrdersPage } from "@cc/pages/admin/OrdersPage";

export const Route = createFileRoute("/admin/orders")({
  component: OrdersPage,
});
