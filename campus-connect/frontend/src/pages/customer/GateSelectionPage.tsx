import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-gate-selection");

export function GateSelectionPage() {
  return <ScreenView screen={screen} />;
}
