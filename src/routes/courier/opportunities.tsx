import { createFileRoute } from "@tanstack/react-router";
import { OpportunitiesPage } from "@cc/pages/courier/OpportunitiesPage";

export const Route = createFileRoute("/courier/opportunities")({
  component: OpportunitiesPage,
});
