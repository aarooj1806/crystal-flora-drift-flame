import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-delivery-confirmation");

export function DeliveryConfirmationPage() {
  return <ScreenView screen={screen} />;
}
