import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-failures");

export function FailuresPage() {
  return <ScreenView screen={screen} />;
}
