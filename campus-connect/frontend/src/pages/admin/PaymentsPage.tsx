import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-payments");

export function PaymentsPage() {
  return <ScreenView screen={screen} />;
}
