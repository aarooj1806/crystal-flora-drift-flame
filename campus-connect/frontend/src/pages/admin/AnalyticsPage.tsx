import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-analytics");

export function AnalyticsPage() {
  return <ScreenView screen={screen} />;
}
