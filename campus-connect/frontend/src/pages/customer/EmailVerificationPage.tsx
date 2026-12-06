import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-email-verification");

export function EmailVerificationPage() {
  return <ScreenView screen={screen} />;
}
