import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-qr-handover");

export function QrHandoverPage() {
  return <ScreenView screen={screen} />;
}
