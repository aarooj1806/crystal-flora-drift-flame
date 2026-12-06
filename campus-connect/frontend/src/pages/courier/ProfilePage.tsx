import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-profile");

export function ProfilePage() {
  return <ScreenView screen={screen} />;
}
