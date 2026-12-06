import { createFileRoute } from "@tanstack/react-router";
import { GateOrdersPage } from "@cc/pages/admin/GateOrdersPage";

export const Route = createFileRoute("/admin/gate-orders")({
  component: GateOrdersPage,
});
