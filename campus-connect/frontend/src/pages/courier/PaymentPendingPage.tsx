import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-payment-pending");

export function PaymentPendingPage() {
  return <ScreenView screen={screen} />;
}
