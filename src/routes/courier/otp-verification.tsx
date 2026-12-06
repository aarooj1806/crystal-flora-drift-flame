import { createFileRoute } from "@tanstack/react-router";
import { OtpVerificationPage } from "@cc/pages/courier/OtpVerificationPage";

export const Route = createFileRoute("/courier/otp-verification")({
  component: OtpVerificationPage,
});
