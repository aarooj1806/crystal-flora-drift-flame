import { createFileRoute } from "@tanstack/react-router";
import { FoodSelectionPage } from "@cc/pages/customer/FoodSelectionPage";

export const Route = createFileRoute("/customer/food-selection")({
  component: FoodSelectionPage,
});
