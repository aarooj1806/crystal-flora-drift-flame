import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-accepted-order");

export function AcceptedOrderPage() {
  return <ScreenView screen={screen} />;
}
