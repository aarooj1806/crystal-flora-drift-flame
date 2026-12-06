import { createFileRoute } from "@tanstack/react-router";
import { MatchingPage } from "@cc/pages/admin/MatchingPage";

export const Route = createFileRoute("/admin/matching")({
  component: MatchingPage,
});
