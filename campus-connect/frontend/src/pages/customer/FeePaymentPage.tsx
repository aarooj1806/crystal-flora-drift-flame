import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-fee-payment");

export function FeePaymentPage() {
  return <ScreenView screen={screen} />;
}
