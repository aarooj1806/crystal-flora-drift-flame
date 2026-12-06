import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-food-selection");

export function FoodSelectionPage() {
  return <ScreenView screen={screen} />;
}
