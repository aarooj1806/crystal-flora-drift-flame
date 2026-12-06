import { createFileRoute } from "@tanstack/react-router";
import { EarnCreditsPage } from "@cc/pages/customer/EarnCreditsPage";

export const Route = createFileRoute("/customer/earn-credits")({
  component: EarnCreditsPage,
});
