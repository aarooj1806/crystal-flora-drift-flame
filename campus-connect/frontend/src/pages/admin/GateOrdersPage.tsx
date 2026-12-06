import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-gate-orders");

export function GateOrdersPage() {
  return <ScreenView screen={screen} />;
}
