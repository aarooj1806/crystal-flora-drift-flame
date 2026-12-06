import { createFileRoute } from "@tanstack/react-router";
import { OtpDeliveryPage } from "@cc/pages/admin/OtpDeliveryPage";

export const Route = createFileRoute("/admin/otp-delivery")({
  component: OtpDeliveryPage,
});
