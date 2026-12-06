import { createFileRoute } from "@tanstack/react-router";
import { GateSelectionPage } from "@cc/pages/customer/GateSelectionPage";

export const Route = createFileRoute("/customer/gate-selection")({
  component: GateSelectionPage,
});
