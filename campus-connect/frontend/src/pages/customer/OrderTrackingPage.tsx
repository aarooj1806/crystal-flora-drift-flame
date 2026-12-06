import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-order-tracking");

export function OrderTrackingPage() {
  return <ScreenView screen={screen} />;
}
