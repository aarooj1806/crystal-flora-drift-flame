import { createFileRoute } from "@tanstack/react-router";
import { OtpPage } from "@cc/pages/customer/OtpPage";

export const Route = createFileRoute("/customer/otp")({
  component: OtpPage,
});
