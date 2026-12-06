import { createFileRoute } from "@tanstack/react-router";
import { QrHandoverPage } from "@cc/pages/admin/QrHandoverPage";

export const Route = createFileRoute("/admin/qr-handover")({
  component: QrHandoverPage,
});
