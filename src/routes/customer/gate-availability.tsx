import { createFileRoute } from "@tanstack/react-router";
import { GateAvailabilityPage } from "@cc/pages/customer/GateAvailabilityPage";

export const Route = createFileRoute("/customer/gate-availability")({
  component: GateAvailabilityPage,
});
