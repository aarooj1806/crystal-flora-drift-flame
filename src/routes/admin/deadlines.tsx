import { createFileRoute } from "@tanstack/react-router";
import { DeadlinesPage } from "@cc/pages/admin/DeadlinesPage";

export const Route = createFileRoute("/admin/deadlines")({
  component: DeadlinesPage,
});
