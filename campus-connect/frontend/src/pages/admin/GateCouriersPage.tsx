import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-gate-couriers");

export function GateCouriersPage() {
  return <ScreenView screen={screen} />;
}
