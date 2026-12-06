import { createFileRoute } from "@tanstack/react-router";
import { OwnOrderPage } from "@cc/pages/courier/OwnOrderPage";

export const Route = createFileRoute("/courier/own-order")({
  component: OwnOrderPage,
});
