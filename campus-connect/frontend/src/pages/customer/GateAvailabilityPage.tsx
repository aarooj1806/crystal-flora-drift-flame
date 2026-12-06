import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-gate-availability");

export function GateAvailabilityPage() {
  return <ScreenView screen={screen} />;
}
