import { createFileRoute } from "@tanstack/react-router";
import { FailuresPage } from "@cc/pages/admin/FailuresPage";

export const Route = createFileRoute("/admin/failures")({
  component: FailuresPage,
});
