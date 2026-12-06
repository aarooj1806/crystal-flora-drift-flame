import { createFileRoute } from "@tanstack/react-router";
import { QrHandoverPage } from "@cc/pages/courier/QrHandoverPage";

export const Route = createFileRoute("/courier/qr-handover")({
  component: QrHandoverPage,
});
