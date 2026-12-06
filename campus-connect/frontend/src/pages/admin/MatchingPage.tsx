import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-matching");

export function MatchingPage() {
  return <ScreenView screen={screen} />;
}
