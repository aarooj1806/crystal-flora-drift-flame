import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-opportunity");

export function OpportunityPage() {
  return <ScreenView screen={screen} />;
}
