import { createFileRoute } from "@tanstack/react-router";
import { EmailVerificationPage } from "@cc/pages/customer/EmailVerificationPage";

export const Route = createFileRoute("/customer/email-verification")({
  component: EmailVerificationPage,
});
