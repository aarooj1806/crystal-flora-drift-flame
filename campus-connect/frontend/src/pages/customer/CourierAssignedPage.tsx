import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-courier-assigned");

export function CourierAssignedPage() {
  return <ScreenView screen={screen} />;
}
