import { createFileRoute } from "@tanstack/react-router";
import { OnboardingPage } from "@cc/pages/courier/OnboardingPage";

export const Route = createFileRoute("/courier/onboarding")({
  component: OnboardingPage,
});
