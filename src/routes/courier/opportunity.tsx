import { createFileRoute } from "@tanstack/react-router";
import { OpportunityPage } from "@cc/pages/courier/OpportunityPage";

export const Route = createFileRoute("/courier/opportunity")({
  component: OpportunityPage,
});
