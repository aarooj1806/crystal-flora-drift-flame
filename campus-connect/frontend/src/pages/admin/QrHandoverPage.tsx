import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-qr-handover");

export function QrHandoverPage() {
  return <ScreenView screen={screen} />;
}
