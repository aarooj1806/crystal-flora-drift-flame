import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-wallet");

export function WalletPage() {
  return <ScreenView screen={screen} />;
}
