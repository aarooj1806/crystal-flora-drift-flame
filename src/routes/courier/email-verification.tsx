import { createFileRoute } from "@tanstack/react-router";
import { EmailVerificationPage } from "@cc/pages/courier/EmailVerificationPage";

export const Route = createFileRoute("/courier/email-verification")({
  component: EmailVerificationPage,
});
