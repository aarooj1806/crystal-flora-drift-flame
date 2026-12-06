import { createFileRoute } from "@tanstack/react-router";
import { CourierAssignedPage } from "@cc/pages/customer/CourierAssignedPage";

export const Route = createFileRoute("/customer/courier-assigned")({
  component: CourierAssignedPage,
});
