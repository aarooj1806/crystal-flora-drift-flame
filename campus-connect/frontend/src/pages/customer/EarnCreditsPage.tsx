import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-earn-credits");

export function EarnCreditsPage() {
  return <ScreenView screen={screen} />;
}
