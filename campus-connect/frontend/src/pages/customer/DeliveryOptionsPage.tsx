import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-delivery-options");

export function DeliveryOptionsPage() {
  return <ScreenView screen={screen} />;
}
