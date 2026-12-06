import { createFileRoute } from "@tanstack/react-router";
import { DeliveryCompletionPage } from "@cc/pages/courier/DeliveryCompletionPage";

export const Route = createFileRoute("/courier/delivery-completion")({
  component: DeliveryCompletionPage,
});
