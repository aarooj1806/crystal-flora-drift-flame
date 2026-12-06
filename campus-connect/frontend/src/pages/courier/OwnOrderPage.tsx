import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-own-order");

export function OwnOrderPage() {
  return <ScreenView screen={screen} />;
}
