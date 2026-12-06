import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-availability");

export function AvailabilityPage() {
  return <ScreenView screen={screen} />;
}
