import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-orders");

export function OrdersPage() {
  return <ScreenView screen={screen} />;
}
