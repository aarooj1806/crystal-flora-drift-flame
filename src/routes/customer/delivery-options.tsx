import { createFileRoute } from "@tanstack/react-router";
import { DeliveryOptionsPage } from "@cc/pages/customer/DeliveryOptionsPage";

export const Route = createFileRoute("/customer/delivery-options")({
  component: DeliveryOptionsPage,
});
