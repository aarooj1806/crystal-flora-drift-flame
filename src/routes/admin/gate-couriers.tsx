import { createFileRoute } from "@tanstack/react-router";
import { GateCouriersPage } from "@cc/pages/admin/GateCouriersPage";

export const Route = createFileRoute("/admin/gate-couriers")({
  component: GateCouriersPage,
});
