import { createFileRoute } from "@tanstack/react-router";
import { AvailabilityPage } from "@cc/pages/courier/AvailabilityPage";

export const Route = createFileRoute("/courier/availability")({
  component: AvailabilityPage,
});
