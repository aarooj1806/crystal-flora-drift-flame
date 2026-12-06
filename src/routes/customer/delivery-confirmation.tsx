import { createFileRoute } from "@tanstack/react-router";
import { DeliveryConfirmationPage } from "@cc/pages/customer/DeliveryConfirmationPage";

export const Route = createFileRoute("/customer/delivery-confirmation")({
  component: DeliveryConfirmationPage,
});
