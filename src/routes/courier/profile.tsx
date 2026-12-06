import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@cc/pages/courier/ProfilePage";

export const Route = createFileRoute("/courier/profile")({
  component: ProfilePage,
});
