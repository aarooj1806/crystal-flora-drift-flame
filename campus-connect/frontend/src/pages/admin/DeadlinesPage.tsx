import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-deadlines");

export function DeadlinesPage() {
  return <ScreenView screen={screen} />;
}
