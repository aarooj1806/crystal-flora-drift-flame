import { createFileRoute } from "@tanstack/react-router";
import { WalletPage } from "@cc/pages/courier/WalletPage";

export const Route = createFileRoute("/courier/wallet")({
  component: WalletPage,
});
