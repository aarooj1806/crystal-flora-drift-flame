import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-opportunities");

export function OpportunitiesPage() {
  return <ScreenView screen={screen} />;
}
